export const MODULES: { title: string; blurb: string; points: string[] }[] = [
  { title: "How credit works", blurb: "Meet the players and rules behind every score.", points: ["Credit bureaus and lenders", "What a score really measures", "Secured and unsecured credit"] },
  { title: "Anatomy of a credit report", blurb: "Read a report line by line without guessing.", points: ["Identity and contact details", "Account history and status codes", "Enquiries and score summary"] },
  { title: "Spotting real errors", blurb: "Separate genuine mistakes from accurate history.", points: ["Duplicate and unknown accounts", "Closed loans shown as open", "Incorrect payment records"] },
  { title: "Raising and tracking disputes", blurb: "Build a case that bureaus and lenders can act on.", points: ["Gathering the right proof", "Writing a clear dispute", "Following up and escalating"] },
  { title: "Advising clients", blurb: "Explain credit in plain language and keep promises honest.", points: ["Your first client call", "Progress updates", "Answering hard questions"] },
  { title: "Working responsibly", blurb: "Run a practice people can trust.", points: ["Never guaranteeing outcomes", "Consent and data privacy", "Records and documentation"] },
];

export const SYLLABUS: [string, string][] = [
  ["Module 1 · How credit works", "The roles of bureaus and lenders, what a score measures and how different loans appear."],
  ["Module 2 · Anatomy of a credit report", "Identity details, account history, status codes, enquiries and the score summary."],
  ["Module 3 · Spotting real errors", "Duplicates, unknown accounts, closed loans shown open and incorrect payment records."],
  ["Module 4 · Raising and tracking disputes", "Gathering proof, writing clear disputes, following up and escalating."],
  ["Module 5 · Advising clients", "Explaining reports in plain language, updating clients and answering hard questions."],
  ["Module 6 · Working responsibly", "Honest promises, consent, data privacy and good documentation."],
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
      { p: "Understanding these levers is where our program begins." },
      { cta: { href: "/enroll", label: "Join a batch" } },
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
      { cta: { href: "/programs", label: "See how we teach this" } },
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
  { q: "What will I do as a credit advisor?", a: "Read client credit reports, find genuine mistakes, raise disputes with proof and explain habits that improve credit." },
  { q: "Can you erase a genuine late payment?", a: "No. Only wrong information can be corrected, and no one should promise otherwise." },
  { q: "Is this suitable if I am new to finance?", a: "Yes. Module 1 starts from zero." },
];
