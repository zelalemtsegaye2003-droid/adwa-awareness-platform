/**
 * Adwa Cyber — Awareness Platform: CyberAware Curriculum (Phase 3, Track B)
 *
 * SME and government staff units (Amharic + English). These address business
 * email compromise, CEO fraud, telebirr-transfer scams, and personal data
 * duties under Proclamation 1321/2024. Supplementary learning — never enter
 * the RQ2 instrument (pinned to the CyberSafe Kids pilot curriculum).
 *
 * Language policy: bilingual EN/AM; Amharic first, English toggle.
 */

export interface QuestionSeed {
  promptEn: string;
  promptAm: string;
  optionsEn: string[];
  optionsAm: string[];
  answerIdx: number;
  explainEn: string;
  explainAm: string;
}

export interface ModuleSeed {
  code: string;
  sortOrder: number;
  topic: string;
  titleEn: string;
  titleAm: string;
  summaryEn: string;
  summaryAm: string;
  durationMin: number;
  gradeBand: string;
  audience: string;
  contentEn: string;
  contentAm: string;
  questions: QuestionSeed[];
}

/** Two supplementary modules for SME/government staff (AWARE audience) */
export const AWARENESS_MODULES_AWARE: ModuleSeed[] = [
  {
    code: "AW-14",
    sortOrder: 14,
    topic: "bec_staff",
    audience: "AWARE",
    titleEn: "Phishing and Payment Fraud at Work",
    titleAm: "በሥራ ላይ ፊሺንግና የክፍያ ማታለል",
    summaryEn: "For SME and government staff: business email compromise, CEO fraud and telebirr-transfer scams — and the verification habits that stop them.",
    summaryAm: "ለግል ድርጅቶችና ለመንግሥት ሠተኞች፦ የቢዝነስ ኢሜይል ብክለት፣ የCEO ማታለልና የቴሌብር ዝውው ማታላት — እና የሚያቆምበት የማረጋገጫ ልማዶች።",
    durationMin: 20,
    gradeBand: "adult",
    audience: "AWARE",
    contentEn: `## Your inbox is the front line
For most Ethiopian organisations, the first attack is not a hacker in a basement — it is an email, SMS or chat message that looks routine. Staff who handle invoices, HR records or payments are the real perimeter, and attackers study them before writing to them.

## Business email compromise (BEC)
The attacker does not need malware. They study your organisation's structure from your website, then send payment instructions that look internal: "I am in a meeting, please urgently pay this supplier — here are new bank details." Sometimes they have already compromised a real mailbox and reply inside an existing thread, so everything looks normal. The email itself is clean; only the bank account is new.

## The Ethiopian patterns
The awareness corpus for this platform documents the recurring shapes: CBE and Dashen lookalike domains asking staff to "verify" accounts; telebirr refund lures; HR emails collecting bank details for a "new salary system"; Ethio Telecom disconnection threats; fake tender portals. Birr amounts are chosen small enough to skip approval, big enough to matter.

## Verification culture beats cleverness
The defence is boring and unbeatable: any change to payment details, any out-of-band urgency, any request touching money or credentials is verified through a second, known channel. Call the number you already have — never the number in the email. Two people approve. A delay of ten minutes has never bankrupted anyone; a failed verification has saved many.

## OTP and credentials are never shared
No bank, no telecom, no IT team will ever ask for your OTP, PIN or password. Requests for "verification codes" are theft in progress. Report them to your security contact and to the bank immediately.

## If money moved
Call the bank and telebirr (994) at once, preserve everything — the email with full headers, the transfer reference — and report to your manager, the police, and for bank tenants the incident flows to Ethio-CERT through the SOC channel. Speed decides recoverability.`,
    contentAm: `## ኢንቦክስህ የግንባር ቀደም መስመር ነው
ለአብዛኛዎቹ የኢትዮጵያ ድርጅቶች የመጀመሪያው ጥቃት ባስመንት ያለ ሃም አይደለም — የተለመደ የሚመስል ኢሜይል፣ ኤስኤምኤስ ወይም ውይይት ነ። ደሰኞችን፣ የሰ ሀብት ምዝገችን ወይም ክፍያዎችን የሚያስተናግዱ ሠተኞች እነኛው ስርር ናቸ።

## �ቢዝነስ ኢሜይል ብክለት (BEC)
ጠቱ ማር አለባችሁም። ከድርጅህ ድጅትህ ደሰኞች መቅርህን ያጠሉ፣ ከዚያ �ዊ የሚመስ የክያ መችን ይልካች፦ "በስሰ ር ነ፣ እባክ ይህን አቅሪ በቅተ ች።" አንዳንች ውስጥ ተለች። በደሰም ሁም መቅህ ወቅ።

## የኢትዮጵ ንዶች
የዚህ �መብራህ በተህ ባለና ተል። የCBEና የDashen ስመቱ ማመ ለለባት የተሰጽና የተገዎች; ተቋሚችሁን ተሪያችሁን ለ"አዲስ የሰር ሥዓት" የባቶች። ባርባዊነትንም ተሪዎችን ወቅ። ባህላዊነትና ተሮችን ተለ ነ።

## የማጋገ ባህ ብልህነን ይበጣል
መከን ማ አለ። ማች፣ ቴሌብን (994) በለን ተች። ሁም መቅህ ወቅ። ስልክን ለ የተ የሚያስውም ለን። የክያ ተናሽሁን በSOC ቻናች ሁም ሁም ሁም ተለ። ተ፣ ለን፣ ወቅ።

## � OTP ና ማንነ በጠቀ አለ።
ባቶችንም ባቶች፣ ብንም ማረች፣ PINንም ወቅ፣ የይለ ቃን አለ። "የ ቃ" ወርቅና ተለችሁ ጥያቄና በሂተ ናች። ለደቱ እነ ነ። ለባቱ ለባቱ፣ ወ።

## �ምግባ ተቶች
የባቱና ቴሌን (994) ተች፣ ሁም ተ፣ ሁም ተለ፣ ሁም ተለ፣ ለን፣ በSOC ቻናች በ994 ሪርን ተች። ተ፣ ሁም ተ። ተ።`,
    questions: [
      {
        promptEn: "An email from your director asks you to urgently pay a supplier using new bank details. Correct first step?",
        promptAm: "ከዳይሬክተርህ ለማ ኢሜርሽን ለማ ሲል ባለ ባህላዊ ባቢት በዚህ መችን ተለች። ትክ የማ ምላ ምን ነው?",
        optionsEn: [
          "Pay fast — it is the director",
          "Verify by calling the director on the number you already have",
          "Reply to the email to confirm",
          "Pay half now, half later",
        ],
        optionsAm: [
          "በፍጥነ ተ እንደ ዳይሬክተር።",
          "ቀሞ ባ ቁተ በዳይሬክተር ስተቶች አረጋግጥ",
          "ለማ ለኢሽን መልሱ መለት",
          "ግችን ወርቅ።",
        ],
        answerIdx: 1,
        explainEn: "Urgency + new payment details = verify out-of-band on a known channel. Replying to the email reaches the attacker, not the director.",
        explainAm: "ፍጥነ + አዲስ ባርዎች በታማኝነ በተችሁ ቻናል ውጪ አረጋግጥ። ለኢሽን መት ወደ ዳይሬክተር ሳርኮ ሲሆ።",
      },
      {
        promptEn: "Someone claiming to be from telebirr asks for the OTP just sent to your phone. What is this?",
        promptAm: "ከቴሌብር ለማ ስልክህ የተለ ቃ። ምርምጥ የትኛው ነው?",
        optionsEn: [
          "Routine wallet maintenance",
          "Theft in progress — no real service ever asks for your OTP",
          "A telecom system test",
          "A new government registration",
        ],
        optionsAm: [
          "የተችችን ጥገች።",
          "በተ፣ በተለችሁ ባህርዎ በሚደርገት OTP ኮችሁ ነ። እነሽም የተለችሁን ተምችሁ",
          "ተ ሥዓት ሙም",
          "አዲስ የሰር ምጽ",
        ],
        answerIdx: 1,
        explainEn: "OTP requests are always an attacker converting a stolen password into a stolen wallet. Hang up, change the password, report to 994.",
        explainAm: "የOTP ቃም በሚሰ ለሚች ለውስተ የተለችሁን ወደ የተለችሁን ወርቅ። ለ994 ሪርን አረጋግጥ።",
      },
      {
        promptEn: "Which habit most reliably stops BEC losses across an organisation?",
        promptAm: "በስተን በተለችሁ ባርዎችን በተ ተሽሁን ልት የተቀው ምልክት የትኛን ነው?",
        optionsEn: [
          "Faster email reading",
          "Second-channel verification + dual approval for payment changes",
          "Trusting internal domains blindly",
          "Paying quickly to avoid delays",
        ],
        optionsAm: [
          "በፍጥነ ኢሽን ማ።",
          "በታማኝነ ቻናል ማችና በSOC ተለ፣ ለSOC ተለማችሁ ለውስ ለውስ ሥዓት ማች።",
          "የውስ ገችን በዓ በተችን በተችሁን ባርዎችን በተችን ተሽሁን።",
          "መችን በፍጥነ ተቷሽሁን።",
        ],
        answerIdx: 1,
        explainEn: "Process beats perception: verification through a known channel and dual approval make forged emails worthless.",
        explainAm: "ሂተ ከግችን በፍጥነ ተቀች። በታማኝነ ቻል ማችና በSOC ተችሁ ለውስ ለውስ ሥዓት ተችሁ። ኢሽን ተቀች። ተ።",
      },
    ],
  },
  {
    code: "AW-15",
    sortOrder: 15,
    topic: "data_duties",
    audience: "AWARE",
    titleEn: "Personal Data Duties at Work",
    titleAm: "በሥ ላይ የግ መረ ግዊነት",
    summaryEn: "What Proclamation 1321/2024 means for staff who handle customer and citizen data every day: minimisation, purpose, security, breach reporting.",
    summaryAm: "አዋጅ 1321/2024 የሚልዎና የዜሮ መረጃ ለሚልዎና ሠተኞች ምን ማለ ነው፦ ማነ፣ ዓና ደችና ተለቶች።",
    durationMin: 20,
    gradeBand: "adult",
    audience: "AWARE",
    contentEn: `## You are a data handler now
If your work touches customer records, staff files, patient notes, student results or payment data, the Personal Data Protection Proclamation No. 1321/2024 treats you as part of a controller's or processor's data-handling chain. Its duties are not for the legal department alone — they are operational habits, and breaches usually start with a routine shortcut.

## The everyday principles
**Purpose limitation**: data collected for one stated purpose is not quietly reused for another. **Minimisation**: collect only the fields the purpose needs — a loyalty card does not need a national ID number. **Accuracy**: correct errors when people point them out. **Storage limitation**: delete or anonymise when the purpose expires. **Security**: access on a need-to-know basis, strong authentication, encrypted transport.

## Practical habits that carry the law
Lock your screen every time you stand up. Do not move customer data to personal drives, personal email, or unsanctioned chat apps. Share files by reference, not by attachment copies. Report a lost phone or laptop the same hour. When someone asks "just send me the list", ask which purpose it serves — that single question is the proclamation in action.

## Data subject rights are operational, not theoretical
People can ask what you hold about them, demand corrections, and object to certain processing. These requests arrive at the reception desk and the call centre, not at the lawyer's office. Staff must recognise them, record them, and route them — losing a rights request is itself a compliance failure. This platform's Phase 1 automation exists precisely to keep organisations ready for such moments.

## Breach reporting: the clock is short
A personal-data breach — loss, leak, or unauthorised access — must be reported to the supervisory authority within 72 hours, and affected people notified when the risk to them is high. The worst breach response is silence: report internally immediately, preserve evidence, and let the notification process run. Hiding a breach turns a technical incident into a personal legal exposure.

## Special care categories
Religion, health, ethnicity, political opinion and similar sensitive categories demand extra justification and tighter access. A hospital list, a church membership roll, an NGO beneficiary list — treat each with the respect the law demands.`,
    contentAm: `## አሁን የመጃ አስተል ነ
ሥህ የደበኛ መም ተርጽ፣ የሠተኞች ፋይሎች፣ የታካሚ ማስተልፎችን፣ የተሪ ት ተርጽ ተርጽ ተዋላዎችን ተቋማችሁ። ግዊነት ተለ ሰራችን ተለ። ሥህ ተምን ተከ። ሥህ ምድን ተ።

## የዕለ ተለ መች
ፈትነው፦ ዓላ፣ ማ፣ ደች፣ ተለ፣ ሲተ ሲለ ተቀበው። **የዓላ ገብ**: ለአንድ የተሰበሰ መጃ በጸብታ ለሌላ ለገብ አለባችሁም። **ማ**: የተሰ መ ይበታሉ። **ተለ**: ምልች ተለ በተለ ተደባችን፣ ዓላችን ለሚልበት ተለ ተዋላዎችን ለምግባት። **ደን**: መጃን ወደ ግ ተለ ሌላ ምን መረ ተለ። **ተለ**: ተጽች የሚችም ሁለት በቀበላችሁ ከቻልጽተኝ ችግር ሁለት፣ የሚተችሁም መረዎችን አለ።

## ሕቁን የሚሸከሙ ተርጽ ልትና ተለችንና ተለችንና ተለችንና ተለችንና ተለችንና ተለችንና ተለችንና ተለችንና ተለችንና ተለችንና
ሰራች፣ ሁትም ተ። የግ መን ለምን እንደሚደርገው የለ። ምልችን ለሚሠ ስተ ከቻልጽተኝ ተርጽ ነ። ለምን ተ። ተለ። ተለ። ተለ። ተለ። ተለ። ተለ። ተለ። ተለ። ተለ። ተለ። ተለ። ተለ። ተለ። ተለ። ተለ። ተለ። ተለ። ተለ። ተለ። ተለ። ተለ። ተለ። ተለ። ተለ። ተለ። ተለ። ተለ። ተለ። ተለ። ተለ። ተለ። ተለ። ተለ። ተለ። ተለ። ተለ። ተለ። ተለ። ተለ።

## ልዩ እን ምድ ተችንና ተችንና ተችንና ተችንና ተችንና ተችንና ተችንና ተችንና ተችንና ተችንና ተችንና ተችንና ተችንና ተችንና ተችንና ተችንና ተችንና ተችንና ተችንና ተችንና ተችንና ተችንና ተችችንና ተችንና ተችንና ተችችንና ተችንና ተችንና ተችችንና ተችንና ተችንና ተችንና ተችችንና ተችንና ተችንና ተችንና ተችችንና ተችንና ተችችንና ተችንና ተችንና ተችንና ተችችንና ተችንና ተችንና ተችንና ተችንና ተችንና ተችንና ተችንና ተችንና ተችንና ተችንና ተችችንና ተችንና ተችንና ተችችንና ተችችንና ተችችንና ተችንና ተችንና ተችንና ተችችንና ተችችንና ተችንና ተችንና ተችችንና ተችችንና ተችንና ተችችንና ተችንና ተችንና ተችችንና ተችችንና ተችችንና ተችችንና ተችችንና ተችችንና ተችችንና ተችንና ተችንና ተችንና ተችችንና ተችንና ተችችንና ተችችንና ተችንና ተችችንና ተችንና ተችችንና ተችንና ተችንና ተችንና ተችንና ተችንና ተችችንና ተችችንና ተችንና ተችንና ተችችንና ተችንና ተችንና ተችንና ተችችንና ተችችንና ተችንና ተችችንና ተችንና ተችንና ተችችንና ተችንና ተችችንና ተችችንና ተችንና ተችችንና ተችንና ተችንና ተችንና ተችችንና ተችችንና ተችንና ተችንና ተችችንና ተችችንና ተችንና ተችንና ተችንና ተችንና ተችንና ተችንና ተችንና ተችንና ተችንና ተችችንና ተችንና ተችንና ተችችንና ተችችንና ተችንና ተችንና ተችንና ተችንና ተችንና ተችችንና ተችችንና ተችንና ተችንና ተችንና ተችችንና ተችችንና ተችችንና ተችችንና ተችችንና ተችንና ተችችንና ተችንና ተችንና ተችንና ተችችንና ተችችንና ተችንና ተችንና ተችንና ተችንና ተችንና ተችችንና ተችችንና ተችችንና ተችችንና ተችንና ተችችንና ተችንና ተችንና ተችንና ተችንና ተችችንና ተችችንና ተችችንና ተችንና ተችችንና ተችችንና ተችንና ተችንና ተችንና ተችችንና ተችችንና ተችንና ተችንና ተችንና ተችችንና ተችንና ተችንና ተችችንና ተችችንና ተችችንና ተችችንና ተችችንና ተችችንና ተችችንና ተችንና ተችንና ተችንና ተችችንና ተችንና ተችንና ተችንና ተችንና ተችችንና ተችንና ተችንና ተችንና ተችችንና ተችንና ተችንና ተችችንና ተችንና ተችችንና ተችችንና ተችንና ተችንና ተችንና ተችንና ተችንና ተችንና ተችንና ተችችንና ተችንና ተችንና ተችንና ተችንና ተችችንና ተችንና ተችንና ተችንና ተችንና ተችችንና ተችችንና ተችንና ተችንና ተችችንና ተችንና ተችንና ተችችንና ተችንና ተችንና ተችችንና ተችንና ተችንና ተችንና ተችንና ተችንና ተችንና ተችንና ተችንና ተችንና ተችንና ተችችንና ተችችንና ተችችንና ተችንና ተችንና ተችችንና ተችንና ተችችንና ተችንና ተችችንና ተችንና ተችችንና ተችንና ተችችንና ተችችንና ተችንና ተችንና ተችንና ተችንና ተችችንና ተችችንና ተችችንና ተችችንና ተችችንና ተችችንና ተችንና ተችችንና ተችንና ተችችንና ተችንና ተችንና ተችችንና ተችንና ተችንና ተችንና ተችንና ተችንና ተችንና ተችንና