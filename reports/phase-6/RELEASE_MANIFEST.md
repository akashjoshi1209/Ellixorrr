# Ellixorrr Phase 6 ? Release Manifest

**Generated:** 2026-11-25T15:11:09.883407+05:30  
**Label:** `phase6-final-release`  
**Repository:** `C:\Users\joshi\ellixorrr`  
**Branch / HEAD:** `master` / `1c8ebf2ffb8ab4ce5d6bcc2294b67251f3c406cc`  
**Snapshot root:** `C:\Users\joshi\AppData\Local\Temp\opencode\ellixorrr-phase6-release-final-20261125T151100`  
**Source root:** `C:\Users\joshi\AppData\Local\Temp\opencode\ellixorrr-phase6-release-final-20261125T151100\source`  
**Checksum manifest:** `C:\Users\joshi\AppData\Local\Temp\opencode\ellixorrr-phase6-release-final-20261125T151100\MANIFEST_SHA256.txt`  
**Git status entries at snapshot:** 306  
**Boundary:** Generated after the immutable final snapshot from that snapshot's `RELEASE_INVENTORY.json`. This evidence-only Markdown file is therefore not part of the snapshot it describes. `.env.local` was never read or copied; no secret value appears here.

## 1. Verification summary

| Measure | Result |
| --- | --- |
| Included files | 407 |
| Copied files | 407 |
| Missing files | 0 |
| Extra files | 0 |
| SHA-256 mismatches | 0 |
| High-confidence secret hits | 0 |
| Archive/artifact creation timestamp | 2026-11-25T15:11:09.883407+05:30 |

## 2. Classification counts

| Classification | Files |
| --- | ---: |
| Application components | 24 |
| Build configuration | 8 |
| Development-only file | 1 |
| Documentation | 18 |
| QA tooling | 244 |
| Reports | 35 |
| Runtime dependencies | 2 |
| Runtime-critical application source | 34 |
| Shared libraries | 15 |
| Static assets | 10 |
| Supabase configuration and migrations | 5 |
| Tests | 11 |

## 3. Git status counts among included files

| Git status | Files |
| --- | ---: |
| clean tracked (ignored or generated) | 101 |
| ignored/untracked | 1 |
| modified tracked | 54 |
| untracked | 251 |

Overall repository status at snapshot time was 306 entries: 54 modified tracked and 252 untracked. The increase from the 295-entry pre-Phase-6 baseline is Phase 6 documentation and tooling, not application-source rewrites.

## 4. Runtime-critical untracked files

| Exact path | Status | Inclusion requirement |
| --- | --- | --- |
| `src/components/portals/PortalChrome.tsx` | untracked | Required |
| `src/components/ui/AuthShell.tsx` | untracked | Required |
| `src/lib/portal-labels.ts` | untracked | Required |
| `src/lib/services.ts` | untracked | Required |
| `src/lib/supabase/env.ts` | untracked | Required |

These five files are absent from HEAD and must be carried by the release package. No fresh clone of the base commit is sufficient.

## 5. Excluded categories

Excluded from the snapshot: `.git`, `node_modules`, `.next`, `out`, `build`, `coverage`, `.turbo`, `.pnp`, `.pnpm-store`, `__pycache__`, temporary/editor files, browser profiles, `.log`/`.tmp`/`.temp`, `.pem`/`.key`/`.p12`/`.pfx`, all `.env*` files except placeholder-only `.env.example`, and personal-data or credential files. Deployment-script category count is zero because no repository deploy script exists; sensitive/excluded files are not copied and therefore have no manifest row.

## 6. Complete per-file manifest

Every row below is copied verbatim from `RELEASE_INVENTORY.json`, which is the authoritative machine-readable manifest in the snapshot root.

