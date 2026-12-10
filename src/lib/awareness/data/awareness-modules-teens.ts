/**
 * Adwa Cyber — Awareness Platform: CyberSmart Teens Curriculum (Phase 3, Track B)
 *
 * Supplementary units for grades 9-12 (Amharic + English). These extend the
 * platform to the TEENS audience of the proposal's module architecture. They
 * are supplementary learning and never enter the RQ2 instrument (pinned to
 * the CyberSafe Kids pilot curriculum — AW-01 through AW-08).
 *
 * Language policy: bilingual EN/AM; full content in both languages.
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

/** Two supplementary modules for grades 9-12 (TEENS audience) */
export const AWARENESS_MODULES_TEENS: ModuleSeed[] = [
  {
    code: "AW-09",
    sortOrder: 9,
    topic: "sextortion",
    audience: "TEENS",
    titleEn: "Sextortion: Recognise It, Respond Right",
    titleAm: "ስክስቶርሽን፦ አውቀው በትክክል ምላሽ ስጥ",
    summaryEn: "How online extortion of teenagers really works in East Africa, why paying never ends it, and the response protocol INTERPOL recommends.",
    summaryAm: "የወጣቶች የመስመር ላይ ጣልቃ ገብነት በምሥራቅ አፍሪካ እንዴት እንደሚሠራ፣ መክፈል ለምን የማያበቃው፣ እና ኢንተርፖል የሚመክረው የምላሽ እርምጃ።",
    durationMin: 20,
    gradeBand: "9-12",
    audience: "TEENS",
    contentEn: `## What sextortion is
Sextortion is blackmail: someone obtains or pretends to obtain an intimate image of you, then demands money or more images by threatening to send it to your family, school or friends. INTERPOL's casework across East Africa shows teenage boys and girls are both targeted, often by organised groups working from scripts.

## The pattern to recognise
It almost always follows the same shape. First, a friendly stranger follows you and showers you with compliments. Second, they push to move the chat to private channels very quickly. Third, they ask for an intimate photo — sometimes after sending one themselves, which is usually stolen. Fourth, the moment they have the image (or claim to), the mask drops: money or more images, with a deadline.

## The most important fact
Victims who pay are almost always extorted again. Payment proves the threat works, so the demands continue and escalate. The same is true for sending more images. There is no purchase of silence — only reporting ends it.

## If it happens to you
Stop replying. Do not pay. Keep every message, the account name, and any payment details — do not delete anything, even though you want to. Tell a trusted adult the same day. Then report: inside the app, to the police cybercrime desk, and to Ethio-CERT. You are the victim of a crime, not the person at fault — this is exactly how the law and every adult who matters will see it.

## Practise it safely
Use the Sextortion Response Trainer in the AI Tools section of this portal. It walks you through a fictional case so that if a real one ever starts, your response is already rehearsed.`,
    contentAm: `## ስክስቶርሽን ምንድን ነው?
ስክስቶርሽን ብድር ነው፦ ሰው የአንተን የግል ምስል ያገኛል ወይም እንዳገኘ ያስመስላል፣ ከዚያ ገንዘብ ወይም ተጨማሪ ምስሎች በመጠየቅ ለቤተሰብህ፣ ለትምህርት ቤት ወይም ለጓደኞችህ እንደሚልክ ያስፈራል። በምሥራቅ አፍሪካ የኢንተርፖል ጉዳዮች የሁለቱም ጾታ ወጣቶች መላላኪያ እንደሆኑ፣ ብዙ ጊዜ በቅድመ-ዝግጅት በሚሠሩ ቡድኖች መሳተፋቸውን ያሳያሉ።

## የሚታወቅበት ንድፍ
በተራርኳችሁ ጊዜ ተመሳሳይ ቅርጽ ይከተላል። በመጀመሪያ ያልታወቅን ጓደኛ ይከተልሃልና ብዙ እንክብካቤ ያሳያል። ሁለተኛ ወደ ግል ውይይት በፍጥነት ለመሸጋገር ይገፋፋል። ሦስተኛ የግል ምስል ይጠይቃል — አንዳንዴ የራሱን ልኮ የሚያሳይ ነገር ግን የተሰረቀ ነው። አራተኛ ምስሉን ሲያገኝ (ወይም እንዳገኘ ሲል) ፊቱ ይቀየራል፦ ገንዘብ ወይም ተጨማሪ ምስል፣ በጊዜ ለማገንዎ ጾታ ይደቀናል። አራተኛ ምስሉን ሲያገኝ (ወይም ተለምዶ) በግል የሚደርጉበት በፍጹም አይደለም። ትምህርት ቤቶችን፣ አስፈላጊው አዋቂም በዚህ አይነት አመለካከት ያያሉ።

## በደረሰብህ ከሆነ
መመለስን አቁም። አትክፈል። እያንዳንዱን መልዕክት፣ የመለያ ስሙንና የክ�ፍያ ዝርዝሮችን ያዝ — ምንም አትሰርዝ፣ ብትፈልግም ቢሆን። በዚህ በርታል በ AI መሳሪያዎች ክﬁል ውስጥ ያለውን የስክስቶርሽን ምላሽ ልምምድ ተጠቀም። ምናባዊ ጉዳይ ያሻግርሃል፤ እውነተኛ ከመጀመሩ በፊት ምላሽህ ተለምዶ እንዲሆን።`,
    questions: [
      {
        promptEn: "A blackmailer with your private photo demands 10,000 birr tonight. What does INTERPOL's evidence say happens if you pay?",
        promptAm: "የግል ምስልህን ያዘ ጠባቂ ዛሬ ማታ 10,000 ብር ይጠይቅሃል። ከፍልክ ከፈልክ ምን ይከሰታል እንᰯስስር ማስረጃ ይናገራል?",
        optionsEn: [
          "He deletes it and disappears",
          "He demands more, again and again",
          "He reports himself to the police",
          "He shares it anyway but apologises",
        ],
        optionsAm: [
          "ሰርዞ ይጠፋል",
          "ደግሞ ደግሞ ይጠይቃል",
          "ራሱን ለፖሊስ ሪፖርት ያደርጋል",
          "ቢልክም እየተፈቀደ ያሳያዋል",
        ],
        answerIdx: 1,
        explainEn: "Payment proves the threat works — the documented pattern is repeated and escalating demands, never a clean ending.",
        explainAm: "ክፍያ ማስፈራቱ እንደሚሠራ ማረጋገጫ ነው — የተመዘገበው ንድፍ ደግሞ ደግሞ የሚጨምሩ ጥያቄዎች ናቸው፣ ንጹህ መጨረሻ በጭራሽ አይደለም።",
      },
      {
        promptEn: "Which is the safest first move when the threats start?",
        promptAm: "ማስፈራራቱ ሲጀመር የመጀመሪያው ደህና እርምጃ የትኛው ነው?",
        optionsEn: [
          "Reply and negotiate a smaller amount",
          "Stop replying, keep all evidence, tell a trusted adult today",
          "Delete the chat so nobody ever sees it",
          "Block him, then wait a week and see",
        ],
        optionsAm: [
          "መልሰህ ስምምነት ላይ ግባ",
          "መመለስ አቁም፣ ሁሉንም ማስረጃ ያዝ፣ ዛሬ ለሚታመን አዋቂ ንገር",
          "ውይይቱን ሰርዘህ ማንም እንዳያው",
          "ከልክለው ሳምንት ጠብቀህ ተመልከት",
        ],
        answerIdx: 1,
        explainEn: "Silence (not negotiation), evidence (not deletion) and a trusted adult on day one — that trio ends these cases.",
        explainAm: "ጸጥታ (ያለ ድርድር)፣ ማስረጃ (ያለ መሰረዝ) እት በመጀመሪያው ቀን የሚታመን አዋቂ — እነዚህ ሦስት ነገሩ ያበቃሉ።",
      },
      {
        promptEn: "Where should a sextortion case in Ethiopia be reported?",
        promptAm: "በኢትዮጵያ የስክስቶርሽን ጉዳይ ወዴት ሪፖርት ይደረጋል?",
        optionsEn: [
          "Nowhere — it is too embarrassing",
          "Only inside the app",
          "The app, the police cybercrime desk, and Ethio-CERT",
          "To the blackmailer's friends",
        ],
        optionsAm: [
          "ወዴትም አይደለም — በጣም ያሳፍራልና",
          "በመተግበሪያው ውስጥ ብቻ",
          "በመተግበሪያው፣ በፖሊስ የሳይበር ለንግግር ክፍልና በኢትዮ-ሴርት",
          "ለጠባቂው ጓደኞች",
        ],
        answerIdx: 2,
        explainEn: "The platform can suspend the account, the police can trace payment numbers, and Ethio-CERT coordinates nationally. All three, plus a trusted adult.",
        explainAm: "መድረኩ መለያውን ማገድ ይችል፣ ፖሊስ የክፍያ ቁጥሮችን መከታተል ይችል፣ ኢትዮ-ሴርትም በብሔር ደረጃ ያስተባብራል። ሦስቱም ከሚታመን አዋቂ ጋር።",
      },
    ],
  },
  {
    code: "AW-10",
    sortOrder: 10,
    topic: "digital_footprint",
    audience: "TEENS",
    titleEn: "Your Digital Footprint Follows You",
    titleAm: "የዲጂታል ዱካህ ይከተልሃል",
    summaryEn: "What your posts, tags and settings reveal about you years later — and your rights over your own data under Proclamation 1321/2024.",
    summaryAm: "ልጥፎችህ፣ ማስታወሻዎችና ማስተካከያዎችህ በኋላ ዓመታት ስለ አንተ ምን እንደሚናገሩ — እና በአዋጅ 1321/2024 ሥር ባለው መረጃህ ላይ ያለህ መብቶች።",
    durationMin: 15,
    gradeBand: "9-12",
    audience: "TEENS",
    contentEn: `## Everything leaves a trace
Your digital footprint is everything you leave behind online: posts, comments, likes, photos with location tags, app permissions, old usernames. Unlike footprints in sand, these do not wash away — they are copied, archived and resurfaced by search engines years later, exactly when a university, an employer or a journalist looks you up.

## Two kinds of footprint
Your active footprint is what you post deliberately. Your passive footprint is what others post about you, and what systems collect silently: tagged photos, location metadata inside images, friend lists, app analytics. You control the first directly; the second only through settings, review and asking friends to untag.

## The permanence rule
Before posting, apply the test: would I be comfortable if my future employer, my family, or a stranger read this in five years? If not, do not post it. Deleting is not deleting — screenshots and archives exist.

## Your rights in Ethiopia
Personal Data Protection Proclamation No. 1321/2024 gives you real rights over your own data: organisations must collect it for a clear purpose, keep it only as long as needed, and let you know what they hold. You have the right to ask what data an organisation holds about you, to correct it, and to object to its processing. These rights apply to you as a student and a citizen, not only to adults in offices.

## Shrinking the footprint
Set profiles to private. Turn off location tagging in your camera and apps. Review connected apps and remove anything you no longer use. Search your own name and username to see what is already public, and clean up what you can. Then try the Digital Footprint Visualiser in the AI Tools section to score your own exposure risk — the answers never leave your device.`,
    contentAm: `## ሁሉም ነገር ዱካ ይተወዋል
የዲጂታል ዱካህ በመስመር ላይ የምታስቀምጠው ነገር ሁሉ ነው፦ ልጥፎች፣ አስተያየቶች፣ መውደዶች፣ የቦታ ምልክት ያላቸው ፎቶዎች፣ የመተግበሪያ ፈቃጆች፣ የጓደኞችን ማስታወሻ። በአሸዋ ላይ ካለ ዱካ በተለየ እነዚህ አይጠፉም — ይቀዱባቸዋል፣ ይመዘገባሉ፣ በኋላ ዓመታት ዩኒቨርሲቲ፣ አሠሪ ወይም ጋዜጠኛ በሚፈልግህ ጊዜ ልክ ተመልሰው ይወጣሉ።

## ሁለት ዓይነት ዱካ
ንቁ ዱካህ በራስህ በምታስቀምጠው ነው። ተንቀሳቃሽ ያልሆነ ዱካህ ሌሎች ስለህ የሚለጥፉትና ሥርዓቶች በጸጥታ የሚሰብሱት ነው፦ ማስታወሻ ያላቸው ፎቶዎች፣ በምስል ውስጥ ያለ የቦታ መረጃ፣ የጓደኞችን ማስታወሻ። የመጀመሪያውን በቀጥታ ትቆጣጠራለህ፤ ሁለተኛውን ግን በማስተካከያዎች፣ በግምገማና ጓደኞችን ማስታወሻ እንዲያጠፉ በመጠየቅ ብቻ።

## የዘላቂነት ሕግ
ከመለጠፍህ በፊት ፈትነው፦ የለምናቸው ተለምዶች፣ ቤተሰቤ ወይም እንግዳ ይህን በአምስት ዓመት ውስጥ ሲያነብ ብቻ አስቸግሮኛል? ከሆነ አትለጥፈው። መሰረዝ መሰረዝ አይደለም። ቅጽበታዊ ምስሎችና መዝገቦች ይኖራሉ።

## በኢትዮጵያ ያሉቅ መብቶች
የግል መረጃ ጥበቃ አዋጅ ቁጥር 1321/2024 በራስህ መረጃ ላይ እውነተኛ መብቶችን ይሰጥሃል፦ ድርጅቶች ለግልጽ ዓላማ ብቻ መሰብሰብ፣ ያስፈለገውን ጊዜ ብቻ ማቆየት፣ ምን እንደያዙ ማወቅም ግዴታ ነው። ድርጅት ምን መረጃ እንደያዘብህ መጠየቅ፣ ማስተካከልና አለመስማማት መብት አለህ። እነዚህ መብቶች እንደ ተማሪና እንደ ዜጋ የሚመለከቱህ ናቸው — በቢሮ ላይ ላሉ አዋቂዎች ብቻ አይደለም።

## ዱካውን ማሳነስ
መገለጫዎችን ወደ ግል ለምግባት። በካሜራዎና በመተግበሪያዎች ውስጥ የቦታ ምልክትን ዝግ። የተገናኙ መተግበሪያዎችን ለምግገምና ያላገለግልከውን አስወግድ። የራስህን ስምና የተጠቃሚ ስም ፈልገህ ምን እንዳለ ይፋዊ ይመልከት፣ የምታስተካክለውንም አስተካክል። ከዚያ በ AI መሳሪያዎች ክﬁል ያለውን የዲጂታል ዱካ መታያ ተጠቀም፤ የተጋላጭነትህን ለመመዝን — መልሶችህ ከመሣሪያህ በፍጹም አይለጥፈው። ስለሚገናኙም ሁለቱን ዲካ ለጥፍ። በካሜራዎና በመተግበሪያዎች የተገለጽ መደበቅ ቴክኒካዊ አደጋ ወደ ግል ሕጋዊ ተጋላጭነት ይቀይረዋል።`,

    questions: [
      {
        promptEn: "You delete an embarrassing post a week after publishing. What is the realistic outcome?",
        promptAm: "ያሳፍረ ልጥፍ ከሰቀልክህ ሳምንት በኋላ ሰርዘሃል። በተግባር የሚከሰተው ምንድን ነው?",
        optionsEn: [
          "It disappears from the internet completely",
          "Screenshots and archives may keep it alive for years",
          "The app emails everyone a copy first",
          "Only your teacher can still see it",
        ],
        optionsAm: [
          "ከኢንተርኔቱ ሙሉ በሙሉ ይጠፋል",
          "ቅጽበታዊ ምስሎችና መዝገቦች ዓመታት ሊያስቆዩት ይችላሉ",
          "መተግበሪያው ለሁሉም ቅጂ ኢሜይል ይልካል",
          "መምህርህ ብቻ አሁንም ማየት ይችሉ",
        ],
        answerIdx: 1,
        explainEn: "Deletion removes the original, not the copies. Post as if the delete button does not exist.",
        explainAm: "መሰረዝ መጀመሪያውን ያስወግዳል፣ ቅጂዎቹን አይደለም። የሰርዝ ቁልፍ ከሌለ ሁኖ ያስብና ለጥፍ።",
      },
      {
        promptEn: "Which of these is part of your PASSIVE digital footprint?",
        promptAm: "ከእነዚህ ውስጥ የተንቀሳቃሽ ያልሆነው የዲጂታል ዱካህ አካል የትኛው ነው?",
        optionsEn: [
          "A comment you write",
          "A photo you upload",
          "Location metadata silently stored in your photos",
          "A story you publish",
        ],
        optionsAm: [
          "የምትጽፈው አስተያየት",
          "የምታስቀምጠው ፎቶ",
          "በፎቶዎችህ ውስጥ በጸጥታ የሚመዘገብ የቦታ መረጃ",
          "የምታስቀምጠው ታሪክ",
        ],
        answerIdx: 2,
        explainEn: "Passive footprints are collected without your deliberate action — location metadata, analytics, tags by others. Camera settings can turn them off.",
        explainAm: "ተንቀሳቃሽ ያልሆኑ ዱካዎች ያለ ሆን ተብሎ የሚሰበሱ ናቸው — የቦታ መረጃ፣ ትንተናዎች፣ በሌች የሚሰጡ ማስታወሻዎች። የካሜራ ማስተካከያዎች ማጥፋት ይችሉ።",
      },
      {
        promptEn: "Under Proclamation 1321/2024, what can you ask an organisation that holds your personal data?",
        promptAm: "በአዋጅ 1321/2024 መሠረት የግል መረጃህን ድርጅት ምን መጠየቅ ትችላለህ?",
        optionsEn: [
          "Nothing — companies own your data once collected",
          "What data it holds, and to correct it",
          "Only the data of other people",
          "A daily printed report of everything",
        ],
        optionsAm: [
          "ምንም — ኩባንያዎች አሰብስበው ለሚደርገው ወዲያውኑ የአንተ ይሆናል",
          "ምን መረጃ እንደያዘው፣ እና ማስተካከልም ማለት",
          "የሌሎች ሰዎችን መረጃ ብቻ",
          "የሁሉም ነገር ዕለታዊ የታተመ ሪፖርት",
        ],
        answerIdx: 1,
        explainEn: "The proclamation grants access, correction and objection rights — your data stays yours even when an organisation processes it.",
        explainAm: "አዋጁ የመጠቀም፣ የማስተካከልና የመቃወም መብቶችን ይሰጣል — ድርጅት ቢያዘውም መረጃህ የአንተ ሆኖ ይቀጥላል።",
      },
      {
        promptEn: "Your best friend shares an embarrassing photo of you in a group chat. What should you do FIRST?",
        promptAm: "ተማሪ ለገናኝ ለሚሻል ልጥፍ ለሚሻል ፎቶዋችሁን ተጎዳው ለፊት ለመለያዎች ምን ማለት ነው?",
        optionsEn: [
          "Post an embarrassing photo back",
          "Ask them calmly to remove it, and tell an adult if it stays",
          "Block them immediately and delete the chat",
          "Laugh along so they stop",
        ],
        optionsAm: [
          "ያሳፈረ ፎቶ በመመለስ መልሶ ማስቀመጥ",
          "በሰላም እንዲያስወግድት መጠየቅ፣ ካልተደረገ ለአዋቂ መንገር",
          "መለያውን መከልከል ወደ ገናኝ ልጥፍ ለማስረጃ አለበት",
          "እንደተስማማሁ ለማሳየት ማልቀስ",
        ],
        answerIdx: 1,
        explainEn: "Direct request + adult involvement solves it fastest; public escalation often backfires.",
        explainAm: "በሰላም እንዲያስወግድት መጠየቅ፣ ቀጥተኛ ሁሉ ለማሳሰለት ገለጽ ነው። እርምጃህ በግል ማመልከት ነው። ሊሰራ ሆነ፣ ተጎዳውን መደገፍ የሚገናኙ ነው።",
      },
    ],
  },
];