# Riyad as-Salihin — Hadith Batch 03
## Chapter 3: باب الصبر (Riyad as-Salihin 25–34)

**Status:** research inventory only; not approved for publication or app ingestion.
**Branch:** `security-review-free-2026-12-20`
**Scope:** First ten consecutive reports in the chapter, RYS 25–34. The chapter continues beyond this batch.

## Editorial rules
- Riyad numbering remains separate from Bukhari and Muslim numbering.
- Individual collection numbers are included only where a matching source entry was checked.
- Where a report is attributed by Riyad to a collection but its exact individual number was not verified in this pass, the collection name is retained without inventing a number.
- Long narrative reports are catalogued by subject and should not be shortened into notifications.
- Similar subject matter is not proof of duplicate wording. Repeated reports inside Riyad itself are flagged for a separate duplicate/variant review.

## Inventory

| Riyad ID | Narrator | Content identifier (summary, not a quoted matn) | Riyad attribution | Individual source references checked | Editorial note |
|---|---|---|---|---|---|
| RYS-0025 | Abu Malik al-Harith ibn Asim al-Ash'ari | A comprehensive report connecting purification, remembrance, prayer, charity, patience, the Quran, and a person's daily choices. | Muslim | Muslim 223 (reference numbering commonly displayed as 223) | Long, multi-theme report; do not extract only the patience phrase without preserving the surrounding structure. |
| RYS-0026 | Abu Sa'id al-Khudri | The Ansar ask the Prophet for help; he explains self-restraint, self-sufficiency, and patience as gifts. | Al-Bukhari and Muslim | Bukhari 1469; Muslim 1053a | Keep both collection references. Exact wording varies slightly across routes. |
| RYS-0027 | Suhaib ibn Sinan | The believer's response to ease is gratitude and to hardship is patience. | Muslim | Muslim 2999 | Strong candidate for a concise educational card, but retain the complete Arabic wording and source context. |
| RYS-0028 | Anas ibn Malik | Report concerning Fatimah's words during the Prophet's final illness and after his death. | Al-Bukhari | Exact Bukhari number not recorded in this pass | Historical and emotionally significant context; keep full narrative and avoid turning a fragment into a standalone slogan. |
| RYS-0029 | Usamah ibn Zayd | The Prophet's response to news of his daughter's gravely ill child, expressing patience, hope for reward, and mercy. | Al-Bukhari and Muslim | Exact individual numbers not recorded in this pass | Compassion and grief are central to the report; do not present patience as absence of emotion. |
| RYS-0030 | Suhaib | The extended account of the boy, the monk, the king, and the People of the Ditch. | Muslim | Muslim 3005 | Very long narrative; sensitive historical violence is present in the source. Not suitable for a short push notification; any educational use needs careful age-appropriate context and full editorial review. |
| RYS-0031 | Anas ibn Malik | The report concluding that patience is shown at the first shock of calamity. | Al-Bukhari and Muslim | Bukhari 1283; Muslim 926b (with a shorter related wording at 926a) | Distinguish the full incident route (926b) from the short maxim route (926a). |
| RYS-0032 | Abu Hurairah | A divine hadith concerning patience when a believer loses a beloved person and hoping for Allah's reward. | Al-Bukhari | Bukhari 6424 | Riyad repeats this report elsewhere as RYS-0923. Link as a probable same report/wording family; do not count it twice in a deduplicated library. |
| RYS-0033 | Aishah | The report about plague, remaining in one's town with patience and seeking reward, and the reward mentioned in the narration. | Al-Bukhari | Bukhari 3474 | Preserve its historical and legal context; do not turn it into public-health advice or a general instruction to remain in danger. |
| RYS-0034 | Anas ibn Malik | A divine hadith about the loss of a person's two beloved things, explained in the source as the eyes, and the promised compensation. | Al-Bukhari | Bukhari 5653 | Sensitive to readers with disabilities; use respectful language and do not imply that disability is a lesser life or that a person's worth depends on a promised reward. |

## Source links checked

### Riyad as-Salihin
- RYS 25: https://sunnah.com/riyadussalihin/introduction/25
- RYS 26–27 and chapter sequence: https://sunnah.com/riyadussalihin/introduction
- RYS 28: https://sunnah.com/riyadussalihin/introduction/28
- RYS 29: https://staging.sunnah.com/riyadussalihin%3A29
- RYS 30: https://sunnah.com/riyadussalihin/introduction/30
- RYS 31: https://sunnah.com/riyadussalihin/introduction/31
- RYS 32: https://staging.sunnah.com/riyadussalihin%3A32
- RYS 33: https://sunnah.com/riyadussalihin%3A33
- RYS 34: https://sunnah.com/riyadussalihin/introduction/34

### Sahih al-Bukhari
- RYS 26: https://sunnah.com/bukhari:1469
- RYS 31: https://sunnah.com/bukhari:1283
- RYS 32: https://sunnah.com/bukhari:6424
- RYS 33: https://sunnah.com/bukhari:3474
- RYS 34: https://sunnah.com/bukhari:5653

### Sahih Muslim
- RYS 25: https://sunnah.com/muslim:223
- RYS 26: https://sunnah.com/muslim:1053a
- RYS 27: https://sunnah.com/muslim:2999
- RYS 30: https://sunnah.com/muslim:3005
- RYS 31: https://sunnah.com/muslim:926b

## Open verification items
1. Confirm the exact individual Bukhari/Muslim numbering for RYS 28 and RYS 29 against the selected edition before final data ingestion.
2. Confirm whether the chosen reference edition's Arabic text for RYS 25 uses the variant particle/wording shown in the source, and preserve that variant exactly.
3. Verify the duplicate relationship between RYS 32 and RYS 923 at full Arabic-text and chain level.
4. Check the full chain/wording variants for RYS 31 (Muslim 926a and 926b) before deciding whether they are two linked versions or separate content records.
5. Complete a chapter-wide duplicate scan after the full باب الصبر inventory is catalogued.
6. Qualified hadith-editor review remains required before publication.

## Explicitly not done
- No app code, database, notifications, authentication, or production settings changed.
- No hadith content imported into the app or production database.
- No pull request merged, no release published, and no paid service or branch created.
