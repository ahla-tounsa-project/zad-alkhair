"use strict";
const assert = require("node:assert/strict");
const athar = require("../athar-al-khair.js");

const author = { id: "author-1", role: "contributor" };
const moderator = { id: "reviewer-1", role: "moderator" };
const complete = {
  title: "عنوان مساهمة تجريبية",
  body: "نص تجريبي لا يُعرض إلا بعد المراجعة.",
  category: "فوائد عامة",
  sourceName: "مرجع موثوق",
  sourceReference: "الكتاب، الجزء والصفحة",
  sourceUrl: "https://example.org/reference",
  submitterId: author.id,
  status: athar.STATUSES.DRAFT
};

assert.equal(athar.validateSubmission(complete).valid, true);
assert.equal(athar.validateSubmission({ title: "ناقص" }).valid, false);
assert.throws(() => athar.transition(complete, "approve", moderator), /decision_not_allowed/);

const submitted = athar.transition(complete, "submit", author, "2026-12-20T10:00:00.000Z");
assert.equal(submitted.status, athar.STATUSES.SUBMITTED);
assert.equal(athar.isPubliclyVisible(submitted), false);

const inReview = athar.transition(submitted, "start_review", moderator, "2026-12-20T10:01:00.000Z");
assert.equal(inReview.status, athar.STATUSES.IN_REVIEW);
assert.throws(() => athar.transition(inReview, "approve", author), /decision_not_allowed/);
assert.throws(() => athar.transition(inReview, "approve", { id: author.id, role: "moderator" }), /author_cannot_review_own_submission/);

const approved = athar.transition(inReview, "approve", moderator, "2026-12-20T10:02:00.000Z");
assert.equal(athar.isPubliclyVisible(approved), true);
assert.equal(athar.isPubliclyVisible({ ...approved, sourceReference: "" }), false);
assert.equal(athar.isPubliclyVisible({ ...approved, reviewerId: author.id }), false);

const rejected = athar.transition(inReview, "reject", moderator, "2026-12-20T10:03:00.000Z");
assert.equal(rejected.status, athar.STATUSES.REJECTED);
assert.equal(athar.isPubliclyVisible(rejected), false);
assert.equal(athar.transition(rejected, "revise", author).status, athar.STATUSES.DRAFT);

console.log("Athar Al-Khair moderation tests passed.");
