/** Copy on the public pages follows CREDITSAAR_SEO_DOCUMENTATION.pdf. */

export const COURSE_PATH = "/creditsaar-credit-score-course";

// TODO before launch: replace with the app's own listing, and regenerate lib/qr-path.ts,
// whose QR code also encodes this general Play Store address.
export const PLAY_URL = "https://play.google.com/store";

export const SEO_TITLE = "CreditSaar | Learn Credit Scores, Credit Reports and Credit Improvement";
export const SEO_DESCRIPTION =
  "Learn how credit scores work, understand credit reports, practise with real-world case studies and build better credit decisions with CreditSaar’s guided learning app.";
export const SEO_KEYWORDS = [
  "credit score course", "credit report course", "learn CIBIL score", "credit education app",
  "improve credit score", "credit repair training", "financial literacy course", "credit counselling training",
];

export const NO_GUARANTEE =
  "CreditSaar provides education and practical guidance. It does not guarantee a particular credit-score increase, loan approval or financial outcome. Individual results depend on personal circumstances, lender policies and the accuracy of the learner’s information.";

export const LEARN: string[] = [
  "How credit scores are calculated",
  "How to read and interpret a credit report",
  "How payment history and credit utilisation affect a profile",
  "How credit enquiries and settled accounts may influence lending decisions",
  "How to identify report issues and prepare better questions for lenders or credit professionals",
  "How to make more responsible credit and repayment decisions",
];

/** The document's topic list in its own order, grouped for reading. `k` is the translation key. */
export const TOPICS: { k: string; title: string; items: string[] }[] = [
  { k: "g1", title: "Start with the basics", items: ["Introduction to credit scores", "How CIBIL and similar credit scores are calculated", "Reading a credit report"] },
  { k: "g2", title: "Deal with problems", items: ["Credit report disputes and dispute-letter strategy", "Negotiating with creditors", "Understanding late payments and settled accounts"] },
  { k: "g3", title: "Manage and plan credit", items: ["Credit utilisation management", "Building new credit lines responsibly", "Credit enquiry management", "Student and business credit", "Home-loan credit planning"] },
  { k: "g4", title: "Work in credit", items: ["Legal and regulatory fundamentals", "Credit repair business foundations", "Client acquisition and service pricing"] },
  { k: "g5", title: "Bring it together", items: ["Real-world credit case studies", "Course wrap-up and next steps"] },
];

export const BENEFITS: [string, string][] = [
  ["Learn in a structured order", "Credit topics are connected. A guided lesson sequence builds foundational knowledge before moving into more advanced strategies."],
  ["Replace confusion with practical understanding", "The course is designed around everyday credit situations, clear explanations and practical examples rather than unnecessarily complex terminology."],
  ["Study at your own pace", "Watch lessons from the mobile app, pause and resume sessions, and continue from your saved watch position."],
  ["Practise with real-world scenarios", "Case studies connect theory to real credit-report situations and show how credit problems can be assessed and discussed."],
  ["Track progress and complete the course", "The app records lesson progress and completion, so you can see how much you have finished and work towards your course certificate."],
  ["Get support when questions arise", "Raise support tickets, view conversations and reply to the CreditSaar support team from within the app."],
  ["Learn in a preferred language", "The app supports a learner language preference. Language availability depends on the content published for the course."],
];

export const APP_FEATURES: [string, string][] = [
  ["Guided video lessons", "Stream lessons in a focused, mobile-friendly player. They are organised by course and module, so you always know where to continue."],
  ["Saved progress and watch position", "CreditSaar remembers your progress and where you stopped, so you can return to a lesson without starting over."],
  ["Sequential learning path", "In the full course, lessons are designed to unlock in order. You complete the current lesson before moving to the next one."],
  ["Free introductory learning", "A free demo or preview lesson can help you understand the teaching style and course value before unlocking the full course."],
  ["Practical case studies", "See examples of credit-report issues, repayment situations and possible resolution approaches."],
  ["Course completion and certificate", "Track completed lessons and work towards course completion. Certificate availability is tied to completing the required learning milestones."],
  ["Learner profile", "Keep your personal details, preferred language and profile photo in one place."],
  ["Notifications", "Receive and review important course or account notifications inside the app."],
  ["Help and support", "Raise a ticket, follow replies and continue a support conversation without leaving the app."],
  ["Secure student access", "Sessions and protected course media use authenticated access. The Android app also uses secure-window protection to reduce screenshots and screen recording."],
];

