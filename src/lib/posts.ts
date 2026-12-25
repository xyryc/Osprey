import { site } from "./site";

export type PostCategory = "Playbook" | "Research" | "Product" | "Customer stories" | "Opinion";

export type Author = { name: string; role: string; initials: string };

export type Block =
  | { type: "p" | "h2"; text: string }
  | { type: "list"; items: string[] }
  | { type: "quote"; text: string; cite: string };

export type Post = {
  slug: string;
  title: string;
  category: PostCategory;
  /** Minutes. */
  readTime: number;
  /** ISO date, see `formatDate`. */
  date: string;
  excerpt: string;
  author: Author;
  cover: string;
  coverAlt: string;
  /** Keeps the full cover height on tablet and phone cards. */
  tallCover?: boolean;
  body: Block[];
};

/** Everything a card or list needs, without the article text. */
export type PostSummary = Omit<Post, "body">;

const author = (name: string, role: string): Author => ({
  name,
  role,
  initials: name
    .split(" ")
    .map((part) => part[0])
    .join(""),
});

const amara = author("Amara Osei", "Revenue Strategy Lead");
const lucia = author("Lucía Vega", "Head of Content");
const nadia = author("Nadia Ito", "Co-founder & CEO");
const hanna = author("Hanna Berg", "Customer Marketing");
const jonas = author("Jonas Weber", "Head of Data Science");
const kofi = author("Kofi Mensah", "Staff Engineer, ML");

const p = (text: string): Block => ({ type: "p", text });
const h2 = (text: string): Block => ({ type: "h2", text });
const list = (...items: string[]): Block => ({ type: "list", items });
const quote = (text: string, cite: string): Block => ({ type: "quote", text, cite });

