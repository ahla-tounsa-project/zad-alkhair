#!/usr/bin/env python3
"""Set a monotonically increasing Android version for each Play release build."""
import os
from pathlib import Path

gradle_file = Path("android/app/build.gradle")
if not gradle_file.is_file():
    raise SystemExit("Generated Android Gradle file was not found.")

version_code = int(os.environ["ZAD_VERSION_CODE"])
version_name = os.environ["ZAD_VERSION_NAME"]
lines = gradle_file.read_text(encoding="utf-8").splitlines()
code_count = 0
name_count = 0

for index, line in enumerate(lines):
    stripped = line.strip()
    if stripped.startswith("versionCode "):
        lines[index] = f"        versionCode {version_code}"
        code_count += 1
    elif stripped.startswith("versionName "):
        lines[index] = f'        versionName "{version_name}"'
        name_count += 1

if code_count != 1 or name_count != 1:
    raise SystemExit(
        f"Expected one versionCode and versionName; found {code_count} and {name_count}."
    )

gradle_file.write_text("\n".join(lines) + "\n", encoding="utf-8")
print(f"Configured Google Play version {version_name} (code {version_code}).")
