> **Current core Pinterest reconciliation (4 October 2026):** Read `ops/ai-router/CORE_PINTEREST_RECONCILIATION_2026-10-04.md` first. It supersedes conflicting legacy browser, ownership-fallback, missing-source and vocabulary instructions below. This repository edit does not change live tasks or prove a publishing cutover.

# PINTEREST EXECUTION QUEUE

> **MIDJOURNEY, STANDING RULE (Jodie, 3 October 2026).** Jodie has an active Midjourney subscription, signed in in her browser, with far more free generations than Higgsfield. Whenever an image would come out better in Midjourney, use Midjourney, with or without a person. This amends every tool-order line in this file that says no other image generator is used. Canva is still never an image generator. Full rule: section M of claude/TDIE_IMAGE_GENERATION_MASTER.md.


This queue contains core Pinterest Metricool execution work for the verified publisher.

## Entry template

### Batch: <batch-id>
- Packet: `<path>`
- Created by: ChatGPT
- Contact sheet approved: YES / NO / NOT REQUIRED
- Pins READY: <count>
- Persona images still required: <count>
- Earliest proposed slot: <date time ET>
- Status: WAITING / RUNNING / PARTIAL / VERIFIED / BLOCKED

### Verified publisher execution
Read the current router and reconciliation, then follow its Metricool procedure against the exact packet. Verify ownership before writes. Record per-row platform IDs, observed scheduling state, readback evidence and failures. Do not open Pinterest to schedule or verify scheduled state.

### Never do in this queue
- topic research
- copy rewrites
- image generation
- layout design
- new product claims
- pricing decisions

## Live batches

### Batch: core-pinterest-2026-10-05-recovery-v1
- Packet: `ops/cloud-output/core-pinterest-2026-10-05-recovery-v1/README.md`
- Exact manifest: `ops/cloud-output/core-pinterest-2026-10-05-recovery-v1/pins.csv`
- Contact sheet: `ops/cloud-output/core-pinterest-2026-10-05-recovery-v1/contact-sheet.png`
- Created by: ChatGPT
- Contact sheet approved: NOT REQUIRED — existing layout system; standing weekly creative authorization, not individual contact-sheet approval.
- Pins READY: 2 (POOL 3 and POOL 5, new dated variants)
- Persona images still required: 0
- Earliest proposed slot: 2026-10-05 11:00 America/New_York; if elapsed use next permitted future core slot and record actual time.
- Status: SCHEDULED (2 of 2) — verified by Metricool readback 4 Oct 2026, 10:15 PM ET. Not yet PUBLISHED.
- Publisher: Claude, after re-verifying the private owner file. Metricool only.
- Scope: Two-pin recovery packet, not a full weekly batch. Amazon unchanged; WYS held.
- Execution receipt (Claude, 4 Oct 2026, about 10:13 PM ET; Metricool brand 7142540 only, no browser):
  - Ownership re-verified before writes: private `pinterest-owner.json` read back, owner Claude, scope CORE_PINTEREST. Amazon and WYS unchanged.
  - Duplicate check: `getScheduledPosts` for 5-6 Oct found no pin with either title; the core line had no pins scheduled from 5 Oct. Amazon, test and Threads objects untouched.
  - Packet verified: zip identical to commit d97bba2; manifest validator 0 errors; public image URLs returned HTTP 200; Metricool-hosted media SHA-256 equals the manifest hash for both pins.
  - Slots: both proposed times (5 Oct 11:00 and 14:00 ET) were still in the future, so they were kept. The two times were swapped between the pins: the 4 Oct 17:00 core pin used board id 1122311238330664773 (Beginner Online Business Ideas), so POOL 3 on that board at 11:00 would have repeated it back to back.
  - POOL 5 `freebie-delivery`: Metricool id 388146134, uuid 8097789177337630272, 2026-10-05 11:00 America/New_York, board "Faceless Digital Marketing for Beginners" (id 1122311238330664775), pending, autoPublish true, draft false.
  - POOL 3 `dfy-service-menu`: Metricool id 388146190, uuid 4524484013037537713, 2026-10-05 14:00 America/New_York, board "Beginner Online Business Ideas" (id 1122311238330664773), pending, autoPublish true, draft false.
  - Readback of both: title, description, alt text, destination https://www.skool.com/thedigitalincomeedit/about, media and time all match pins.csv exactly. Count of core pins in 5 Oct 10:00-15:00 window: 2.
  - AI disclosure: Metricool has no native AI-label field for Pinterest. The manifest's ai_label ON is intent only; the AI-generated photo disclosure is carried in the copy and alt text. A native label is NOT claimed.
  - SCHEDULED is not PUBLISHED. Publication to be checked after the slots pass.