/** All articles, newest first. */
export const posts: Post[] = [
  {
    slug: "weekly-pipeline-review",
    title: "Run a weekly pipeline review your reps actually look forward to",
    category: "Playbook",
    readTime: 7,
    date: "2026-11-07",
    excerpt: "Thirty minutes, three questions and one shared view — the review format our best customers swear by.",
    author: amara,
    cover: "/assets/photos/post-card-cover.webp",
    coverAlt: "Team around a table in a glass-walled meeting room",
    tallCover: true,
    body: [
      p("Most pipeline reviews are status theatre: every rep reads out every deal while everyone else checks email. The teams that hit their number run them differently."),
      h2("Review the movement, not the list"),
      p("Open on what changed since last week — deals that advanced, stalled or slipped. A deal that hasn’t moved in 14 days gets the floor; a deal on track gets ten seconds."),
      h2("Three questions per deal"),
      list(
        "What is the next step and when is it booked?",
        "Who else is involved that we haven’t met?",
        "What signal tells us this is still real?",
      ),
      h2("Close with one commitment each"),
      p("Every rep leaves with a single action for the week, written into the CRM before the call ends. Next week starts by checking those commitments — nothing else."),
      quote("Our review went from ninety minutes to thirty, and forecast accuracy went up.", "— VP Sales, Meridian Health"),
    ],
  },
  {
    slug: "signal-based-outbound-playbook",
    title: "The signal-based outbound playbook: how top teams book 3× more meetings",
    category: "Playbook",
    readTime: 12,
    date: "2026-11-04",
    excerpt: "We studied 2,300 revenue teams to find what separates the top 10%. The answer wasn’t more volume — it was timing.",
    author: nadia,
    cover: "/assets/photos/cover.webp",
    coverAlt: "Woman at a desk checking her phone beside an open laptop",
    body: [
      p("The best outbound teams we studied send fewer emails than average — and book three times as many meetings. They aren’t louder. They’re earlier."),
      h2("Volume is a lagging strategy"),
      p("When reply rates fall, most teams respond by adding more contacts to the top of the funnel. That works until inboxes, domains and reps burn out. The top decile did the opposite: they cut list size by 60% and focused on accounts with a live reason to talk."),
      h2("Build your signal stack"),
      p("Start with three signals your best customers shared before they bought: a funding round, a hiring push in sales, and repeat visits to your pricing page. Score accounts nightly and only sequence the ones that cross your threshold."),
      quote("“Timing turned our outbound from a numbers game into a list of conversations people actually wanted.”", "Marcus Webb, RevOps Lead at Meridian Health"),
      h2("Make the first line about them"),
      p("Every top-performing sequence opened with the signal itself — not a compliment, not a case study. “Saw you’re hiring six SDRs” beats “I love what you’re building” every single time."),
      h2("Key takeaways"),
      list(
        "Shrink the list, sharpen the timing.",
        "Sequence only accounts with a live signal.",
        "Open with the signal, not with yourself.",
      ),
    ],
  },
  {
    slug: "how-9000-deals-actually-started",
    title: "How 9,000 deals actually started",
    category: "Research",
    readTime: 9,
    date: "2026-11-01",
    excerpt: "First touch, first signal, first meeting — the data behind modern pipeline.",
    author: jonas,
    cover: "/assets/photos/post-card-cover-2.webp",
    coverAlt: "Commuter with headphones reading his phone on a train",
    body: [
      p("We traced 9,000 closed-won deals back to their very first touch to answer a simple question: where does modern pipeline really come from?"),
      h2("The first touch is rarely the first signal"),
      p("In 71% of deals, the account had shown a detectable buying signal before any rep reached out. The teams that won fastest were simply the ones that noticed first."),
      h2("Inbound and outbound are converging"),
      p("Nearly half of the “inbound” deals in our sample had received a well-timed outbound touch in the prior 30 days. The line between the two motions is blurrier than attribution reports suggest."),
      quote("“Attribution told us one story. The raw timeline told us a much better one.”", `Jonas Weber, ${site.name}`),
      h2("What the fastest deals had in common"),
      p("Deals that closed in under 45 days shared three traits: a signal-led first message, a meeting booked within a week, and a champion who had used a similar tool before."),
      h2("Key takeaways"),
      list(
        "Most deals start with a signal, not a sequence.",
        "Credit outbound for the inbound it warms up.",
        "Speed to first meeting predicts speed to close.",
      ),
    ],
  },
  {
    slug: "build-an-icp-your-team-uses",
    title: "How to build an ICP your whole team actually uses",
    category: "Playbook",
    readTime: 8,
    date: "2026-10-28",
    excerpt: "A five-step framework for turning closed-won data into filters.",
    author: amara,
    cover: "/assets/photos/post-card-cover-3.webp",
    coverAlt: "Two hands fitting wooden puzzle pieces together",
    body: [
      p("Most ICP documents die in a slide deck. The ones that survive are written as filters your tools can run every night."),
      h2("Start from closed-won, not from opinion"),
      p("Export your last 100 closed-won deals and look for the attributes they share: industry, headcount band, region, tech stack and the trigger that preceded the deal."),
      h2("Turn traits into filters"),
      p("Every trait in your ICP should map to a filter you can actually apply — “Series B fintech, 50–500 people, hiring SDRs in EMEA” is an ICP. “Innovative mid-market companies” is not."),
      quote("“The day our ICP became a saved search, sales and marketing finally agreed on who we sell to.”", "Elena Rossi, Sales Director at Oakridge Freight"),
      h2("Review it every quarter"),
      p("Markets move. Re-run the analysis each quarter, retire filters that stopped predicting wins and add the new signals your best customers showed."),
      h2("Key takeaways"),
      list(
        "Derive your ICP from wins, not wishes.",
        "Write every trait as a runnable filter.",
        "Treat the ICP as a living document.",
      ),
    ],
  },
  {
    slug: "five-buying-signals",
    title: "Five buying signals that predict a deal in 30 days",
    category: "Research",
    readTime: 6,
    date: "2026-10-22",
    excerpt: "We analysed 9,000 opportunities across 400 revenue teams to find the signals that reliably come before a closed deal — and the ones that don’t.",
    author: nadia,
    cover: "/assets/photos/article-cover-2.webp",
    coverAlt: "Hand holding a phone with a chart in front of a larger chart",
    body: [
      p("Most outbound teams still prospect like it’s 2015: build a big list, blast a sequence, hope the timing lines up. Our data says timing is the whole game. Accounts that showed at least two of the signals below were 4.3× more likely to convert within 30 days."),
      h2("Why timing beats volume"),
      p("Across 9,000 opportunities, the median closed-won deal was preceded by a detectable buying signal 18 days before first contact. Teams that reached out inside that window booked meetings at nearly triple the rate."),
      h2("1. A funding round"),
      p("Fresh capital comes with fresh targets. In the 60 days after a priced round, companies in our dataset bought new sales tools at 2.8× their usual rate — and the window closes fast once budgets are allocated."),
      quote("“We don’t prospect lists anymore. We prospect moments.”", "Priya Lal, Head of Growth at Halcyon Labs"),
      h2("2. A hiring spree"),
      p("Job posts are the most honest roadmap a company publishes. Six open SDR roles means a team about to scale outbound — and about to feel every gap in their data and tooling."),
      p("Pro tip: stack signals. A funding round plus a new VP Sales is the strongest combination we found — 6.1× baseline conversion."),
      h2("3. A new sales leader"),
      p("New leaders arrive with a mandate and a 90-day plan. They re-evaluate the stack early, and they are far more open to a first conversation in their first two months than at any point after."),
      h2("4. A tech-stack change"),
      p("When an account rips out its CRM or adds a sales engagement tool, every adjacent workflow is suddenly up for review. Install and uninstall signals are among the cleanest leading indicators we track."),
      h2("5. Repeat pricing visits"),
      p("Three or more pricing-page visits from the same account in a week was the single strongest signal in the dataset — 4.3× lift on its own. Someone is building a business case."),
      h2("What to do next"),
      list(
        "Reach out within 18 days of a signal — after that, conversion halves.",
        "Prioritise accounts showing two or more signals at once.",
        "Lead with the signal in your first line; it doubles reply rates.",
      ),
    ],
  },
  {
    slug: `inside-${site.name.toLowerCase()}s-new-scoring-engine`,
    title: `Inside ${site.name}’s new scoring engine`,
    category: "Product",
    readTime: 7,
    date: "2026-10-17",
    excerpt: "Why we retrain on your own wins every night — and how to read the reasons.",
    author: kofi,
    cover: "/assets/photos/article-cover-4.webp",
    coverAlt: "Man comparing a phone screen with a desktop monitor",
    tallCover: true,
    body: [
      p(`Every account in ${site.name} gets a 0–100 score. Here is what goes into that number, and why it changes overnight.`),
      h2("Four inputs, one score"),
      p("The score blends ICP fit, buying intent, engagement and timing. Each input is weighted by how well it predicted your own closed-won deals — not an industry average."),
      h2("Retrained on your wins, nightly"),
      p("When a deal closes, the model learns from it the same night. Teams typically see score accuracy improve noticeably within their first month as their own history accumulates."),
      quote("“The reasons are what sold my team. Nobody trusts a number they can’t explain.”", "Tom Akers, Founder of Parallel AI"),
      h2("Reasons, not just numbers"),
      p("Every score ships with the top reasons behind it, written in plain English, so reps know exactly why an account is hot and what to say first."),
      h2("Key takeaways"),
      list(
        "Scores are personal to your pipeline.",
        "The model improves every night.",
        "Always read the reasons before you call.",
      ),
    ],
  },
  {
    slug: "revops-and-sales-one-source-of-truth",
    title: "How Halcyon got RevOps and sales working from one source of truth",
    category: "Customer stories",
    readTime: 6,
    date: "2026-10-14",
    excerpt: "Four spreadsheets, two CRMs and one very tired RevOps team — until they put every signal in one place.",
    author: hanna,
    cover: "/assets/photos/post-card-cover-4.webp",
    coverAlt: "Four colleagues working at one screen",
    body: [
      p("When Halcyon doubled its sales team in a year, its data didn’t keep up. Reps worked from exports, RevOps from the CRM and leadership from a dashboard nobody trusted."),
      h2("The problem: three versions of every account"),
      p("The same company could appear as a cold lead, an open opportunity and a churned customer — depending on which tool you opened."),
      h2("The fix: enrich once, sync everywhere"),
      p(`Halcyon now enriches every account in ${site.name} and syncs it to the CRM nightly. Scores, signals and owners live in one record that every team reads from.`),
      h2("The result"),
      list(
        "42% less time spent on list building",
        "One forecast leadership actually uses",
        "Reps start each day from a ranked call list",
      ),
      quote("For the first time, sales and RevOps argue about strategy instead of about whose numbers are right.", "— Head of RevOps, Halcyon"),
    ],
  },
  {
    slug: "four-person-team-out-prospects-forty",
    title: "A four-person team that out-prospects a floor of forty",
    category: "Customer stories",
    readTime: 5,
    date: "2026-10-10",
    excerpt: "How Lumen Studio runs outbound with almost no manual research.",
    author: hanna,
    cover: "/assets/photos/article-cover-3.webp",
    coverAlt: "Laughing woman in a striped top holding a tablet",
    body: [
      p("Lumen Studio’s sales team fits around one table. Their pipeline looks like it belongs to a floor of forty."),
      h2("From research to conversations"),
      p(`Before ${site.name}, each rep spent roughly two hours a day building lists and researching accounts. Today that work runs overnight and reps start the morning with a ranked list.`),
      h2("Signals over sequences"),
      p("Instead of long cadences, the team sends short, signal-led messages to a small number of in-market accounts. Reply rates tripled in the first quarter."),
      quote("“We stopped guessing who to call. Now the list tells us, and it’s usually right.”", "Daniel Kim, VP of Sales at Northwind Capital"),
      h2("Results that compound"),
      p("In six months the team sourced more pipeline than the previous two years combined — without adding headcount."),
      h2("Key takeaways"),
      list(
        "Automate research, keep the conversations human.",
        "Fewer, better-timed messages win.",
        "Small teams can compete on timing.",
      ),
    ],
  },
  {
    slug: "cold-email-isnt-dead",
    title: "Cold email isn’t dead. Generic cold email is.",
    category: "Opinion",
    readTime: 5,
    date: "2026-10-03",
    excerpt: "Personalised first lines triple reply rates — here are 20 real examples.",
    author: lucia,
    cover: "/assets/photos/article-cover-1.webp",
    coverAlt: "Two women with laptops talking across a wooden table",
    body: [
      p("Every year someone declares cold email dead. Every year the teams doing it well quietly book more meetings."),
      h2("The problem is the template"),
      p("Prospects don’t hate cold email. They hate email that could have been sent to anyone. Reply rates on fully generic messages fell below 1% in our data."),
      h2("Relevance beats cleverness"),
      p("The best first lines were boring in the best way: a specific, recent, verifiable fact about the account. A raise, a hire, a launch, a stack change."),
      quote("“Copilot writes the first line of every email. Reply rates went from 4% to 11% in six weeks.”", "Tom Akers, Founder of Parallel AI"),
      h2("Write less, send later"),
      p("Short messages tied to a fresh signal outperformed long, clever ones by a wide margin — and the gap widened the longer the sequence ran."),
      h2("Key takeaways"),
      list(
        "Specific beats clever.",
        "Tie every message to a recent signal.",
        "Shorter messages earn more replies.",
      ),
    ],
  },
];

const FEATURED = "signal-based-outbound-playbook";

export const featuredPost = posts.find((post) => post.slug === FEATURED)!;

export const getPost = (slug: string) => posts.find((post) => post.slug === slug);

/** The newest other articles. */
export const relatedPosts = (slug: string, count = 3) =>
  posts.filter((post) => post.slug !== slug).slice(0, count);

/** For client components, so the article text stays out of their bundle. */
export const postSummaries: PostSummary[] = posts.map((post) => ({ ...post, body: undefined }));

const dateFormat = new Intl.DateTimeFormat("en-US", {
  month: "short",
  day: "numeric",
  year: "numeric",
  timeZone: "UTC",
});

/** "2026-11-04" -> "Nov 4, 2026" */
export const formatDate = (iso: string) => dateFormat.format(new Date(iso));
