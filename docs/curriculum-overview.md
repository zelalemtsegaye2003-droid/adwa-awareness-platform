# Adwa Cyber — Awareness Platform Curriculum Overview

## Project Mission
Deploy a bilingual (Amharic + English) cyber-safety curriculum as an independent,
standalone platform implementing Ethiopia's **Personal Data Protection Proclamation
No. 1321/2024**. The platform delivers role-tailored training across four
audience segments: Kids (grades 7-10), Teens (grades 9-12), University/
Technical College (PRO), and SME/Government staff (AWARE).

## Curriculum Structure

| Audience | Grade Band | Modules | Duration per Module | Key Legal Framework |
|----------|-----------|---------|---------------------|---------------------|
| **KIDS** | 7-10 | 8 (AW-01 → AW-08) | 15 min | Core obligations of Proclamation 1321/2024 |
| **TEENS** | 9-12 | 2 (AW-09 → AW-10) | 15-20 min | Extended rights & digital footprint |
| **PRO** | University | 2 (AW-12 → AW-13) | 25 min | Log analysis & incident handling |
| **AWARE** | Adult/SME | 2 (AW-14 → AW-15) | 20 min | BEC, data duties, breach reporting |

## Module Catalogue

### Kids (AW-01 → AW-08)
| Code | Topic | Title (Amharic) | Focus |
|------|-------|-----------------|-------|
| AW-01 | passwords | ጠንካራ የይለፍ ቃሎችና መለያዎች | Strong passwords, 2FA, re-use danger |
| AW-02 | phishing | የማታለል መልዕክቶችና ማጭበርበር | Spotting fake messages, four warning signs |
| AW-03 | social_media | የማህበራዊ ሚዲያ ደህንነት | Strangers, fake profiles, permanent posts |
| AW-04 | cyberbullying | በኢንተርኔት ማስጨነቅ — ይሁን፣ አትቀበል፣ ዘግር | Recognise, refuse, report; three R's |
| AW-05 | personal_data | የግል መረጃዎና ግላዊነት | What is personal data; Proclamation 1321/2024 |
| AW-06 | safe_browsing | ደህንነቱ የተጠበቀ አሰሳና ማውረድ | HTTPS, fake downloads, free WiFi traps |
| AW-07 | device_security | የመሣሪያ ደንነት | Screen locks, app permissions, lost device |
| AW-08 | reporting | ችግር ሲከሰት — ማመልከቻ | Five golden steps; who can help in Ethiopia |

### Teens (AW-09 → AW-10)
| Code | Topic | Title (Amharic) | Focus |
|------|-------|-----------------|-------|
| AW-09 | sextortion | ስክስቶርሽን፦ አውቀው በትክክል ምላሽ ስጥ | Recognise, don't pay, report to app/police/Ethio-CERT |
| AW-10 | digital_footprint | የዲጂታል ዱካህ ይከተልሃል | Permanent trace; rights under Proclamation 1321/2024 |

### Pro (AW-12 → AW-13)
| Code | Topic | Title (Amharic) | Focus |
|------|-------|-----------------|-------|
| AW-12 | log_analysis | እንደ ተንታኝ አስ ምዝገባዎችን ማንበብ | Reading auth logs; brute force, impossible travel, privilege abuse |
| AW-13 | incident_handling | የአደጋ ማስተል፦ የመጀመሪያው ሰዓት | NIST lifecycle; first hour containment; Ethio-CERT |

### Aware (AW-14 → AW-15)
| Code | Topic | Title (Amharic) | Focus |
|------|-------|-----------------|-------|
| AW-14 | bec_staff | በሥራ ላይ ፊሺንግና የክፍያ ማታለል | BEC, CEO fraud, telebirr scams; verification culture |
| AW-15 | data_duties | በሥራ ላይ የግ መረ ግዊነት | Proclamation 1321/2024 duties; 72-hour breach reporting |

## RQ2 Instrument (Knowledge Assessment)
- **16-question fixed draw** from the Kids quiz bank (AW-01 → AW-08)
- **PRE/POST pairing**: items 1,3,5,7,9,11,13,15 (PRE) and 2,4,6,8,10,12,14,16 (POST)
- **Purpose**: Attribution of knowledge gain to the curriculum
- **Never enters**: TEENS, PRO, or AWARE modules
- **Delivery**: Server-side resolution in learn APIs

## Language Policy
- **Primary**: Amharic (all content, questions, explanations)
- **Toggle**: English (full translation; no shortened version)
- **Rationale**: Ethiopian learner-first policy; both languages carry full content

## Technical Requirements
- Next.js 16 (App Router) or static HTML export
- Bilingual content pipeline (Amharic → UTF-8, English side-by-side)
- Quiz engine: fixed 16-item draw from Kids bank only
- Audit trail: training completion → per-organization evidence
- Compliance: Proclamation 1321/2024 principles embedded in every module

## Deployment Options
1. **Standalone Next.js app** (`bun run dev` → localhost:3001)
2. **Static HTML export** (`bun run build` → export to S3/Shared volume)
3. **White-label** for Ethiopian schools, NGOs, SMEs
4. **API-first** (JSON data only; embed in existing LMS)

## Compliance Anchoring
Every module explicitly references **Personal Data Protection Proclamation No. 1321/2024**:
- Data minimisation (AW-05, AW-15)
- Purpose limitation (AW-05, AW-15)
- 72-hour breach reporting (AW-15)
- Access control & need-to-know (AW-07, AW-15)
- Data subject rights (AW-05, AW-15)

## Development Roadmap
| Phase | Deliverable | Time |
|-------|-------------|------|
| **P0** | Kids modules + RQ2 instrument | 2-3 weeks |
| **P1** | Teens modules | 3-4 weeks |
| **P2** | Pro modules (log analysis + incident handling) | 4-5 weeks |
| **P3** | Aware modules (BEC + data duties) | 4-5 weeks |
| **P4** | Full bilingual admin dashboard + compliance reporting | 6-8 weeks |

## Licensing
MIT or Apache-2.0 (per organization preference). Includes attribution to original Adwa Cyber project (adwa.music. adwa).

## Contact
For deployment, white-labelling, or custom audience addition (e.g., Arabic, Oromo), contact the platform maintainers.