export const AUDIENCE: string[] = [
  "Students who want to understand credit early",
  "Working professionals planning future borrowing",
  "People who want to understand their credit report more clearly",
  "Entrepreneurs and business owners learning about business credit",
  "Loan and credit professionals who want structured credit education",
  "Aspiring credit counsellors and credit-repair service providers",
  "Anyone looking for practical financial literacy around credit",
];

export const OUTCOMES: string[] = [
  "Explain the main factors that influence a credit score",
  "Read key sections of a credit report",
  "Recognise common credit-report concerns",
  "Discuss repayment, utilisation and enquiry patterns more confidently",
  "Use practical case studies to think through credit situations",
  "Ask more informed questions and make better-informed decisions when dealing with lenders or credit professionals",
];

export type Block =
  | { p: string }
  | { h2: string }
  | { ul: string[] }
  | { cta: { href: string; label: string } };

export type Post = {
  slug: string;
  tag: string;
  title: string;
  teaser: string;
  read: string;
  body: Block[];
};

export const POSTS: Post[] = [
  {
    slug: "credit-score-basics",
    tag: "Start here",
    title: "Five things that decide your credit score",
    teaser: "What lenders look at, in order of importance.",
    read: "4 min read",
    body: [
      { p: "In India a credit score usually runs from 300 to 900. Lenders check it before approving a loan or card, and it shapes the interest rate you are offered. Five habits drive most of it." },
      { h2: "1. Paying on time" }, { p: "This counts most. A single late payment can leave a mark that stays for a long time." },
      { h2: "2. How much limit you use" }, { p: "Using most of your card limit looks risky. Many advisors suggest staying well under half, and lower is better." },
      { h2: "3. How long you have had credit" }, { p: "A longer history of good behaviour builds trust." },
      { h2: "4. The mix of loans" }, { p: "A healthy mix of cards and loans, handled well, helps." },
      { h2: "5. Recent applications" }, { p: "Each application can trigger an enquiry. Many in a short time suggest financial stress." },
      { p: "Understanding these levers is where the CreditSaar course begins." },
    ],
  },
  {
    slug: "report-errors",
    tag: "Reports",
    title: "Seven mistakes to look for on your credit report",
    teaser: "A checklist before you raise any dispute.",
    read: "4 min read",
    body: [
      { p: "Lenders send data to bureaus at huge scale, so errors slip in. Read your report slowly and check for these." },
      { ul: ["A loan or card you never took", "A closed account still showing as open", "A payment marked late that was paid on time", "The same account listed twice", "A wrong outstanding balance", "Incorrect name, date of birth or address", "A settled loan with the wrong status"] },
      { h2: "If you find one" },
      { p: "Collect proof such as statements or closure letters, then raise a dispute with the bureau and the lender, and keep copies of everything. Only wrong information can be corrected. Accurate history stays." },
      { cta: { href: COURSE_PATH, label: "See how we teach this" } },
    ],
  },
  {
    slug: "agency-checklist",
    tag: "Stay safe",
    title: "Questions to ask before hiring a credit repair service",
    teaser: "How to spot honest help and avoid false promises.",
    read: "3 min read",
    body: [
      { p: "Credit repair is a field where bold promises are common. A few questions separate honest help from risk." },
      { h2: "Ask them" },
      { ul: ["What exactly will you do, and what will it cost?", "Will I get that in writing?", "Can you show me each dispute you raise?", "What can you not change?"] },
      { h2: "Walk away if" },
      { ul: ["They guarantee a score or a result", "They ask you to hide or fake information", "They push you to pay quickly without terms"] },
      { cta: { href: "/contact", label: "Ask us anything" } },
    ],
  },
];

export const FAQS: { q: string; a: string }[] = [
  { q: "What is the CreditSaar course about?", a: "The CreditSaar course teaches learners how credit scores and credit reports work, how repayment behaviour affects credit, and how to approach common credit situations using practical examples and case studies." },
  { q: "Is CreditSaar suitable for beginners?", a: "Yes. The course begins with credit fundamentals and progresses towards more advanced topics, making it suitable for learners who are new to credit education." },
  { q: "Can I learn from my phone?", a: "Yes. CreditSaar is designed around a mobile learning experience with video lessons, saved progress, case studies, notifications and in-app support." },
  { q: "Does CreditSaar guarantee that my credit score will improve?", a: "No. CreditSaar provides education and practical understanding. A learner’s credit outcome depends on their personal financial behaviour, report accuracy and lender policies." },
  { q: "Will I receive a certificate?", a: "Learners can work towards a course certificate after completing the required course lessons and milestones. Certificate delivery and download options depend on the current course configuration." },
  { q: "Can I ask questions or get help?", a: "Yes. The app includes support tickets where learners can raise questions, view replies and continue conversations with the support team." },
];
