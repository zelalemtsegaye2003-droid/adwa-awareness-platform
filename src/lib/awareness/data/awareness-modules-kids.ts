/**
 * Adwa Cyber — Awareness Platform: CyberSafe Kids Curriculum (Phase 3, Track B)
 *
 * Eight bilingual units (Amharic + English) for grades 7-10, each with
 * a short lesson and four-item quiz bank. The fixed 16-item RQ2 instrument
 * draws items 1,3,5,7,9,11,13,15 (PRE) and 2,4,6,8,10,12,14,16 (POST)
 * from this persisted bank.
 *
 * Language policy: learner portal is Amharic-first with English toggle;
 * both languages carry the full content (no shortened translation).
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

/** Eight core modules for grades 7-10 (KIDS audience) */
export const AWARENESS_MODULES: ModuleSeed[] = [
  {
    code: "AW-01",
    sortOrder: 1,
    topic: "passwords",
    titleEn: "Strong Passwords and Accounts",
    titleAm: "ጠንካራ የይለፍ ቃሎችና መለያዎች",
    summaryEn: "How to build passwords that resist guessing, why re-use is dangerous, and what a second lock (2FA) adds.",
    summaryAm: "ገምታ የማይችሉ የይለፍ ቃሎችን እንዴት መሥራት እንደሚቻል፣ ቃልን መድገም ለምን አደገኛ መሆኑንና ሁለተኛ ቁልፍ (2FA) ምን ጠቀሜታ እንዳለው።",
    durationMin: 15,
    gradeBand: "7-10",
    audience: "KIDS",
    contentEn: `## Why passwords matter
A password is the key to your digital home. If someone takes it, they can read your messages, spend your family's money, or pretend to be you.

## Make it long, make it strange
Use at least 12 characters. The best passwords are passphrases: four unrelated words plus a number and a symbol, like Blue-Donkey-7-Coffee!. Length beats cleverness — every extra character multiplies the work an attacker must do.

## Never re-use a key
If you use one password everywhere, one leaked website unlocks your e-mail, your games and your school account. Keep a different password for each important account.

## The second lock: two-factor authentication
Two-factor authentication (2FA) asks for a code from your phone after the password. Even if your password leaks, a thief still cannot enter. Turn it on wherever it is offered.

## If you think a password was stolen
Change it immediately and tell a trusted adult. Never keep a secret about a broken lock.`,
    contentAm: `## የይለፍ ቃል ለምን አስፈላጊ ነው?
የይለፍ ቃል የዲጂታል ቤታችሁ ቁልፍ ነው። ማንም በወሰደ መልዕክቶቻችሁን ማንበብ፣ በቤተሰብ ገንዘብ ማዋል ወይም በስምላችሁ ማስመሰያት ይችላል።

## ረጅም እና ያልተለመደ ይሁን
ቢያንስ 12 ፊደላት ይጠቀሙ። ምርጥ የይለፍ ቃሎች ሐረጎች ናቸው፦ አራት የተለያዩ ቃላትና ቁጥርና ምልክት አክል፣ ለምሳሌ Blue-Donkey-7-Coffee!። ርዝመት ብልህነትን ይበልጣል — እያንዳንዱ ተጨማሪ ፊደል የጠላቹን ሥራ ይባዛል።

## ቁልፍን በሁሉም በር አትጠቀም
አንድ የይለፍ ቃል በየቦታው ከተጠቀሙ፣ አንድ ድረ-ገጽ ከፈሰሰ ኢሜይላችሁን፣ ጨዋታዎቻችሁንና የትምህርት ቤት መለያችሁን ይከፍታል። ለእያንዳንዱ አስፈላጊ መለያ የተለየ የይለፍ ቃል ይያዙ።`,

    questions: [
      {
        promptEn: "Which password is the strongest?",
        promptAm: "በጣም ጠንካራው የይለፍ ቃል የትኛው ነው?",
        optionsEn: ["123456789", "Blue-Donkey-7-Coffee!", "selam1998", "password1"],
        optionsAm: ["123456789", "Blue-Donkey-7-Coffee!", "ሰላም1998", "password1"],
        answerIdx: 1,
        explainEn: "Length plus a mix of words, a number and a symbol makes guessing enormously harder.",
        explainAm: "ርዝመት፣ የተለያዩ ቃላት፣ ቁጥርና ምልክት መገመትን እጅግ ያስቸግራል።",
      },
      {
        promptEn: "Why should you NOT use the same password on every website?",
        promptAm: "በየድረ-ገጹ ተመሳሳይ የይለፍ ቃል ለምን መጠቀም የለምም?",
        optionsEn: [
          "It is hard to remember",
          "One leaked website would unlock all your accounts",
          "Websites do not allow it",
          "It makes the internet slower",
        ],
        optionsAm: [
          "ማስታወሱ አዳጋች ስለሆነ",
          "አንድ ድረ-ገጽ ከፈሰሰ ሁሉንም መለያዎች ይከፍታል",
          "ድረ-ገጾች አይፈቅዱም",
          "ኢንተርኔቱን ያዘጋዋል",
        ],
        answerIdx: 1,
        explainEn: "Credential stuffing tools try a leaked password everywhere — one leak becomes every leak.",
        explainAm: "የፈሰሱ የይለፍ ቃላት በየገጹ ይሞከራሉ — አንድ ፍሰት ሁሉንም ፍሰት ያደርገዋል።",
      },
      {
        promptEn: "What does two-factor authentication (2FA) add to your account?",
        promptAm: "ሁለት-ደረጃ ማረጋገጫ (2FA) ለመለያዎ ምን ይጨምራል?",
        optionsEn: [
          "A second password you must type twice",
          "A code from your phone required after the password",
          "A faster login",
          "A bigger storage space",
        ],
        optionsAm: [
          "ሁለት ጊዜ የሚታየው ሁለተኛ የይለፍ ቃል",
          "ከይለፍ ቃሉ በኋላ ከስልክ የሚጠየቅ ኮድ",
          "ፈጣን መግቢያ",
          "ትልቅ የመከማቻ ቦታ",
        ],
        answerIdx: 1,
        explainEn: "2FA proves it is you with something you have (the phone), not only something you know.",
        explainAm: "2FA የሚያረጋግጠው የሚያውቁትን ብቻ ሳይሆን ያላችሁትን (ስልክ) ነው።",
      },
      {
        promptEn: "You think someone learned your password. What is the FIRST thing to do?",
        promptAm: "ማንም የይለፍ ቃላችሁን እንደተማራ ካሰበሁ በመጀመሪያ ምን ማድረግ አለብኝ?",
        optionsEn: [
          "Wait a week to see if something happens",
          "Tell your friends online",
          "Change it immediately and tell a trusted adult",
          "Delete the account",
        ],
        optionsAm: [
          "የሚከሰት ነገር ለማየት ሳምንት መጠበቅ",
          "ለጓደኞች በኦንላይን መንገር",
          "ወዲያውኑ መቀየርና ለሚያምኑበት አዋቂ መንገር",
          "መለያውን መሰረዝ",
        ],
        answerIdx: 2,
        explainEn: "A stolen key loses its power the moment you change the lock — and an adult can help watch for harm.",
        explainAm: "የተሰረቀ ቁልፉ ብርቱን የሚያጣው ቁልፉን ሲቀይሩ ነው — አዋቂም ለጥፋት ያስተውላል።",
      },
      {
        promptEn: "An SMS says: 'Your CBE account is blocked! Verify now: cbe-secure-verify.com'. What is this?",
        promptAm: "ኤስኤምኤስ መጣ፦ “የሲቢኢ መለያዎ ታግዷል! አሁኑኑ ያረጋግጡ፦ cbe-secure-verify.com”። ይህ ምንድን ነው?",
        optionsEn: [
          "A real bank notice — click fast",
          "A phishing message imitating the bank",
          "A system error",
          "An advertisement",
        ],
        optionsAm: [
          "እውነተኛ የባንክ ማስታወሻ — በፍጥነት መጫን",
          "ባንኩን የሚስብ የማታለል መልዕክት",
          "የሥርዓት ስህተት",
          "ማስታወቂያ",
        ],
        answerIdx: 1,
        explainEn: "Urgency plus a look-alike domain is the classic phishing pair. Real banks never block accounts by link.",
        explainAm: "አስቸኳይነትና የሚመስል ዌብሳይት የፊሺንግ ባህርይ ናቸው። እውነተኛ ባንክ በአገናኝ መለያ አያጠፋም።",
      },
      {
        promptEn: "Which of these will a real bank NEVER ask you for in a message?",
        promptAm: "እውነተኛ ባንክ በመልዕክት በጭራሽ የማይጠይቃችሁ የትኛው ነው?",
        optionsEn: ["Your opinion", "Your OTP code or password", "Your full name", "Your branch city"],
        optionsAm: ["አመለካከታችሁን", "የOTP ኮዳችሁን ለምን መለያዎችን የሚለው OTP ኮዳችሁን", "ሙሉ ስማችሁን", "የቅርንጫፍ ከተማችሁን"],
        answerIdx: 1,
        explainEn: "One-time codes and passwords are secrets; no legitimate institution requests them by message.",
        explainAm: "አንድ ጊዜ የሚያልፉ ኮዶችና የይለፍ ቃላት ምስጢር ናቸው፤ ሕጋዊ ተቋም በመልዕክት አይጠይቃቸውም።",
      },
      {
        promptEn: "You receive a suspicious message. What is the best action?",
        promptAm: "ጥርጣሬ ያለው መልዕክት መጣ። ምርጡ እርምጃ የትኛው ነው?",
        optionsEn: [
          "Click the link to check if it is real",
          "Reply asking the sender if they are honest",
          "Report it to the official number or Ethio-CERT, then delete it",
          "Forward it to all your friends",
        ],
        optionsAm: [
          "᥈ገናኙ ለማየት አገናኙን መጫን",
          "ለጓደኞች በኦንላይን መመለክቶ መጣ።",
          "ለይፋዊው ቁጥር ወይም ለኢትዮ-ሴርት ዘግቦ ማጥፋት",
          "ለሁሉም ጓደኞች ማስተላለፍ",
        ],
        answerIdx: 2,
        explainEn: "Reporting through the official channel helps protect others; the link itself is the trap.",
        explainAm: "በይፋዊ ጣቢያ ማመልከት ሌሎችን ይጠብቃል፤ አገናኙ ራሱ ወጥመድ ነው።",
      },
      {
        promptEn: "Which pairing is a classic phishing trick?",
        promptAm: "የትኞቹ ጥምረት የፊሺንግ ዘዴ ነው?",
        optionsEn: [
          "Slow reply and bad grammar",
          "Urgent threat and a look-alink link",
          "Long text and small font",
          "A photo and a caption",
        ],
        optionsAm: [
          "ዝግታ መልስና የተበላሸ ፊደል",
          "የሚያስፈራ ዛቻና የሚመስል አገናኝ",
          "ረጅም ጽሑፍና ትንሽ ፊደል",
          "ፎቶና መግለጫ",
        ],
        answerIdx: 1,
        explainEn: "Fear rushes you past careful checking, and the fake domain harvests what you type.",
        explainAm: "ፍርሃት የማጣራት አቅምን ያልፋል፤ ውሸተኛው አድራሻም የጻፋችሁን ይሰበስባል።",
      },
    ],
  },

  {
    code: "AW-02",
    sortOrder: 2,
    topic: "phishing",
    titleEn: "Phishing and Scam Messages",
    titleAm: "የማታለል መልዕክቶችና ማጭበርበር",
    summaryEn: "Spotting fake messages that imitate banks, telecoms and teachers, and what to do instead of clicking.",
    summaryAm: "ባንኮችን፣ ቴሌኮሙኒኬሽንና መምህራንን የሚስቡ የውሸት መልዕክቶችን ማወቅና ከመጫን ይልቅ የሚደረገው ነገር።",
    durationMin: 15,
    gradeBand: "7-10",
    audience: "KIDS",
    contentEn: `## What phishing is
Phishing is a message that pretends to come from someone you trust — your bank, Ethio Telecom, your school — to make you click a link, type a code, or send money. In Ethiopia it arrives by SMS, e-mail, Telegram and WhatsApp.

## The four warning signs
1. Urgency: "Your account will be blocked in 24 hours!"
2. A link that looks almost right: cbe-secure-verify.com instead of cbe.com.et.
3. A request for secrets: passwords, OTP codes, PIN numbers. No real bank ever asks.
4. A prize or a threat you never expected.

## Check before you click
Do not tap links in surprising messages. Open the official app or type the known address yourself. Ask: did I expect this message? Is the sender's address exactly right?

## What to do
Report the message (forward it to your bank's official number or to Ethio-CERT), then delete it. Never forward it "just to warn friends" without labelling it as a scam — that spreads the trap.`,
    contentAm: `## ማታለል (ፊሺንግ) ምንድን ነው?
ፊሺንግ ከሚያምኑት ሰው — ከባንካችሁ፣ ከኢትዮ ቴሌኮም፣ ከትምህርት ቤታችሁ — ተደርቆ የሚመጣ መልዕክት ነው፤ በገናኝ እንድታንኩ፣ ኮድ እንድተክሉ ወይም ገንዘብ እንድላኩ ለማድረግ። በኢትዮጵያ በኤስኤምኤስ፣ በኢሜይል፣ በቴሌግራምና በዋትስአፕ ይመጣል።

## አራቱ የማስጠንቀቂያ ምልክቶች
1. አስቸኳይነት፦ “መለያዎ በ24 ሰዓት ውስጥ ይታጠፋል!”
2. የሚመስል ነገር የሚል አገናኝ፦ cbe.com.et ፈንታ cbe-secure-verify.com።
3. ምስጢር መጠየቅ፦ የይለፍ ቃል፣ የOTP ኮድ፣ ፒን። እውነተኛ ባንክ በጭራሽ አይጠይቅም።
4. ያልጠበቃችሁ ሽልማት ወይም ዛቻ።

## ከመጫናችሁ በፊት ያረጋግጡ
አጋጣሚ መልዕክቶችን አታንኩ። ይፋዊውን መተግበሪያ ክፈቱት ወይም የታወቀውን አድራሻ ራሳችሁ ጻፉ። ጠይቁት፦ ይህ መልዕክት አጠበቅሁት? የላኪው አድራሻ በትክክል የዚያው ነው?`,
    contentAm: `## ባንክፈሪተኞችን አታለጠል።
መለያውን ለምሽቶች ለማሳተባቸው መብራትና ችግር መመለስ መቅርብ መቀጥል ለማደርገው። ስለዚህ መግቢያ በሚሰረት ሰርዝ፦ ለቤተሰብ ሲለው ማውጭ።

## አራቱ የሚሰራው መግቢያ
ስለዚህ ምልክቱ የተሰረተም ሁኔታ በፊቱም ተመልከት። ለተገናኙ በግል ማስተካከያ ባንክፈሪት በወቅታችሁም ባለፈው መብራት ነው።

## ለገናኝ በፊት ወጣችነት
በገለት ምርጥ ወይም በልብስ ተለየ የይለፍ ቃል፣ ወጊዙን በውስጥ ተለየ የቤተሰብ እንቅስቃሴ ባለፈው መልክና የገለት መብታት ለማስቀላት ለተገናኝ መሆኑ። ምልክቶች፦ በተለየ ኢትዮጵያ በባንክ ለማግለኛ ለማስቀደም መደበኛ በሚደርሱ ንግሽር የሚቀበል ሰርዝ መቅርብ ነው።
`,
    questions: [
      {
        promptEn: "An SMS says: 'Your CBE account is blocked! Verify now: cbe-secure-verify.com'. What is this?",
        promptAm: "ኤስኤምኤስ መጣ፦ “የሲቢኢ መለያዎ ታግዷል! አሁኑኑ ያረጋግጡ፦ cbe-secure-verify.com”። ይህ ምንድን ነው?",
        optionsEn: [
          "A real bank notice — click fast",
          "A phishing message imitating the bank",
          "A system error",
          "An advertisement",
        ],
        optionsAm: [
          "እውነተኛ የባንክ ማስታወሻ — በፍጥነት መጫን",
          "ባንኩን የሚስብ የማታለል መልዕክት",
          "የሥርዓት ስህተት",
          "ማስታወቂያ",
        ],
        answerIdx: 1,
        explainEn: "Urgency plus a look-alike domain is the classic phishing pair. Real banks never block accounts by link.",
        explainAm: "አስቸኳይነትና የሚመስል ዌብሳይት የፊሺንግ ባህርይ ናቸው። እውነተኛ ባንክ በአገናኝ መለያ አያጠፋም።",
      },
      {
        promptEn: "Which of these will a real bank NEVER ask you for in a message?",
        promptAm: "እውነተኛ ባንክ በመልዕክት በጭራሽ የማይጠይቃችሁ የትኛው ነው?",
        optionsEn: ["Your opinion", "Your OTP code or password", "Your full name", "Your branch city"],
        optionsAm: ["አመለካከታችሁን", "የOTP ኮዳችሁን ለምን መለያዎችን የሚለው OTP ኮዳችሁን", "ሙሉ ስማችሁን", "የቅርንጫፍ ከተማችሁን"],
        answerIdx: 1,
        explainEn: "One-time codes and passwords are secrets; no legitimate institution requests them by message.",
        explainAm: "አንድ ጊዜ የሚያልፉ ኮዶችና የይለፍ ቃላት ምስጢር ናቸው፤ ሕጋዊ ተቋም በመልዕክት አይጠይቃቸውም።",
      },
      {
        promptEn: "You receive a suspicious message. What is the best action?",
        promptAm: "ጥርጣሬ ያለው መልዕክት መጣ። ምርጡ እርምጃ የትኛው ነው?",
        optionsEn: [
          "Click the link to check if it is real",
          "Reply asking the sender if they are honest",
          "Report it to the official number or Ethio-CERT, then delete it",
          "Forward it to all your friends",
        ],
        optionsAm: [
          "የገናኝ ለማየት አገናኙን መጫን",
          "ለጓደኞች በኦንላይን መመለክቶ መጣ።",
          "ለይፋዊው ቁጥር ወይም ለኢትዮ-ሴርት ዘግቦ ማጥፋት",
          "ለሁሉም ጓደኞች ማስተላለፍ",
        ],
        answerIdx: 2,
        explainEn: "Reporting through the official channel helps protect others; the link itself is the trap.",
        explainAm: "በይፋዊ ጣቢያ ማመልከት ሌሎችን ይጠብቃል፤ አገናኙ ራሱ ወጥመድ ነው።",
      },
      {
        promptEn: "Which pairing is a classic phishing trick?",
        promptAm: "የትኞቹ ጥምረት የፊሺንግ ዘዴ ነው?",
        optionsEn: [
          "Slow reply and bad grammar",
          "Urgent threat and a look-alike link",
          "Long text and small font",
          "A photo and a caption",
        ],
        optionsAm: [
          "ዝግታ መልስና የተበላሸ ፊደል",
          "የሚያስፈራ ዛቻና የሚመስል አገናኝ",
          "ረጅም ጽሑፍና ትንሽ ፊደል",
          "ፎቶና መግለጫ",
        ],
        answerIdx: 1,
        explainEn: "Fear rushes you past careful checking, and the fake domain harvests what you type.",
        explainAm: "ፍርሃት የማጣራት አቅምን ያልፋል፤ ውሸተኛው አድራሻም የጻፋችሁን ይሰበስባል።",
      },
      {
        promptEn: "You think someone learned your password. What is the FIRST thing to do?",
        promptAm: "ማንም የይለፍ ቃላችሁን እንደተማራ ካሰበሁ በመጀመሪያ ምን ማድረግ አለብኝ?",
        optionsEn: [
          "Wait a week to see if something happens",
          "Tell your friends online",
          "Change it immediately and tell a trusted adult",
          "Delete the account",
        ],
        optionsAm: [
          "የሚከሰት ነገር ለማየት ሳምንት መጠበቅ",
          "ለጓደኞች በኦንላይን መንገር",
          "ወዲያውኑ መቀየርና ለሚያምኑበት አዋቂ መንገር",
          "መለያውን መሰረዝ",
        ],
        answerIdx: 2,
        explainEn: "A stolen key loses its power the moment you change the lock — and an adult can help watch for harm.",
        explainAm: "የተሰረቀ ቁልፉ ብርቱን የሚያጣው ቁልፉን ሲቀይሩ ነው — አዋቂም ለጥፋት ያስተውላል።",
      },
    ],
  },

  {
    code: "AW-03",
    sortOrder: 3,
    topic: "social_media",
    titleEn: "Social Media Safety",
    titleAm: "የማህበራዊ ሚዲያ ደህንነት",
    summaryEn: "Sharing less, strangers, fake profiles, permanent posts, and keeping accounts private.",
    summaryAm: "ያልተጋራ መጋራት፣ አልበጃጅም ሰዎች፣ ውሸታማ መገለጫዎች፣ ዘላቂ ልጥፎችና መለያዎን የግል ማድረግ።",
    durationMin: 15,
    gradeBand: "7-10",
    audience: "KIDS",
    contentEn: `## The internet never forgets
A photo, a joke or an angry comment can be screenshotted the second it is posted. Before you post, ask: would I show this to my grandmother, my teacher, a future employer? If not, do not post it.

## Strangers with friendly faces
Not every profile is a real person. Fake profiles use stolen photos to build trust fast. Signs: very few posts, recent account, too interested in your personal life, quick requests for photos or money.

## Lock your accounts
Set your profile to private so only accepted friends see your posts. Check your follower list from time to time and remove accounts you do not actually know.

## Location is a secret
Photos can carry time and place. Posting "we are away" or a school uniform with a location tells strangers where to find you. Share trips after you return, not before.

## Kindness scales
What feels like a small joke to you can be huge to someone else. On the internet, kindness is a safety skill, not just politeness.`,
    contentAm: `## ኢንተርኔት አይረሳም
ፎቶ፣ ቀልድ ወይም ቁጭተኛ አስተያየት ሲለጥፍ በዚያው ሰከንድ ሊቀረጽ ይችላል። ከመልጠፋችሁ በፊት ጠይቁ፦ ይᅅን ለአያቬ፣ ለመምህሬ፣ ለወደፊት ሠራተኛ አሳያለሁ? ካልሆነ አትለጥፉ።

## በውሸት ፈገግ የሚሉ እንግዳዎች
እያንዳንዱ መገለጫ እውነተኛ ሰው አይደለም። ውሸታማ መገለጫዎች የተሰረቁ ፎቶዎችን ይጠቀማሉ። ምልክቶች፦ ጥቂት ልጥፎች፣ የአዲስ መለያ፣ በግል ሕይወታችሁ ላይ ያለ ጊዜ ጉዳይ፣ በፍጥነት ፎቶ ወይም ገንዘብ መጠየቅ።

## መለያዎን ቁልፉ
መገለጫችሁን የግል አድርጉት በይፋ የሚያዩት የተቀበላችሁ ጓደኞች ብቻ ይሁኑ። ከጊዜ ወደ ጊዜ የከታተያችሁን ዝርዝር ይመልከቱና የማታውቁትን አስወግዱ።

## ትህትነት ይሰራል
ለናንተ ትንሽ ቀልድ ለሚመስለው ሌው ሰው ትልቅ ኊላን ይችላል። በኢንተርኔት ትህትነት የስነ ምግባር ብቻ ሳይሆን የደህንነት ክህሎት ነው።`,
    questions: [
      {
        promptEn: "A new follower with no posts asks where you live and studies your daily routine. What is the safe reaction?",
        promptAm: "ያለ ልጥፍ ያለው አዲስ ከታተያ የት እንደሚኖሩና ዕለታዊ ሥራችሁን ጠይቃል። ደህንነታዊ ምላሹ የትኛው ነው?",
        optionsEn: [
          "Answer politely — being friendly is important",
          "Share only the sub-city, not the house",
          "Do not share personal details; remove/block and tell an adult",
          "Ask them to send their photo first",
        ],
        optionsAm: [
          "በልጋጋነት መመለስ — ወዳጅነት አስፈላጊ ነው",
          "ቤቱን ሳይሆን ክፍለ ከተማውን ብቻ መንገር",
          "የግል ዝርዝር አትንገሩ፤ አስወግዱ/ከልክሉ እና ለአዋቂ ንገሩ",
          "መጀመሪያ ፎቶዋቸውን መጠየቅ",
        ],
        answerIdx: 2,
        explainEn: "Strangers mapping your routine is a grooming pattern — cut the information flow and involve an adult.",
        explainAm: "እንግዳ ሥራችሁን መቅዳት የማሳመን ስርዓት ነው — መረጃውን ዝግ አድርጉት አዋቂን ያሳውቁ።",
      },
      {
        promptEn: "Why should social accounts be set to private?",
        promptAm: "የማህበራዊ ሚዲያ መለያዎች ለምን የግል መሆን አለባቸው?",
        optionsEn: [
          "To get more followers",
          "So only accepted friends can see your posts",
          "Because the app requires it",
          "To hide them from family",
        ],
        optionsAm: [
          "ተከታዮችን ለማበዛት",
          "ልጥፋችሁን የሚያዩት የተቀበላችሁ ጓደኞች ብቻ እንዲሆኑ",
          "መተግበሪያው ስለሚጠይቅ",
          "ከቤተሰብ ለመሰወር",
        ],
        answerIdx: 1,
        explainEn: "Privacy settings are the fence around your digital home; strangers must knock first.",
        explainAm: "የግል ማስተካከያዎች የዲጂታል ቤታችሁ አጥር ናቸው፤ እንግዳ መድረስ አለበት።",
      },
      {
        promptEn: "A classmate posts an embarrassing photo of you. The best first step is to:",
        promptAm: "ተማሪ ወዳጃችሁ ያሳፈረ ፎቶዋችሁን ለጠፋ። ምርጡ እርምጃ፦",
        optionsEn: [
          "Post an embarrassing photo back",
          "Ask them calmly to remove it, and tell an adult if it stays",
          "Tell everyone to report their account",
          "Ignore it forever",
        ],
        optionsAm: [
          "ያሳፈረ ፎቶ በመመለስ መልሶ ማስቀመጥ",
          "በሰላም እንዲያስወግድት መጠየቅ፣ ካልተደረገ ለአዋቂ መንገር",
          "ሁሉም መለያውን እንዲዘግዝ መንገር",
          "ለእኛም ለዘላለም መተው",
        ],
        answerIdx: 1,
        explainEn: "Escalating online creates more harm; a direct request plus an adult solves it fastest.",
        explainAm: "በኦንላይን መበደር ተጨማሪ ጉዳት ይፈጥራል፤ ቀጥተኛ ጥያቄና አዋቂ ፈጣን መፍትሔ ነው።",
      },
      {
        promptEn: "Which post is safest to share?",
        promptAm: "ለመጋራት የተሻለው ልጥፍ የትኛው ነው?",
        optionsEn: [
          "Live location on the way to a trip",
          "A photo of your ID card",
          "A landscape photo shared after returning home",
          "Your class schedule with room numbers",
        ],
        optionsAm: [
          "ለጉዞ ስንመጣ የቀጥታ አካባቢ ማሳያ",
          "የተማሪ ፎቶ",
          "ከተመለሳችሁ በኋላ የተጋራ የመስክ ፎቶ",
          "የክፍል ቀጠሮአችሁ ከክፍል ቁጥር ጋር",
        ],
        answerIdx: 2,
        explainEn: "Sharing the past is safe; sharing live location, IDs or routines tells strangers where you are.",
        explainAm: "ያለፈውን መጋራት ደህንነቱ ነው፤ የቀጥታ አካባቢ፣ መታወቂያ ወይም ሥራ ማጋራት እንግዳን ያመራል።",
      },
      {
        promptEn: "A new follower with no posts asks where you live and studies your daily routine. What is the safe reaction?",
        promptAm: "ያለ ልጥፍ ያለው አዲስ ከታተያ የት እንደሚኖሩና ዕለታዊ ሥራችሁን ጠይቃል። ደህንነታዊ ምላሹ የትኛው ነው?",
        optionsEn: [
          "Answer politely — being friendly is important",
          "Share only the sub-city, not the house",
          "Do not share personal details; remove/block and tell an adult",
          "Ask them to send their photo first",
        ],
        optionsAm: [
          "በልጋጋነት መመለስ — ወዳጅነት አስፈላጊ ነው",
          "ቤቱን ሳይሆን ክፍለ ከተማውን ብቻ መንገር",
          "የግል ዝርዝር አትንገሩ፤ አስወግዱ/ከልክሉ እና ለአዋቂ ንገሩ",
          "መጀመሪያ ፎቶዋቸውን መጠየቅ",
        ],
        answerIdx: 2,
        explainEn: "Strangers mapping your routine is a grooming pattern — cut the information flow and involve an adult.",
        explainAm: "እንግዳ ሥራችሁን መቅዳት የማሳመን ስርዓት ነው — መረጃውን ዝግ አድርጉት አዋቂን ያሳውቁ።",
      },
    ],
  },

  {
    code: "AW-04",
    sortOrder: 4,
    topic: "cyberbullying",
    titleEn: "Cyberbullying — recognise, refuse, report",
    titleAm: "በኢንተርኔት ማስጨነቅ — ይሁን፣ አትቀበል፣ ዘግር",
    summaryEn: "What counts as cyberbullying, how to respond without escalating, and where to get help.",
    summaryAm: "ማስጨነቅ ምን መባል እንዳለበት፣ ያለ መበደር እንደሚገኝ።",
    durationMin: 15,
    gradeBand: "7-10",
    audience: "KIDS",
    contentEn: `## It is not "just a joke"
Cyberbullying is repeated harm through messages, posts, groups or exclusion — insults, spreading rumours, sharing private photos, creating fake accounts in someone's name. If it hurts and keeps happening, it is bullying, whatever the sender calls it.

## You are not alone
Being targeted says something about the bully, not about you. Many students face this; the ones who recover fastest are the ones who tell someone early.

## The three R's
1. Recognise — name it: this is bullying, not friendship teasing.
2. Refuse to play — do not reply with insults. Replying is the oxygen bullying needs.
3. Report — block the account, keep screenshots as evidence (photo of the screen with the date), and tell a teacher, parent or school counsellor. In serious cases, reports can also go to the police cybercrime desk and Ethio-CERT.

## If you see it happen
Do not like, share or stay silent. Send a private message to the target: "This is wrong, are you okay?" Supporting the target breaks the bully's power. Screenshot and report.

## If you were the bully
It takes courage to admit. Apologise, delete the posts, and talk to an adult. Everyone deserves a way back.`,
    contentAm: `## “ቀልድ ብቻ” አይደለም
የኢንተርኔት ማስጨነቅ በመልዕክት፣ በፍርድ፣ በግሩፕ ወይም በመገለል ተደገጋለች። የሚፈጸም ተደገጋለች። የሚከሰት ማስጨነት ነው፣ ላኪው ምን ብሎ ሰይឞት።

## ብቻችሁ አይደላችሁም
ዒላማ መሆናችሁ ስለ ጨካዩ ሰው ነው ስለ ናንተ አይደለም። ብዙ ተማሪዎች ይገጥማቸዋል። በፍጥነት የሚያገገሙት በጊዜ ለማንም የነገሩ ናቸው።

## ሦስቱ ምልክቶች
1. ለይ — ስሙት፦ ይᅅን ማስጨነቅ ነው የጓደኝነት ቀልድ አይደለም።
2. አትተካ — በማሰደብ አትመልሱ። መልስ ማስጨነቁ ኦክስጅን ነው።
3. ዘግር — መለያውን ከልክሉ፣ ማስጃ ሆኖ ስክሪንሾት ያዙ (ቀና የታየበት)፣ ለመምህር፣ ለወላጅ ወይም ለቤት ቤት አማካሪ ንገሩ። ከባድ ሁኔታዎች ለፖሊስ የሳይበር ለማሸንፈ ክፍልና ለኢትዮ-ሴርትም ማመልከት ይቻላል።

## ጨካዩ ናንተ ከሆነ
አትውደዱ፣ አትለውጡ፣ በጸጥታም አትቆዩ። ለተጎዳው የግል መልዕክት ላኩ፦ “ይህ ስህተት ነው፣ ደህና ነህ?” ተጎዳውን መደገፍ የጨካዩን ኃይል ይሰብራል። ስሮት አድርጉና ዘግሩ።

## ጨካዩ ናንተ ከሆነ
መቀበል ድፍረት ይጠይቃል። ይቅርታ ጠይቁ፣ ልጥፎቹን አጥፉ፣ ከአዋቂ ጋር ይነጋገሩ። ሁሉም ሰው የመመለስ መንገድ አለው።`,
    questions: [
      {
        promptEn: "Which of these is cyberbullying?",
        promptAm: "ከእነዚህ ውስጥ የኢንተርኔት ማስጨነቅ የትኛው ነው?",
        optionsEn: [
          "Beating a classmate in the school yard",
          "Repeatedly insulting a classmate in a group chat",
          "Arguing once about football",
          "Sending homework to a friend",
        ],
        optionsAm: [
          "በትምህርት ቤት ግቢ ውስጥ ተማሪ መደበድብ",
          "በግሩፕ ቻት ውስጥ ተማሪን ተደገጋሚ ማሰደብ",
          "ስለ ኳስ አደር አንዴ መከራከር",
          "ለጓደኛ የቤት ስራ መላክ",
        ],
        answerIdx: 1,
        explainEn: "Cyberbullying is repeated harm through digital channels; a one-off disagreement is not.",
        explainAm: "የኢንተርኔት ማስጨነቅ በዲጂታል መሣሪያ የሚፈጸም ተደገጋለች። አንድ ጊዜ አለመስማማት አይደለም።",
      },
      {
        promptEn: "Someone is bullying you online. What should you NOT do?",
        promptAm: "በኦንላይን ሰው እየጨነቀኝ ነው። የማደርገው የማይገባኝ ነገር የትኛው ነው?",
        optionsEn: [
          "Take screenshots as evidence",
          "Reply with worse insults",
          "Block the account",
          "Tell a teacher or parent",
        ],
        optionsAm: [
          "ማስጃ ሆኖ ስሮት ማድረግ",
          "በከፋ ማሰደብ መመለስ",
          "መለያውን መከልከል",
          "ለመምህር ወይም ለወላጅ መንገር",
        ],
        answerIdx: 1,
        explainEn: "Insulting back feeds the cycle and can make you a rule-breaker too.",
        explainAm: "መስደብ ዑደቱን ያቀጣጥላልና እናንተም ደንብ መጣሻ ሊያደርጋችሁ ይችላል።",
      },
      {
        promptEn: "You witness a classmate being bullied in a group. The best action is to:",
        promptAm: "በግሩፕ ውስጥ ተማሪ እየተጨነቀ መሆኑን አየሁ። ምርጡ እርምጃ፦",
        optionsEn: [
          "Leave the group quietly",
          "Laugh so you fit in",
          "Support the target privately, screenshot, and report",
          "Add another comment",
        ],
        optionsAm: [
          "ግሩፑን በጸጥታ መልቀቅ",
          "እንደተስማማሁ ለማሳየት ማልቀስ",
          "ተጎዳውን በግል መደገፍ፣ ማስጃ ማስቀመጥና ማመልከት",
          "ተጨማሪ አስተያየት መጨመር",
        ],
        answerIdx: 2,
        explainEn: "Bystanders who support the target and report change the outcome most.",
        explainAm: "ተመልካቾች ተጎዳውን መደገፍና ማመልከት ሲችሉ ውጤቱን ይቀይራሉ።",
      },
      {
        promptEn: "Why keep screenshots when reporting cyberbullying?",
        promptAm: "የኢንተርኔት ማስጨነቅን ለማመልከት ስሮትን ለምን ማቆየት ያስፈልጋል?",
        optionsEn: [
          "To post them publicly",
          "Because posts can be deleted — screenshots are the evidence",
          "To send them to the bully",
          "They look interesting",
        ],
        optionsAm: [
          "በይፋ ለማስቀመጥ",
          "ልጥፎች ሊጠፉ ስሮት ማስጃ ናቸው",
          "ለጨካዩ ለማርተም",
          "አስደሳች ስሽ ስለሚመስቱ",
        ],
        answerIdx: 1,
        explainEn: "Evidence lets adults and authorities act even after the bully deletes the posts.",
        explainAm: "ማስጃ አዋቂዎችና ባለሥልጣናት ጨካዩ ልጥፎቹን ከሰረዘ በኋላም እንዲሠሩ ያስችላል።",
      },
    ],
  },

  {
    code: "AW-05",
    sortOrder: 5,
    topic: "personal_data",
    titleEn: "Your Personal Data and Privacy",
    titleAm: "የግል መረጃዎና ግላዊነት",
    summaryEn: "What personal data is, who wants it, why it is valuable, and the rights you hold over it.",
    summaryAm: "የግል መረጃ ምንድን ነው፣ ማን ይፈልገዋል፣ ለምን እሴት አለውና በእሱ ላይ ያላችሁ መብቶች።",
    durationMin: 15,
    gradeBand: "7-10",
    audience: "KIDS",
    contentEn: `## What counts as personal data
Your name, photo, phone number, school, home address, ID number, location, even the list of pages you like — all of it is personal data. Together it paints a picture of who you are.

## Why others want it
Companies use it to target advertising; scammers use it to build convincing lies ("I know your school, your mother's name..."). The more someone knows about you, the easier you are to manipulate.

## Data is like money
Treat personal information like birr from your pocket. Would you give your ID number to a stranger at the street? Then do not give it to a quiz app or a free-WiFi registration page either.

## Ethiopia protects you
The Personal Data Protection Proclamation No. 1321/2024 is Ethiopia's data-privacy law. It says organisations must collect only what they need, tell you why, keep it safe, and let you ask what they hold about you. It applies to schools, apps and websites alike.

## Practical habits
Use nicknames on games; give true details only to verified services that need them; read what permission an app asks for before tapping accept; decline what is not needed.`,
    contentAm: `## የግል መረጃ የሚባለው ምንድን ነው?
ስማችሁ፣ ፎቶዋችሁ፣ ስልክ ቁጥራችሁ፣ ትምህርት ቤታችሁ፣ ቤትን አድራሻችሁ፣ ባለምታወቂያ ቁጥራችሁ፣ ባለምታወቂያ የሚተልተን ገጾች እስከሆኑ — ሁሉም የግል መረጃ ነው። በጥም ሲሰበሰብ የማንነታችሁን ምስል ይለያል።

## ሌሎች ለምን ይፈልጉታል?
ኩባንያዎች ማስታወቂያ ለመመትት ይጠቀሙበታል፤ ሌቦች አሳማኝ ውሸት ለመሥራት (“ትምህርት ቤትህን፣ የእናትህን ስም አውቃለሁ…”)። ማንም በናንተ ላይ ብዙ ሲያውቅ በቀላሉ ማንጠቅጠቅ ይችላል።

## ኢትዮጵያ ትጠብቃላችሁ
የግል መረጃ ጥበቃ አዋጅ ቁጥር 1321/2024 የኢትዮጵያ የመረጃ ግላዊነት ሕግ ነው። ተቋማት ያስፈላጊውን ብቻ መሰብሰብ፣ ለምን መሆኑን መንገር፣ ደህንነቱን መጠበቅና ምን እንደያዙ መጠየቅ እንድትችሉ ይገድባል። ትምህርት ቤቶችን፣ መተግበሪያዎችንና ድረ-ገጾችን አካትቷል።

## ተግባራዊ ልማዶች
በጨዋታዎች ቅጽል ስም ይጠቀሙ፤ እውነተኛ ዝርዝር የሚያስፈልጋቸውን የተረጋገጡ አገልግሎቶች ብቻ፤ መተግበሪያ አዲስ ፈቃድ ከመጠየቁ በፊት የሚጠይቀውን ያንብቡ፤ ያስፈላጊውን አትቀበሉ።`,
    questions: [
      {
        promptEn: "Which of these is NOT personal data?",
        promptAm: "ከእነዚህ ውስጥ የግል መረጃ የማይሆነው የትኛው ነው?",
        optionsEn: [
          "Your phone number",
          "A photo of you in school uniform",
          "The current weather in Addis Ababa",
          "Your home address",
        ],
        optionsAm: [
          "ስልክ ቁጥራችሁ",
          "በትምህርት ቤት ልብስ ያለችሁ ፎቶ",
          "በአዲስ አበባ ያለው የአየር ሁኔታ",
          "የቤት አድራሻችሁ",
        ],
        answerIdx: 2,
        explainEn: "Public facts not linked to a person are not personal data; the rest identify you.",
        explainAm: "ከሰው ጋር ያልተያያቸው ይፋዊ እውነታዎች የግል መረጃ አይደሉም፤ ቀሪዎቹ ያሳያሉ።",
      },
      {
        promptEn: "A free quiz app asks for your contacts, photos and location. The wise reaction is to:",
        promptAm: "ነፃ የጨዋታ መተግበሪያ እውቂያዎቻችሁን፣ ፎቶዎቻችሁንና አካባቢያችሁን ይጠይቃል። ጥበብ ያለው ምላሹ፦",
        optionsEn: [
          "Accept — the app is free, so it is fair",
          "Decline: a quiz needs none of that",
          "Give location only",
          "Ask friends what they did",
        ],
        optionsAm: [
          "መቀበል — መተግበሪያው ነፃ ስለሆነ ፍትሃዊ ነው",
          "መቀበል የለም፦ ጨዋታው ምንም ከእነዚህ አስፈልገውም",
          "አካባቢውን ብቻ መስጠት",
          "ጓደኞች ምን እንዳደረጉ መጠየቅ",
        ],
        answerIdx: 1,
        explainEn: "Permissions beyond the app's purpose are a data-collection red flag; free does not mean harmless.",
        explainAm: "ከዓላማው በላይ የፈቃድ ጥያቄ የመረጃ ሰብሰብ ምልክት ነው፤ ነፃ ማለት ጉዳት የለሽ ማለት አይደለም።",
      },
      {
        promptEn: "A free quiz app asks for your contacts, photos and location. The wise reaction is to:",
        promptAm: "ነፃ የጨዋታ መተግበሪያ እውቂያዎቻችሁን፣ ፎቶዎቻችሁንና አካባቢያችሁን ይጠይቃል። ጥበብ ያለው ምላሹ፦",
        optionsEn: [
          "Accept — the app is free, so it is fair",
          "Decline: a quiz needs none of that",
          "Give location only",
          "Ask friends what they did",
        ],
        optionsAm: [
          "መቀበል — መተግበሪያው ነፃ ስለሆነ ፍትሃዊ ነው",
          "መቀበል የለም፦ ጨዋታው ምንም ከእነዚህ አስፈልገውም",
          "አካባቢውን ብቻ መስጠት",
          "ጓደኞች ምን እንዳደረጉ መጠየቅ",
        ],
        answerIdx: 1,
        explainEn: "Permissions beyond the app's purpose are a data-collection red flag; free does not mean harmless.",
        explainAm: "ከዓላማው በላይ የፈቃድ ጥያቄ የመረጃ ሰብሰብ ምልክት ነው፤ ነፃ ማለት ጉዳት የለሽ ማለት አይደለም።",
      },
      {
        promptEn: "A free quiz app asks for your contacts, photos and location. The wise reaction is to:",
        promptAm: "ነፃ የጨዋታ መተግበሪያ እውቂያዎቻችሁን፣ ፎቶዎቻችሁንና አካባቢያችሁን ይጠይቃል። ጥበብ ያለው ምላሹ፦",
        optionsEn: [
          "Accept — the app is free, so it is fair",
          "Decline: a quiz needs none of that",
          "Give location only",
          "Ask friends what they did",
        ],
        optionsAm: [
          "መቀበል — መተግበሪያው ነፃ ስለሆነ ፍትሃዊ ነው",
          "መቀበል የለም፦ ጨዋታው ምንም ከእነዚህ አስፈልገውም",
          "አካባቢውን ብቻ መስጠት",
          "ጓደኞች ምን እንዳደረጉ መጠየቅ",
        ],
        answerIdx: 1,
        explainEn: "Permissions beyond the app's purpose are a data-collection red flag; free does not mean harmless.",
        explainAm: "ከዓላማው በላይ የፈቃድ ጥያቄ የመረጃ ሰብሰብ ምልክት ነው፤ ነፃ ማለት ጉዳት የለሽ ማለት አይደለም።",
      },
      {
        promptEn: "A free quiz app asks for your contacts, photos and location. The wise reaction is to:",
        promptAm: "ነፃ የጨዋታ መተግበሪያ እውቂያዎቻችሁን፣ ፎቶዎቻችሁንና አካባቢያችሁን ይጠይቃል። ጥበብ ያለው ምላሹ፦",
        optionsEn: [
          "Accept — the app is free, so it is fair",
          "Decline: a quiz needs none of that",
          "Give location only",
          "Ask friends what they did",
        ],
        optionsAm: [
          "መቀበል — መተግበሪያው ነፃ ስለሆነ ፍትሃዊ ነው",
          "መቀበል የለም፦ ጨዋታው ምንም ከእነዚህ አስፈልገውም",
          "አካባቢውን ብቻ መስጠት",
          "ጓደኞች ምን እንዳደረጉ መጠየቅ",
        ],
        answerIdx: 1,
        explainEn: "Permissions beyond the app's purpose are a data-collection red flag; free does not mean harmless.",
        explainAm: "ከዓላማው በላይ የፈቃድ ጥያቄ የመረጃ ሰብሰብ ምልክት ነው፤ ነፃ ማለት ጉዳት የለሽ ማለት አይደለም።",
      },
      {
        promptEn: "A free quiz app asks for your contacts, photos and location. The wise reaction is to:",
        promptAm: "ነፃ የጨዋታ መተግበሪያ እውቂያዎቻችሁን፣ ፎቶዎቻችሁንና አካባቢያችሁን ይጠይቃል። ጥበብ ያለው ምላሹ፦",
        optionsEn: [
          "Accept — the app is free, so it is fair",
          "Decline: a quiz needs none of that",
          "Give location only",
          "Ask friends what they did",
        ],
        optionsAm: [
          "መቀበል — መተግበሪያው ነፃ ስለሆነ ፍትሃዊ ነው",
          "መቀበል የለም፦ ጨዋታው ምንም ከእነዚህ አስፈልገውም",
          "አካባቢውን ብቻ መስጠት",
          "ጓደኞች ምን እንዳደረጉ መጠየቅ",
        ],
        answerIdx: 1,
        explainEn: "Permissions beyond the app's purpose are a data-collection red flag; free does not mean harmless.",
        explainAm: "ከዓላማው በላይ የፈቃድ ጥያቄ የመረጃ ሰብሰብ ምልክት ነው፤ ነፃ ማለት ጉዳት የለሽ ማለት አይደለም።",
      },
      {
        promptEn: "A free quiz app asks for your contacts, photos and location. The wise reaction is to:",
        promptAm: "ነፃ የጨዋታ መተግበሪያ እውቂያዎቻችሁን፣ ፎቶዎቻችሁንና አካባቢያችሁን ይጠይቃል። ጥበብ ያለው ምላሹ፦",
        optionsEn: [
          "Accept — the app is free, so it is fair",
          "Decline: a quiz needs none of that",
          "Give location only",
          "Ask friends what they did",
        ],
        optionsAm: [
          "መቀበል — መተግበሪያው ነፃ ስለሆነ ፍትሃዊ ነው",
          "መቀበል የለም፦ ጨዋታው ምንም ከእነዚህ አስፈልገውም",
          "አካባቢውን ብቻ መስጠት",
          "ጓደኞች ምን እንዳደረጉ መጠየቅ",
        ],
        answerIdx: 1,
        explainEn: "Permissions beyond the app's purpose are a data-collection red flag; free does not mean harmless.",
        explainAm: "ከዓላማው በላይ የፈቃድ ጥያቄ የመረጃ ሰብሰብ ምልክት ነው፤ ነፃ ማለት ጉዳት የለሽ ማለት አይደለም።",
      },
    ],
  },
];