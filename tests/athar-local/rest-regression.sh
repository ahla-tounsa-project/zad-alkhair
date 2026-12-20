#!/usr/bin/env bash
set -euo pipefail

DB_CONTAINER="$(docker ps --filter "name=supabase_db_" --format "{{.Names}}" | head -n 1)"
test -n "$DB_CONTAINER"

cleanup() {
  docker exec "$DB_CONTAINER" psql -U postgres -d postgres -v ON_ERROR_STOP=1 \
    -c "DROP TABLE IF EXISTS public.athar_local_rest_items;" >/dev/null || true
}
trap cleanup EXIT

docker exec -i "$DB_CONTAINER" psql -U postgres -d postgres -v ON_ERROR_STOP=1 <<'SQL'
DROP TABLE IF EXISTS public.athar_local_rest_items;
CREATE TABLE public.athar_local_rest_items (
  id integer GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  title text NOT NULL,
  status text NOT NULL CHECK (status IN ('published','draft'))
);
ALTER TABLE public.athar_local_rest_items ENABLE ROW LEVEL SECURITY;
GRANT SELECT, INSERT ON public.athar_local_rest_items TO anon;
CREATE POLICY athar_local_rest_public_read
  ON public.athar_local_rest_items FOR SELECT TO anon
  USING (status = 'published');
INSERT INTO public.athar_local_rest_items(title,status) VALUES
  ('Published REST fixture','published'),
  ('Draft REST fixture','draft');
NOTIFY pgrst, 'reload schema';
SQL

status_output="$(npx --yes supabase@latest status)"
extract_value() {
  awk -F '│' -v label="$1" '$2 ~ label {
    gsub(/^[[:space:]]+|[[:space:]]+$/, "", $3);
    print $3;
    exit
  }' <<< "$status_output"
}
API_URL="$(extract_value 'Project URL')"
PUBLISHABLE_KEY="$(extract_value 'Publishable')"
test -n "$API_URL"
test -n "$PUBLISHABLE_KEY"

GET_BODY="$(mktemp)"
POST_BODY="$(mktemp)"
trap 'rm -f "$GET_BODY" "$POST_BODY"; cleanup' EXIT

GET_STATUS="$(curl --silent --show-error --output "$GET_BODY" --write-out '%{http_code}' \
  -H "apikey: $PUBLISHABLE_KEY" \
  "$API_URL/rest/v1/athar_local_rest_items?select=title")"
test "$GET_STATUS" = "200"
jq -e 'length == 1 and .[0].title == "Published REST fixture"' "$GET_BODY" >/dev/null

POST_STATUS="$(curl --silent --show-error --output "$POST_BODY" --write-out '%{http_code}' \
  -X POST \
  -H "apikey: $PUBLISHABLE_KEY" \
  -H "Content-Type: application/json" \
  -H "Prefer: return=minimal" \
  --data '{"title":"Unauthorized REST insert","status":"published"}' \
  "$API_URL/rest/v1/athar_local_rest_items")"
if [[ "$POST_STATUS" != "401" && "$POST_STATUS" != "403" ]]; then
  echo "FAIL: anonymous REST insert should be denied; received HTTP $POST_STATUS"
  cat "$POST_BODY"
  exit 1
fi

echo "PASS: REST exposes published rows only and rejects anonymous inserts."