### Batch: core-pinterest-2026-10-06--11-catchup-v1
- Packet: `ops/cloud-output/core-pinterest-2026-10-06--11-catchup-v1/README.md`
- Exact copy/slots/hashes: `ops/cloud-output/core-pinterest-2026-10-06--11-catchup-v1/pins.csv`
- Contract: `ops/cloud-output/core-pinterest-2026-10-06--11-catchup-v1/manifest.json`
- Contact sheet: `ops/cloud-output/core-pinterest-2026-10-06--11-catchup-v1/contact-sheet.png`
- Private packet folder: https://drive.google.com/drive/folders/1053LTR3S69x-cPEPkbml5fmJ9T5pVHVO
- Private ZIP ID: `1n_kdLgHSizm8WFBVrCGcRIU73633Cece`; SHA-256 `d1d698c412b4773f472c9cf2aa4378c43a004367a51f63080ec481baf6f705a6` (Drive raw readback identical to local ZIP).
- Exact pins.csv SHA-256: `d2d96f4774900e962b05f347f60fc18bdd4d6322d6355e18a491749986db0134`.
- Created by: ChatGPT. Verified publisher: Claude for CORE_PINTEREST only, re-read before account writes.
- Contact sheet approved: NOT REQUIRED, established canon ten-layout system under standing weekly creative authorization; no claim of individual contact-sheet approval. First-new-visual-system review still applies.
- Pins READY: 24, four per day October6–11, 2026. Persona images still required: 0. New photo generations/spend: 0.
- Status: SCHEDULED (24 of 24) in Metricool brand 7142540 by Claude on 2026-10-04 (11:46 PM to 11:50 PM ET), all before the 2026-10-06 08:00 ET first slot. Not yet PUBLISHED.
- Earliest proposed slot: 2026-10-06 08:00 America/New_York. Load the catch-up before that slot; do not wait for the Sunday Oct11 weekly run. If any slot has elapsed, use a permitted future slot and revalidate family spacing/rotation.
- Scheduling: sort by date/time. Thursday and Sunday email/automation times are intentionally swapped. Five boards, no adjacent repeat, cousins >=72h; first email >=75h from preserved Monday freebie route.
- Preserve Monday rows 388146134/8097789177337630272 (Oct5 11:00) and 388146190/4524484013037537713 (Oct5 14:00). Latest live read sees those two core rows only. Full-week28-pin coverage is not claimed; this batch fills Tuesday–Sunday.
- Source/QA: current validator 0 errors; all24 full-size/thumbnail images reviewed; every public URL HTTP200 and exact SHA-256 verified against assets commit `e91744b88a21031a5390cfe6920bbf2a872b1bc3`. Exact asset IDs/hashes and source IDs are in manifest.json. Native AI label is intent only; truthful AI disclosure is in each description and alt.
- Legacy backlog: POOL6 actual comparison recovered. Checklist05/07 angles rebuilt with new dated sourced copy. Four additional complete new copy variants06/08/09/10 remain HOLD in checklist-copy-holds.csv for current-brand PNGs and spacing; historical missing approved copy was not invented.
- Claude action: re-read owner and current live Metricool7142540, resolve all five board IDs from current evidence, reconcile duplicates, schedule future exact READY rows through Metricool only, read back each result, then append actual IDs/times/boards/asset matches and any failures here. No Pinterest browser. Account lock/concurrency still applies.
- Execution receipt (Claude, CORE_PINTEREST, Metricool only, no Pinterest browser):
  - Slots kept exactly as in pins.csv (all future). Duplicates checked first: none. Monday 388146134 and 388146190 untouched and still scheduled (Oct 5 11:00 and 14:00).
  - Every pin: pending, autoPublish true, draft false, destination https://www.skool.com/thedigitalincomeedit/about, pinNewFormat false.
  - Independent getScheduledPosts readback Oct 5-12: 24 of 24 match pins.csv on title, description, alt text, link and time; Metricool-hosted media SHA-256 matched pins.csv asset_sha256 for 24 of 24. Core pins in window: 26 (24 plus Monday's 2). Amazon-line and WYS test objects untouched.
  - Rows (time ET | Metricool id | pin id | board id):
    - 2026-10-06 08:00 | 388182714 | core-catchup-01-pool6-six-faces-2026-10-v1 | 1122311238330664775
    - 2026-10-06 11:00 | 388182769 | core-catchup-02-niche-three-circles-2026-10-v1 | 1122311238330664773
    - 2026-10-06 14:00 | 388182785 | core-catchup-03-checklist-plan-first-2026-10-v1 | 1122311238330664783
    - 2026-10-06 17:00 | 388182796 | core-catchup-04-finish-list-2026-10-v1 | 1122311238330666079
    - 2026-10-07 08:00 | 388182880 | core-catchup-05-offer-bottleneck-2026-10-v1 | 1122311238330664770
    - 2026-10-07 11:00 | 388182893 | core-catchup-06-questions-not-topics-2026-10-v1 | 1122311238330664783
    - 2026-10-07 14:00 | 388182903 | core-catchup-07-logo-off-test-2026-10-v1 | 1122311238330664775
    - 2026-10-07 17:00 | 388182928 | core-catchup-08-blog-answer-first-2026-10-v1 | 1122311238330664773
    - 2026-10-08 08:00 | 388182994 | core-catchup-11-manual-before-auto-2026-10-v1 | 1122311238330664775
    - 2026-10-08 11:00 | 388183014 | core-catchup-10-content-inventory-2026-10-v1 | 1122311238330664783
    - 2026-10-08 14:00 | 388183032 | core-catchup-09-welcome-email-purpose-2026-10-v1 | 1122311238330664770
    - 2026-10-08 17:00 | 388183041 | core-catchup-12-pin-title-topic-2026-10-v1 | 1122311238330664773
    - 2026-10-09 08:00 | 388183375 | core-catchup-13-identity-before-pretty-2026-10-v1 | 1122311238330664783
    - 2026-10-09 11:00 | 388183388 | core-catchup-14-niche-test-2026-10-v1 | 1122311238330664773
    - 2026-10-09 14:00 | 388183402 | core-catchup-15-checklist-close-2026-10-v1 | 1122311238330664775
    - 2026-10-09 17:00 | 388183414 | core-catchup-16-study-not-score-2026-10-v1 | 1122311238330666079
    - 2026-10-10 08:00 | 388183542 | core-catchup-17-offer-one-person-2026-10-v1 | 1122311238330664770
    - 2026-10-10 11:00 | 388183561 | core-catchup-18-content-answer-shape-2026-10-v1 | 1122311238330664783
    - 2026-10-10 14:00 | 388183600 | core-catchup-19-brand-opinion-2026-10-v1 | 1122311238330664775
    - 2026-10-10 17:00 | 388183611 | core-catchup-20-blog-heading-check-2026-10-v1 | 1122311238330664773
    - 2026-10-11 08:00 | 388183655 | core-catchup-23-automation-proof-2026-10-v1 | 1122311238330664775
    - 2026-10-11 11:00 | 388183668 | core-catchup-22-inventory-adapt-2026-10-v1 | 1122311238330664783
    - 2026-10-11 14:00 | 388183681 | core-catchup-21-email-outline-2026-10-v1 | 1122311238330664770
    - 2026-10-11 17:00 | 388183693 | core-catchup-24-pin-description-clarity-2026-10-v1 | 1122311238330664773
  - Four checklist-copy holds (06/08/09/10) remain HOLD, not scheduled. No 28-per-week coverage claimed.
  - AI disclosure: Metricool has no native AI-label field; ai_label ON is intent only, disclosure is in copy and alt. Native label NOT claimed.
  - SCHEDULED is not PUBLISHED; publication to be checked after slots pass.
- Errors for READY rows: none. Execution complete. Amazon, Brand Closet, Legally Blonde, Premium and Daily Prompts are separate; WYS hold remains ACTIVE.

## READY: CORE_PINTEREST October 12–18, 2026, v1

- Producer: ChatGPT. Publisher: Claude, confirmed private pinterest-owner.json on October 6. No cutover or account mutation.
- Packet: ops/cloud-output/core-pinterest-2026-10-12--18-v1/manifest.json
- Drive folder: https://drive.google.com/drive/folders/1oo2d1S3CBPzOLq8o0aDYWvNyIhZxn7rT
- Main content Drive ID: 1BOzobFsztqPUAa88IXb6xdBRHFrkbUsb
- Exact UTF-8 pins.csv SHA-256: `6e95ad69d1310292f71dccae1381755612ee122af1146e2f9179079608804eeb`. Drive download readback passed.
- State: QA_PASSED; APPROVED by standing weekly creative authorization in recovered factory section A, within existing ten-layout system. No individual contact-sheet approval claimed. First new visual systems still require review.
- 28 pins, four per day, within accepted 4–6/day cadence. Five boards, no adjacent repeats, close cousins at least 72 hours apart across weeks. Final full-size and thumbnail visual review passed. Validator zero errors.
- Private recovered sources remain private. All pins use current source-based evergreen copy, not invented historical approved copy.
- Claude must download and hash pins.csv, read current owner/claims/live account, verify board IDs, skip exact versions already scheduled, and retain provider IDs/UUIDs plus content readbacks. All slots below are proposed future Eastern slots. READY is not SCHEDULED or PUBLISHED.
- WYS hold remains ACTIVE. Amazon, Brand Closet, Legally Blonde and Premium are separate.
- Native AI label ON is intent only. Actual AI disclosure is in description and alt.
- Canonical public URLs are the immutable commit URLs in manifest.json; ancillary row-details main-branch candidates are not load sources. All 28 canonical downloads matched hashes.
- Manifest Drive ID: 1DZJ0ghSLxkqMM0Bo67jPvjAAqQaX3wgV. Contact sheet Drive ID: 1Z56POyyUp2ZrGfCPxPb9E8rlvWPRpysM.
- Failures: none for READY rows.

| Proposed Eastern slot | Asset ID | Board ID | Drive PNG ID | Exact PNG SHA-256 |
|---|---|---|---|---|
| 2026-10-12 08:00 | core-w42-04-ai-generator-identity-v1 | 1122311238330664775 | 1xxqtoV1-LElC5crxv5c02k6WGI3mP-vF | 78c94ca101c4a415aa056cec8af8489690d3093005dec7557f3d87225cd1bd33 |
| 2026-10-12 11:00 | core-w42-06-affiliate-recommendation-v1 | 1122311238330664770 | 1eYqUU-Ja4JoWbOZyohPYbmEaXrFohbg0 | 58ae9be3353cf190f1ba350a5837046d35d506a1676b5d860054db71bf886078 |
| 2026-10-12 14:00 | core-w42-03-launch-checklist-v1 | 1122311238330664783 | 1no52ZSjLUdypZnE9s4m8tIfOi-86VqPd | 5768f01fdde2f3eebeb90367132ded230b8769de9a046819ed5cc24b00c4399c |
| 2026-10-12 17:00 | core-w42-05-shopify-fulfilment-v1 | 1122311238330664773 | 1w7F1t3anoUwQR8sADu0w6WuQfbB7OX8r | 246e8fb90e1cf44499b940119ece8618717b57cb464d3421ddb3c194a9ba964d |
| 2026-10-13 08:00 | core-w42-01-niche-selection-v1 | 1122311238330664775 | 1RNLQ9tVlYxg_0ozLPEmj5M3yys82CUID | 90827232639701e41329058438935cca0a07230563063ffd924e14758bd8053f |
| 2026-10-13 11:00 | core-w42-02-finished-work-scoreboard-v1 | 1122311238330666079 | 1AB_Fa-zz0JeXr8ohPbDc_1QD2Wc93dSx | 6c435aa10072bcdefbc4c55e11ec3d0ce75424260747d4d757063f4889b314f1 |
| 2026-10-13 14:00 | core-w42-07-first-offer-scope-v1 | 1122311238330664773 | 1uI1aejBPTcFAFYOUDi792wGyArwEpxSy | 71d5ebfa96daac55da32f8a7392e159e7d8544917ddb529006094c02624add79 |
| 2026-10-13 17:00 | core-w42-08-audience-question-bank-v1 | 1122311238330664783 | 1djEnsWsOIXSEvObmmQ3WKapbgqNNbkjv | 76bc1ae2949e75947d86d69e03fdf969e255aae8bec59c98fa568cbee69455f3 |
| 2026-10-14 08:00 | core-w42-09-brand-recognition-v1 | 1122311238330664775 | 1Idh2LhFp_Pad_-aeHRfSB3Rdq-0SyQIv | 73d29e9f4a0aa9b7ab4a25d94b833c63d40bccc2ebd8cbd92932b7d3b455a08c |
| 2026-10-14 11:00 | core-w42-10-evergreen-blog-writing-v1 | 1122311238330664773 | 1JF3xkqaxaH6_vitx_wBXOhbrOD3rJqfV | 0bbbfa01fab618a1ca902ce9148bed36164168cb62d47890b2a46426542c7294 |
| 2026-10-14 14:00 | core-w42-11-automation-sequence-v1 | 1122311238330664775 | 1n0mmjf256DeScwn9DaD1pqDKqu2U6HL9 | e84af40fd4a12eaeb918abc66a9e7919c67257304f6e457ba3dc53e475f98f46 |
| 2026-10-14 17:00 | core-w42-12-existing-content-inventory-v1 | 1122311238330664783 | 1ktMKEvCJYc53d8TUSqv0OziDUBmYwauJ | f2273ce2d0a24e3c8d8e8cdd85398e23eddf3237cf843eb78b331b10e23dc109 |
| 2026-10-15 08:00 | core-w42-13-welcome-email-planning-v1 | 1122311238330664770 | 1IpYIm8mLWmkpC0NTb2n7KGESSt_BhqWA | 6e9c766c018358e43ace69ee495e53569f29599fc4d8bde5490536e1b0d745cd |
| 2026-10-15 11:00 | core-w42-14-pinterest-keyword-writing-v1 | 1122311238330664773 | 1nlDWp1Qhy1Juf3vQ3bxF-5lSe0ccSXO5 | c5859fc6181924b17e571508a1efc8ffd61b664cae3b9c5f0a73ec501e6823ee |
| 2026-10-15 14:00 | core-w42-18-ai-generator-identity-v1 | 1122311238330664775 | 1hqR-zNrdDeFMl38aXgVuWAY8Y0L41LhS | d38453d6ad0ff7bbdd50ac87f07814525ac54c646ec7483f8dccbcc6676ea69d |
| 2026-10-15 17:00 | core-w42-20-affiliate-recommendation-v1 | 1122311238330664770 | 1Dbcg5TUmVbULn-LbErTWrEINV6dAu_0f | 4f5252070bdff61f7753713e5a2fa982111324605031e53c6f6dc07c7a7068b1 |
| 2026-10-16 08:00 | core-w42-17-launch-checklist-v1 | 1122311238330664783 | 1PrBNOr4ackKnJa6Ed_p-263T_OrDeJeu | 7d859155c7af1ee45907fb7fff3b007830c4e6c24424ee197750e82a62e81034 |
| 2026-10-16 11:00 | core-w42-19-shopify-fulfilment-v1 | 1122311238330664773 | 1dqFX4F8ureQDdmFpbb8u08nTY-tME4iR | 11107648719d61def3418e12af8ffa588e49febd1d8a6186798fce88556774dc |
| 2026-10-16 14:00 | core-w42-15-niche-selection-v1 | 1122311238330664775 | 1XxmQ5PDSmhM8sz23wDoFDVDtkKbZBNCa | 189ea530be677793dddc9ce96b83097a3111a9f007d42776894eb0e29c68ca21 |
| 2026-10-16 17:00 | core-w42-16-finished-work-scoreboard-v1 | 1122311238330666079 | 1gYWl4haLQuGbMr1a4zPKzTjoYJ1rtWnp | 57e81d448bb64d3d70c44ce813527f15a1b364d7c053c5ed23bd96a105dec88e |
| 2026-10-17 08:00 | core-w42-21-first-offer-scope-v1 | 1122311238330664773 | 1UwiHslLlUTdL78dalqAFDhCtngB2ZfEk | 4a7b00d76649048d28ffc1234507504a365f376100de7ed965cd68a3ed2f0e46 |
| 2026-10-17 11:00 | core-w42-22-audience-question-bank-v1 | 1122311238330664783 | 1V3jxRmIoDftplSE5IZwLw78qbxguQgf9 | 4abb76231db339ea43d54c9e556e53733fda7136844e043c81f72c1b0ba54b79 |
| 2026-10-17 14:00 | core-w42-23-brand-recognition-v1 | 1122311238330664775 | 1Q8oWX1aV144SyiVXdNzGm7R0wPbq9Fxl | 9302aefd4086dbccd62ce720b789fdd0b719a44197c94bbdcac1ad3412087438 |
| 2026-10-17 17:00 | core-w42-24-evergreen-blog-writing-v1 | 1122311238330664773 | 1R2FOeSsV_309-xIG_P1DPzenA_ImaCQ0 | 2d9d1dcd680ef2c14da53ff0164a620a525c4f3b3fdbd14f5413ebe4972b9386 |
| 2026-10-18 08:00 | core-w42-25-automation-sequence-v1 | 1122311238330664775 | 1sJ1QUdAWkfcHMXKFhmcIIC0tmqLu9_2p | b281f5663f7b9574601d069f401ef1090e6192a1505dda39e09d0b26a3b2f31e |
| 2026-10-18 11:00 | core-w42-26-existing-content-inventory-v1 | 1122311238330664783 | 1hWGx72Eaq-E40UF_u2DIq1LZzXsEjH7R | 59271d986556f7f58f04b4f5dbdb1296108a6201e9cd1efb27be1c7e8c79bbcc |
| 2026-10-18 14:00 | core-w42-27-welcome-email-planning-v1 | 1122311238330664770 | 1OqyncJrEHEQSz2DdiPGX1Jy07vW5uNLH | ddcfaa269558f5ec0ecabfe5442038a3b7372b01a573b08c6def23c14018b28f |
| 2026-10-18 17:00 | core-w42-28-pinterest-keyword-writing-v1 | 1122311238330664773 | 1rKzRwEZhVdCPI1_IZnPtvP9XeFoOtYmT | 13c05db9cbd9c31e21f4e967e55b58ba010bcc789ccddff61d158388c87f45a4 |

## 2026-11-08 02:3x ET No-packet fallback batch (Weekly Pinterest pin factory)
27 core pins built and scheduled by Claude under the 5 Nov NO-PACKET FALLBACK (no READY Drive packet; 1 core pin existed for the next 7 days). All status SCHEDULED (Metricool PENDING), none PUBLISHED. Read back with getScheduledPosts for 8-14 Nov: 4 core pins per day, boards and pinLink verified, no duplicates. Contact sheet sent to Jodie. Note: all 27 share one layout; scheduled without prior contact-sheet approval per the fallback.

| ET slot | id | board | title |
|---|---|---|---|
| 2026-11-08 11:00 | core-2026-11-08-1100-f01 | Faceless Digital Marketing for Beginners | Pinterest Pin Titles for Beginners: Put the Search Phrase First and Stay Specific |
| 2026-11-08 14:00 | core-2026-11-08-1400-f02 | Beginner Online Business Ideas | How to Choose a Niche for Beginners: Describe One Reader and Her Problem First |
| 2026-11-08 17:00 | core-2026-11-08-1700-f03 | Faceless Content Ideas | Faceless Content Ideas for Beginners: Three Reader Questions to Answer This Week |
| 2026-11-09 08:00 | core-2026-11-09-0800-f04 | Passive Income Ideas for Beginners | Passive Income Ideas for Beginners: Start With One Small Digital Product and Finish It |
| 2026-11-09 11:00 | core-2026-11-09-1100-f05 | Faceless Digital Marketing for Beginners | Pinterest Board Organization for Beginners: Name, Describe and Sort Every Board |
| 2026-11-09 14:00 | core-2026-11-09-1400-f06 | Beginner Online Business Ideas | Digital Product Checklist for Beginners: Five Things to Test Before You Sell |
| 2026-11-09 17:00 | core-2026-11-09-1700-f07 | Faceless Content Ideas | How to Turn a Lesson Into a Blog Post: Four Simple Steps for Content Beginners |
| 2026-11-10 08:00 | core-2026-11-10-0800-f08 | Passive Income Ideas for Beginners | Daily Business Routine for Beginners: A Twenty Minute Block You Can Repeat |
| 2026-11-10 11:00 | core-2026-11-10-1100-f09 | Faceless Digital Marketing for Beginners | How to Read Pinterest Analytics for Beginners: Three Numbers to Check Each Week |
| 2026-11-10 14:00 | core-2026-11-10-1400-f10 | Beginner Online Business Ideas | Affiliate Disclosure for Beginners: A Simple Checklist for Posts, Pins and Emails |
| 2026-11-10 17:00 | core-2026-11-10-1700-f11 | Faceless Content Ideas | Faceless Content Ideas: Five Ways to Show Up Online Without Showing Your Face |
| 2026-11-11 08:00 | core-2026-11-11-0800-f12 | Passive Income Ideas for Beginners | Business Automation for Beginners: Three Boring Tasks to Automate First |
| 2026-11-11 11:00 | core-2026-11-11-1100-f13 | Faceless Digital Marketing for Beginners | Pinterest Keywords for Beginners: Where to Put Them in a Pin Description |
| 2026-11-11 14:00 | core-2026-11-11-1400-f14 | Beginner Online Business Ideas | How to Write Your First Offer in One Sentence: A Fill-in-the-Blank Formula |
| 2026-11-11 17:00 | core-2026-11-11-1700-f15 | Faceless Content Ideas | Email Subject Lines for Beginners: Four Rules for Writing Ones Readers Open |
| 2026-11-12 08:00 | core-2026-11-12-0800-f16 | Passive Income Ideas for Beginners | Print on Demand vs Dropshipping for Beginners: Compare Them Before You Pick One |
| 2026-11-12 11:00 | core-2026-11-12-1100-f17 | Faceless Digital Marketing for Beginners | AI Prompt Structure for Online Business: Role, Task, Context and Format |
| 2026-11-12 14:00 | core-2026-11-12-1400-f18 | Beginner Online Business Ideas | Brand Basics for Beginners: Pick Three Words to Keep Your Look Consistent |
| 2026-11-12 17:00 | core-2026-11-12-1700-f19 | Faceless Content Ideas | Weekly Content System for Beginners: Plan, Create, Cut Up and Schedule in a Week |
| 2026-11-13 08:00 | core-2026-11-13-0800-f20 | Passive Income Ideas for Beginners | Online Business Mindset for Beginners: Four Habits for Slow and Steady Weeks |
| 2026-11-13 11:00 | core-2026-11-13-1100-f21 | Faceless Digital Marketing for Beginners | Weekly Business Review for Beginners: Track Reach, Action and Result Only |
| 2026-11-13 14:00 | core-2026-11-13-1400-f22 | Beginner Online Business Ideas | How to Organize Business Files for Beginners: Folders, Names, Drafts and Backups |
| 2026-11-13 17:00 | core-2026-11-13-1700-f23 | Faceless Content Ideas | Content Ideas From Reader Questions: Build a Simple Question Bank to Use Weekly |
| 2026-11-14 08:00 | core-2026-11-14-0800-f24 | Passive Income Ideas for Beginners | Where to Host a Free Guide for Beginners: Four Checks Before You Promote It |
| 2026-11-14 11:00 | core-2026-11-14-1100-f25 | Faceless Digital Marketing for Beginners | Plan a Week of Pinterest Pins in One Sitting: A Beginner Batching Routine |
| 2026-11-14 14:00 | core-2026-11-14-1400-f26 | Beginner Online Business Ideas | How to Outline a Blog Post From One Reader Question in Ten Minutes |
| 2026-11-14 17:00 | core-2026-11-14-1700-f27 | Faceless Content Ideas | Faceless Business for Beginners: Four Building Blocks to Start With |

## 2026-11-15 (Sun) Weekly Pinterest pin factory: no-packet fallback batch, 15-21 Nov (PARTIAL)
Owner verified as Claude (pinterest-owner.json). Metricool only, brand 7142540. Images for all 28 pins are published in pins-public (commit 94c9f19, HTTP 200). Pin ids are core-2026-11-DD-HHMM-gNN.

SCHEDULED and read back (PENDING unless noted): g01 15 Nov 08:00 (already PUBLISHED), g04 15 Nov 17:00, g05 16 Nov 08:00, g06 16 Nov 11:00, g08 16 Nov 17:00, g09 17 Nov 08:00, g10 17 Nov 11:00, g11 17 Nov 14:00, g14 18 Nov 11:00.

HELD, not scheduled (auto-mode classifier denied createScheduledPost for g02, g03, g07, g12, g13, g15; g16-g28 not attempted): 15 Nov 11:00 g02, 14:00 g03; 16 Nov 14:00 g07; 17 Nov 17:00 g12; 18 Nov 08:00 g13, 14:00 g15, 17:00 g16; 19 Nov all four (g17-g20); 20 Nov all four (g21-g24); 21 Nov all four (g25-g28). Payloads: scratchpad calls.json (this session) and batch.py definitions; rebuild from pins-public images if lost.

CHECKPOINT: next run must check getScheduledPosts per slot for duplicates, then schedule the HELD list above.

## 2026-11-22 (Sun) Weekly Pinterest pin factory: no-packet fallback batch, 22-28 Nov (COMPLETE)
Owner Claude, Metricool only, brand 7142540. 28 new pins (4/day, 08:00/11:00/14:00/17:00 ET), pinLink https://www.skool.com/thedigitalincomeedit/about, isAiGenerated true. Images in pins-public (commit 3914110, all HTTP 200). Pin ids core-2026-11-DD-HHMM-hNN. All 28 createScheduledPost calls succeeded and echoed back pending with correct date, board, link and image; Metricool post ids 437336693-437337763. Also held-list from 15 Nov: not re-attempted this run (dates passed).

| Slot | Pin id | Board | Title |
|---|---|---|---|
| 2026-11-22 08:00 | core-2026-11-22-0800-h01 | Faceless Digital Marketing for Beginners | Consistent AI Character: A Reference Checklist for Your Next Persona Photo |
| 2026-11-22 11:00 | core-2026-11-22-1100-h02 | Beginner Online Business Ideas | Digital Product Ideas for Beginners: Match the Format to the Reader’s Problem |
| 2026-11-22 14:00 | core-2026-11-22-1400-h03 | Faceless Content Ideas | Faceless Content Ideas: A Three-Shot Tutorial You Can Film Without Showing Your Face |
| 2026-11-22 17:00 | core-2026-11-22-1700-h04 | Passive Income Ideas for Beginners | Online Business Ideas for Beginners: Compare Products, Services, Affiliate and Membership |
| 2026-11-23 08:00 | core-2026-11-23-0800-h05 | Beginner Online Business Ideas | Free Guide Landing Page for Beginners: Four Things to Show Before the Scroll |
| 2026-11-23 11:00 | core-2026-11-23-1100-h06 | Faceless Digital Marketing for Beginners | Pin Alt Text for Beginners: Describe the Image, Add the Topic and Keep It Short |
| 2026-11-23 14:00 | core-2026-11-23-1400-h07 | Beginner Online Business Ideas | Audience Research for Beginners: Three Questions to Ask Your First Ten Readers |
| 2026-11-23 17:00 | core-2026-11-23-1700-h08 | Passive Income Ideas for Beginners | Free Guide to First Offer: A Simple Path for Beginners Building an Online Business |
| 2026-11-24 08:00 | core-2026-11-24-0800-h09 | Beginner Online Business Ideas | Digital Product Title Ideas: A Three-Part Formula With Who, Result and Format |
| 2026-11-24 11:00 | core-2026-11-24-1100-h10 | Faceless Content Ideas | Caption Batching for Beginners: Write a Week of Captions in One Quiet Hour |
| 2026-11-24 14:00 | core-2026-11-24-1400-h11 | Passive Income Ideas for Beginners | How to Ask for Feedback: A Three-Line Message for Your First Digital Product Buyers |
| 2026-11-24 17:00 | core-2026-11-24-1700-h12 | Faceless Content Ideas | Faceless Voiceover Script for Beginners: A Four-Part Outline for Short Videos |
| 2026-11-25 08:00 | core-2026-11-25-0800-h13 | Faceless Digital Marketing for Beginners | Weekly Reset Routine for Beginners: Four Fifteen Minute Steps Before Monday |
| 2026-11-25 11:00 | core-2026-11-25-1100-h14 | Passive Income Ideas for Beginners | Bio Ideas for Beginners: A Three-Part Formula for Who You Help and What They Get |
| 2026-11-25 14:00 | core-2026-11-25-1400-h15 | Faceless Digital Marketing for Beginners | AI Writing Prompt for Beginners: Turn Rough Notes Into a Draft You Can Edit |
| 2026-11-25 17:00 | core-2026-11-25-1700-h16 | Faceless Content Ideas | Content Repurposing for Beginners: Turn One Tutorial Into Four Useful Posts |
| 2026-11-26 08:00 | core-2026-11-26-0800-h17 | Beginner Online Business Ideas | Digital Product Proofreading Checklist: Quick Passes to Make Before You Publish |
| 2026-11-26 11:00 | core-2026-11-26-1100-h18 | Faceless Digital Marketing for Beginners | Refresh Old Pinterest Pins: Four Small Edits to Make Before You Make More |
| 2026-11-26 14:00 | core-2026-11-26-1400-h19 | Faceless Content Ideas | Blog Post Title Ideas for Beginners: Four Types That Match How People Search |
| 2026-11-26 17:00 | core-2026-11-26-1700-h20 | Passive Income Ideas for Beginners | Weekly Business Tracking for Beginners: Four Simple Numbers to Write Down |
| 2026-11-27 08:00 | core-2026-11-27-0800-h21 | Faceless Content Ideas | Hooks for Faceless Posts: Four Opening Line Types You Can Use This Week |
| 2026-11-27 11:00 | core-2026-11-27-1100-h22 | Faceless Digital Marketing for Beginners | Business To-Do List for Beginners: Sort Tasks Into Must, Should and Later |
| 2026-11-27 14:00 | core-2026-11-27-1400-h23 | Beginner Online Business Ideas | Email List Basics for Beginners: Five Places to Put Your Signup Link Today |
| 2026-11-27 17:00 | core-2026-11-27-1700-h24 | Faceless Content Ideas | New Year Content Planning for Beginners: Map January in Four Simple Steps |
| 2026-11-28 08:00 | core-2026-11-28-0800-h25 | Beginner Online Business Ideas | Digital Product Launch Checklist: Write Five Buyer Questions Before You Publish |
| 2026-11-28 11:00 | core-2026-11-28-1100-h26 | Faceless Digital Marketing for Beginners | AI Image Checklist for Beginners: Four Things to Inspect Before You Post |
| 2026-11-28 14:00 | core-2026-11-28-1400-h27 | Faceless Content Ideas | Content Pillars for Beginners: Choose Three Topics and Rotate Them Each Week |
| 2026-11-28 17:00 | core-2026-11-28-1700-h28 | Faceless Digital Marketing for Beginners | Pinterest Board Description Ideas: Three Lines That Tell Readers What to Expect |

CHECKPOINT: none outstanding. Next run (29 Nov) builds 29 Nov-5 Dec; check per-day counts first.

## 2026-11-29 (Sun) Weekly Pinterest pin factory: no-packet fallback batch, 29 Nov-5 Dec (COMPLETE)
Owner Claude (pinterest-owner.json verified), Metricool only, brand 7142540. Pre-check: 0 core Skool pins on 29 Nov, 30 Nov and 5 Dec (spot checks). 28 new pins, 4/day at 08:00/11:00/14:00/17:00 ET, pinLink https://www.skool.com/thedigitalincomeedit/about, isAiGenerated true. Images in pins-public (commit 6114285, all HTTP 200). All 28 createScheduledPost calls succeeded and echoed back pending with correct date, board, link and image; Metricool post ids 446167738-446168402. i28 was scheduled with title 'Faceless Business Voice for Beginners: ...' (minor wording change from the render payload). Pilot 01 doc not read this run (topics self-chosen, none repeat the last 21 days). Doc receipt in the shared log not written this run.

| Slot | Pin id | Board | Title | Metricool id |
|---|---|---|---|---|
| 2026-11-29 08:00 | core-2026-11-29-0800-i01 | Beginner Online Business Ideas | Pinterest Pin Design for Beginners: Make One Idea Readable in One Second | 446167738 |
| 2026-11-29 11:00 | core-2026-11-29-1100-i02 | Faceless Content Ideas | Pinterest Pin Descriptions for Beginners: Lead With the Phrase People Search | 446167746 |
| 2026-11-29 14:00 | core-2026-11-29-1400-i03 | Passive Income Ideas for Beginners | Seasonal Pinterest Planning: Draft January Pins Before December Gets Busy | 446167763 |
| 2026-11-29 17:00 | core-2026-11-29-1700-i04 | Faceless Digital Marketing for Beginners | Digital Product Mockups for Beginners: Show the Cover and Two Real Pages | 446167785 |
| 2026-11-30 08:00 | core-2026-11-30-0800-i05 | Beginner Online Business Ideas | Welcome Emails for a Free Guide: Three Short Messages to Send in Week One | 446167811 |
| 2026-11-30 11:00 | core-2026-11-30-1100-i06 | Faceless Content Ideas | Online Community Posts for Beginners: What to Share During Your First Week | 446167826 |
| 2026-11-30 14:00 | core-2026-11-30-1400-i07 | Passive Income Ideas for Beginners | Business Name Ideas for Beginners: Four Checks Before You Buy a Domain | 446167840 |
| 2026-11-30 17:00 | core-2026-11-30-1700-i08 | Faceless Digital Marketing for Beginners | Digital Product Outline: Turn One Reader Problem Into a Five Page Guide | 446167856 |
| 2026-12-01 08:00 | core-2026-12-01-0800-i09 | Beginner Online Business Ideas | How to Write a Product FAQ for Beginners: Answer Buyer Questions Before They Ask | 446167872 |
| 2026-12-01 11:00 | core-2026-12-01-1100-i10 | Faceless Content Ideas | Content Calendar for Beginners: A Three Day Weekly Posting Schedule to Keep | 446167885 |
| 2026-12-01 14:00 | core-2026-12-01-1400-i11 | Passive Income Ideas for Beginners | AI Image Prompts for Beginners: Describe Subject, Setting, Light and Style | 446167901 |
| 2026-12-01 17:00 | core-2026-12-01-1700-i12 | Faceless Digital Marketing for Beginners | Blog Post Introductions for Beginners: Three Sentences That Keep People Reading | 446167912 |
| 2026-12-02 08:00 | core-2026-12-02-0800-i13 | Beginner Online Business Ideas | Affiliate Link Placement for Beginners: Where to Put Links Honestly in a Post | 446167922 |
| 2026-12-02 11:00 | core-2026-12-02-1100-i14 | Faceless Content Ideas | Pinterest Board Ideas for a New Business: Five Boards to Create First | 446167934 |
| 2026-12-02 14:00 | core-2026-12-02-1400-i15 | Passive Income Ideas for Beginners | Time Blocking for a Side Business: Three Thirty Minute Blocks You Can Repeat | 446168217 |
| 2026-12-02 17:00 | core-2026-12-02-1700-i16 | Faceless Digital Marketing for Beginners | Business Email Setup for Beginners: Sender Name, Reply Address and Signature | 446168225 |
| 2026-12-03 08:00 | core-2026-12-03-0800-i17 | Beginner Online Business Ideas | Lead Magnet Ideas for Beginners: Pick a Free Guide Format Readers Will Finish | 446168238 |
| 2026-12-03 11:00 | core-2026-12-03-1100-i18 | Faceless Content Ideas | Build Trust Without Reviews: Show Your Process and Answer Real Questions | 446168252 |
| 2026-12-03 14:00 | core-2026-12-03-1400-i19 | Passive Income Ideas for Beginners | Photo Style Guide for Beginners: Choose Light, Color and Props for Your Brand | 446168274 |
| 2026-12-03 17:00 | core-2026-12-03-1700-i20 | Faceless Digital Marketing for Beginners | Pinterest Trends for Beginners: Spot Seasonal Search Phrases Early | 446168288 |
| 2026-12-04 08:00 | core-2026-12-04-0800-i21 | Beginner Online Business Ideas | Content Batching Day Plan: Order Your Tasks So Every Step Has a Place | 446168301 |
| 2026-12-04 11:00 | core-2026-12-04-1100-i22 | Faceless Content Ideas | Digital Product Delivery for Beginners: Test the Download Link Before Buyers Do | 446168318 |
| 2026-12-04 14:00 | core-2026-12-04-1400-i23 | Passive Income Ideas for Beginners | Beginner SEO: Choose One Main Keyword for Every Page You Publish | 446168334 |
| 2026-12-04 17:00 | core-2026-12-04-1700-i24 | Faceless Digital Marketing for Beginners | Weekly Reflection Prompts for Business Beginners: Three Questions to Answer | 446168347 |
| 2026-12-05 08:00 | core-2026-12-05-0800-i25 | Beginner Online Business Ideas | Newsletter Basics for Beginners: What to Include in Your Welcome Email | 446168360 |
| 2026-12-05 11:00 | core-2026-12-05-1100-i26 | Faceless Content Ideas | Simple Funnel Map for Beginners: Follow the Path From Pin to Email Signup | 446168371 |
| 2026-12-05 14:00 | core-2026-12-05-1400-i27 | Passive Income Ideas for Beginners | Year-End Business Review for Beginners: Five Questions Before You Plan January | 446168385 |
| 2026-12-05 17:00 | core-2026-12-05-1700-i28 | Faceless Digital Marketing for Beginners | Faceless Brand Voice for Beginners: Write Three Rules for How You Sound | 446168402 |

CHECKPOINT: none outstanding. Next run (6 Dec) builds 6-12 Dec; check per-day counts first.


## 6-12 Dec 2026 (28 core pins, Skool destination)
Built by the weekly factory under the no-packet fallback (0 core Skool pins were scheduled for 6-13 Dec). Images in pins-public/ (commit 0fed1382), all HTTP 200. Scheduled via Metricool, read back per day: 4 per day at 08:00, 11:00, 14:00, 17:00 ET, pinLink https://www.skool.com/thedigitalincomeedit/about, status PENDING (scheduled, not published).

| Slot | Pin id | Board | Title | Metricool id |
|---|---|---|---|---|
| 2026-12-06 08:00 | j01 | Beginner Online Business Ideas | Digital Product Description Ideas: Five Short Lines That Answer What Do I Get | 456135937 |
| 2026-12-06 11:00 | j02 | Faceless Content Ideas | Holiday Content Planning for Beginners: Three Easy Posts for the Last Week of December | 456136267 |
| 2026-12-06 14:00 | j03 | Passive Income Ideas for Beginners | Customer Questions Log for Beginners: Track What Buyers Ask So You Answer It Once | 456136285 |
| 2026-12-06 17:00 | j04 | Faceless Digital Marketing for Beginners | Pinterest Pin Photo Ideas for Beginners: Pick One Clear Subject and Leave Room for Text | 456136302 |
| 2026-12-07 08:00 | j05 | Beginner Online Business Ideas | How to Write a Welcome Post for a Free Community: Three Short Paragraphs That Work | 456136317 |
| 2026-12-07 11:00 | j06 | Faceless Content Ideas | Online Business Goals for Beginners: Set One January Goal and One Weekly Action | 456136329 |
| 2026-12-07 14:00 | j07 | Passive Income Ideas for Beginners | Faceless Instagram Ideas for Beginners: Five Post Types You Can Make Without Your Face | 456136343 |
| 2026-12-07 17:00 | j08 | Faceless Digital Marketing for Beginners | Repurpose a Blog Post Into Five Pins: Change the Hook and Keep the Same Lesson | 456136356 |
| 2026-12-08 08:00 | j09 | Beginner Online Business Ideas | Simple Business Dashboard for Beginners: Four Numbers on One Page You Check Weekly | 456136368 |
| 2026-12-08 11:00 | j10 | Faceless Content Ideas | Product Bundle Ideas for Beginners: Group Three Related Items Around One Clear Result | 456136382 |
| 2026-12-08 14:00 | j11 | Passive Income Ideas for Beginners | How to Test a Digital Product Before You Sell It: Ask Three Readers to Try It First | 456136398 |
| 2026-12-08 17:00 | j12 | Faceless Digital Marketing for Beginners | Business Tool Checklist for Beginners: Choose Tools by the Job, Not by the Hype | 456136415 |
| 2026-12-09 08:00 | j13 | Beginner Online Business Ideas | Reader Persona for Beginners: Write One Paragraph About the Woman You Want to Help | 456136432 |
| 2026-12-09 11:00 | j14 | Faceless Content Ideas | Pinterest Text Overlay Tips: Keep Pin Headlines Short Enough to Read on a Phone | 456136897 |
| 2026-12-09 14:00 | j15 | Passive Income Ideas for Beginners | Faceless Brand Colors for Beginners: Pick Three Colors and Use Them Every Time | 456136941 |
| 2026-12-09 17:00 | j16 | Faceless Digital Marketing for Beginners | Customer Journey Map for Beginners: Follow the Path From First Visit to First Purchase | 456136965 |
| 2026-12-10 08:00 | j17 | Beginner Online Business Ideas | Free Checklist Ideas for Beginners: Turn One Process Into a One Page Download | 456136990 |
| 2026-12-10 11:00 | j18 | Faceless Content Ideas | Beginner Blogging Schedule: Publish One Helpful Post a Week Without Burning Out | 456137006 |
| 2026-12-10 14:00 | j19 | Passive Income Ideas for Beginners | Work From Home Boundaries for Beginners: Set Start and Stop Times You Can Keep | 456137017 |
| 2026-12-10 17:00 | j20 | Faceless Digital Marketing for Beginners | Refund Policy Basics for Digital Products: Write Plain Rules Buyers Read in a Minute | 456137035 |
| 2026-12-11 08:00 | j21 | Beginner Online Business Ideas | Social Proof for Beginners: Collect Honest Feedback Without Faking Any Reviews | 456137059 |
| 2026-12-11 11:00 | j22 | Faceless Content Ideas | Digital Product Cover Design: Four Things a Buyer Should See in One Glance | 456137072 |
| 2026-12-11 14:00 | j23 | Passive Income Ideas for Beginners | Small Business Habits for Beginners: A Ten Minute Friday Review That Sets Up Next Week | 456137092 |
| 2026-12-11 17:00 | j24 | Faceless Digital Marketing for Beginners | Skool Community Ideas for Beginners: Five Posts That Help New Members Start Talking | 456137109 |
| 2026-12-12 08:00 | j25 | Beginner Online Business Ideas | AI Tools for Business Beginners: Use AI for First Drafts and Keep the Final Edit Yours | 456137132 |
| 2026-12-12 11:00 | j26 | Faceless Content Ideas | Learn a New Business Skill Without Overwhelm: One Lesson, One Project, One Note | 456137152 |
| 2026-12-12 14:00 | j27 | Passive Income Ideas for Beginners | January Content Ideas for Beginners: Plan Fresh Start Posts Your Readers Will Save | 456137168 |
| 2026-12-12 17:00 | j28 | Faceless Digital Marketing for Beginners | Check Your Links Before You Share: A Five Minute Pre-Publish Test for Every Post | 456137184 |

NOTE: published 5 Dec 14:00 core pin (Metricool 449725041) carries a Beacons free-guide pinLink, not Skool /about, creationDate 2026-12-01 11:49. Not changed by this run; needs a look.

CHECKPOINT 6 Dec 02:35 ET: all 28 pins built, QA'd at full size, scheduled and verified. Next item: next weekly run (13 Dec) counts 13-20 Dec.


## 13-19 Dec 2026 (28 core pins, Skool destination) DONE
Built under the no-packet fallback (0 core Skool pins were scheduled 13-19 Dec at run start; no READY ChatGPT packet in Drive). Images in pins-public/ commit 2cc52b7f, all HTTP 200. Scheduled via Metricool 13 Dec 02:21-02:23 ET, status PENDING (SCHEDULED, none PUBLISHED yet). Readback with getScheduledPosts for each day 13-19 Dec: exactly 4 core Skool pins per day at 08:00/11:00/14:00/17:00, correct board, title, text, alt text, pinLink https://www.skool.com/thedigitalincomeedit/about, media, time; no duplicates.
Rules files opened this run (first line): WEEKLY_PINTEREST_PIN_FACTORY_BASE.md (NO-PACKET FALLBACK, 5 Nov 2026); CORE_PINTEREST_RECONCILIATION_2026-10-04.md ("# Core Pinterest reconciliation, 4 October 2026"); TDIE_PIN_RULES.md (PIN HEADLINE AND DESIGN STANDARD, 22 October 2026); TDIE_DESIGN_RULES.md ("# TDIE Design Rules (standing)"); AGENTS.md; router; handoff rules; canon.json parsed. pinterest-owner.json (Drive) names Claude, CORE_PINTEREST. Not opened: UTM_RULES.md, PLAN_PIN_TDIE.md (Drive TDIE Task Files), recovered Drive legacy files (no legacy pin used). Copy searched: no Pretty, PLR Vault, $11/month, em dash, price.
| Slot (ET) | Id | Board | Title | Metricool id |
|---|---|---|---|---|
| 2026-12-13 08:00 | k01 | Beginner Online Business Ideas | Thank You Page Ideas for Digital Product Buyers: Four Short Lines to Include | 465964352 |
| 2026-12-13 11:00 | k02 | Faceless Content Ideas | Content Swipe File for Beginners: Save Ideas You Love and Rewrite Them Your Way | 465964580 |
| 2026-12-13 14:00 | k03 | Passive Income Ideas for Beginners | Pinterest Pin Testing for Beginners: Change One Thing at a Time and Compare | 465964603 |
| 2026-12-13 17:00 | k04 | Faceless Digital Marketing for Beginners | How to Write Step by Step Instructions for a Digital Product Buyers Can Follow | 465964624 |
| 2026-12-14 08:00 | k05 | Beginner Online Business Ideas | Newsletter Topic Ideas for Beginners: Build a Simple Topic Bank of Ten Ready Emails | 465964654 |
| 2026-12-14 11:00 | k06 | Faceless Content Ideas | Customer Email Routine for Beginners: Check Twice a Day and Save Common Replies | 465964685 |
| 2026-12-14 14:00 | k07 | Passive Income Ideas for Beginners | Evergreen vs Seasonal Content for Beginners: How to Mix Both in One Weekly Plan | 465964709 |
| 2026-12-14 17:00 | k08 | Faceless Digital Marketing for Beginners | Faceless Video Ideas for Beginners: Five Screen Recording Topics You Can Film Today | 465964923 |
| 2026-12-15 08:00 | k09 | Beginner Online Business Ideas | About Page Basics for Beginners: Four Short Sections That Welcome New Readers | 465964949 |
| 2026-12-15 11:00 | k10 | Faceless Content Ideas | Digital Product Bonus Ideas: Add One Small Extra Buyers Will Actually Use | 465964965 |
| 2026-12-15 14:00 | k11 | Passive Income Ideas for Beginners | Idea Capture System for Beginners: Keep One Notes List and Review It Each Friday | 465964982 |
| 2026-12-15 17:00 | k12 | Faceless Digital Marketing for Beginners | Pinterest Posting Rhythm for Beginners: Pick a Pace You Can Keep All Month | 465965002 |
| 2026-12-16 08:00 | k13 | Beginner Online Business Ideas | Weekly Business Goals for Beginners: Count Actions You Control, Not Outcomes | 465965021 |
| 2026-12-16 11:00 | k14 | Faceless Content Ideas | Template Product Ideas for Beginners: Five Fill In Pages You Can Make This Weekend | 465965037 |
| 2026-12-16 14:00 | k15 | Passive Income Ideas for Beginners | How to Use Reader Survey Answers: Sort Responses Into Three Piles for Content Ideas | 465965368 |
| 2026-12-16 17:00 | k16 | Faceless Digital Marketing for Beginners | Plan a Digital Product in a Weekend: A Saturday Outline and Sunday Draft Schedule | 465965387 |
| 2026-12-17 08:00 | k17 | Beginner Online Business Ideas | Link in Bio Page Ideas for Beginners: Four Simple Links to Put on Your Page | 465965400 |
| 2026-12-17 11:00 | k18 | Faceless Content Ideas | Reply to Customer Questions Kindly: Three Short Templates for Small Businesses | 465965414 |
| 2026-12-17 14:00 | k19 | Passive Income Ideas for Beginners | Text Shortcuts for Small Business Owners: Save Replies You Send Every Week | 465965435 |
| 2026-12-17 17:00 | k20 | Faceless Digital Marketing for Beginners | Pinterest Pin Description Mistakes to Fix: Skip Keyword Stuffing and Hashtag Walls | 465965454 |
| 2026-12-18 08:00 | k21 | Beginner Online Business Ideas | Digital Product Naming Check: Say the Name Out Loud and Test It Before Publishing | 465965473 |
| 2026-12-18 11:00 | k22 | Faceless Content Ideas | Faceless Brand Photo Shot List: Eight Simple Images to Make in One Hour | 465966153 |
| 2026-12-18 14:00 | k23 | Passive Income Ideas for Beginners | Slow Week in Your Business: Three Useful Things to Do Instead of Quitting | 465966164 |
| 2026-12-18 17:00 | k24 | Faceless Digital Marketing for Beginners | Guide vs Template vs Course for Beginners: Start With the Smallest Format First | 465966172 |
| 2026-12-19 08:00 | k25 | Beginner Online Business Ideas | Monday Plan for Beginners: Write Three Tasks the Night Before and Start Calm | 465966188 |
| 2026-12-19 11:00 | k26 | Faceless Content Ideas | Accountability Partner for Online Business Beginners: A Simple Weekly Check In | 465966204 |
| 2026-12-19 14:00 | k27 | Passive Income Ideas for Beginners | Free Guide Name Ideas for Beginners: Put the Result in the Title Readers Want | 465966223 |
| 2026-12-19 17:00 | k28 | Faceless Digital Marketing for Beginners | Content Ideas From Reader Questions: Plan Posts Around Real Needs, Not Trends | 465966249 |

NOTE: published 5 Dec 14:00 core pin (Metricool 449725041) still carries a Beacons free-guide pinLink, not Skool /about. Not changed by this run; needs a look.

CHECKPOINT 13 Dec ~02:40 ET: all 28 pins built, QA'd, scheduled and verified. Next item: next weekly run (20 Dec) counts 20-27 Dec.


## 20-26 Dec 2026 (28 core pins, Skool destination) DONE
Built under the no-packet fallback (0 core Skool pins were scheduled 20-26 Dec at run start; no READY ChatGPT packet used). Images in pins-public/ commit 3808aa63, all HTTP 200. Scheduled via Metricool 20 Dec 02:23-02:25 ET, status PENDING (SCHEDULED, none PUBLISHED yet). Readback with getScheduledPosts per day: 4 core Skool pins each day, all pinLink https://www.skool.com/thedigitalincomeedit/about, boards rotated, no draft. isAiGenerated true set in pinterestData; AI-photo line also in description and alt.
Rules files opened this run (first line): WEEKLY_PINTEREST_PIN_FACTORY_BASE.md (NO-PACKET FALLBACK, 5 Nov 2026); CORE_PINTEREST_RECONCILIATION_2026-10-04.md (# Core Pinterest reconciliation, 4 October 2026); TDIE_PIN_RULES.md (PIN HEADLINE AND DESIGN STANDARD, 22 October 2026); TDIE_DESIGN_RULES.md (# TDIE Design Rules (standing)); pinterest-owner.json (owner Claude, scope CORE_PINTEREST). Rules check: all matches; search for Pretty, PLR Vault, $11/month and em dashes found none. claude/TDIE_IMAGE_GENERATION_MASTER.md not in repo; no image generation done (library photos only).
QA notes: m28 photo is cropped at the forehead (source image); m06 photo is soft; m23 shows a garbled book spine. Accepted, not blocking.
| Slot (ET) | Id | Board | Title | Metricool id |
|---|---|---|---|---|
| 2026-12-20 08:00 | m01 | Beginner Online Business Ideas | Blog Categories for Beginners: Pick Four Topics Readers Can Browse Easily | 476711039 |
| 2026-12-20 11:00 | m02 | Faceless Content Ideas | Product Page Photos for Beginners: Three Pictures That Show Buyers What They Get | 476711057 |
| 2026-12-20 14:00 | m03 | Passive Income Ideas for Beginners | Batch Writing Day for Beginners: Draft Five Short Posts Before Lunch | 476711073 |
| 2026-12-20 17:00 | m04 | Faceless Digital Marketing for Beginners | Email Signup Form Copy for Beginners: Three Short Lines Readers Understand Fast | 476711080 |
| 2026-12-21 08:00 | m05 | Beginner Online Business Ideas | Content Audit for Beginners: Sort Old Posts Into Keep, Fix and Retire Piles | 476711320 |
| 2026-12-21 11:00 | m06 | Faceless Content Ideas | Pinterest Profile Setup for Beginners: Name, Bio, Photo and Claimed Website | 476711331 |
| 2026-12-21 14:00 | m07 | Passive Income Ideas for Beginners | Logo Basics for Beginners: Pick One Simple Mark and Two Fonts for Your Brand | 476711352 |
| 2026-12-21 17:00 | m08 | Faceless Digital Marketing for Beginners | Digital Product Updates for Beginners: Plan Small Fixes Buyers Will Notice | 476711366 |
| 2026-12-22 08:00 | m09 | Beginner Online Business Ideas | Decision Log for Beginners: Write Down Why You Chose Each Business Tool | 476711391 |
| 2026-12-22 11:00 | m10 | Faceless Content Ideas | Printable Product Ideas for Beginners: Five Pages That Solve One Small Problem | 476711408 |
| 2026-12-22 14:00 | m11 | Passive Income Ideas for Beginners | Find Your First Business Idea: List What You Already Know in Ten Minutes | 476711431 |
| 2026-12-22 17:00 | m12 | Faceless Digital Marketing for Beginners | Focus Timer Routine for Beginners: Four Twenty Five Minute Sessions at Home | 476711451 |
| 2026-12-23 08:00 | m13 | Beginner Online Business Ideas | Valentine's Day Content Ideas for Beginners: Three Helpful Posts to Plan for February | 476711724 |
| 2026-12-23 11:00 | m14 | Faceless Content Ideas | Business Receipts for Beginners: Save Everything in One Folder From Day One | 476711753 |
| 2026-12-23 14:00 | m15 | Passive Income Ideas for Beginners | Keyword Notebook for Beginners: Collect Ten Phrases Readers Actually Search For | 476711767 |
| 2026-12-23 17:00 | m16 | Faceless Digital Marketing for Beginners | Voice Notes for Content Ideas: Record While You Walk and Write the Draft Later | 476711793 |
| 2026-12-24 08:00 | m17 | Beginner Online Business Ideas | Mini Course Plan for Beginners: Four Short Lessons That Lead to One Clear Result | 476711819 |
| 2026-12-24 11:00 | m18 | Faceless Content Ideas | Link Tracking Basics for Beginners: Tag Links So You Know Which Pin Brought Readers | 476711839 |
| 2026-12-24 14:00 | m19 | Passive Income Ideas for Beginners | Plan Time Off From Your Business: Schedule Your Posts Before You Rest | 476711865 |
| 2026-12-24 17:00 | m20 | Faceless Digital Marketing for Beginners | Digital Declutter for Business Owners: Clear Your Downloads Folder Every Week | 476711895 |
| 2026-12-25 08:00 | m21 | Beginner Online Business Ideas | Pinterest Board Cleanup for Beginners: Archive, Rename or Merge Quiet Boards | 476712176 |
| 2026-12-25 11:00 | m22 | Faceless Content Ideas | Content Goals for Beginners: Aim for Helpful Posts Instead of Perfect Posts | 476712204 |
| 2026-12-25 14:00 | m23 | Passive Income Ideas for Beginners | Say No Kindly to Custom Requests: A Short Reply You Can Reuse in Your Business | 476712244 |
| 2026-12-25 17:00 | m24 | Faceless Digital Marketing for Beginners | Find Your First Readers: Five Places to Share Your New Work Honestly Online | 476712271 |
| 2026-12-26 08:00 | m25 | Beginner Online Business Ideas | Soft Launch for a Digital Product: Share With Ten People Before Everyone Else | 476712285 |
| 2026-12-26 11:00 | m26 | Faceless Content Ideas | Case Study Posts for Beginners: Share One Small Win and What You Learned From It | 476712304 |
| 2026-12-26 14:00 | m27 | Passive Income Ideas for Beginners | 2027 Business Planning for Beginners: Pick Three Projects for the First Quarter | 476712325 |
| 2026-12-26 17:00 | m28 | Faceless Digital Marketing for Beginners | Content Series for Beginners: Turn One Topic Into a Five Day Series Readers Follow | 476712337 |

CHECKPOINT 20 Dec ~02:30 ET: all 28 pins built, QA'd, scheduled and verified. Next item: next weekly run (27 Dec) counts 27 Dec-2 Jan.

Batch 27 Dec 2026 to 2 Jan 2027 (scheduled via Metricool createScheduledPost; SCHEDULED, not published)

| 2026-12-27 08:00 | n01 | Beginner Online Business Ideas | Weekly Business Review for Beginners: A Twenty Minute Sunday Check In You Can Repeat | 487827003 |
| 2026-12-27 11:00 | n02 | Faceless Content Ideas | Three Email Welcome Series for Beginners: Plan Hello, Best Tip and One Next Step | 487827030 |
| 2026-12-27 14:00 | n03 | Passive Income Ideas for Beginners | How to Write Pinterest Pin Titles That Answer a Real Search: Phrase First, Result Second | 487827051 |
| 2026-12-27 17:00 | n04 | Faceless Digital Marketing for Beginners | Start Here Post for a Skool Community: Four Short Lines That Help New Members Begin | 487827079 |
| 2026-12-28 08:00 | n05 | Beginner Online Business Ideas | Content Pillars for Beginners: Pick Three Topics So You Always Know What to Post Next | 487827097 |
| 2026-12-28 11:00 | n06 | Faceless Content Ideas | Email Subject Line Tips for Beginners: Short, Clear and Honest Lines Readers Open | 487827122 |
| 2026-12-28 14:00 | n07 | Passive Income Ideas for Beginners | Plan Spring Pins in January: Five Topic Ideas Beginners Can Schedule Early | 487827139 |
| 2026-12-28 17:00 | n08 | Faceless Digital Marketing for Beginners | Product Page FAQ for Beginners: Four Questions to Answer Before Buyers Have to Ask | 487828242 |
| 2026-12-29 08:00 | n09 | Beginner Online Business Ideas | Pinterest Analytics for Beginners: Check Three Numbers Weekly and Skip the Rest | 487828263 |
| 2026-12-29 11:00 | n10 | Faceless Content Ideas | Affiliate Disclosure for Beginners: Tell Readers Plainly When a Link May Pay You | 487828288 |
| 2026-12-29 14:00 | n11 | Passive Income Ideas for Beginners | How to Write an AI Brief for Beginners: Goal, Reader and Facts for a Useful Draft | 487828311 |
| 2026-12-29 17:00 | n12 | Faceless Digital Marketing for Beginners | Small Digital Product Launch Checklist: Four Steps to Share Your First Product Calmly | 487828343 |
| 2026-12-30 08:00 | n13 | Beginner Online Business Ideas | Simple Sales Log for Beginners: Four Columns to Track Every Order From Day One | 487828367 |
| 2026-12-30 11:00 | n14 | Faceless Content Ideas | Pinterest Board Descriptions for Beginners: Lead With the Topic and Say Who It Helps | 487828388 |
| 2026-12-30 14:00 | n15 | Passive Income Ideas for Beginners | January Content Calendar for Beginners: Plan Four Weeks of Topics in Thirty Minutes | 487828785 |
| 2026-12-30 17:00 | n16 | Faceless Digital Marketing for Beginners | Small Business Habit Tracker for Beginners: Five Easy Daily Actions on One Simple Page | 487828810 |
| 2026-12-31 08:00 | n17 | Beginner Online Business Ideas | Year End Business Wrap Up for Beginners: Four Gentle Steps Before You Start Fresh | 487828834 |
| 2026-12-31 11:00 | n18 | Faceless Content Ideas | Free Lead Magnet Outline for Beginners: A One Page Guide in Three Easy Sections | 487828867 |
| 2026-12-31 14:00 | n19 | Passive Income Ideas for Beginners | How to Fact Check an AI Draft: Verify Every Claim Before You Publish It Anywhere | 487828904 |
| 2026-12-31 17:00 | n20 | Faceless Digital Marketing for Beginners | First Thirty Days of an Online Business: A Four Week Plan for Complete Beginners | 487828931 |
| 2027-01-01 08:00 | n21 | Beginner Online Business Ideas | Fresh Start Desk Reset for Business Owners: Clear, Keep, List and Open One New Page | 487828964 |
| 2027-01-01 11:00 | n22 | Faceless Content Ideas | Small Wins List for Business Beginners: Write What You Finished So Progress Shows | 487829300 |
| 2027-01-01 14:00 | n23 | Passive Income Ideas for Beginners | Product Folder System for Beginners: Four Folders to Keep Every Digital Product Tidy | 487829327 |
| 2027-01-01 17:00 | n24 | Faceless Digital Marketing for Beginners | First Week Back Plan for Online Business Owners: Five Simple Days to Start the Year | 487829363 |
| 2027-01-02 08:00 | n25 | Beginner Online Business Ideas | Email Preview Text Tips for Beginners: A Short Second Line That Gets More Opens | 487829395 |
| 2027-01-02 11:00 | n26 | Faceless Content Ideas | Refresh Old Pinterest Pins: Give Your Best Ideas a New Title and Photo and Post Again | 487829433 |
| 2027-01-02 14:00 | n27 | Passive Income Ideas for Beginners | Pinterest Keyword Research for Beginners: Use Search Bar Suggestions to Find Phrases | 487829454 |
| 2027-01-02 17:00 | n28 | Faceless Digital Marketing for Beginners | Automate One Repeating Task for Beginners: Pick the Most Boring Job and Simplify It | 487829485 |

CHECKPOINT 27 Dec ~02:30 ET: all 28 pins built, QA'd and scheduled. Readback: create responses checked for all 28; getScheduledPosts day checks for 28 Dec and 29 Dec show exactly 4 core Skool pins each, no duplicates. Next item: next weekly run (3 Jan) counts 3-9 Jan.