| File path | Classification | Tracked/untracked status | Runtime relevance | Inclusion requirement | Secret exclusion status | SHA-256 |
| --- | --- | --- | --- | --- | --- | --- |
| `.env.example` | Development-only file | untracked | No | Required contract, placeholders only | Placeholder only | `A60AC4233FD8E6B35620F340F73426688503F0B7DE1C81F60B879E975EE38CBC` |
| `.gitignore` | Build configuration | modified tracked | Yes | Required | No high-confidence secret value detected | `E279DC634935E6657838CBAF65C2500A9C1E48AD6DBF2C388A93FB03DFF2409F` |
| `.prettierrc.json` | Build configuration | clean tracked (ignored or generated) | Yes | Required | No high-confidence secret value detected | `1ED88D3B99ECED8DC3B6F58F26645466DD1CEACA6C5A9B818531C941AC28E55B` |
| `AGENTS.md` | Documentation | clean tracked (ignored or generated) | No | Required for handoff | No high-confidence secret value detected | `063098F6CB31BB44C6F8FBEA25B3876DE7EE1E5F7D00A50DBAB506F6415EB7F0` |
| `DESIGN.md` | Documentation | untracked | No | Required for handoff | No high-confidence secret value detected | `D155192A36E61B4D5EFB0C47F518F8E1122BEC2F05F7A8F867629F534E7F486A` |
| `ELLIXORRR_BUSINESS_OPERATIONS_PLAYBOOK.md` | Documentation | untracked | No | Required for handoff | No high-confidence secret value detected | `C773FC20A13F786D185AC8245C63E9BB9D0C4306304278A9B20CEBC365F02BB0` |
| `ELLIXORRR_FIRST_CUSTOMER_ONBOARDING_CHECKLIST.md` | Documentation | untracked | No | Required for handoff | No high-confidence secret value detected | `129D81F74805F4773F9060AD7A3DCAEE07FB5C05C537429421DFB8F8489333B0` |
| `ELLIXORRR_GO_LIVE_AND_FIRST_CUSTOMER_REPORT.md` | Documentation | untracked | No | Required for handoff | No high-confidence secret value detected | `4B7D9B4C2A8FAA51DE3145BE7D5DD0E7BAAF3F21942EAFF1865310E39033F24B` |
| `ELLIXORRR_PHASE_3_BUSINESS_READINESS_REPORT.md` | Documentation | untracked | No | Required for handoff | No high-confidence secret value detected | `7DE5DD752A73F950183604B7172050A95A8A5D3843CCF388A990DE269476C6AF` |
| `ELLIXORRR_PHASE_6_INFRASTRUCTURE_READINESS_REPORT.md` | Documentation | untracked | No | Required for handoff | No high-confidence secret value detected | `1FEFDE81F92511E0FC859ACF13EF85DBB14FE59153DFAD6377362743B021BA0D` |
| `ELLIXORRR_PRODUCTION_LAUNCH_REPORT.md` | Documentation | untracked | No | Required for handoff | No high-confidence secret value detected | `86BA26780E9C2ADAD6E9906C6116D39B7EB58526380C5E9F8CFB2B6FDEDF369A` |
| `ELLIXORRR_VISUAL_TRANSFORMATION_REPORT.md` | Documentation | untracked | No | Required for handoff | No high-confidence secret value detected | `54E3D084A88D78A6EBE21EA848D7552B0B2DDB403BB5C23D988BB9437622ABAD` |
| `ELLIXORRR_WEBSITE_TRANSFORMATION_REPORT.md` | Documentation | untracked | No | Required for handoff | No high-confidence secret value detected | `12F6675A89DE0B19720EE390EBE29713B78EF4943BF68E5391D3A9394B4E7E20` |
| `INCIDENT_RESPONSE_AND_RECOVERY.md` | Documentation | untracked | No | Required for handoff | No high-confidence secret value detected | `16EE6FBD068976F12F7D0AB33CF386C5930714394080B2EE429F6763BF7CBC0A` |
| `PORTFOLIO_CONTENT_INVENTORY.md` | Documentation | untracked | No | Required for handoff | No high-confidence secret value detected | `8D260437065CDF2EA5350AAE2B5BC962BCC633F70F1D63E9D8B8F53C195444E0` |
| `PRODUCT.md` | Documentation | untracked | No | Required for handoff | No high-confidence secret value detected | `A049E0F4E051D9D794355A5F86813C9632967229AE2455091211FE77BCB77BD8` |
| `PRODUCTION_READINESS_CHECKLIST.md` | Documentation | untracked | No | Required for handoff | No high-confidence secret value detected | `B0DB7C931C38B55C127C82A3518720290D4EBC694DCB8C6CDBE0AB8282217EC0` |
| `README.md` | Documentation | modified tracked | No | Required for handoff | No high-confidence secret value detected | `98C579ACADC4CB6E2F1D4027D27B124930AFB8B8CB5BBB6679750343669238A5` |
| `brand-assets/ellixorrr-emblem.svg` | Static assets | clean tracked (ignored or generated) | Yes | Required | No high-confidence secret value detected | `0ED44CBA8729690B781208C1C18EE7AD346E4F6B366E8526ECCC88902AF938D1` |
| `brand-assets/source/ellixorrr-emblem-source.svg` | Static assets | clean tracked (ignored or generated) | Yes | Required | No high-confidence secret value detected | `815FA882B1EA7A0009204C79977079F5EB9FE1919450F44547D22B26E166EE25` |
| `docs/phase4-stage1-report.md` | Documentation | modified tracked | No | Required for handoff | No high-confidence secret value detected | `364463B7C8FE34442B3C5D6BB6981758D3DBB26FEB9562E7E716CA8A03A2CFC7` |
| `docs/threeui-final-report.md` | Documentation | clean tracked (ignored or generated) | No | Required for handoff | No high-confidence secret value detected | `866F9D64950E7075B1EF69890DFB16F32442DB6472E1D702DB57AE750EE221D8` |
| `docs/threeui-stage1-report.md` | Documentation | clean tracked (ignored or generated) | No | Required for handoff | No high-confidence secret value detected | `B8D2E410C0B9EA8F0546D732ED460D5D5D04AE132FA386F375350B9C9350B0E9` |
| `eslint.config.mjs` | Build configuration | clean tracked (ignored or generated) | Yes | Required | No high-confidence secret value detected | `870F1ADCCECF3051CBCD9FD307CEF51D7633CF510979C181A81F4B1797273493` |
| `next-env.d.ts` | Build configuration | ignored/untracked | Yes | Required | No high-confidence secret value detected | `1862AC4BBBC5192D4BF562161DF66EA547ED3E67173100656AB606AE9797DB2B` |
| `next.config.ts` | Build configuration | clean tracked (ignored or generated) | Yes | Required | No high-confidence secret value detected | `A0354EDD3F40BFED6DD90A552C0CB93FB2AF1E02BCCA033A6D12E8E305B7B3B5` |
| `package.json` | Runtime dependencies | clean tracked (ignored or generated) | Yes | Required | No high-confidence secret value detected | `437B59A1EF36AB3F30A5EA9524B34D80CC603362921A3B3B3252CBDB0D94D8C5` |
| `pnpm-lock.yaml` | Runtime dependencies | clean tracked (ignored or generated) | Yes | Required | No high-confidence secret value detected | `0F30C17825321A15491CBB04A254005009DBA5EFEEE6EDB48281F53110435ADE` |
| `pnpm-workspace.yaml` | Build configuration | clean tracked (ignored or generated) | Yes | Required | No high-confidence secret value detected | `57864D9FDAF79EDBA655B7B38C0D0F6716903CF6049144304E83422483376DB2` |
| `public/ellixorrr-emblem.svg` | Static assets | clean tracked (ignored or generated) | Yes | Required | No high-confidence secret value detected | `0ED44CBA8729690B781208C1C18EE7AD346E4F6B366E8526ECCC88902AF938D1` |
| `public/file.svg` | Static assets | clean tracked (ignored or generated) | Yes | Required | No high-confidence secret value detected | `2B67812C325C199A02536CDBEEA0C593A72F707D323B72EE3E08DBAB06753BD4` |
| `public/globe.svg` | Static assets | clean tracked (ignored or generated) | Yes | Required | No high-confidence secret value detected | `B614B9BF183925957661AC851498FE1D8029FD43A62FBFED86F9E2624A57E7CF` |
| `public/llms.txt` | Static assets | modified tracked | Yes | Required | No high-confidence secret value detected | `9D76D2E77B20AAD77E6A8ED46B2DE12FC352B8BB58399FDE5C687620AA2F06BC` |
| `public/next.svg` | Static assets | clean tracked (ignored or generated) | Yes | Required | No high-confidence secret value detected | `55995DFAD6ECB4945A1E856DDCA03C5E16AA5BF13FD21B4DF6A74AE79357BCFC` |
| `public/og-image.svg` | Static assets | clean tracked (ignored or generated) | Yes | Required | No high-confidence secret value detected | `49930BD3703A4D7CB3AE78452E9BDBAD75BE22B1C3A280ECC6A3EF1B6FD89EAD` |
| `public/vercel.svg` | Static assets | clean tracked (ignored or generated) | Yes | Required | No high-confidence secret value detected | `F081337B2FEE635B455B63275406A3E7F39D6A014E25AD90DAB5A67E62A12AC4` |
| `public/window.svg` | Static assets | clean tracked (ignored or generated) | Yes | Required | No high-confidence secret value detected | `644768C4AAEB4767BCE293344EEB0C125FB804A94D801440424072202D85E3A1` |
| `qa-screens/after-contact-desktop-en.png` | QA tooling | clean tracked (ignored or generated) | No | Evidence only | No high-confidence secret value detected | `E8943B7BFEA1D4CC917B2BAD35524B4DDD1C135798828262386E523FDE5C24AF` |
| `qa-screens/after-contact-desktop-hi.png` | QA tooling | clean tracked (ignored or generated) | No | Evidence only | No high-confidence secret value detected | `69A8B0C48F17D2CD764BE9AD8326D72A2E86A03A62633DB053FFE2600533EA50` |
| `qa-screens/after-contact-desktop-mr.png` | QA tooling | clean tracked (ignored or generated) | No | Evidence only | No high-confidence secret value detected | `6F910379E90C4A879A9E5A0B0A03279714D909BC43B820B249217C1F5D171F7A` |
| `qa-screens/after-contact-mobile-en.png` | QA tooling | clean tracked (ignored or generated) | No | Evidence only | No high-confidence secret value detected | `E3BBB134C2C451FA227845ABF3C322C1B7882D402687CA997540550133E8415A` |
| `qa-screens/after-hero-desktop-en.png` | QA tooling | clean tracked (ignored or generated) | No | Evidence only | No high-confidence secret value detected | `9CACD3DAFB94B4E5EB0E4390B4236F57AC9C71D2973A660F2ED392743AB5A11F` |
| `qa-screens/after-hero-desktop-hi.png` | QA tooling | clean tracked (ignored or generated) | No | Evidence only | No high-confidence secret value detected | `BF84B1659DFF1DCFCDCFC56B13B8E3C2E704F1894FA920A01A2595FAA3E267C6` |
| `qa-screens/after-hero-desktop-mr.png` | QA tooling | clean tracked (ignored or generated) | No | Evidence only | No high-confidence secret value detected | `A3D672912F6173E6F0EE16476808D4788A3F54CE6E0C3EA616DF0A0821450CB3` |
| `qa-screens/after-work-desktop-en.png` | QA tooling | clean tracked (ignored or generated) | No | Evidence only | No high-confidence secret value detected | `361349999F88DE058B4955CEE2D9BEC89F118B8391E8BDD3BD2E60DD57D219B5` |
| `qa-screens/after-work-desktop-hi.png` | QA tooling | clean tracked (ignored or generated) | No | Evidence only | No high-confidence secret value detected | `F764257040C8EF6CBB1ACD2309AC85CBCBFB2192FABBEA2A8BFADDD54165A2EB` |
| `qa-screens/after-work-desktop-mr.png` | QA tooling | clean tracked (ignored or generated) | No | Evidence only | No high-confidence secret value detected | `566A839E255D7FF815C09BFDE6F376F670D371917492E696A885F9777B4F353E` |
| `qa-screens/after-work-mobile-en.png` | QA tooling | clean tracked (ignored or generated) | No | Evidence only | No high-confidence secret value detected | `6C21B747A289FB47F28FC245F33CFB3C328EF4098F7B67E17FFCC0C7909F3DA7` |
| `qa-screens/before-hero-desktop.png` | QA tooling | clean tracked (ignored or generated) | No | Evidence only | No high-confidence secret value detected | `827F0D8182101095816AD834A211305893C41FF0B619F436EF8EFC023AE13887` |
| `qa-screens/before-work-desktop.png` | QA tooling | clean tracked (ignored or generated) | No | Evidence only | No high-confidence secret value detected | `ECF557247B83586907CCBC16044A7CFB978184935010AD5BD9BAEC8CBD99A082` |
| `qa-screens/before-work-mobile.png` | QA tooling | clean tracked (ignored or generated) | No | Evidence only | No high-confidence secret value detected | `90DDFA34420F656B67209F05C91A501430594B46D7818D4E4C26A6B0CC8ECF0F` |
| `qa-screens/contact-results.json` | QA tooling | clean tracked (ignored or generated) | No | Evidence only | No high-confidence secret value detected | `18D87C0E5ABD79C5BC952DE994868AB3DFBF1B0757E115281AE704BE4C70386A` |
| `qa-screens/desktop-en-full.png` | QA tooling | clean tracked (ignored or generated) | No | Evidence only | No high-confidence secret value detected | `B1B0C4350964C2F741E3138D689BCE5BB9010C52820F1010DC944A04F5AD0DC8` |
| `qa-screens/desktop-hi-full.png` | QA tooling | clean tracked (ignored or generated) | No | Evidence only | No high-confidence secret value detected | `1AD4F963EC0BEAF0A2D397541684F332B50F38119D8B365A5ECB39AC6D3F9E04` |
| `qa-screens/desktop-mr-full.png` | QA tooling | clean tracked (ignored or generated) | No | Evidence only | No high-confidence secret value detected | `EE86024C7C468BA37460CEA3A7641F5318378D13D5C3C616FC23602112BF1C4B` |
| `qa-screens/drawer_mobile.png` | QA tooling | clean tracked (ignored or generated) | No | Evidence only | No high-confidence secret value detected | `B5C0DEE600AC2EAC7DAF37B59755FD9737863F710DBC0D284617B660F962C49B` |
| `qa-screens/drawer_mobile_noblur.png` | QA tooling | clean tracked (ignored or generated) | No | Evidence only | No high-confidence secret value detected | `B5C0DEE600AC2EAC7DAF37B59755FD9737863F710DBC0D284617B660F962C49B` |
| `qa-screens/drawer_mobile_settled.png` | QA tooling | clean tracked (ignored or generated) | No | Evidence only | No high-confidence secret value detected | `B5C0DEE600AC2EAC7DAF37B59755FD9737863F710DBC0D284617B660F962C49B` |
| `qa-screens/footer_desktop.png` | QA tooling | clean tracked (ignored or generated) | No | Evidence only | No high-confidence secret value detected | `4815F552D269E897FFEF3339755F9EF4834F763B706DBA0A38CF84F5DD1BF12B` |
| `qa-screens/footer_mobile.png` | QA tooling | clean tracked (ignored or generated) | No | Evidence only | No high-confidence secret value detected | `7D5B2C9FFD3BC5668A7930D8962F37A5BE37B86E49191CC2B30C2DAE4BC5DDC1` |
| `qa-screens/footer_tablet.png` | QA tooling | clean tracked (ignored or generated) | No | Evidence only | No high-confidence secret value detected | `B1BFD009839ADAEEFE9F6389E36338745A3D109E45388DF0EC3E4C36C329E15F` |
| `qa-screens/fullpage_bottom_desktop.png` | QA tooling | clean tracked (ignored or generated) | No | Evidence only | No high-confidence secret value detected | `E8D9F56C3D6ABFDCE98E8AE1F5422A0E7BF22713FD39AEAF9541C7CFCBA0E476` |
| `qa-screens/fullpage_bottom_mobile.png` | QA tooling | clean tracked (ignored or generated) | No | Evidence only | No high-confidence secret value detected | `2E25121F704596203579FF67F3DF402FC6F7A6E1749FFF06205B7C0318387FA7` |
| `qa-screens/header_desktop.png` | QA tooling | clean tracked (ignored or generated) | No | Evidence only | No high-confidence secret value detected | `3F5F1E32FEA6A7BB509F9F297DE24A0832AE88F2E8DB11D9DA67A48EAA6E7830` |
| `qa-screens/header_desktop_scrolled.png` | QA tooling | clean tracked (ignored or generated) | No | Evidence only | No high-confidence secret value detected | `5E17B0824D3824CA381B9EED69E327DB2C3CDBA947EED0D3AE7953FA66B02B5F` |
| `qa-screens/header_mobile.png` | QA tooling | clean tracked (ignored or generated) | No | Evidence only | No high-confidence secret value detected | `2E5DB74590F3E2490768437B9BD168DD27788518F244DA6A2BD510CCD6B57D10` |
| `qa-screens/header_mobile_scrolled.png` | QA tooling | clean tracked (ignored or generated) | No | Evidence only | No high-confidence secret value detected | `A51CD4515D3C685E4EA2129F717797402B8E066AABBA74897501581217F17F07` |
| `qa-screens/header_tablet.png` | QA tooling | clean tracked (ignored or generated) | No | Evidence only | No high-confidence secret value detected | `0DC18967D3E4A303D0E290695452AF695ED2A47DC420F9D73FFAA4E7F84A7ED3` |
| `qa-screens/header_tablet_scrolled.png` | QA tooling | clean tracked (ignored or generated) | No | Evidence only | No high-confidence secret value detected | `E2E5673F89A0D63AA74F84D25B0BC916D6BFE0AB05ACED9E19A45D4151066A07` |
| `qa-screens/mobile-en-full.png` | QA tooling | clean tracked (ignored or generated) | No | Evidence only | No high-confidence secret value detected | `715E0E1DCD3CC6D7094B727FC863596E40009F1728CD3A69A209515D36373B1C` |
| `qa-screens/reduced-motion-en.png` | QA tooling | clean tracked (ignored or generated) | No | Evidence only | No high-confidence secret value detected | `99AB204B0102B95E38FCE5546454C9850F68F41AD63DA5842A3D096A602DA288` |
| `qa-screens/results.json` | QA tooling | clean tracked (ignored or generated) | No | Evidence only | No high-confidence secret value detected | `E2EFB066CE4FCFBC9C04457A80CE0A2458D668836EA25671D2D2FBECD0BA6C20` |
| `qa-screens/stage-2d-results.json` | QA tooling | clean tracked (ignored or generated) | No | Evidence only | No high-confidence secret value detected | `B1AC5DC639E271D6D9FDECBF6C7AF417B50FC5580C895238BB1F6E8C864D24BA` |
| `reports/FINAL_SEO_AEO_GEO_IMPLEMENTATION_REPORT.md` | Reports | modified tracked | No | Evidence only | No high-confidence secret value detected | `8BB6C44DD24797F95913B63402AC1E91FC870BA9BE4A913D5CD0314BB1C894B0` |
| `reports/PHASE_1_TECHNICAL_SEO_REPORT.md` | Reports | clean tracked (ignored or generated) | No | Evidence only | No high-confidence secret value detected | `CCC1DFCE8E845CC44E092F89A2BC91814063DF32287A0EA0761DAFBFCB39E761` |
| `reports/PHASE_2_SOCIAL_METADATA_REPORT.md` | Reports | clean tracked (ignored or generated) | No | Evidence only | No high-confidence secret value detected | `DB80F659FCDDE41D9A6EBD8706F233D46A2B3E4831B5F567A7EF8DDF2E8A410D` |
| `reports/PHASE_3_STRUCTURED_DATA_REPORT.md` | Reports | clean tracked (ignored or generated) | No | Evidence only | No high-confidence secret value detected | `ADE9B68513075BEDF3A8229F2C7B33FD950AFEA259067DE206E911B4F697351F` |
| `reports/PHASE_4_AEO_GEO_REPORT.md` | Reports | modified tracked | No | Evidence only | No high-confidence secret value detected | `D4085E0B38E87B898F49EFC1AB5898BF9D3709F8A312D775C975BA4A61267812` |
| `reports/PHASE_5_PERFORMANCE_REPORT.md` | Reports | clean tracked (ignored or generated) | No | Evidence only | No high-confidence secret value detected | `B01770F464E18484A34A71F53C83105CC4942DAC7BB6B8ED2E669D5EA0E26136` |
| `reports/PHASE_6_SEARCH_CONSOLE_READINESS_REPORT.md` | Reports | clean tracked (ignored or generated) | No | Evidence only | No high-confidence secret value detected | `4D698E415D694AFB7093C2D57DD821B7EE2F0718C978B15C2F4D3BACB06597A9` |
| `reports/SEO_IMPLEMENTATION_PLAN.md` | Reports | clean tracked (ignored or generated) | No | Evidence only | No high-confidence secret value detected | `77A8ABC366BA7FD213153BDE361F9ECD26919F1DAC77B2850561289037BB2789` |
| `reports/STAGE_2D_REPORT.md` | Reports | modified tracked | No | Evidence only | No high-confidence secret value detected | `95C008BDA629CCD0EE967553F8CFDDFAF853F3666AB1B58549DB2A3399A619C2` |
| `reports/TECHNICAL_SEO_DISCOVERABILITY_AUDIT.md` | Reports | clean tracked (ignored or generated) | No | Evidence only | No high-confidence secret value detected | `F99FEEE728DE319B8FF72781858418316DD2E7277B7FFA8477EFF7469F609E36` |
| `reports/THREE_ROLE_AUTHENTICATION_ARCHITECTURE_AUDIT.md` | Reports | untracked | No | Evidence only | No high-confidence secret value detected | `AEED6F2D0D7A40164DD3224A6AABB98C267A391549170B9906777F49F7265AC4` |
| `reports/phase-3/INITIAL_AUDIT.md` | Reports | untracked | No | Evidence only | No high-confidence secret value detected | `3305A154380C17C97B1E28933B67D98CE6EB0A1B55995B5499AC92D3D144B04C` |
| `reports/phase-3/axe-results.json` | Reports | untracked | No | Evidence only | No high-confidence secret value detected | `FB43619E5E4EEFD121F7D3A459CD4C55AAC3F98C0CF24E73F9CF486176FF5CC4` |
| `reports/phase-3/phase8-interactions.json` | Reports | untracked | No | Evidence only | No high-confidence secret value detected | `014CA4517245E90634A6F73E069292E013DDC3C772FC96A958E415F4CEC13C5A` |
| `reports/phase-4/AUTH_EMAIL_READINESS.md` | Reports | untracked | No | Evidence only | No high-confidence secret value detected | `3CF980EB44311AC613DAE3D11DB957DC4DC861823F8AB2D31F1025A10C4B2C1F` |
| `reports/phase-4/DEPLOYMENT_RUNBOOK.md` | Reports | untracked | No | Evidence only | No high-confidence secret value detected | `111E96D32997F833365F77714F5BC816BE622A0388ED626BD033E4A11B12C2D3` |
| `reports/phase-4/DOMAIN_SSL_EVIDENCE.md` | Reports | untracked | No | Evidence only | No high-confidence secret value detected | `C4BF4919670BDB70B5647A2F804435C08B3AF768EB46A672FE160F95571F19A2` |
| `reports/phase-4/MONITORING_AND_DIAGNOSTICS.md` | Reports | untracked | No | Evidence only | No high-confidence secret value detected | `AF10931AAA22690582E9125F30BC4FCEDEF9FF54F52A6F03816A5305D33B7CD4` |
| `reports/phase-4/RELEASE_AUDIT.md` | Reports | untracked | No | Evidence only | No high-confidence secret value detected | `EED606CEE694EDACFED41D89C7484B07892B1FECB0FB841A8B4A9236D4212E30` |
| `reports/phase-4/SEO_ANALYTICS_READINESS.md` | Reports | untracked | No | Evidence only | No high-confidence secret value detected | `740291F69DE3F3A9813AFD33675FFBACA787210B7672309425CD90194887C26C` |
| `reports/phase-4/SUPABASE_READINESS.md` | Reports | untracked | No | Evidence only | No high-confidence secret value detected | `28EECE8D7166DB6C3390B65FFFC7421BA9091F9C48E70A3D7531543BE8DEE230` |
| `reports/phase-4/browser-qa/admin-anon-desktop-full.png` | QA tooling | untracked | No | Evidence only | No high-confidence secret value detected | `7508CB0481126C520052F32327063FC880E7EDDE0AD3FBB906CA73F9300D3248` |
| `reports/phase-4/browser-qa/admin-anon-desktop-top.png` | QA tooling | untracked | No | Evidence only | No high-confidence secret value detected | `B55857ED8E21B01F5ED14F045DB095DF641A1B3A45741C5EECB6F6933242CB5A` |
| `reports/phase-4/browser-qa/admin-anon-mobile-full.png` | QA tooling | untracked | No | Evidence only | No high-confidence secret value detected | `34E8512DE7780542FF35731BC574B64FC8FBAFBDF1A66AE0B70489DB1EA69717` |
| `reports/phase-4/browser-qa/admin-anon-mobile-top.png` | QA tooling | untracked | No | Evidence only | No high-confidence secret value detected | `F8B68A416E99428F323E8A7B27F082E52769CCE6EB99A64C602F6819780818B3` |
| `reports/phase-4/browser-qa/auth-forgot-desktop-full.png` | QA tooling | untracked | No | Evidence only | No high-confidence secret value detected | `9A6D4F835B4C30F1BD4D6C6ECE16E89432DC77AF36EB46D6CBA1CD957198EA97` |
| `reports/phase-4/browser-qa/auth-forgot-desktop-top.png` | QA tooling | untracked | No | Evidence only | No high-confidence secret value detected | `35EC5D4E0B804B9D8ABA8D7DBBC16C7D748FE73EA5163C3608D17B61710B71AA` |
| `reports/phase-4/browser-qa/auth-forgot-mobile-full.png` | QA tooling | untracked | No | Evidence only | No high-confidence secret value detected | `B5C0FE56492D7E5D8D26A72B8D2923B889F7672F2C90C4915018800B26407D72` |
| `reports/phase-4/browser-qa/auth-forgot-mobile-top.png` | QA tooling | untracked | No | Evidence only | No high-confidence secret value detected | `438A5C78ACFBA22E0BA5F7C0A6BDC26E57D5D77DDF849D2310F42CAC1A11496E` |
| `reports/phase-4/browser-qa/auth-login-desktop-full.png` | QA tooling | untracked | No | Evidence only | No high-confidence secret value detected | `7508CB0481126C520052F32327063FC880E7EDDE0AD3FBB906CA73F9300D3248` |
| `reports/phase-4/browser-qa/auth-login-desktop-top.png` | QA tooling | untracked | No | Evidence only | No high-confidence secret value detected | `B55857ED8E21B01F5ED14F045DB095DF641A1B3A45741C5EECB6F6933242CB5A` |
| `reports/phase-4/browser-qa/auth-login-mobile-full.png` | QA tooling | untracked | No | Evidence only | No high-confidence secret value detected | `34E8512DE7780542FF35731BC574B64FC8FBAFBDF1A66AE0B70489DB1EA69717` |
| `reports/phase-4/browser-qa/auth-login-mobile-top.png` | QA tooling | untracked | No | Evidence only | No high-confidence secret value detected | `F8B68A416E99428F323E8A7B27F082E52769CCE6EB99A64C602F6819780818B3` |
| `reports/phase-4/browser-qa/auth-register-desktop-full.png` | QA tooling | untracked | No | Evidence only | No high-confidence secret value detected | `B85804F83A4A4D5733612894149C87231AA9764CB13ADEDAA83D0D1D79AD4981` |
| `reports/phase-4/browser-qa/auth-register-desktop-top.png` | QA tooling | untracked | No | Evidence only | No high-confidence secret value detected | `B32D3A946A91640CF8A0B887D57A629DA7CA49F25315D9EACC2127420CE54B16` |
| `reports/phase-4/browser-qa/auth-register-mobile-full.png` | QA tooling | untracked | No | Evidence only | No high-confidence secret value detected | `2C5BE39E54240CC9FC03B1E43740433AB13CBB6AED8E4C62898092919E008153` |
| `reports/phase-4/browser-qa/auth-register-mobile-top.png` | QA tooling | untracked | No | Evidence only | No high-confidence secret value detected | `931B093A8BD62058AF1656CC02BE0C17C0199001096033FF65E5B64BAFC3CE00` |
| `reports/phase-4/browser-qa/auth-reset-desktop-full.png` | QA tooling | untracked | No | Evidence only | No high-confidence secret value detected | `EBAC9BB97BDF3C9177C7D3E02F7177FB12AF6224B877DDA5F1AE4C88A59BDC5B` |
| `reports/phase-4/browser-qa/auth-reset-desktop-top.png` | QA tooling | untracked | No | Evidence only | No high-confidence secret value detected | `2811924F1A6540B4916FCAF599EA8B1CA678634F08C55C7E3F1FBCA1472325E6` |
| `reports/phase-4/browser-qa/auth-reset-mobile-full.png` | QA tooling | untracked | No | Evidence only | No high-confidence secret value detected | `0323AA53229C539038FC9BCBAE2F327C73E8DC215B58D2071E5D852346AFE824` |
| `reports/phase-4/browser-qa/auth-reset-mobile-top.png` | QA tooling | untracked | No | Evidence only | No high-confidence secret value detected | `B33D309825CD67DA775953068730455E50B7E364A61078A0AB65B3043608B8E3` |
| `reports/phase-4/browser-qa/axe-results.json` | QA tooling | untracked | No | Evidence only | No high-confidence secret value detected | `D7BD5CFD4BE54FF0ED94285F4A447EBFEF584E5B57766E401D9E69ED30DF9D12` |
| `reports/phase-4/browser-qa/contact-validation-390.png` | QA tooling | untracked | No | Evidence only | No high-confidence secret value detected | `FCEE7C6D8C3B5772DABC7A29C30D99068E02C3232D9866299FC5FCC237E2F4B3` |
| `reports/phase-4/browser-qa/dashboard-anon-desktop-full.png` | QA tooling | untracked | No | Evidence only | No high-confidence secret value detected | `7508CB0481126C520052F32327063FC880E7EDDE0AD3FBB906CA73F9300D3248` |
| `reports/phase-4/browser-qa/dashboard-anon-desktop-top.png` | QA tooling | untracked | No | Evidence only | No high-confidence secret value detected | `B55857ED8E21B01F5ED14F045DB095DF641A1B3A45741C5EECB6F6933242CB5A` |
| `reports/phase-4/browser-qa/dashboard-anon-mobile-full.png` | QA tooling | untracked | No | Evidence only | No high-confidence secret value detected | `34E8512DE7780542FF35731BC574B64FC8FBAFBDF1A66AE0B70489DB1EA69717` |
| `reports/phase-4/browser-qa/dashboard-anon-mobile-top.png` | QA tooling | untracked | No | Evidence only | No high-confidence secret value detected | `F8B68A416E99428F323E8A7B27F082E52769CCE6EB99A64C602F6819780818B3` |
| `reports/phase-4/browser-qa/home-en-1024-full.png` | QA tooling | untracked | No | Evidence only | No high-confidence secret value detected | `FDA4A2A067304100D5DD0AB32A51B6EA444857982C0ADFA6A98072DDD740C85A` |
| `reports/phase-4/browser-qa/home-en-1024-top.png` | QA tooling | untracked | No | Evidence only | No high-confidence secret value detected | `7E8FCEA10CD91152D51C3FC93A9D9DB064B7239F56D069927C765B630988EE7D` |
| `reports/phase-4/browser-qa/home-en-1440-full.png` | QA tooling | untracked | No | Evidence only | No high-confidence secret value detected | `6B913858881451BA33DB95EF9DBE8FC23FDB3102E7221759AD824EF8A7E582BF` |
| `reports/phase-4/browser-qa/home-en-1440-top.png` | QA tooling | untracked | No | Evidence only | No high-confidence secret value detected | `AB2BFEF2A9AAAB5C0C18F5910A3DE41714C9AF3141C704068C80D85BE6C81254` |
| `reports/phase-4/browser-qa/home-en-1920-full.png` | QA tooling | untracked | No | Evidence only | No high-confidence secret value detected | `15E166DE7A93F0055CF166ED4ACBE6FA1A24684F3E4FAE1F5848A7B6A0F08FF8` |
| `reports/phase-4/browser-qa/home-en-1920-top.png` | QA tooling | untracked | No | Evidence only | No high-confidence secret value detected | `99A0C04381D5EDD520126BEFE89D01F7B1F854C28F62371336170BA1292C6BEE` |
| `reports/phase-4/browser-qa/home-en-360-full.png` | QA tooling | untracked | No | Evidence only | No high-confidence secret value detected | `994B7739CFB507675DEA956784937631F168A724A3D1B4E2EB9C470B0F72EE1C` |
| `reports/phase-4/browser-qa/home-en-360-top.png` | QA tooling | untracked | No | Evidence only | No high-confidence secret value detected | `6A7BFA812DF3135CDD18D8CCE61440700898C8C7F4CF1FFC87B3C51851EAE224` |
| `reports/phase-4/browser-qa/home-en-390-full.png` | QA tooling | untracked | No | Evidence only | No high-confidence secret value detected | `FF7B1D4BD304102BB73BABB06D956EE0CC8B535CC6E7E1F57553D6B5998AE113` |
| `reports/phase-4/browser-qa/home-en-390-top.png` | QA tooling | untracked | No | Evidence only | No high-confidence secret value detected | `74B39DFB6FFE8BCCA24E5A8BD307BB1A38E51767258C6C192268B3290F229CA4` |
| `reports/phase-4/browser-qa/home-en-430-full.png` | QA tooling | untracked | No | Evidence only | No high-confidence secret value detected | `06263FA4B457B994709EF82668DA6FD2FB61312AACE2BDEFD5C89BA1E598DD4A` |
| `reports/phase-4/browser-qa/home-en-430-top.png` | QA tooling | untracked | No | Evidence only | No high-confidence secret value detected | `2BD10B61417AD440850717EC019EB3B79CC4609CF1EB7C45AF45A1D70C101649` |
| `reports/phase-4/browser-qa/home-en-768-full.png` | QA tooling | untracked | No | Evidence only | No high-confidence secret value detected | `3987C1ACC32E69D7F088C7D8DC7D51C6B120165E338B191292C35A88D27E9EB6` |
| `reports/phase-4/browser-qa/home-en-768-top.png` | QA tooling | untracked | No | Evidence only | No high-confidence secret value detected | `B3BAB78D3F4894305D1088B126DB0E56B4AFCB3917C4C01F77123EC4AF8B7BC0` |
| `reports/phase-4/browser-qa/home-en-desktop-full.png` | QA tooling | untracked | No | Evidence only | No high-confidence secret value detected | `6B913858881451BA33DB95EF9DBE8FC23FDB3102E7221759AD824EF8A7E582BF` |
| `reports/phase-4/browser-qa/home-en-desktop-top.png` | QA tooling | untracked | No | Evidence only | No high-confidence secret value detected | `AB2BFEF2A9AAAB5C0C18F5910A3DE41714C9AF3141C704068C80D85BE6C81254` |
| `reports/phase-4/browser-qa/home-en-mobile-full.png` | QA tooling | untracked | No | Evidence only | No high-confidence secret value detected | `FF7B1D4BD304102BB73BABB06D956EE0CC8B535CC6E7E1F57553D6B5998AE113` |
| `reports/phase-4/browser-qa/home-en-mobile-top.png` | QA tooling | untracked | No | Evidence only | No high-confidence secret value detected | `74B39DFB6FFE8BCCA24E5A8BD307BB1A38E51767258C6C192268B3290F229CA4` |
| `reports/phase-4/browser-qa/home-hi-desktop-full.png` | QA tooling | untracked | No | Evidence only | No high-confidence secret value detected | `86B70BAC9FC456217CE8836F88FD694D5DF1B356504A7861CFF1AA49AA12B5B9` |
| `reports/phase-4/browser-qa/home-hi-desktop-top.png` | QA tooling | untracked | No | Evidence only | No high-confidence secret value detected | `0E92EC42325B12C69ED8C5530B7CF9E5B0BA2F0AD3EE16D32CF300C6AC8B7CD3` |
| `reports/phase-4/browser-qa/home-hi-mobile-full.png` | QA tooling | untracked | No | Evidence only | No high-confidence secret value detected | `A02E83E6B4E6A19B71C66DEF9A3F3AB1CFC78527C0C7FCCBADC8D2B903821EBF` |
| `reports/phase-4/browser-qa/home-hi-mobile-top.png` | QA tooling | untracked | No | Evidence only | No high-confidence secret value detected | `1A2B56CE43BA3A0709C8A73F81835086C39989936BD4894E6B43699E8C76B942` |
| `reports/phase-4/browser-qa/home-mr-desktop-full.png` | QA tooling | untracked | No | Evidence only | No high-confidence secret value detected | `E1BB96C1AB848A7B403BF782FD5344E09AAE12AFA511CAD910980465B933BDDE` |
| `reports/phase-4/browser-qa/home-mr-desktop-top.png` | QA tooling | untracked | No | Evidence only | No high-confidence secret value detected | `8E57136A5AD98E9636AFFA5512EE9F4EE98EDA4A519B45D881C393A8B5803391` |
| `reports/phase-4/browser-qa/home-mr-mobile-full.png` | QA tooling | untracked | No | Evidence only | No high-confidence secret value detected | `86A69CAE1C0E669CD5030800E76F6AAFA98A45EED59F2C6AA49506595564C769` |
| `reports/phase-4/browser-qa/home-mr-mobile-top.png` | QA tooling | untracked | No | Evidence only | No high-confidence secret value detected | `99BD4A663CFA2CF1C32D9F1F160E5DC891F8D8EE18B30E859B85E6447DB50FAA` |
| `reports/phase-4/browser-qa/mobile-drawer-390.png` | QA tooling | untracked | No | Evidence only | No high-confidence secret value detected | `07739A18AC2A8ADD229A14C8F2C9475768ADC1C9B210DE24221550BB70E00DC1` |
| `reports/phase-4/browser-qa/not-found-desktop-full.png` | QA tooling | untracked | No | Evidence only | No high-confidence secret value detected | `658C5185DEAC82286992C1D3D1CA7DE009E68AF399901D991A7B666888C0E7B4` |
| `reports/phase-4/browser-qa/not-found-desktop-top.png` | QA tooling | untracked | No | Evidence only | No high-confidence secret value detected | `0AC6A69CE2BE06BF2C934198634879F8698C34214C726E3205FC3A76E07A48F4` |
| `reports/phase-4/browser-qa/not-found-mobile-full.png` | QA tooling | untracked | No | Evidence only | No high-confidence secret value detected | `D7113B864C9F7489E8B11AD95864B1A4E06BEEE2D086866EB3183CF59DB18EC6` |
| `reports/phase-4/browser-qa/not-found-mobile-top.png` | QA tooling | untracked | No | Evidence only | No high-confidence secret value detected | `AE486A4F912E0DA8A75EF84BFE2951099B0F6BF7A59DF859E74B653559F06EE8` |
| `reports/phase-4/browser-qa/qa-results.json` | QA tooling | untracked | No | Evidence only | No high-confidence secret value detected | `14ADEC9B3A028DFBF339B82496827B3E0E247A562E9E8ECD876AE428EF35C56A` |
| `reports/phase-4/browser-qa/run_axe_check.py` | QA tooling | untracked | No | Evidence only | No high-confidence secret value detected | `199B3C20C864A9C499BBDA2E85645EFE9D06649F541A724067DC312756ECC277` |
| `reports/phase-4/browser-qa/section-about-1440.png` | QA tooling | untracked | No | Evidence only | No high-confidence secret value detected | `089F50AE030A534DF907AAE5763949EBDEB1F01D7D5827A862B3D2EBB63A9B4F` |
| `reports/phase-4/browser-qa/section-contact-1440.png` | QA tooling | untracked | No | Evidence only | No high-confidence secret value detected | `CB54BF5FD63958C9B5DD241BFBFA6210EA52213CB4EA81E0E31BDFDFDB1196AF` |
| `reports/phase-4/browser-qa/section-home-1440.png` | QA tooling | untracked | No | Evidence only | No high-confidence secret value detected | `B65C474C0C820FE55D48FB76DFDC4D565ADBFC6AEB6EE49D8FB57A0B0A8E08A2` |
| `reports/phase-4/browser-qa/section-process-1440.png` | QA tooling | untracked | No | Evidence only | No high-confidence secret value detected | `472F906724067A9A833633950D13E4E40D9B3D4B031D8E753A19C0EE05DC7986` |
| `reports/phase-4/browser-qa/section-services-1440.png` | QA tooling | untracked | No | Evidence only | No high-confidence secret value detected | `7165D8EDF319D7D06CEF5A91D521C44FF97C680F37066F2CA6B23C9625191399` |
| `reports/phase-4/browser-qa/section-why-1440.png` | QA tooling | untracked | No | Evidence only | No high-confidence secret value detected | `FAF927F83D91C2A3AD0F2C53CD5AFF1853C9CB6E8553311D7A3D825FBE9BC615` |
| `reports/phase-4/browser-qa/section-work-1440.png` | QA tooling | untracked | No | Evidence only | No high-confidence secret value detected | `CBDADB23750236C3B562313058E6CCABCC1EB348C49A33C0F4E8FE3ABE433D64` |
| `reports/phase-5/DEPLOYMENT_VERIFICATION.md` | Reports | untracked | No | Evidence only | No high-confidence secret value detected | `5F0C68BE9C4E1E2B52E6AC319503F148AA0DFB17A4374496A6FB45117CF2571D` |
| `reports/phase-5/FIRST_CUSTOMER_DRY_RUN.md` | Reports | untracked | No | Evidence only | No high-confidence secret value detected | `4255AB9E65C11E6C14C2C18993083BEE43D787B2E1D2E990008933AACA6A7B6E` |
| `reports/phase-5/GO_LIVE_AUDIT.md` | Reports | untracked | No | Evidence only | No high-confidence secret value detected | `3991D333200CF3E7BF7FA8E82D6A976CBC63051694C15C324EDDD0DF777721FB` |
| `reports/phase-5/RELEASE_FILE_MANIFEST.md` | Reports | untracked | No | Evidence only | No high-confidence secret value detected | `53A5DF1EC9C59A7A161285108D1826327DC23440726E5F0EB093423CDEFD14E6` |
| `reports/phase-5/SUPABASE_FINAL_VERIFICATION.md` | Reports | untracked | No | Evidence only | No high-confidence secret value detected | `A20FE724BF9DF8102BABA2AF87C6CCE7FA8B94B0CB462D988376383DD524DB9D` |
| `reports/phase-6/ACCESS_AND_AUTHORIZATION_MATRIX.md` | Reports | untracked | No | Evidence only | No high-confidence secret value detected | `D75C31FAD047C028F1DEA6E4700D699314221A9C99D1D177DE3D0924CE947D6A` |
| `reports/phase-6/BACKUP_AND_MONITORING_READINESS.md` | Reports | untracked | No | Evidence only | No high-confidence secret value detected | `989A4A40DA73B0C71F45DAA8E59869FDE5CDC9D0E985A16635D33F9C50CB5205` |
| `reports/phase-6/DEPLOYMENT_AND_ROLLBACK_DESIGN.md` | Reports | untracked | No | Evidence only | No high-confidence secret value detected | `4CBB7FE395AF9E0137FFB390E24E34CF9BB2DBDC2AF3FEE309EDD56628EFFA7A` |
| `reports/phase-6/INFRASTRUCTURE_AUDIT.md` | Reports | untracked | No | Evidence only | No high-confidence secret value detected | `9AF854E217375177E9C703A9B33D790E7FE5E0DD3440D8A3AFC1009A2891FDC5` |
| `reports/phase-6/LIVE_INFRASTRUCTURE_VERIFICATION.md` | Reports | untracked | No | Evidence only | No high-confidence secret value detected | `32BF404BA631D2B7E90EF38383FABFAE59B5E040576DC8D370F8C70CFF0E5E7C` |
| `reports/phase-6/STAGING_ACCEPTANCE_REPORT.md` | Reports | untracked | No | Evidence only | No high-confidence secret value detected | `E3EE22E2D85D7A00A3DA2009A278B9FF69DCBE85532704567405E14E0130E104` |
| `reports/phase-6/STAGING_SETUP_RUNBOOK.md` | Reports | untracked | No | Evidence only | No high-confidence secret value detected | `081BF61C29F5DC1A9CFFDA00F32A0FCB18B2193B0FE0AFB430DDBC9D6F0A70DA` |
| `reports/phase-6/SUPABASE_ACCESS_AND_STAGING_RUNBOOK.md` | Reports | untracked | No | Evidence only | No high-confidence secret value detected | `188AB62EA9E943D42CF187DE2C978081B1D614B3AE2D1A7A561D51984D9ED4E4` |
| `reports/phase-6/WORKING_TREE_BACKUP.md` | Reports | untracked | No | Evidence only | No high-confidence secret value detected | `47A7BE2F9D326A3D94EE8030261291332878844924197D8A45D725D5D294ED84` |
| `reports/visual-transformation/BASELINE.md` | QA tooling | untracked | No | Evidence only | No high-confidence secret value detected | `484CCBD7DB891BD3807D3BE5267A2ABF69F7EDDEAA737311A8D3EC7811D82BFE` |
| `reports/visual-transformation/BROWSER_QA.md` | QA tooling | untracked | No | Evidence only | No high-confidence secret value detected | `F11A3557610D1B8A3EF29C6C01723A4E5048A0EEC83BD05970CFFF4D207FE3F1` |
| `reports/visual-transformation/baseline/admin-anon-desktop-full.png` | QA tooling | untracked | No | Evidence only | No high-confidence secret value detected | `66EBAAED64C3F6F5A72F05F5666DAE94F4B069B73E85357AF4EED96BF16606D5` |
| `reports/visual-transformation/baseline/admin-anon-desktop-top.png` | QA tooling | untracked | No | Evidence only | No high-confidence secret value detected | `AF65742C85C0A5C11FD3FEBD7AFE6798C924F719C45A20415F665DDD9BCEC485` |
| `reports/visual-transformation/baseline/admin-anon-mobile-full.png` | QA tooling | untracked | No | Evidence only | No high-confidence secret value detected | `926CB339E8EE0FED1CC45D2AAE82D8CF5889F221313F1BA18CB3519CCC65B9CE` |
| `reports/visual-transformation/baseline/admin-anon-mobile-top.png` | QA tooling | untracked | No | Evidence only | No high-confidence secret value detected | `17EDE39D2FC6C7A4244003C9382D42D877F1B32A243D878F81815B372D2C325A` |
| `reports/visual-transformation/baseline/auth-forgot-desktop-full.png` | QA tooling | untracked | No | Evidence only | No high-confidence secret value detected | `918D68F1EFE3FB767BEDD538E434CE11639C841880CC75D7540AA1BD74090ABD` |
| `reports/visual-transformation/baseline/auth-forgot-desktop-top.png` | QA tooling | untracked | No | Evidence only | No high-confidence secret value detected | `E6AA4E8E07E290DD54373E9D12BA7B57B2CC2C1F92D560D65803134D51059140` |
| `reports/visual-transformation/baseline/auth-forgot-mobile-full.png` | QA tooling | untracked | No | Evidence only | No high-confidence secret value detected | `5F4047FC1E64643E25692C64CDEEC72E106EDE8323A0342D01FCB5DEA031F83B` |
| `reports/visual-transformation/baseline/auth-forgot-mobile-top.png` | QA tooling | untracked | No | Evidence only | No high-confidence secret value detected | `871AF4DEAE59BEEDF6BBA58B9BB9CCE9278D560396409A866FF0E5C822557E9F` |
| `reports/visual-transformation/baseline/auth-login-desktop-full.png` | QA tooling | untracked | No | Evidence only | No high-confidence secret value detected | `66EBAAED64C3F6F5A72F05F5666DAE94F4B069B73E85357AF4EED96BF16606D5` |
| `reports/visual-transformation/baseline/auth-login-desktop-top.png` | QA tooling | untracked | No | Evidence only | No high-confidence secret value detected | `AF65742C85C0A5C11FD3FEBD7AFE6798C924F719C45A20415F665DDD9BCEC485` |
| `reports/visual-transformation/baseline/auth-login-mobile-full.png` | QA tooling | untracked | No | Evidence only | No high-confidence secret value detected | `926CB339E8EE0FED1CC45D2AAE82D8CF5889F221313F1BA18CB3519CCC65B9CE` |
| `reports/visual-transformation/baseline/auth-login-mobile-top.png` | QA tooling | untracked | No | Evidence only | No high-confidence secret value detected | `17EDE39D2FC6C7A4244003C9382D42D877F1B32A243D878F81815B372D2C325A` |
| `reports/visual-transformation/baseline/auth-register-desktop-full.png` | QA tooling | untracked | No | Evidence only | No high-confidence secret value detected | `EF5E866F35D96210168CD6169E0006BA61DE55C91BD4D33403C471746E92E32A` |
| `reports/visual-transformation/baseline/auth-register-desktop-top.png` | QA tooling | untracked | No | Evidence only | No high-confidence secret value detected | `5BA6C667C207EA98A2D8A78799C57BCCA43D017D71896871788783A0D085D61C` |
| `reports/visual-transformation/baseline/auth-register-mobile-full.png` | QA tooling | untracked | No | Evidence only | No high-confidence secret value detected | `48AE195E8813AECF870C8A2E43C9C66D880DE9293C1AB320343BBE00CA6B9F3C` |
| `reports/visual-transformation/baseline/auth-register-mobile-top.png` | QA tooling | untracked | No | Evidence only | No high-confidence secret value detected | `903D62B19C6444C4E873A2D2DF97F5ED74FF22DB685959DD633A850F2DA3E5B8` |
| `reports/visual-transformation/baseline/auth-reset-desktop-full.png` | QA tooling | untracked | No | Evidence only | No high-confidence secret value detected | `835F9AA2E01BDD58B5C1B9D31761E108E6F0E3C5A75610BDEA360151AA0B058E` |
| `reports/visual-transformation/baseline/auth-reset-desktop-top.png` | QA tooling | untracked | No | Evidence only | No high-confidence secret value detected | `7C6D0597D838564A14691340CA5ED07235956E909BC0C89E8618A4A4AD3030A4` |
| `reports/visual-transformation/baseline/auth-reset-mobile-full.png` | QA tooling | untracked | No | Evidence only | No high-confidence secret value detected | `3A95E70F96184F47EC24D9399741C2F60781AE5919AEDA0CE46D05FD1D7BD6A9` |
| `reports/visual-transformation/baseline/auth-reset-mobile-top.png` | QA tooling | untracked | No | Evidence only | No high-confidence secret value detected | `CCD3FF014EAD205C6BEED2416D8A21D4C1F3348641CA463F969F49F91A84270C` |
| `reports/visual-transformation/baseline/baseline-results.json` | QA tooling | untracked | No | Evidence only | No high-confidence secret value detected | `D9C606EB097BC350371FC7457000155F8B8AE786F50C48F1C2DD2D1C1E191027` |
| `reports/visual-transformation/baseline/dashboard-anon-desktop-full.png` | QA tooling | untracked | No | Evidence only | No high-confidence secret value detected | `66EBAAED64C3F6F5A72F05F5666DAE94F4B069B73E85357AF4EED96BF16606D5` |
| `reports/visual-transformation/baseline/dashboard-anon-desktop-top.png` | QA tooling | untracked | No | Evidence only | No high-confidence secret value detected | `AF65742C85C0A5C11FD3FEBD7AFE6798C924F719C45A20415F665DDD9BCEC485` |
| `reports/visual-transformation/baseline/dashboard-anon-mobile-full.png` | QA tooling | untracked | No | Evidence only | No high-confidence secret value detected | `926CB339E8EE0FED1CC45D2AAE82D8CF5889F221313F1BA18CB3519CCC65B9CE` |
| `reports/visual-transformation/baseline/dashboard-anon-mobile-top.png` | QA tooling | untracked | No | Evidence only | No high-confidence secret value detected | `17EDE39D2FC6C7A4244003C9382D42D877F1B32A243D878F81815B372D2C325A` |
| `reports/visual-transformation/baseline/home-en-1024-full.png` | QA tooling | untracked | No | Evidence only | No high-confidence secret value detected | `A252504BEC7204ADC412C14EBA1D151D2CF6656D35FBE0460A9C40DFA9E82302` |
| `reports/visual-transformation/baseline/home-en-1024-top.png` | QA tooling | untracked | No | Evidence only | No high-confidence secret value detected | `AFE37B09097868E95AD1A33D98612A33E11220629A24FB6CCDD899751A6CC6F4` |
| `reports/visual-transformation/baseline/home-en-1440-full.png` | QA tooling | untracked | No | Evidence only | No high-confidence secret value detected | `14905D158566DF06E24875F2A83997B70A2CF950F7EF5B08BCD4208819D570E5` |
| `reports/visual-transformation/baseline/home-en-1440-top.png` | QA tooling | untracked | No | Evidence only | No high-confidence secret value detected | `0A77B70C411B332C80069EA5796C27037330467062C16698DA9DF1442C8DB818` |
| `reports/visual-transformation/baseline/home-en-1920-full.png` | QA tooling | untracked | No | Evidence only | No high-confidence secret value detected | `07276BDB3AFD3612C39AA2CB036DFE28847ACAC07A62FDEE56B317DCD81F98F2` |
| `reports/visual-transformation/baseline/home-en-1920-top.png` | QA tooling | untracked | No | Evidence only | No high-confidence secret value detected | `0BB1F1C68119385E8AB36A54D37E1D20BE277252BA128813FA95F4EBBFE07F9F` |
| `reports/visual-transformation/baseline/home-en-360-full.png` | QA tooling | untracked | No | Evidence only | No high-confidence secret value detected | `1FCF11ECBF67BD1EA9AA20D3628620A424C7529B87A1EBE35889A48280F75346` |
| `reports/visual-transformation/baseline/home-en-360-top.png` | QA tooling | untracked | No | Evidence only | No high-confidence secret value detected | `E3FEBD2E6DAC95D6B457F96D4697756E6EA119A15E8B4BA7D67EC206CFBAB0DC` |
| `reports/visual-transformation/baseline/home-en-390-full.png` | QA tooling | untracked | No | Evidence only | No high-confidence secret value detected | `6945D4DCCE21DAB222BDA79194957BA085B80DE111C6E43A6C658C03A9BAA979` |
| `reports/visual-transformation/baseline/home-en-390-top.png` | QA tooling | untracked | No | Evidence only | No high-confidence secret value detected | `66F837A00F33E9ADD9A46FEAA2E27DCB2A6AFAC5D79CA66E94E838E6B59DB744` |
| `reports/visual-transformation/baseline/home-en-430-full.png` | QA tooling | untracked | No | Evidence only | No high-confidence secret value detected | `974882363B7BF5F7E1E4D524998B1860FD388D6E7F958A892A6053698E0DADF5` |
| `reports/visual-transformation/baseline/home-en-430-top.png` | QA tooling | untracked | No | Evidence only | No high-confidence secret value detected | `6F48A39EA89C9B7979B736D1101D1BEDA563503F5139AD2AC2E3E0A731F62D4E` |
| `reports/visual-transformation/baseline/home-en-768-full.png` | QA tooling | untracked | No | Evidence only | No high-confidence secret value detected | `C053FC98ED5C0E3FF7EB36C0AF3DB595B3B1E5E110B1795FE4A0B5BEF0A766E3` |
| `reports/visual-transformation/baseline/home-en-768-top.png` | QA tooling | untracked | No | Evidence only | No high-confidence secret value detected | `2D997D898BD47478542E2E2455A71616CE507BFFBAC75063CF8DADDB7B2661DC` |
| `reports/visual-transformation/baseline/home-en-desktop-full.png` | QA tooling | untracked | No | Evidence only | No high-confidence secret value detected | `6866054D85FBDDE0C59968F391E1E6D89B2E51966E414C5F69B8805244311548` |
| `reports/visual-transformation/baseline/home-en-desktop-top.png` | QA tooling | untracked | No | Evidence only | No high-confidence secret value detected | `FFC7A05195C28BE41A4EEEDA65B72C097E1A8C9D89296B1CE2FC2AC3410AACA1` |
| `reports/visual-transformation/baseline/home-en-mobile-full.png` | QA tooling | untracked | No | Evidence only | No high-confidence secret value detected | `6945D4DCCE21DAB222BDA79194957BA085B80DE111C6E43A6C658C03A9BAA979` |
| `reports/visual-transformation/baseline/home-en-mobile-top.png` | QA tooling | untracked | No | Evidence only | No high-confidence secret value detected | `66F837A00F33E9ADD9A46FEAA2E27DCB2A6AFAC5D79CA66E94E838E6B59DB744` |
| `reports/visual-transformation/baseline/home-hi-desktop-full.png` | QA tooling | untracked | No | Evidence only | No high-confidence secret value detected | `08D096B5A0A1C8F88CEFB992F3750431F35935D669BA0187416ABAF3C428E23E` |
| `reports/visual-transformation/baseline/home-hi-desktop-top.png` | QA tooling | untracked | No | Evidence only | No high-confidence secret value detected | `D6321E9AEC5E5BB5A86D8230D90756F7E89669C12ADFDD5F2978FF557E8851A5` |
| `reports/visual-transformation/baseline/home-hi-mobile-full.png` | QA tooling | untracked | No | Evidence only | No high-confidence secret value detected | `2FE485A3602147BC362510CDFAB102B6D5632A30B1EEE23EBC0DAA7624273479` |
| `reports/visual-transformation/baseline/home-hi-mobile-top.png` | QA tooling | untracked | No | Evidence only | No high-confidence secret value detected | `77D12623527694DFCEFF2FE28DF0F6D9E322AA546A345208AB4D6AB2B73E65EE` |
| `reports/visual-transformation/baseline/home-mr-desktop-full.png` | QA tooling | untracked | No | Evidence only | No high-confidence secret value detected | `5B844D183A96E58766624CF22AAD59695225ADD7AC13B62293DBE3A3F68B60F1` |
| `reports/visual-transformation/baseline/home-mr-desktop-top.png` | QA tooling | untracked | No | Evidence only | No high-confidence secret value detected | `06252125315272DCC7B7FA569202B4CE4CDFFD589A555A6A1D501A73292DDA6B` |
| `reports/visual-transformation/baseline/home-mr-mobile-full.png` | QA tooling | untracked | No | Evidence only | No high-confidence secret value detected | `9FF4A7136F65E5576AA453358FAC856CA6E7723DD583F228FD5BF0A7E2126C02` |
| `reports/visual-transformation/baseline/home-mr-mobile-top.png` | QA tooling | untracked | No | Evidence only | No high-confidence secret value detected | `E73F30E3B54CB8608D88D94D57F7C5D7417CA987256F7168EAF99DD206EB918B` |
| `reports/visual-transformation/baseline/mobile-drawer-390.png` | QA tooling | untracked | No | Evidence only | No high-confidence secret value detected | `FA620C286DFCEA57732498B1FADA89C746C1ABBB87FFBDAD7F5BEADBFDF9729E` |
| `reports/visual-transformation/baseline/not-found-desktop-full.png` | QA tooling | untracked | No | Evidence only | No high-confidence secret value detected | `8CF2EFF248103C5F0A47AA5A0B30E69BBBF8DF41745DD2CB928A58E3B98D5B82` |
| `reports/visual-transformation/baseline/not-found-desktop-top.png` | QA tooling | untracked | No | Evidence only | No high-confidence secret value detected | `C228A9DDFA341551E7229798E708C9551497D673D85E2783BB7FFE5812E0E6B8` |
| `reports/visual-transformation/baseline/not-found-mobile-full.png` | QA tooling | untracked | No | Evidence only | No high-confidence secret value detected | `649675C2346AF070545F31EDAAF0E68ADAFDA77DC29468E4B821F94CD60FCE58` |
| `reports/visual-transformation/baseline/not-found-mobile-top.png` | QA tooling | untracked | No | Evidence only | No high-confidence secret value detected | `C4B491C7A428671C3DCD87DB5A69772857BF53AF83F6CFF138C2B72AA693542F` |
| `reports/visual-transformation/baseline/section-about-1440.png` | QA tooling | untracked | No | Evidence only | No high-confidence secret value detected | `993740D4C2CC02F4A184AA6EA609A58E052653CDEF252F9003993AB641915358` |
| `reports/visual-transformation/baseline/section-contact-1440.png` | QA tooling | untracked | No | Evidence only | No high-confidence secret value detected | `BFA7EFBFAEA593CCF531C38A263A141D16D373F06E2E9F5ADB075AF44873A613` |
| `reports/visual-transformation/baseline/section-home-1440.png` | QA tooling | untracked | No | Evidence only | No high-confidence secret value detected | `85D740D74E75A073BD29DF18CE7CE0FA4C30E03EA8A0D7CAA3E80C953DFD8512` |
| `reports/visual-transformation/baseline/section-process-1440.png` | QA tooling | untracked | No | Evidence only | No high-confidence secret value detected | `347E8EA238A12EF1FEA30DB649F6B72D292763F6EF1CF545B56A6B9396F717E1` |
| `reports/visual-transformation/baseline/section-services-1440.png` | QA tooling | untracked | No | Evidence only | No high-confidence secret value detected | `8BF066C9FC79D00DE77CC869325F2B99B422B58BE6BB317866CE66883547EAFD` |
| `reports/visual-transformation/baseline/section-why-1440.png` | QA tooling | untracked | No | Evidence only | No high-confidence secret value detected | `BAB2CB3FF82CAEAB1823FCA9393A2D4D27B7900C9DA550E78B86AF0A5F66DD46` |
| `reports/visual-transformation/baseline/section-work-1440.png` | QA tooling | untracked | No | Evidence only | No high-confidence secret value detected | `7BD83B51A9D9FED5A7C3BBE373486B08568E9D22E4D87A74598CB1B23CC38253` |
| `reports/visual-transformation/qa/admin-anon-desktop-full.png` | QA tooling | untracked | No | Evidence only | No high-confidence secret value detected | `7508CB0481126C520052F32327063FC880E7EDDE0AD3FBB906CA73F9300D3248` |
| `reports/visual-transformation/qa/admin-anon-desktop-top.png` | QA tooling | untracked | No | Evidence only | No high-confidence secret value detected | `B55857ED8E21B01F5ED14F045DB095DF641A1B3A45741C5EECB6F6933242CB5A` |
| `reports/visual-transformation/qa/admin-anon-mobile-full.png` | QA tooling | untracked | No | Evidence only | No high-confidence secret value detected | `34E8512DE7780542FF35731BC574B64FC8FBAFBDF1A66AE0B70489DB1EA69717` |
| `reports/visual-transformation/qa/admin-anon-mobile-top.png` | QA tooling | untracked | No | Evidence only | No high-confidence secret value detected | `F8B68A416E99428F323E8A7B27F082E52769CCE6EB99A64C602F6819780818B3` |
| `reports/visual-transformation/qa/auth-forgot-desktop-full.png` | QA tooling | untracked | No | Evidence only | No high-confidence secret value detected | `9A6D4F835B4C30F1BD4D6C6ECE16E89432DC77AF36EB46D6CBA1CD957198EA97` |
| `reports/visual-transformation/qa/auth-forgot-desktop-top.png` | QA tooling | untracked | No | Evidence only | No high-confidence secret value detected | `35EC5D4E0B804B9D8ABA8D7DBBC16C7D748FE73EA5163C3608D17B61710B71AA` |
| `reports/visual-transformation/qa/auth-forgot-mobile-full.png` | QA tooling | untracked | No | Evidence only | No high-confidence secret value detected | `B5C0FE56492D7E5D8D26A72B8D2923B889F7672F2C90C4915018800B26407D72` |
| `reports/visual-transformation/qa/auth-forgot-mobile-top.png` | QA tooling | untracked | No | Evidence only | No high-confidence secret value detected | `438A5C78ACFBA22E0BA5F7C0A6BDC26E57D5D77DDF849D2310F42CAC1A11496E` |
| `reports/visual-transformation/qa/auth-login-desktop-full.png` | QA tooling | untracked | No | Evidence only | No high-confidence secret value detected | `7508CB0481126C520052F32327063FC880E7EDDE0AD3FBB906CA73F9300D3248` |
| `reports/visual-transformation/qa/auth-login-desktop-top.png` | QA tooling | untracked | No | Evidence only | No high-confidence secret value detected | `B55857ED8E21B01F5ED14F045DB095DF641A1B3A45741C5EECB6F6933242CB5A` |
| `reports/visual-transformation/qa/auth-login-mobile-full.png` | QA tooling | untracked | No | Evidence only | No high-confidence secret value detected | `34E8512DE7780542FF35731BC574B64FC8FBAFBDF1A66AE0B70489DB1EA69717` |
| `reports/visual-transformation/qa/auth-login-mobile-top.png` | QA tooling | untracked | No | Evidence only | No high-confidence secret value detected | `F8B68A416E99428F323E8A7B27F082E52769CCE6EB99A64C602F6819780818B3` |
| `reports/visual-transformation/qa/auth-register-desktop-full.png` | QA tooling | untracked | No | Evidence only | No high-confidence secret value detected | `B85804F83A4A4D5733612894149C87231AA9764CB13ADEDAA83D0D1D79AD4981` |
| `reports/visual-transformation/qa/auth-register-desktop-top.png` | QA tooling | untracked | No | Evidence only | No high-confidence secret value detected | `B32D3A946A91640CF8A0B887D57A629DA7CA49F25315D9EACC2127420CE54B16` |
| `reports/visual-transformation/qa/auth-register-mobile-full.png` | QA tooling | untracked | No | Evidence only | No high-confidence secret value detected | `2C5BE39E54240CC9FC03B1E43740433AB13CBB6AED8E4C62898092919E008153` |
| `reports/visual-transformation/qa/auth-register-mobile-top.png` | QA tooling | untracked | No | Evidence only | No high-confidence secret value detected | `931B093A8BD62058AF1656CC02BE0C17C0199001096033FF65E5B64BAFC3CE00` |
| `reports/visual-transformation/qa/auth-reset-desktop-full.png` | QA tooling | untracked | No | Evidence only | No high-confidence secret value detected | `EBAC9BB97BDF3C9177C7D3E02F7177FB12AF6224B877DDA5F1AE4C88A59BDC5B` |
| `reports/visual-transformation/qa/auth-reset-desktop-top.png` | QA tooling | untracked | No | Evidence only | No high-confidence secret value detected | `2811924F1A6540B4916FCAF599EA8B1CA678634F08C55C7E3F1FBCA1472325E6` |
| `reports/visual-transformation/qa/auth-reset-mobile-full.png` | QA tooling | untracked | No | Evidence only | No high-confidence secret value detected | `0323AA53229C539038FC9BCBAE2F327C73E8DC215B58D2071E5D852346AFE824` |
| `reports/visual-transformation/qa/auth-reset-mobile-top.png` | QA tooling | untracked | No | Evidence only | No high-confidence secret value detected | `B33D309825CD67DA775953068730455E50B7E364A61078A0AB65B3043608B8E3` |
| `reports/visual-transformation/qa/contact-validation-390.png` | QA tooling | untracked | No | Evidence only | No high-confidence secret value detected | `495894D9421348A2E48752AAAF7B8324BB8E1652F3CF1972D219F1D9FEB3F4EE` |
| `reports/visual-transformation/qa/dashboard-anon-desktop-full.png` | QA tooling | untracked | No | Evidence only | No high-confidence secret value detected | `7508CB0481126C520052F32327063FC880E7EDDE0AD3FBB906CA73F9300D3248` |
| `reports/visual-transformation/qa/dashboard-anon-desktop-top.png` | QA tooling | untracked | No | Evidence only | No high-confidence secret value detected | `B55857ED8E21B01F5ED14F045DB095DF641A1B3A45741C5EECB6F6933242CB5A` |
| `reports/visual-transformation/qa/dashboard-anon-mobile-full.png` | QA tooling | untracked | No | Evidence only | No high-confidence secret value detected | `34E8512DE7780542FF35731BC574B64FC8FBAFBDF1A66AE0B70489DB1EA69717` |
| `reports/visual-transformation/qa/dashboard-anon-mobile-top.png` | QA tooling | untracked | No | Evidence only | No high-confidence secret value detected | `F8B68A416E99428F323E8A7B27F082E52769CCE6EB99A64C602F6819780818B3` |
| `reports/visual-transformation/qa/home-en-1024-full.png` | QA tooling | untracked | No | Evidence only | No high-confidence secret value detected | `FDA4A2A067304100D5DD0AB32A51B6EA444857982C0ADFA6A98072DDD740C85A` |
| `reports/visual-transformation/qa/home-en-1024-top.png` | QA tooling | untracked | No | Evidence only | No high-confidence secret value detected | `7E8FCEA10CD91152D51C3FC93A9D9DB064B7239F56D069927C765B630988EE7D` |
| `reports/visual-transformation/qa/home-en-1440-full.png` | QA tooling | untracked | No | Evidence only | No high-confidence secret value detected | `6B913858881451BA33DB95EF9DBE8FC23FDB3102E7221759AD824EF8A7E582BF` |
| `reports/visual-transformation/qa/home-en-1440-top.png` | QA tooling | untracked | No | Evidence only | No high-confidence secret value detected | `AB2BFEF2A9AAAB5C0C18F5910A3DE41714C9AF3141C704068C80D85BE6C81254` |
| `reports/visual-transformation/qa/home-en-1920-full.png` | QA tooling | untracked | No | Evidence only | No high-confidence secret value detected | `642BB8DAA323D0B0123220DBFFAEEBE41029606E2B4FB780F4743E6BE246E039` |
| `reports/visual-transformation/qa/home-en-1920-top.png` | QA tooling | untracked | No | Evidence only | No high-confidence secret value detected | `99A0C04381D5EDD520126BEFE89D01F7B1F854C28F62371336170BA1292C6BEE` |
| `reports/visual-transformation/qa/home-en-360-full.png` | QA tooling | untracked | No | Evidence only | No high-confidence secret value detected | `994B7739CFB507675DEA956784937631F168A724A3D1B4E2EB9C470B0F72EE1C` |
| `reports/visual-transformation/qa/home-en-360-top.png` | QA tooling | untracked | No | Evidence only | No high-confidence secret value detected | `6A7BFA812DF3135CDD18D8CCE61440700898C8C7F4CF1FFC87B3C51851EAE224` |
| `reports/visual-transformation/qa/home-en-390-full.png` | QA tooling | untracked | No | Evidence only | No high-confidence secret value detected | `FF7B1D4BD304102BB73BABB06D956EE0CC8B535CC6E7E1F57553D6B5998AE113` |
| `reports/visual-transformation/qa/home-en-390-top.png` | QA tooling | untracked | No | Evidence only | No high-confidence secret value detected | `74B39DFB6FFE8BCCA24E5A8BD307BB1A38E51767258C6C192268B3290F229CA4` |
| `reports/visual-transformation/qa/home-en-430-full.png` | QA tooling | untracked | No | Evidence only | No high-confidence secret value detected | `C96A066DC3CE08B41BFBFF488FB12F25E970B7FEEFE5E4BDE19B388984B252D1` |
| `reports/visual-transformation/qa/home-en-430-top.png` | QA tooling | untracked | No | Evidence only | No high-confidence secret value detected | `2BD10B61417AD440850717EC019EB3B79CC4609CF1EB7C45AF45A1D70C101649` |
| `reports/visual-transformation/qa/home-en-768-full.png` | QA tooling | untracked | No | Evidence only | No high-confidence secret value detected | `3987C1ACC32E69D7F088C7D8DC7D51C6B120165E338B191292C35A88D27E9EB6` |
| `reports/visual-transformation/qa/home-en-768-top.png` | QA tooling | untracked | No | Evidence only | No high-confidence secret value detected | `B3BAB78D3F4894305D1088B126DB0E56B4AFCB3917C4C01F77123EC4AF8B7BC0` |
| `reports/visual-transformation/qa/home-en-desktop-full.png` | QA tooling | untracked | No | Evidence only | No high-confidence secret value detected | `6B913858881451BA33DB95EF9DBE8FC23FDB3102E7221759AD824EF8A7E582BF` |
| `reports/visual-transformation/qa/home-en-desktop-top.png` | QA tooling | untracked | No | Evidence only | No high-confidence secret value detected | `AB2BFEF2A9AAAB5C0C18F5910A3DE41714C9AF3141C704068C80D85BE6C81254` |
| `reports/visual-transformation/qa/home-en-mobile-full.png` | QA tooling | untracked | No | Evidence only | No high-confidence secret value detected | `FF7B1D4BD304102BB73BABB06D956EE0CC8B535CC6E7E1F57553D6B5998AE113` |
| `reports/visual-transformation/qa/home-en-mobile-top.png` | QA tooling | untracked | No | Evidence only | No high-confidence secret value detected | `74B39DFB6FFE8BCCA24E5A8BD307BB1A38E51767258C6C192268B3290F229CA4` |
| `reports/visual-transformation/qa/home-hi-desktop-full.png` | QA tooling | untracked | No | Evidence only | No high-confidence secret value detected | `86B70BAC9FC456217CE8836F88FD694D5DF1B356504A7861CFF1AA49AA12B5B9` |
| `reports/visual-transformation/qa/home-hi-desktop-top.png` | QA tooling | untracked | No | Evidence only | No high-confidence secret value detected | `0E92EC42325B12C69ED8C5530B7CF9E5B0BA2F0AD3EE16D32CF300C6AC8B7CD3` |
| `reports/visual-transformation/qa/home-hi-mobile-full.png` | QA tooling | untracked | No | Evidence only | No high-confidence secret value detected | `A02E83E6B4E6A19B71C66DEF9A3F3AB1CFC78527C0C7FCCBADC8D2B903821EBF` |
| `reports/visual-transformation/qa/home-hi-mobile-top.png` | QA tooling | untracked | No | Evidence only | No high-confidence secret value detected | `1A2B56CE43BA3A0709C8A73F81835086C39989936BD4894E6B43699E8C76B942` |
| `reports/visual-transformation/qa/home-mr-desktop-full.png` | QA tooling | untracked | No | Evidence only | No high-confidence secret value detected | `E1BB96C1AB848A7B403BF782FD5344E09AAE12AFA511CAD910980465B933BDDE` |
| `reports/visual-transformation/qa/home-mr-desktop-top.png` | QA tooling | untracked | No | Evidence only | No high-confidence secret value detected | `8E57136A5AD98E9636AFFA5512EE9F4EE98EDA4A519B45D881C393A8B5803391` |
| `reports/visual-transformation/qa/home-mr-mobile-full.png` | QA tooling | untracked | No | Evidence only | No high-confidence secret value detected | `DA19B95DD16A3AEF090E35802CF17D95E3B133566FAEC7C6C611EF890FD6D403` |
| `reports/visual-transformation/qa/home-mr-mobile-top.png` | QA tooling | untracked | No | Evidence only | No high-confidence secret value detected | `99BD4A663CFA2CF1C32D9F1F160E5DC891F8D8EE18B30E859B85E6447DB50FAA` |
| `reports/visual-transformation/qa/login-error-final.png` | QA tooling | untracked | No | Evidence only | No high-confidence secret value detected | `5F86979E6E61FFADBFA4FEF9AA8E554C6571846BE1E534479043EB6126875B4C` |
| `reports/visual-transformation/qa/mobile-drawer-390.png` | QA tooling | untracked | No | Evidence only | No high-confidence secret value detected | `07739A18AC2A8ADD229A14C8F2C9475768ADC1C9B210DE24221550BB70E00DC1` |
| `reports/visual-transformation/qa/not-found-desktop-full.png` | QA tooling | untracked | No | Evidence only | No high-confidence secret value detected | `658C5185DEAC82286992C1D3D1CA7DE009E68AF399901D991A7B666888C0E7B4` |
| `reports/visual-transformation/qa/not-found-desktop-top.png` | QA tooling | untracked | No | Evidence only | No high-confidence secret value detected | `0AC6A69CE2BE06BF2C934198634879F8698C34214C726E3205FC3A76E07A48F4` |
| `reports/visual-transformation/qa/not-found-mobile-full.png` | QA tooling | untracked | No | Evidence only | No high-confidence secret value detected | `D7113B864C9F7489E8B11AD95864B1A4E06BEEE2D086866EB3183CF59DB18EC6` |
| `reports/visual-transformation/qa/not-found-mobile-top.png` | QA tooling | untracked | No | Evidence only | No high-confidence secret value detected | `AE486A4F912E0DA8A75EF84BFE2951099B0F6BF7A59DF859E74B653559F06EE8` |
| `reports/visual-transformation/qa/qa-results.json` | QA tooling | untracked | No | Evidence only | No high-confidence secret value detected | `51D54559A10A548BD7E32F4179C70BEECA18152913513ADCD6AF47B74F6F810E` |
| `reports/visual-transformation/qa/section-about-1440.png` | QA tooling | untracked | No | Evidence only | No high-confidence secret value detected | `089F50AE030A534DF907AAE5763949EBDEB1F01D7D5827A862B3D2EBB63A9B4F` |
| `reports/visual-transformation/qa/section-contact-1440.png` | QA tooling | untracked | No | Evidence only | No high-confidence secret value detected | `CB54BF5FD63958C9B5DD241BFBFA6210EA52213CB4EA81E0E31BDFDFDB1196AF` |
| `reports/visual-transformation/qa/section-home-1440.png` | QA tooling | untracked | No | Evidence only | No high-confidence secret value detected | `B65C474C0C820FE55D48FB76DFDC4D565ADBFC6AEB6EE49D8FB57A0B0A8E08A2` |
| `reports/visual-transformation/qa/section-process-1440.png` | QA tooling | untracked | No | Evidence only | No high-confidence secret value detected | `472F906724067A9A833633950D13E4E40D9B3D4B031D8E753A19C0EE05DC7986` |
| `reports/visual-transformation/qa/section-services-1440.png` | QA tooling | untracked | No | Evidence only | No high-confidence secret value detected | `7165D8EDF319D7D06CEF5A91D521C44FF97C680F37066F2CA6B23C9625191399` |
| `reports/visual-transformation/qa/section-why-1440.png` | QA tooling | untracked | No | Evidence only | No high-confidence secret value detected | `FAF927F83D91C2A3AD0F2C53CD5AFF1853C9CB6E8553311D7A3D825FBE9BC615` |
| `reports/visual-transformation/qa/section-work-1440.png` | QA tooling | untracked | No | Evidence only | No high-confidence secret value detected | `CBDADB23750236C3B562313058E6CCABCC1EB348C49A33C0F4E8FE3ABE433D64` |
| `scripts/audit_a11y.py` | QA tooling | clean tracked (ignored or generated) | No | Required for verification | No high-confidence secret value detected | `E5B6F5F597415307AAF2F0A429ED7FCC3809A085068DF2A032D47D00FD507BFA` |
| `scripts/build_emblem.py` | QA tooling | clean tracked (ignored or generated) | No | Required for verification | No high-confidence secret value detected | `C26657F26CFFF3B6A32ADCACC085B4603E2F424CD46EEF102A71054421C139A3` |
| `scripts/build_favicons.py` | QA tooling | clean tracked (ignored or generated) | No | Required for verification | No high-confidence secret value detected | `EF7C71F0CC2B85EA310E26F5A0FF1A36847E5C58330AD62C5CF151158EC8CA6C` |
| `scripts/capture_visual_baseline.py` | QA tooling | untracked | No | Required for verification | No high-confidence secret value detected | `3FF89958D8D8F660DF2F2206846EBE5B3F3B4356FE399857E89F7BF5F8A70F79` |
| `scripts/capture_visual_qa.py` | QA tooling | untracked | No | Required for verification | No high-confidence secret value detected | `49D7D090393BC197AE0BC1D725E3434F75F9218D9A6B0DDFB6E8B9E3BC291495` |
| `scripts/compare_emblems.py` | QA tooling | clean tracked (ignored or generated) | No | Required for verification | No high-confidence secret value detected | `BED3F46013B0C8AF785E4342269ED3222E0F762F288A84E33A22EC7C5D4A430D` |
| `scripts/phase6_release_snapshot.py` | QA tooling | untracked | No | Required for verification | No high-confidence secret value detected | `CE8CD0407791FA72FD09AC39EDBDEB237C2CC8ED6531C7D08A618613165E6C32` |
| `scripts/render_svg.py` | QA tooling | clean tracked (ignored or generated) | No | Required for verification | No high-confidence secret value detected | `2C21CC023D39F5D6BAA01751577E525F28D8DC58C3B7C79DB6623EE600170B01` |
| `scripts/verify.py` | QA tooling | clean tracked (ignored or generated) | No | Required for verification | No high-confidence secret value detected | `721A67129011DFB9CE4EEA84072F89032470B84AB0C21022DC85AD596092BC6B` |
| `scripts/verify_contact.py` | QA tooling | clean tracked (ignored or generated) | No | Required for verification | No high-confidence secret value detected | `2D677FA2F265F3CF958E447724D6B652539E09BD4F3B6A74BDC9B856106EA09C` |
| `scripts/verify_emblem_live.py` | QA tooling | clean tracked (ignored or generated) | No | Required for verification | No high-confidence secret value detected | `8FBD929EB05AD2828D0614DFF64518EA76202391571D95F768FF756E1A43EDCB` |
| `scripts/verify_stage_2d.py` | QA tooling | clean tracked (ignored or generated) | No | Required for verification | No high-confidence secret value detected | `501757CEBC95F5E6D56765D1F701731E0BF8DE01074FCD58F7D9EE515C630B95` |
| `src/actions/admin.ts` | Runtime-critical application source | modified tracked | Yes | Required | No high-confidence secret value detected | `CF957827C7A2135EC647F57D3DDF937CDBC778B9163E96595AD1036638C2EF71` |
| `src/actions/auth.ts` | Runtime-critical application source | modified tracked | Yes | Required | No high-confidence secret value detected | `C429E3A650BD69DC4CE59BFA18EBE06C47E02C8DA4D8B961659E02E3AFE1222B` |
| `src/app/[locale]/[...rest]/page.tsx` | Runtime-critical application source | clean tracked (ignored or generated) | Yes | Required | No high-confidence secret value detected | `69E1AD44A465E8D6471DA711C7F68CB0AD0938F9E316C805C00779834D7FAED7` |
| `src/app/[locale]/admin/customers/page.tsx` | Runtime-critical application source | modified tracked | Yes | Required | No high-confidence secret value detected | `76BC7F23F2722AF45D46D00DC4AB807EA0F7113513C9FCECB12DE3AD8D504D31` |
| `src/app/[locale]/admin/enquiries/page.tsx` | Runtime-critical application source | modified tracked | Yes | Required | No high-confidence secret value detected | `F088247F6175E4110DC2DFCAB742EABE749A75603239001FD73B228D6A04B4C3` |
| `src/app/[locale]/admin/page.tsx` | Runtime-critical application source | modified tracked | Yes | Required | No high-confidence secret value detected | `EBB7D302C777C91A58C9A9B803E9CE1C2E5676D2F2D4F0503169D486FDEFCF98` |
| `src/app/[locale]/admin/projects/page.tsx` | Runtime-critical application source | modified tracked | Yes | Required | No high-confidence secret value detected | `D867591C29F152C73C74A585E29E9689589C1E73498C751CEE19D41929F718D2` |
| `src/app/[locale]/auth/forgot-password/page.tsx` | Runtime-critical application source | modified tracked | Yes | Required | No high-confidence secret value detected | `6EB305778EEAF0AE6BF3FE8EEE9F99647E752450287BC5A98D4F0E53C36D2B6F` |
| `src/app/[locale]/auth/login/page.tsx` | Runtime-critical application source | modified tracked | Yes | Required | No high-confidence secret value detected | `A14680B0FE780F59AC1F1976A7B27F8085BDE9C21693213EC05F55D91CBCE064` |
| `src/app/[locale]/auth/register/page.tsx` | Runtime-critical application source | modified tracked | Yes | Required | No high-confidence secret value detected | `C0E77D8BD7556A7B8D4E3938281F172080AB4E6F260DD44D1A8BC70A52803A8D` |
| `src/app/[locale]/auth/reset-password/ResetPasswordSession.tsx` | Runtime-critical application source | modified tracked | Yes | Required | No high-confidence secret value detected | `0AF366FDA62361433B56D130B9BE72C5001B53B442A7F7FFF373F645A9A35703` |
| `src/app/[locale]/auth/reset-password/page.tsx` | Runtime-critical application source | modified tracked | Yes | Required | No high-confidence secret value detected | `7240C8686A3CAFFBCB95B9AE574F7BA885AA5A5DB94B8B8D5E25C28D20F4DCE9` |
| `src/app/[locale]/dashboard/page.tsx` | Runtime-critical application source | modified tracked | Yes | Required | No high-confidence secret value detected | `D890F59D3C1624C6123892C506BE6332D9D2B911A206F2D11AC41C36D563D44C` |
| `src/app/[locale]/dashboard/profile/page.tsx` | Runtime-critical application source | modified tracked | Yes | Required | No high-confidence secret value detected | `AF24F6EAEDAEA3F1D1DA68296C962E49C713ED67725CD833AFBC2AC584B70CCA` |
| `src/app/[locale]/dashboard/projects/[id]/page.tsx` | Runtime-critical application source | modified tracked | Yes | Required | No high-confidence secret value detected | `03422AB4F5EA8A874933F776B43F11A53E21FB355A89DBEA3655995496EF2F4D` |
| `src/app/[locale]/dashboard/projects/page.tsx` | Runtime-critical application source | modified tracked | Yes | Required | No high-confidence secret value detected | `24CFB0E677FF70F4E3C0AD0591A19516F41D83182D549523F11CA1492C42660D` |
| `src/app/[locale]/layout.tsx` | Runtime-critical application source | modified tracked | Yes | Required | No high-confidence secret value detected | `7ADF5F9D4186956F36020A14A440B4F358505986F4EA4E54A461DFB8D18BBF47` |
| `src/app/[locale]/not-found.tsx` | Runtime-critical application source | modified tracked | Yes | Required | No high-confidence secret value detected | `5FF4BB2BE1472D0F0BB39BBAE0B5F62BD59D0E5B397E320E35049F880B194AF3` |
| `src/app/[locale]/page.tsx` | Runtime-critical application source | modified tracked | Yes | Required | No high-confidence secret value detected | `EED138D66F705A0672C7D4A6EE19EF87513632587986268FC5622A5FEB09A2B8` |
| `src/app/apple-icon.png` | Runtime-critical application source | clean tracked (ignored or generated) | Yes | Required | No high-confidence secret value detected | `66266F41114FECD09C5442660A29BDA539F4211D374EC55A7F798A5AA2F79339` |
| `src/app/favicon.ico` | Runtime-critical application source | clean tracked (ignored or generated) | Yes | Required | No high-confidence secret value detected | `EDD513F47FBB31CB38FECAF52E7F31A14690E2D5D95DF9AB9F78AE8FA0BCE5D4` |
| `src/app/globals.css` | Runtime-critical application source | modified tracked | Yes | Required | No high-confidence secret value detected | `7A7793532692CAB5A3D5E496F0F431A2D4804FB7334B37946D88F5696C63B8B6` |
| `src/app/icon.png` | Runtime-critical application source | clean tracked (ignored or generated) | Yes | Required | No high-confidence secret value detected | `CFBD49AD41E9214D182BFE4427020F06493E7A42BC4425510A4AF1B646AEC876` |
| `src/app/icon.svg` | Runtime-critical application source | clean tracked (ignored or generated) | Yes | Required | No high-confidence secret value detected | `C8C50540B9C066B43DDF1DDD572C14905AA37620AFFB78359EAAD212887B64D6` |
| `src/app/robots.ts` | Runtime-critical application source | modified tracked | Yes | Required | No high-confidence secret value detected | `53D730274C7DCE7FA974FB411974A68891D24B7C744CD3CE42B5A3AAE7DB52D0` |
| `src/app/sitemap.ts` | Runtime-critical application source | modified tracked | Yes | Required | No high-confidence secret value detected | `21A811701D291C136DADDB63A7C4C108BC89BD083A10B85C8CCC670AA84A238A` |
| `src/components/brand/Logo.tsx` | Application components | modified tracked | Yes | Required | No high-confidence secret value detected | `8741FE04B5F4E34A91C00E7BD9949AF0083160270AD74D5CBAAB888704B69AFA` |
| `src/components/motion/HeroEntrance.tsx` | Application components | clean tracked (ignored or generated) | Yes | Required | No high-confidence secret value detected | `120D03FE10C2A42D36D4E66C979329CD420084D27B06C53BEEAA3611C7947E6E` |
| `src/components/motion/MotionProvider.tsx` | Application components | clean tracked (ignored or generated) | Yes | Required | No high-confidence secret value detected | `DDF522EBC1F5F87C86D3FD5DCAA2F1C723347A7FB127DBD212AE66E71C3CBA0B` |
| `src/components/motion/ParallaxLayer.tsx` | Application components | clean tracked (ignored or generated) | Yes | Required | No high-confidence secret value detected | `96F4DA5E71A65381BF9AF8B5F81B070F6F3F33F8B94B3051C28278BBD0988554` |
| `src/components/motion/Reveal.tsx` | Application components | clean tracked (ignored or generated) | Yes | Required | No high-confidence secret value detected | `ED34F1A47146CDD5621E5A60F3D872DECEA35CF55753070093869A973ED163E1` |
| `src/components/motion/usePrefersReducedMotion.ts` | Application components | clean tracked (ignored or generated) | Yes | Required | No high-confidence secret value detected | `863CC5AD792FCF50ECC780906F32F197F6E67B4A1B36B0365D74D00921120E5C` |
| `src/components/nav/LanguageSwitcher.tsx` | Application components | modified tracked | Yes | Required | No high-confidence secret value detected | `9EBE0CE8D21A83B735C1A6FCB7654E50898DC4D4E5286207EDAB6839518F7982` |
| `src/components/nav/SiteHeader.tsx` | Application components | modified tracked | Yes | Required | No high-confidence secret value detected | `D7C85A09725479466A3A32CEFD89940C97256EB8341C946832DC3525E601A174` |
| `src/components/portals/PortalChrome.tsx` | Application components | untracked | Yes | Required | No high-confidence secret value detected | `558EEDDD86FE208BD1C4E6E82C40C2CB2D565EDA86DB58558AD0FC3C0AC07286` |
| `src/components/sections/BrandIntro.tsx` | Application components | modified tracked | Yes | Required | No high-confidence secret value detected | `B1E0F326A73E7042854D4A2790F3AD032705B12E934D10BAEB0AE176978C239A` |
| `src/components/sections/ContactCTA.tsx` | Application components | modified tracked | Yes | Required | No high-confidence secret value detected | `72F93E1CDFADC11A3801F5915562080280FEC40326D687EA0335CD6B35F1DCDE` |
| `src/components/sections/Hero.tsx` | Application components | modified tracked | Yes | Required | No high-confidence secret value detected | `AED8916AB90B73477B9768F6B5245A3BA721DC1B13773D3BCD6A1562665941A5` |
| `src/components/sections/Process.tsx` | Application components | modified tracked | Yes | Required | No high-confidence secret value detected | `EA5CD237CE61E76AB5EC05B4B8D3F5F3650EC5BE760AE2D68ADD43FAA5E8652E` |
| `src/components/sections/SectionShell.tsx` | Application components | modified tracked | Yes | Required | No high-confidence secret value detected | `1B7C40772972C00935C983206134F6C980DD345329022AD17007FB31EACAE6B8` |
| `src/components/sections/Services.tsx` | Application components | modified tracked | Yes | Required | No high-confidence secret value detected | `CE733A12B18DA388C5CBBBCC0CC2EB5B6A2305669FEC09AED16AA13FC299A25A` |
| `src/components/sections/SiteFooter.tsx` | Application components | modified tracked | Yes | Required | No high-confidence secret value detected | `73718AB31A44FAE6E3090B3A73B6C78E075BFA0A1123C0A0B1DB389BF351081B` |
| `src/components/sections/WhyEllixorrr.tsx` | Application components | modified tracked | Yes | Required | No high-confidence secret value detected | `34EAAD748DC88ABA0CBC078C38338128C63F85DEE08853F204BB47AACDDA05AB` |
| `src/components/sections/Work.tsx` | Application components | modified tracked | Yes | Required | No high-confidence secret value detected | `C8792FC58858925775B9075C3F9F1997E61B25E40487BF4C8B3A9BCF35301F59` |
| `src/components/threeui/EmeraldHorizonBackground.tsx` | Application components | clean tracked (ignored or generated) | Yes | Required | No high-confidence secret value detected | `29E2B46CA2FD9923EDB597AFD2BF3B2480ECEE55305E73E588CC0671163E3482` |
| `src/components/threeui/EmeraldHorizonField.tsx` | Application components | clean tracked (ignored or generated) | Yes | Required | No high-confidence secret value detected | `DB7DB218394C9660405192A01906C4F6E9A69970FE24B797534BA3EE5F5DF8B2` |
| `src/components/threeui/emeraldHorizonShaders.ts` | Application components | clean tracked (ignored or generated) | Yes | Required | No high-confidence secret value detected | `763C59AAAEEEA0DC59DDB4AA47505D0A89A30CCC6B7747657DF74657B1295C57` |
| `src/components/ui/AuthShell.tsx` | Application components | untracked | Yes | Required | No high-confidence secret value detected | `4B9DC3999330D119AD81BD08F3B125AADCB9E5CAA10A6E151C70F5EAB128DCC9` |
| `src/components/ui/FeedbackBanner.tsx` | Application components | modified tracked | Yes | Required | No high-confidence secret value detected | `5BFC76CD5D4986F17EA18575DB3820BC05D26270A802EECD24234E3CB24667FC` |
| `src/components/ui/SubmitButton.tsx` | Application components | modified tracked | Yes | Required | No high-confidence secret value detected | `03A2B737A1878C175EE06E9A60861F7128A485545BAC652E4AB67B6D9BFF454E` |
| `src/config.ts` | Runtime-critical application source | clean tracked (ignored or generated) | Yes | Required | No high-confidence secret value detected | `BBCE68FC1B9D4CB0DEF83CDAC13C163CB6077A5A9907F2489913C9122F26AA58` |
| `src/i18n/config.ts` | Runtime-critical application source | clean tracked (ignored or generated) | Yes | Required | No high-confidence secret value detected | `FE95145E8D2339B2581322E3E76E6CD400210CE109BB424CE6B8379A38584810` |
| `src/i18n/dictionaries.ts` | Runtime-critical application source | clean tracked (ignored or generated) | Yes | Required | No high-confidence secret value detected | `F9880F0B78254D5644A12AF59581DC22CF92974BFDE91909CE896A4E3101D1E2` |
| `src/i18n/locales/en.ts` | Runtime-critical application source | modified tracked | Yes | Required | No high-confidence secret value detected | `E85885869169801D34508C067681D7BFD3127FF4DE7B225755F1AF08C5DE8765` |
| `src/i18n/locales/hi.ts` | Runtime-critical application source | modified tracked | Yes | Required | No high-confidence secret value detected | `7A56B16603D161EAA7767BA154E00A5D31C9E745C3085059D9A54875873BF768` |
| `src/i18n/locales/mr.ts` | Runtime-critical application source | modified tracked | Yes | Required | No high-confidence secret value detected | `97FC5812F3566AB868995D3A12B865379CB8C90B8F03C7D72A7B0F94C8FCA406` |
| `src/i18n/types.ts` | Runtime-critical application source | clean tracked (ignored or generated) | Yes | Required | No high-confidence secret value detected | `A33E2E9C3472D45310522E87E0457BE3E2868550E504C22CFF478AC52FA5E12F` |
| `src/lib/admin-data.ts` | Shared libraries | clean tracked (ignored or generated) | Yes | Required | No high-confidence secret value detected | `79B5B7CE37E29FEC6D798E79F1EC3C5952631241F948DE5F137697D8A1030200` |
| `src/lib/feedback.ts` | Shared libraries | modified tracked | Yes | Required | No high-confidence secret value detected | `D4F7D283FEF1C76FB57336D168D38F6A11C0D6A9BAAB94CC5484373C4B17AF60` |
| `src/lib/navigation.ts` | Shared libraries | clean tracked (ignored or generated) | Yes | Required | No high-confidence secret value detected | `5B699D6E374319E23F0FE30C849042C3E5145BD2586E61509D5BE3709A8205FA` |
| `src/lib/portal-labels.ts` | Shared libraries | untracked | Yes | Required | No high-confidence secret value detected | `E62D2CC3BADE17C74F3E6C868B4C13633AAC3B907F38B62886E21F083BD001F6` |
| `src/lib/profiles.ts` | Shared libraries | clean tracked (ignored or generated) | Yes | Required | No high-confidence secret value detected | `0F7CBFFD5307212AA9F5E0636DA8338CB00714756FA798870F027F4FEAA0EF65` |
| `src/lib/services.ts` | Shared libraries | untracked | Yes | Required | No high-confidence secret value detected | `C23B133EF7C1780A2428A9ECA9FA6E04811C3C1C27A929A7C8368709C710F97B` |
| `src/lib/site-config.ts` | Shared libraries | modified tracked | Yes | Required | No high-confidence secret value detected | `B2ED70C742953C0032015568605DBD82DC71D0A8EE1D0FEEC0522D1DB482C315` |
| `src/lib/structured-data.ts` | Shared libraries | modified tracked | Yes | Required | No high-confidence secret value detected | `14635D880AEACC67BFB0E7694370A36748D39CD0AF265A2B1DF0739FEE53F19D` |
| `src/lib/supabase/client.ts` | Shared libraries | modified tracked | Yes | Required | No high-confidence secret value detected | `58B3224815D247EA2B363348FFCB78EE73AE86DB09BE7B2ADE1EF3C1B83A2F01` |
| `src/lib/supabase/enquiry-diagnostics.ts` | Shared libraries | clean tracked (ignored or generated) | Yes | Required | No high-confidence secret value detected | `0F7ADD8498685F6FDCAB3529325E32028122E636F0EFE995B89F30287D37B26A` |
| `src/lib/supabase/env.ts` | Shared libraries | untracked | Yes | Required | No high-confidence secret value detected | `6BDF86510C5517FEDDC8C9B3B43690D95BC24199368828ED0D5F846B6EB747F9` |
| `src/lib/supabase/proxy.ts` | Shared libraries | modified tracked | Yes | Required | No high-confidence secret value detected | `801F97D552430E2602CCDDB40EC1E84A212728387BA17506EE20B5614191CCFA` |
| `src/lib/supabase/server.ts` | Shared libraries | modified tracked | Yes | Required | No high-confidence secret value detected | `A591BA13FBFC651E1A2C8E7631683260F47D3F34913BB2112095BCBFEE2C70A4` |
| `src/lib/supabase/types.ts` | Shared libraries | clean tracked (ignored or generated) | Yes | Required | No high-confidence secret value detected | `B757FC01CE7F27B5F6AF40B1ACA033C53EDBC20B4DABF6EC10728DE73FFDC595` |
| `src/lib/validations.ts` | Shared libraries | modified tracked | Yes | Required | No high-confidence secret value detected | `167D7BA57B5511F9E1C51B0DAD82346725C548231B7DA95AED1E4FF0FD7EBD9C` |
| `src/proxy.ts` | Runtime-critical application source | clean tracked (ignored or generated) | Yes | Required | No high-confidence secret value detected | `B52FB76DEDE71996158C3E38AF22D34CFC3ED25A9B47E7AF4A401A2766215644` |
| `supabase/README.md` | Supabase configuration and migrations | modified tracked | Yes | Required | No high-confidence secret value detected | `BD353CF837AD4740AD1313A16C0D5096EFCA3884D9B152D162E16C38CF8C9B6D` |
| `supabase/migrations/001_initial_schema.sql` | Supabase configuration and migrations | clean tracked (ignored or generated) | Yes | Required | No high-confidence secret value detected | `5023F3304AC05C00969848BC62FDDC76EF6728B2B8BAF00D52A231E5D8E92A9A` |
| `supabase/migrations/002_security_hardening.sql` | Supabase configuration and migrations | clean tracked (ignored or generated) | Yes | Required | No high-confidence secret value detected | `15E7DE8100C091B446E08520316A24EC095B4B1BAA6996D42AD1BE62F20286B5` |
| `supabase/migrations/003_security_hardening.sql` | Supabase configuration and migrations | clean tracked (ignored or generated) | Yes | Required | No high-confidence secret value detected | `F6C21C9990B2077A08DC2BAD80DD0ED80D06F393F2EB6BA3A1A05F281D11FAD0` |
| `supabase/tests/003_security_hardening.test.sql` | Supabase configuration and migrations | clean tracked (ignored or generated) | Yes | Required | No high-confidence secret value detected | `D9A91CA9EBEEF7E5779F59379793ACE1653EE0B4224E710D12CADF658D228868` |
| `tests/admin-validation.test.ts` | Tests | untracked | Indirect | Required for verification | No high-confidence secret value detected | `B93F575BFD36370462D654E45D72DC3FEA06F0D71159F2092A220E7284C04CE5` |
| `tests/contact-consistency.test.ts` | Tests | untracked | Indirect | Required for verification | No high-confidence secret value detected | `536DDD159340242FFA6E728BEEEF707D7D3DACD39BBD2A2DE844F681D60BE441` |
| `tests/enquiry-diagnostics.test.ts` | Tests | clean tracked (ignored or generated) | Indirect | Required for verification | No high-confidence secret value detected | `6D4D237B98F1304D2ED2F6D53F484B1ABC05A45006CC0804B100B2A3BB0813A4` |
| `tests/first-customer-lifecycle.test.ts` | Tests | untracked | Indirect | Required for verification | No high-confidence secret value detected | `D2FCE710F23B2F7F75574E979705F0622F4536AAA7068D74A6691AA54C4B1001` |
| `tests/locales.test.ts` | Tests | modified tracked | Indirect | Required for verification | No high-confidence secret value detected | `D1739E94E2237120497F1A2146A0C7CE1D25AF88D7B1B11DBB7B995B0B752494` |
| `tests/portal-labels.test.ts` | Tests | untracked | Indirect | Required for verification | No high-confidence secret value detected | `AEA6EC09D0224073D356FE26D94775CB011DD1FB678487108A1B3AFF0CD46CD5` |
| `tests/profile-action.test.ts` | Tests | untracked | Indirect | Required for verification | No high-confidence secret value detected | `21E2F9EC740E9530A6DC78CD4AB9B835D0ED8E4E2219F5BCA45D6DC81C8FA3A3` |
| `tests/security.test.ts` | Tests | clean tracked (ignored or generated) | Indirect | Required for verification | No high-confidence secret value detected | `C742CA7C7DC951FDFB4494872E396E1052ECDCDAB9E62596E6728D1031FA90D2` |
| `tests/seo.test.ts` | Tests | untracked | Indirect | Required for verification | No high-confidence secret value detected | `874FF41E6FFDC6861DA7AE70F214EC455F63174536E632776D699E85FD9A03F5` |
| `tests/services.test.ts` | Tests | untracked | Indirect | Required for verification | No high-confidence secret value detected | `DF04F1BC6C359C061AF98A372C1874B29433E5ADA00F3B0E11C2226465DD538F` |
| `tests/supabase-env.test.ts` | Tests | untracked | Indirect | Required for verification | No high-confidence secret value detected | `16B84785272C59F259A234FEA76AB44A6B26811DB363A653EC33B9AEA00C3786` |
| `tsconfig.json` | Build configuration | clean tracked (ignored or generated) | Yes | Required | No high-confidence secret value detected | `5C51DF4C59F4510D8C7DADF07A5C32132228826A3B331DA5E286207B4DF7EF9C` |
| `vitest.config.mts` | Build configuration | clean tracked (ignored or generated) | Yes | Required | No high-confidence secret value detected | `4A9D5C9389537A03DEEA50422EE33EBE3016E398F28EB83B3131C7AE5B6FCB99` |

**Manifest determination:** the intended release inputs reconstruct the complete application without accidental local files, and no secret file or high-confidence secret value was detected. This is a source-integrity result only, not staging or production proof.
