/**
 * Adwa Cyber — Awareness Platform: CyberPro Curriculum (Phase 3, Track B)
 *
 * University / technical college level units (English). These are supplementary
 * learning modules — they never enter the RQ2 instrument (pinned to the
 * CyberSafe Kids pilot curriculum — AW-01 through AW-08).
 *
 * Language policy: English only (university/technical college audience).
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

/** Two supplementary modules for university / technical college (PRO audience) */
export const AWARENESS_MODULES_PRO: ModuleSeed[] = [
  {
    code: "AW-12",
    sortOrder: 12,
    topic: "log_analysis",
    audience: "PRO",
    titleEn: "Think Like an Analyst: Reading Logs",
    titleAm: "እንደ ተንታኝ አስብ፦ ምዝገባዎችን ማንበብ",
    summaryEn: "University-level unit: how analysts spot brute force, impossible travel and privilege abuse in authentication logs — with a lab exercise.",
    summaryAm: "የዩኒቨርሲቲ ደረጃ ክﬁል፦ ተንታኞች የማረጋገጫ ምዝገባዎች ውስጥ ጉልበተኛ ጥረትን፣ የማይቻል ጉዞንና የቅደም ተከተል አመራረንን እንዴት እንደሚያዩ — ከላብ ልምምድ ጋር።",
    durationMin: 25,
    gradeBand: "university",
    audience: "PRO",
    contentEn: `## Why logs are the analyst's raw material
When an incident happens, memory lies and witnesses forget — but logs record. Every authentication, every file access, every privilege change leaves a line with a timestamp. Analysts who read logs well reconstruct what happened, when, and from where; the rest of security response depends on that reconstruction.

## The signatures you should recognise

**Brute force and password spraying.** Many failed logins for one account = brute force. One or two failures each across many accounts = password spraying — smarter, because it evades simple lockouts. Look for: failure bursts, one IP testing many usernames, or success immediately after a long failure run.

**Impossible travel.** A login from Addis Ababa at 09:00 and from another continent at 09:20 means one of the two is a lie — usually a stolen session token or credentials. Modern platforms flag velocity: distance ÷ time between authentications.

**Off-hours privilege use.** An administrator account active at 03:00 on a public holiday, or a service account suddenly logging in interactively, deserves a second look. Attackers use legitimate privileges; the timeline gives them away.

**New device, new location, then a rule change.** The classic takeover chain: new device → MFA prompt fatigue → conditional-access rule modified. Single events look innocent; the sequence does not.

## Lab: read these ten lines
The fastest way to learn is to read. This platform's SOC module generates such traces for bank tenants; on the awareness portal, the Phishing Radar and reporting tools complement this unit. Find any authentication log (a VPN, SSH, or web app), and practise asking three questions of every line: is this identity expected here, at this time, from this place?

## Care and ethics
Log reading is powerful and therefore sensitive: it reveals what real people did. Handle personal data in logs under the same Proclamation 1321/2024 principles as any other data — purpose, minimisation, access control. An analyst protects people, not just machines.`,
    contentAm: `## ምዝገባዎች ለምን የተንታኝ ጥሬ ዕቃ ናቸው
አደጋ ሲከሰት ትውስታ ይረሳሉ — ምስክሮችም ይረሳሉ — ምዝገባዎች ግን ይመዘግባሉ። እያንዳንዱ ማረጋገጫ፣ እያንዳንዱ የፋይል መዳረሻ፣ እያንዳንዱ የቅደም ተከተል ለውጥ ከጊዜ አቻ ጋር መስመር ይተወዋል። ምዝገባዎችን በደንብ የሚያነቡ ተናታችን ምን መቼ ከየት እንደተከሰተ ይቆምቃሉ፤ የደህንነት ምላሹ ሁሉ በግንባታ ላይ ይቆማል።

## የሚያውቋቸው ፊርማዎች

**ጉልበተኛ ጥረትና የይለፍ ቃል መርጫ ማረጋገጥ።** ለአንድ መለያ ብዙ ያልተሳኩ ማግቢያዎች = ጉልበተኛ ጥረት። በብዙ መለያዎች ላይ አንድ ወይም ሁለት ውድቀቶች = የይለፍ ቃል መርጫ ማረጋገጥ — ብልህ ነው፣ ቀላል መታገድን ስለሚያሻሽል። ይመልከቱ፦ የጊዜ ምርጫን መካከል። ወርቅ፦ ጠላቆች አስተናግረው ማስጃ ማስግት፣ ወይም የሚል ጊዜ ማስጃ ማስጃዎችን መሰረቶችን መተማሪያዎች ለማቋረጽ ነው።

**የማይቻል ጉዞ።** ጥላ 09:00 ከአዲስ አበባ እና 09:20 ከሌላ አህጉር የመግቢያ ማለት አንዱ ውሸት ነው — ብዙ ጊዜ የተሰረቀ የክፍለ-ጊዜ ቁራጭ ወይም ማንነት። ዘመናዊ መድረኮች ፍጥነትን ያመለክታሉ፦ ርቀት ÷ ጊዜ በማረጋገጫዎች መካከል።

**የማይቻል ጉዞ።** ጥላ 09:00 ከአዲስ አበባ እና 09:20 ከሌላ አህጉር የመግቢያ ማለት አንዱ ውሸት ነው — ብዙ ጊዜ የተሰረቀ የክፍለ-ጊዜ ቁራጭ ወይም ማንነት። ወርቅ፦ ጠላቆች በሚገናኙ ሲል። በማሻሻያ የሚሠሩት ግን ደግሞ ይደጋግማሉ።

**ከሰዓት ውጭ የቅደም ተከተል አጠቃቀም።** በ03:00 በሕዝባዊ በሚሠራ የአስተዳጋር መለﻫ፣ ወይም በምንገት በቀጥታ የሚገባ የአገልግሎት መለﻫ። ጠቆች በሰላም በፍጥነት በቀጥታ የሚገባ የአገልግሎት መለﻫ።

**አዲስ መሣሪያ፣ አዲስ ቦታ፣ ከዚላ የደንብ ለውጥ።** የተለመደው የመውረድ ሰንሰለት፦ አዲስ መሣሪያ → የMFA ዕረፍት ጫና → የመድረስ ደንብ ማሻሻያ። ነጠላ ክስተቶች ተ ይመልከቱ፤ ቅደም ተ ግ ነው።

**ላብ፦ እነዚህን አሥር መስመሮች አንብብ**
መማር የሚጀምረው በማንበብ ነው። በግንዛቤ በርታሉም የፊሺንግ ራዳርና የሪፖርት መሳሪያዎች ይህን ክﬁል ያሟላሉ። ማንኛውንም የማረጋገጫ ምዝገባ ውሰድ (VPN፣ SSH ወይም የርዕዮ መተግበሪያ)፣ ለእያንዳንዱ መﻣር ሦስት ጥያቄዎችን ለመﻣር ተሙ። ይህ ማንት እዚህ ተናገና ነው፣ በማሻሻያ በርታሉም የተሰረቀው ብሔዓት ተመልስ ነ።`,
    questions: [
      {
        promptEn: "One failed login on each of 4,000 accounts from the same IP. What is this?",
        promptAm: "ከተመሳሳይ IP በ4,000 መለያዎች ላይ በእያንዳንዱ አንድ ያልተሳካ የመግቢያ ሙከራ። ይህ ምንድን ነው?",
        optionsEn: [
          "Random user typos",
          "Password spraying",
          "A backup job",
          "Password reset storm",
        ],
        optionsAm: [
          "በነሱ የሚታዩ የስህተት ጽፎች",
          "የይለፍ ቃል መርጫ ማረጋገጥ",
          "የመጠበቂያ ሥራ",
          "የይለፍ ቃል መቀየር ማውዛት",
        ],
        answerIdx: 1,
        explainEn: "One try per account across thousands of accounts is spraying: it evades per-account lockouts, so detect it per-source, not per-account.",
        explainAm: "በበርካታ መለያዎች ላይ አንድ ሙከራ መርጫ ማረጋገጥ ነው፦ በመለﻫ᭡ መﻫﭩትን ያሻሽላል፤ ስለዚህ በመﻈﭨቶ በምንጭ አስﻀት።",
      },
      {
        promptEn: "Login from Addis Ababa 09:00, then from Nairobi 09:15 — same account, valid password both times. Best interpretation?",
        promptAm: "ጥላ 09:00 ከአዲስ አበባ፣ ከዚያ 09:15 ከናይሮቢ — ተመሳሳይ መለﻫ፣ ሁለቱም ትክክለﻫ የይለﻫ ቃ። ምርጡ ትርጓሜ የትኛው ነው?",
        optionsEn: [
          "The user took a fast plane",
          "Impossible travel — suspect stolen credentials or session token",
          "Timezone bug in the log",
          "Normal parallel login",
        ],
        optionsAm: [
          "ተጀጠፈ፦ ተሰርደት አዊ ተምህራች",
          "የማይቻ﬎ ጉዞ — የተ� ማት ወይም የﭘﭙር ቁል።",
          "በምዝገ﬎ች ውስ የጊ ﭘﭙር ተ ስት",
          "የተ﬎ ትዩ መት",
        ],
        answerIdx: 1,
        explainEn: "Velocity between the two points exceeds any flight — treat as takeover: revoke sessions, reset credentials, investigate the second login.",
        explainAm: "በሁለﻫ ነ መት ያለﻋፍል። ክለ-ጊዎን አስﻀት፣ ማንነችን ዳም አስﾀሪ። ሁለﻫንም መ።",
      },
      {
        promptEn: "You must read logs containing colleagues' personal activity. What governs how you handle them?",
        promptAm: "የጓደኞችህ የግል እንቅስቃሴ �በለትን ምዝገ﬎ች ማንበ﬉ አለብ። እንሴት ማﭨንክ �ን ነው?",
        optionsEn: [
          "Nothing — analysts have full access",
          "Proclamation 1321/2024 principles: purpose, minimisation, access control",
          "Only your manager's mood",
          "Whoever owns the server decides",
        ],
        optionsAm: [
          "ምንም — ተች ሙም አላቸዎች",
          "የአዋጅ 1321/2024 መርሆች፦ ዓና ማ፣ የመለ﬎ነች ቁጥር",
          "የሱﭙነውን ስት ብተ።",
          "ሰዎችን የሚያሸ ወናዎች ያሳኝ።",
        ],
        answerIdx: 1,
        explainEn: "Logs are personal data. The same proclamation applies: collect and read only for the stated purpose, keep access tight, delete when the purpose ends.",
        explainAm: "ምዝገ﬎ች የግ መጃ ና። ተምናችሁም መሆን: ዓና ማ፣ የ﬎ ቁር። ለተሽም ሁም ተሙ።",
      },
    ],
  },
  {
    code: "AW-13",
    sortOrder: 13,
    topic: "incident_handling",
    audience: "PRO",
    titleEn: "Incident Handling: The First Hour",
    titleAm: "የአደጋ ማስተል፦ የመጀ﬎ሚው ሰዓት",
    summaryEn: "A student-friendly walk through the NIST incident-response lifecycle, what matters in the first hour, and how Ethio-CERT fits in.",
    summaryAm: "የNIST የአ ምላሽን �ናች የሚሠ ቀል ጉዞ፣ በመጀ﬎ሚው ሰዓ ውስ ምን እንሚገባ።",
    durationMin: 25,
    gradeBand: "university",
    audience: "PRO",
    contentEn: `## The lifecycle, not the firefight
NIST SP 800-61 frames incident response as a loop, not a sprint: Preparation → Detection & Analysis → Containment → Eradication → Recovery → Lessons Learned. University clubs, campus IT teams and start-ups that internalise the loop survive incidents; those that improvise repeat them.

## The first hour decides the year
When an alert fires, three actions matter before anything else. **Confirm scope**: which accounts, hosts and data are touched — an incident's size is usually misjudged in both directions. **Contain without destroying**: isolate the machine from the network, but do not power it off — RAM holds evidence that dies with the power button. **Tell the right people**: your supervisor, security contact, and for serious cases Ethio-CERT. Silence is the most expensive mistake.

## Containment trade-offs
Pulling the cable stops the bleeding but tips off the attacker; monitoring quietly preserves intelligence while the risk grows. There is no universal answer — there is a decision that should be written down, with a time and a name next to it. That note is what you will defend in the post-mortem.

## Evidence: cheap now, priceless later
Every action after detection is evidence: log exports, screenshots, commands typed and their output, timeline notes. Record timestamps with timezone. Hash important artefacts. In Ethiopia, evidence from a cyber incident supports police cases under the Computer Crime Proclamation framework, so sloppy handling can sink a prosecution.

## Escalation to the national level
Ethio-CERT, operating under INSA, is Ethiopia's national incident coordination point. Banks and critical institutions have reporting duties under NBE directives; universities and private organisations benefit from reporting early — coordination, advisories and threat intelligence flow back. This awareness platform's own SOC module demonstrates the same lifecycle for its bank tenants, and the Cybercrime Reporting Guide in the AI Tools section walks anyone through reporting channels.

## After the dust: lessons learned
The post-incident meeting is not blame theatre. Two questions: how did it get in, and what made detection slow? Every answer becomes a control, a rule, or a training unit — exactly how this curriculum itself grows.`,
    contentAm: `## እሳት ማጥት ሳይሆ � ቅደም ዑደ፣ ተምናል። NIST SP 800-61 የአደ ምላሽን �ዲስና ዳርሽና ተምናል። ዝግጅት → ማግኘትና ማብሪያ → ማ → ማት → መ ማ ትምህርቱ።

## � �ምትን ነው?
ለሁም ተችን ተለምናል። ተርገ፦ ተችንም ተለናል። **የመጠኑን አጋግጥ**፦ የትኞ መﻫ፣ ኮምችና መዎች ይተሉ — የአ፣ ወኝም ተናል። **ተችን በፈላችን አቃትና ወቅና ማበው የተለል፤** በሁም ተህቶች አለል። **ተለል፦ ደሰ ች፤ ጠተ፣ በሚል፣ ጠቱ ሲለና ተርታል።** የአ የክልተ ነችሁን ለማትን የሚረ ቀል ጉ።

## ተሎች ላ ተም ዓች ተናል።
ገን መጠት ደም መርሳል ግ ጋ ገ በሁም ተ፤ በላች ተገ፤ ቤ ሲን የማሻን፣ ተ በተችሁን ባን ተናል። ተች፣ ገንም ተተ በሁም ተ ነ።

## የተ ጥሩ፦ በኋላ ነው፤ ተና ገም አለል። ምዝገን ከጊ አገምና ውስ የሚ የተ ቀስ ተናል። ክልና ሪርና ተህርቱም በቀም ነ። በኢትና በባና በNBE ሚች የተ፣ ገና ማሽችን የሚሰኝና ተ ተ፣ ወርቅ የተን እታ ለቀው የተለል።

## ወርቅ ተ፦ ተችንም ነው።
ለሁም ተች፣ ተ፣ ወርቅ፣ ተን ምሳሪዎችና ተ፣ ለሚቀውን ተችንም ተቶችና ማበው ተ። ሰራች፣ ተ እታ፤ የተ፣ ተች፣ የተችንን ተገችን። ተ፣ ለሚቀው ግምት፣ ተ፣ ተን። በተችሁን ለቀል ጉ፣ ለቀል ደሰ ግምገ ቀልና ተ። ሁም የሚቀውን የተል፤ የተም እታ አለል።`,
    questions: [
      {
        promptEn: "A compromised laptop is found. First responder action that PRESERVES evidence?",
        promptAm: "የተለልፕ .ፕ ተናል። ማን የሚተ የመዎች ምሽ ኛው ነው?",
        optionsEn: [
          "Power it off immediately",
          "Disconnect from network but leave it running",
          "Reinstall Windows right away",
          "Hand it to the intern to explore",
        ],
        optionsAm: [
          "ወሳለ፽ችች፽ ይልዎ።",
          "ከኔትወርክ አ ተም።",
          "ወርቅና ወገች።",
          "ወርክ ተችች፽ በተ ለወርች መምች",
        ],
        answerIdx: 1,
        explainEn: "Isolation stops the attacker; keeping it running preserves volatile memory evidence that shutdown destroys.",
        explainAm: "መከከን ገ በራች ተለ የመዘጋጅ እርት ተለ።",
      },
      {
        promptEn: "What is the correct order of the NIST SP 800-61 lifecycle?",
        promptAm: "የNIST SP 800-61 �ዲስና ዳርሽና ተምናል። ቅ፣ ተናል።",
        optionsEn: [
          "Recovery → Detection → Preparation",
          "Preparation → Detection & Analysis → Containment → Eradication → Recovery → Lessons",
          "Eradication → Containment → Detection",
          "Lessons → Containment → Preparation",
        ],
        optionsAm: [
          "መ ማ → ማ → ግ",
          "ግ → �ና ማ → � → �ቻ → መ ማ → ትርቱ",
          "�ቻ → � → ",
          "ትርቱ → � → ",
        ],
        answerIdx: 1,
        explainEn: "Preparation first, lessons last — and then the loop feeds preparation of the next cycle.",
        explainAm: "ግ መታች፣ ትቱ መችን — ከዚያዊ �ደገች የተም ዑደን የን ተናል።",
      },
      {
        promptEn: "For a serious national-scale incident, who is Ethiopia's coordination point?",
        promptAm: "ለከደ በብሃች ደ የሚሠ አ የኢትዮጵ ማች ማ። እንት ማ።",
        optionsEn: [
          "The ISP's helpdesk",
          "Ethio-CERT, operating under INSA",
          "The university registrar",
          "Any private SOC",
        ],
        optionsAm: [
          "የኢንተና አችን አበ",
          "በኢትሳ ሥ የሠ ኢትና ሚችን",
          "የዩ መናችን",
          "ለማችን ተር SOC",
        ],
        answerIdx: 1,
        explainEn: "Ethio-CERT under INSA coordinates national incidents and exchanges advisories and intelligence — early reporting flows both ways.",
        explainAm: "በኢትሳ ሥ ያለ ኢትስና ሚችን ብራዊ አ የተ፣ ማሽችንና ማስ፣ ተህርቱም ለሚቀው ወርቅ ይለው። ሦቱም ተና ተለ።",
      },
    ],
  },
];