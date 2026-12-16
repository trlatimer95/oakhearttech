// Service copy follows the brief. Prices are placeholders until the owner decides them.
// A responsive image in public/images: `name` is the path without the "-{width}.webp" suffix.
export interface Figure {
  name: string;
  alt: string;
  caption?: string;
  widths: number[];
  width: number;
  height: number;
}

export interface Service {
  slug: string;
  title: string;
  // Page title for search results and browser tabs (keep to about 37 characters; the site name is added after it).
  seoTitle: string;
  icon: 'clipboard' | 'plug' | 'code' | 'lifebuoy' | 'headset' | 'gauge' | 'users' | 'monitor';
  // Use call, text and email buttons instead of "Book a free call" (small jobs where nobody wants to book a slot).
  directContact?: boolean;
  badge?: string;
  summary: string;
  price: string;
  priceNote: string;
  metaDescription: string;
  heroTitle: string;
  heroLead: string;
  signsTitle: string;
  signs: string[];
  includesTitle: string;
  includes: string[];
  processTitle: string;
  process: { title: string; text: string }[];
  stance?: string;
  // One line of evidence under the hero buttons, linking to the case study it comes from.
  proof?: { text: string; href: string };
  // Optional dedicated section, linkable at #websites.
  websites?: { title: string; text: string; items: string[] };
  // Optional photos and illustrations, shown after the "what you get" section.
  figures?: Figure[];
  // Optional photo beside the hero text.
  heroImage?: Figure;
  // Show a hand-drawn board in the "how it works" band: the Workflow Checkup one or the rescue assessment.
  board?: 'checkup' | 'rescue';
  // Show the animated intake console, after the "what you get" section.
  intakeDemo?: boolean;
  // Live sites to link beneath the "what you get" list.
  liveSites?: { name: string; href: string; note: string }[];
  // The focus areas a visitor can pick for the checkup (only the Workflow Checkup has this).
  focus?: { title: string; intro: string; items: { t: string; d: string }[] };
  faqs: { q: string; a: string }[];
}

const TAX = 'Prices exclude any applicable sales tax, which varies by state.';

export const services: Service[] = [
  {
    slug: 'workflow-checkup',
    title: 'Workflow Checkup',
    seoTitle: 'Workflow Checkup: Find What to Fix',
    icon: 'clipboard',
    board: 'checkup',
    summary: 'During the working session, we evaluate the focus you choose. You then get a written report with the suggested fixes, ranked by priority, with cost and time saved for each.',
    price: 'Quoted after we talk',
    priceNote: `After a quick call or text, we agree the focus and a fixed price before any work starts. The fee is credited toward any project that follows. ${TAX}`,
    figures: [
      {
        name: '/images/office/checkup-report-printed',
        alt: 'The printed Workflow Checkup report and action plan for a sample business, lying on a wooden desk',
        caption: 'The report is a real document you can hand to whoever does the work, not a slide deck. Sample business shown.',
        widths: [500, 800, 1600],
        width: 1600,
        height: 1714,
      },
      {
        name: '/images/illustrations/lead-to-paid-invoice-sketch',
        alt: 'Hand-drawn flowchart of a sample business’s lead-to-paid-invoice process, with three problem spots marked in red and three fixes listed in green',
        caption: 'The checkup starts with a sketch of how one job moves today and where the time goes. Sample Co. is made up.',
        widths: [500, 1000, 2000],
        width: 2000,
        height: 1250,
      },
      {
        name: '/images/illustrations/sample-co-systems-map',
        alt: 'Diagram comparing a sample business’s current tools, where job details are typed three times, with a proposed setup where they are entered once and synced',
        caption: 'A systems map from the same sample: today on the left, the proposed setup on the right, built from the tools already in place.',
        widths: [500, 1000, 2000],
        width: 2000,
        height: 1125,
      },
      {
        name: '/images/office/desk-code-and-systems-map',
        alt: 'Two monitors on a desk: code in Visual Studio on the left and the sample systems map on the right',
        caption: 'Where the work happens: the plan on one screen, the code on the other.',
        widths: [500, 1000, 2000],
        width: 2000,
        height: 1333,
      },
    ],
    metaDescription:
      'A Workflow Checkup for small and mid-size businesses: a working session and a written report with the suggested fixes, ranked by priority.',
    heroTitle: 'Find out what’s actually slowing you down.',
    heroLead:
      'You know something is inefficient. You just don’t know what to fix first. The Workflow Checkup gives you a short written report, ranked by priority, so you can decide with real numbers in front of you. It’s a common next step after we first talk, and you pick the focus: a workflow, software costs, where AI fits, or the numbers you wish you could see.',
    focus: {
      title: 'Choose your focus',
      intro: 'During the working session, we evaluate the focus you pick. You then get a written report with the suggested fixes, ranked by priority.',
      items: [
        { t: 'A workflow', d: 'One process from start to finish, such as lead to invoice. Where the time goes, and the fixes worth making first.' },
        { t: 'Software costs', d: 'Every subscription, what it’s for, what overlaps and what to drop, with the monthly saving for each.' },
        { t: 'Where AI fits', d: 'Step by step, which parts of a process should use AI, which should be a plain script, and which should stay manual.' },
        { t: 'Reporting', d: 'The numbers you wish you could see, where each one lives today, and what it would take to put them on one screen.' },
      ],
    },
    signsTitle: 'Is this you?',
    signs: [
      'You know work takes longer than it should, but not where the time goes.',
      'You pay for software you barely use, or use three tools where one would do.',
      'Every fix you have heard about sounds expensive and vague.',
      'You want a plan you can hand to anyone, not a pitch for a big project.',
    ],
    includesTitle: 'What you get',
    includes: [
      'A 60–90 minute working session, remote or in person near Spokane (travel to a customer can be discussed in certain cases)',
      'A discussion of the process from start to finish',
      'A written report with the suggested fixes, ranked by priority',
      'For each fix: an estimated cost and the time it should save',
      'The checkup fee credited toward any follow-on project with me',
      'Scope: one workflow and up to about five tools or systems. A review across a whole company is quoted separately.',
    ],
    processTitle: 'How it works',
    process: [
      { title: 'Call or text', text: 'A quick check that it’s a fit. If a checkup is the right next step, we agree the focus and the price, on a 30-minute call if it needs one.' },
      { title: 'Intake', text: 'A short form about your tools and what’s slowing you down.' },
      { title: 'Session', text: 'We discuss the process from start to finish. You show me; I ask questions.' },
      { title: 'Report', text: 'You get the written report within a week of the session.' },
    ],
    faqs: [
      {
        q: 'What if you find nothing worth fixing?',
        a: 'Then I’ll say so, and there’s no charge. If the best fix is something small, like a setting in software you already own, the report will tell you that.',
      },
      {
        q: 'Do I have to hire you afterward?',
        a: 'No. The report is yours. You can use it with me, with another developer, or on your own.',
      },
      {
        q: 'What do I need to prepare?',
        a: 'Nothing beyond the intake form. It helps to have a few examples handy, like a recent quote, invoice or schedule.',
      },
      {
        q: 'Do you need access to my systems?',
        a: 'Usually not. We sit down together and you show me how things work. If you’d rather I go in and evaluate them myself, you’d set me up with my own employee-level account. I only access what’s needed, I stay out of regulated data unless the work requires it, and I keep my own logins secure and use two-factor authentication. I don’t store your passwords unless it’s absolutely necessary.',
      },
    ],
  },
  {
    slug: 'ai-implementation',
    title: 'Practical AI Implementation',
    seoTitle: 'Practical AI Implementation',
    icon: 'users',
    intakeDemo: true,
    summary:
      'Find where AI actually helps, then build the workflows: lead intake, follow-up and customer updates, with plain scripts wherever exactness matters.',
    price: 'Quoted after we talk',
    priceNote: `It starts with a quick call or text. The usual next step is a Workflow Checkup with an AI focus, at a fixed price credited toward setup. Setup is quoted after, as a fixed price or hourly. ${TAX}`,
    figures: [
      {
        name: '/images/illustrations/lead-intake-workflow',
        alt: 'Diagram of a lead-intake workflow in three rows: exact steps handled by scripts, language steps handled by AI, and judgment steps handled by a person, with a run log underneath',
        caption: 'How I split a lead-intake workflow: scripts for the exact steps, AI for reading and drafting, and a person approving anything a customer sees. An illustration, not a product screenshot.',
        widths: [500, 1000, 2000],
        width: 2000,
        height: 1125,
      },
    ],
    metaDescription:
      'Practical AI for small and mid-size businesses: find where AI saves real time, then build checked workflows for lead intake, follow-up and customer updates.',
    heroTitle: 'Use AI where it helps. Build it so it holds up.',
    heroLead:
      'Ads keep promising that AI will transform your business, and most of them promise far more than the tools deliver. I look at how your work actually flows, decide which steps need AI and which are better as a plain script, and build the workflows, such as lead intake, follow-up and customer updates, with a person checking anything that reaches a customer.',
    signsTitle: 'Sound familiar?',
    signs: [
      'Leads arrive by email, your website and phone, and some wait too long or get missed.',
      'Customers keep asking where their project stands, and updating them by hand eats your day.',
      'You paste numbers or lists into AI to add them up or look things up, and have to double-check the answer.',
      'You use AI every day but retype the same prompts, and the good ones live in one person’s head.',
      'You’ve been pitched “AI agents” and can’t tell what’s real, what it costs, or what could go wrong.',
      'Employees are already using it, and nobody has set any rules.',
      'You’re not sure where AI would help your business, or how to start.',
      'You’d like AI working in your business but don’t have the time to learn it or set it up yourself.',
    ],
    includesTitle: 'What you get',
    includes: [
      'A Workflow Checkup with an AI focus: a step-by-step review of how a process runs today',
      'A written report that says, for each step, whether it should use AI, a script or automation, or stay manual, and why',
      'An honest range of time saved for each, based on your own tasks',
      'Clear rules for what information should never go into AI tools',
      'Then, for the steps you choose, a build quoted from the plan: workflows such as lead intake and sorting, follow-up reminders, notifications and customer status updates',
      'Scripts and automation for the exact jobs (routing, totals, lookups, record updates), so the result is the same every time, with no drift and no AI cost',
      'AI only for the language and judgment steps, such as reading a message, summarizing it or drafting a reply, with a person approving anything that goes to a customer',
      'Logging and checks, so you can see what ran, what it decided and what failed',
      'A before-and-after check on time spent, so you can see what it really saves',
      'Templates, a one-page usage guide and a hand-off walkthrough, written for your business',
    ],
    processTitle: 'How it works',
    process: [
      { title: 'Listen', text: 'A quick call or text about your business and what you want from AI, then a longer call if it needs one.' },
      { title: 'Evaluate', text: 'The Workflow Checkup, AI focus: a written report on what uses AI, what uses a script and what stays manual.' },
      { title: 'Build', text: 'Set up the workflows you choose, with logging, checks and a person approving customer-facing messages.' },
      { title: 'Hand off', text: 'A walkthrough for your team and support as you put it to use.' },
    ],
    stance:
      'AI is a tool that makes mistakes. I use it for language and judgment, scripts for anything exact, and a person checks what reaches your customers.',
    faqs: [
      {
        q: 'How is this different from automation?',
        a: 'Automation connects your tools so data moves on its own. This service starts one step earlier: it decides which steps in a process need AI at all, and builds the ones that do, usually combined with automation. If every step in your process is exact and rule-based, you may only need the Automation service, and I’ll tell you.',
      },
      {
        q: 'What does a workflow like lead intake actually do?',
        a: 'For example, an inquiry arrives by form or email, a script logs it and notifies you, AI summarizes it and drafts a reply, you approve it, and the customer gets status updates as the project moves along. The exact steps depend on your business. The checkup plan lays them out, and you decide which to build.',
      },
      {
        q: 'Will AI send messages to my customers on its own?',
        a: 'Not unless you want it to, and I usually advise against it at first. I set it up so a person approves anything customer-facing until it has earned your trust, and so you can see what was sent. Texting and calling customers also come with consent rules. I’ll point out where they may apply, and a lawyer can confirm.',
      },
      {
        q: 'I don’t know much about AI. Is that a problem?',
        a: 'No. Most people running a business or a department don’t, and don’t have the time to learn it on top of their job. I explain what each piece does in plain language, handle the setup, and leave you with a one-page guide and a walkthrough, so you can use it and check its work without becoming an expert.',
      },
      {
        q: 'Why not just use AI for everything?',
        a: 'AI is good at language and judgment, but it can drift on exact work like adding up invoices or looking up a price. For jobs like that, I build a small script or form that gives the same answer every time, runs instantly, and costs nothing per use.',
      },
      {
        q: 'Do you recommend a particular AI tool?',
        a: 'I recommend what fits your work and budget, which is sometimes a tool you already pay for. Tools change quickly, so I build the checks and habits around the work, not around one product.',
      },
      {
        q: 'Is it safe to put our business information into AI tools?',
        a: 'Not all of it. A big part of the setup is defining what should never be pasted in, and which settings and plans protect your data. I’m not a lawyer, so for legal or regulatory questions I’ll tell you when to ask one.',
      },
      {
        q: 'How much will we save?',
        a: 'It depends on the work, so I give honest ranges from your own tasks, not promises. In my own business, AI-assisted quoting cut quoting hours by roughly 30–40%, and I verify everything it produces.',
      },
      {
        q: 'Will AI replace my staff?',
        a: 'That isn’t the goal and not what I recommend. The aim is to remove busywork so people can spend time on the work that needs them.',
      },
      {
        q: 'Can you work with my whole team?',
        a: 'Yes. Every setup includes a hand-off walkthrough, and I can run a longer team session on request, in person around Spokane or remotely. I’m open to discussing travel to a customer in certain cases.',
      },
    ],
  },
  {
    slug: 'automation-integrations',
    title: 'Automation & Integrations',
    seoTitle: 'Business Process Automation',
    icon: 'plug',
    summary: 'Find the manual process behind the busywork, then connect the tools so the data moves on its own.',
    price: 'Quoted after we talk',
    priceNote: `It starts with a quick call or text. Projects are quoted as a fixed price once the scope is clear, often after a Workflow Checkup. A single small automation is a modest job, and larger connected sets cost more. ${TAX}`,
    metaDescription:
      'Workflow automation and software integrations for small and mid-size businesses: connect your existing tools and cut double data entry.',
    heroTitle: 'Make your tools talk to each other.',
    heroLead:
      'Most businesses don’t need new software. They need the software they have to stop making people re-type things. I look at a manual process from start to finish, then connect your tools so the data moves on its own.',
    signsTitle: 'Signs you need this',
    signs: [
      'A lead starts in a spreadsheet, its status is tracked there, then the quote and invoice are rebuilt by hand in your accounting software.',
      'The same customer or job details get typed into more than one system.',
      'Someone exports a spreadsheet every week just to move data somewhere else.',
      'Follow-ups and reminders depend on someone remembering.',
    ],
    includesTitle: 'What’s included',
    includes: [
      'A map of the process from first contact to paid invoice, and every step that’s done by hand',
      'A simpler setup, often using tools you already pay for, such as leads and documentation in one place that syncs to your accounting software when something is created',
      'Integrations between your tools, built and tested',
      'Automation of the repetitive steps, with a manual fallback',
      'Plain-language documentation of what runs and why',
      'A hand-off session so your team knows how it works',
    ],
    processTitle: 'How a project runs',
    process: [
      { title: 'Listen', text: 'A quick call or text about the business and the problem, then a longer call if it needs one.' },
      { title: 'Diagnose', text: 'Agree on scope and price in writing, usually after a Workflow Checkup.' },
      { title: 'Fix', text: 'Fixed-scope work with regular check-ins, so you see progress.' },
      { title: 'Hand off', text: 'Documentation, training, and the accounts are yours.' },
    ],
    faqs: [
      {
        q: 'Can you work with the software I already pay for?',
        a: 'Usually, yes. Making what you have work better is often cheaper than replacing it.',
      },
      {
        q: 'How is this different from your AI service?',
        a: 'Automation starts with a manual process and connects your tools so the data moves without anyone retyping it. The AI service starts with how you’re using AI today, often a manual task with a prompt bolted on, and decides what to keep, what to replace with a script, and what to leave alone. They overlap sometimes, since fixing AI use can mean building an automation, but they start from different places.',
      },
      {
        q: 'What happens if a connected tool changes?',
        a: 'Integrations can break when a vendor changes something. I document how each one works, so you or another developer can fix it, and I can quote ongoing support if you want it.',
      },
    ],
  },
  {
    slug: 'dashboards-reporting',
    title: 'Dashboards & Reporting',
    seoTitle: 'Dashboards & Business Reporting',
    icon: 'gauge',
    summary: 'The numbers you wish you could see, pulled from the tools you already use and kept current on one screen.',
    price: 'Quoted after we talk',
    priceNote: `It starts with a quick call or text. The usual next step is a Workflow Checkup with a reporting focus, at a fixed price credited toward the build. The dashboard itself is quoted as a fixed price after it, based on how many sources it draws from and how clean they are. ${TAX}`,
    metaDescription:
      'Dashboards and reporting for small and mid-size businesses: the numbers you need, pulled from accounting, CRM and job tracking, kept current on one screen.',
    heroTitle: 'The numbers you wish you could see, on one screen.',
    heroLead:
      'Most businesses already have the data. It’s in QuickBooks, a CRM, a job tracker and a few spreadsheets, and getting an answer means an hour of exporting and pasting, so nobody looks until something goes wrong. I connect the sources, agree the numbers that matter, and build a dashboard that stays current on its own.',
    signsTitle: 'Sound familiar?',
    signs: [
      'The monthly report takes someone a day of copying and pasting, and it’s out of date by the time it’s read.',
      'Two people answer “how are we doing?” with different numbers.',
      'You can’t see open quotes, jobs in progress and cash coming in without opening three tools.',
      'You export to Excel every week to build the same chart.',
      'Your tools have reports built in, but none of them show what you actually need.',
      'You’re growing, and gut feel isn’t enough anymore.',
    ],
    includesTitle: 'What you get',
    includes: [
      'A Workflow Checkup with a reporting focus: the numbers you need, where each one lives today, and what’s manual',
      'A short list of the metrics worth tracking, with an agreed definition for each, so everyone reads the same number',
      'Connections to the tools you already use: accounting, CRM, job or project tracking, spreadsheets',
      'A dashboard built for how you’ll use it: a morning glance, a weekly review, or a screen in the office',
      'Scheduled summaries by email where that’s more useful than a screen',
      'Checks on the data, so a broken connection shows up as a warning, not as a wrong number',
      'Documentation and a hand-off walkthrough. You own the dashboard and the connections.',
    ],
    processTitle: 'How it works',
    process: [
      { title: 'Listen', text: 'A quick call or text, then a longer call if needed, about the questions you want answered and where the data lives.' },
      { title: 'Checkup', text: 'The Workflow Checkup, reporting focus: a written report on the metrics, the sources and the build.' },
      { title: 'Build', text: 'Connect the sources, define the numbers, build the screens, and check them against what you know to be true.' },
      { title: 'Hand off', text: 'A walkthrough for your team, documentation, and a check-in once it has run for a month.' },
    ],
    stance: 'A dashboard is only worth having if people trust it. I spend the time on getting the numbers right before making them pretty.',
    faqs: [
      {
        q: 'What tools do you work with?',
        a: 'Whatever holds your numbers: QuickBooks and other accounting tools, CRMs, job and project trackers, Microsoft 365, Google Sheets and plain exports. I build in tools such as Power BI or Looker Studio when they fit, or a small custom web dashboard when they don’t.',
      },
      {
        q: 'How much does a dashboard cost?',
        a: 'It depends on how many sources it draws from and how clean they are. A single dashboard on one tidy source is a modest fixed-price project. Several sources, messy data or custom views cost more, and I quote it after the checkup so there are no surprises.',
      },
      {
        q: 'Does my data leave my systems?',
        a: 'Only as far as the dashboard tool you choose, and I’ll explain exactly what goes where before anything is connected. Read-only access wherever possible, and you hold the credentials.',
      },
      {
        q: 'Can it replace the reports my tools already have?',
        a: 'Often the built-in reports are fine for one tool. The gap is across tools: sales in one, costs in another, jobs in a third. That’s what a dashboard is for. If a built-in report already answers the question, I’ll say so.',
      },
      {
        q: 'Do you work with larger businesses?',
        a: 'Yes, and I’m happy to work alongside your IT staff. Larger companies usually have more sources and more people who need the same number, which is where agreed definitions matter most.',
      },
    ],
  },
  {
    slug: 'custom-software',
    title: 'Custom Software Development',
    seoTitle: 'Custom Software Development',
    icon: 'code',
    badge: 'Core service',
    summary: 'When off-the-shelf doesn’t fit: internal tools, customer portals, web applications and websites, built to last and yours to keep.',
    price: 'Quoted after discovery',
    priceNote: `Quoted as a fixed price once the scope is clear, after a short paid discovery for anything large. Cost scales with size: a small tool costs a fraction of a full platform build. ${TAX}`,
    metaDescription:
      'Custom software development for small and mid-size businesses: internal tools, portals, web apps and websites, with code and accounts handed over to you.',
    heroTitle: 'Software built to fit, not squeezed to fit.',
    heroLead:
      'Sometimes nothing off the shelf matches how your business works. I design and build the tool that does, the way I’d want to inherit it: tested, documented and easy for the next developer to pick up. Everything is handed over when it’s done.',
    signsTitle: 'A good fit if',
    signs: [
      'You have been bending your process around software that doesn’t quite fit.',
      'You have a spreadsheet that has quietly become critical to the business.',
      'You need an internal tool, a customer portal, or a booking or quoting flow.',
      'A rescue showed that rebuilding part of a system is cheaper than fixing it.',
      'Your website doesn’t bring in work, or is hard for you to update.',
    ],
    includesTitle: 'What’s included',
    includes: [
      'A written scope with a fixed price wherever possible',
      'Design, build and testing in short stages you can review',
      'Software built on mainstream tools, mostly C#, .NET and SQL Server, with Python or JavaScript where they fit better',
      'Code, accounts and documentation handed over to you',
      'No lock-in: another developer can pick it up',
    ],
    liveSites: [{ name: 'TRL Home Solutions', href: 'https://trlhomesolutions.com', note: 'the website for my contracting company' }],
    processTitle: 'How a project runs',
    process: [
      { title: 'Listen', text: 'A quick call or text about the business and the goal, then a longer call if it needs one.' },
      { title: 'Map', text: 'A written plan, scope and price before any build begins.' },
      { title: 'Build', text: 'Regular check-ins. Changes to scope are agreed in writing first.' },
      { title: 'Hand off', text: 'Documentation, training, and you own what you paid for.' },
    ],
    faqs: [
      {
        q: 'Who owns the software you build?',
        a: 'You do, once paid. I keep my own reusable tools and license them to you for use in your project.',
      },
      {
        q: 'Do you build websites too?',
        a: 'Yes. Sites that load fast, are easy to find and are easy for you to update.',
      },
    ],
  },
  {
    slug: 'software-rescue',
    title: 'Software Rescue',
    seoTitle: 'Software Rescue: Fix or Take Over',
    icon: 'lifebuoy',
    board: 'rescue',
    badge: 'Core service',
    proof: { text: '300+ open defects in inherited software. Every one fixed.', href: '/work/industrial-software-rescue/' },
    summary: 'Software someone else built that keeps breaking, a stalled project, or an AI-built app that isn’t ready for production: taken over, diagnosed, then fixed in order of what’s costing you most.',
    price: 'Fixed price, quoted up front',
    priceNote: `The first step is a Software Rescue Assessment of one app. I quote it after a short look at the code, because a small web app and a large platform are very different jobs. It’s credited toward the fix. Fixes are quoted after, as a fixed price or hourly. ${TAX}`,
    metaDescription:
      'Software rescue: I take over broken, stalled or AI-generated software, find the root causes, and fix it or tell you plainly when to rebuild.',
    heroTitle: 'Software someone else built, made reliable again.',
    heroLead:
      'A system that keeps breaking, a project that stalled, a developer who left, or an AI-built app that isn’t ready for real customers. I take over what exists, find the root causes, and fix it in order of what’s costing you most. No blame, no sales pitch, and if rebuilding is cheaper, I’ll say so.',
    signsTitle: 'Recognize any of these?',
    signs: [
      'The system your business runs on crashes, runs slowly or loses data, and nobody knows why.',
      'The developer disappeared, or stopped answering.',
      'Nobody on your side understands the code.',
      'Deadlines keep slipping, and nobody can say when it will be done.',
      'Someone used AI to generate the code, and it breaks whenever you change anything.',
      'You have paid a lot and have little that works.',
      'Your website is slow, down, or full of broken links, or its contact form doesn’t deliver.',
    ],
    includesTitle: 'What the Software Rescue Assessment includes',
    includes: [
      'Getting the software running and reproducing the problems you’re seeing',
      'Review of the code, hosting, accounts and documentation',
      'A plain-language report on what works, what doesn’t, and what’s risky',
      'A ranked fix list, with the root cause and the effort for each item',
      'Options with estimated costs: finish it, fix parts, or rebuild',
      'A recommendation, including when rebuilding is cheaper',
      'A written report within 5 business days of getting access, yours to keep whether or not you hire me',
      'The fee credited toward the fix work if you hire me for it',
      'A code and configuration review, not a security audit or penetration test',
    ],
    websites: {
      title: 'Websites that are slow, down or broken',
      text: 'A website is software too, and it can be rescued the same way: look at what’s there, fix what’s hurting you, and say plainly if something isn’t worth fixing.',
      items: [
        'Slow pages and errors',
        'Broken links, and contact forms that don’t deliver',
        'Expired certificates, and who controls the domain and hosting',
        'Basic search fixes, such as missing page titles and descriptions',
      ],
    },
    processTitle: 'The rescue process',
    process: [
      { title: 'Call or text', text: 'What’s going wrong, and whether it’s something I do.' },
      { title: 'Scope and quote', text: 'A short look at the code, then a fixed price in writing for the assessment.' },
      { title: 'Get it running', text: 'You give me access, and I reproduce the problems without changing your live system.' },
      { title: 'Find the root causes', text: 'Code, data and backups, security basics, tests, hosting and who controls the accounts.' },
      { title: 'Ranked fix list', text: 'A written report: each fix with its root cause and effort, and whether to fix or rebuild.' },
      { title: 'Fix and hand over', text: 'Secure accounts and fix critical issues first, then work through the list in priority order, with a note and a test for each fix, then documentation so you’re never dependent on me.' },
    ],
    stance: 'Honesty over optimism: if it’s cheaper to rebuild, I’ll tell you.',
    faqs: [
      {
        q: 'What kinds of software do you take on?',
        a: 'Most often C# and .NET systems: desktop applications, web applications and APIs, with SQL Server and Azure behind them. I also work in Python and JavaScript, which is where many AI-built apps live. If yours is one I shouldn’t take on, I’ll say so on the first call.',
      },
      {
        q: 'Can you fix it while we’re still using it?',
        a: 'Usually. The first job is to make changes safe: a copy to work on, backups, and a way to roll back. Fixes then go out in small pieces you can check.',
      },
      {
        q: 'Is this an emergency service?',
        a: 'No. I reply within 1 business day and plan the work with you, but I don’t offer round-the-clock cover.',
      },
      {
        q: 'What if my last developer disappeared?',
        a: 'The first step is making sure you have access to your code, hosting and accounts. Then we look at what’s there.',
      },
      {
        q: 'Can you work with AI-generated code?',
        a: 'Yes. I’ll tell you honestly whether it’s worth keeping or whether starting clean is the better investment.',
      },
      {
        q: 'Do you do SEO or marketing for websites?',
        a: 'I fix the basics that hold a site back: speed, mobile layout, broken links, missing titles and descriptions, and forms that don’t deliver. Often a few simple fixes make a real difference. I don’t do ongoing marketing, content or ad campaigns, and for that I’ll point you to someone who specializes in it.',
      },
    ],
  },
  {
    slug: 'software-cost-review',
    title: 'Software & Subscription Cost Review',
    seoTitle: 'Software Subscription Cost Review',
    icon: 'gauge',
    summary: 'Find the overlapping tools, unused seats and over-tiered plans you’re paying for, then have me set up what I recommend.',
    price: 'Quoted after we talk',
    priceNote: `It starts with a quick call or text. The usual next step is a Workflow Checkup with a cost focus, at a fixed price set so it pays for itself quickly and credited toward the implementation. Setting up what I recommend is quoted after, as a fixed price or hourly. ${TAX}`,
    metaDescription:
      'Find overlapping tools, unused seats and oversized plans in your software subscriptions, with a written list of savings and help setting it up.',
    heroTitle: 'Stop paying for software you don’t use, or use twice.',
    heroLead:
      'Subscriptions pile up, and tools quietly overlap. I go through what you pay for, find the overlap and waste, and give you a written list of what to consolidate, drop or downgrade, with the monthly saving for each.',
    signsTitle: 'Signs you need this',
    signs: [
      'You pay for two or three tools that do much the same job.',
      'You’re paying for seats for people who left, or tools only one person uses.',
      'Nobody can say what each subscription is for, or when it renews.',
      'You pay for the higher tier of something without being sure you need it.',
      'Your software bill has grown and nobody can explain why.',
    ],
    includesTitle: 'What’s included',
    includes: [
      'An inventory of every subscription: what it costs, who uses it and when it renews',
      'Which tools overlap, and what could be consolidated into fewer',
      'Unused seats and plans that are bigger than you need',
      'A written list of recommended changes, with the monthly saving for each',
      'Risks flagged, such as data migration, so nothing you rely on breaks',
      'A renewal calendar, so changes happen at the right time',
      'Then, if you want it: I set up what I recommend, such as QuickBooks integrations, Asana projects and automations, and moving your data over',
      'Optional add-on: a review of cloud resources, such as Azure, if you have them',
    ],
    processTitle: 'How it works',
    process: [
      { title: 'Scope', text: 'A quick call or text, then a longer call if needed, to see what you use and where the bills come from.' },
      { title: 'Inventory', text: 'Bank or card statements, invoices and admin exports. Read-only access at most.' },
      { title: 'Analyze', text: 'Go through every line: used, unused, overlapping or too big.' },
      { title: 'Report', text: 'A written list within 5 business days, ranked by savings.' },
      { title: 'Implement', text: 'Optional: I set up the changes, quoted after the report and credited with your checkup fee.' },
    ],
    stance: 'If there are no meaningful savings to find, I’ll tell you. Sometimes the answer is to keep what you have.',
    faqs: [
      {
        q: 'What do you need from me?',
        a: 'A list of what you pay for, usually from card or bank statements and invoices, plus admin exports from tools like Microsoft 365. Read-only access at most. You stay in control of every change.',
      },
      {
        q: 'Can you set up what you recommend?',
        a: 'Yes. Many clients ask me to. That can mean setting up QuickBooks integrations, building out Asana projects and automations, or moving your data between tools. It’s quoted after the report, and your checkup fee is credited toward it.',
      },
      {
        q: 'Will you make me switch tools?',
        a: 'Only when switching is clearly cheaper than staying, counting migration time and risk. Often the right answer is to drop the weakest tool and keep the rest.',
      },
      {
        q: 'How much could I save?',
        a: 'It depends on what you have, so I give an honest estimate line by line, not a promise. In my own business, after comparing about five tools built for contractors, I cut software costs from $700+ a month to about $250.',
      },
      {
        q: 'Is this a security audit?',
        a: 'No. I look at cost, overlap and obvious waste. If you need a formal security assessment, I’ll say so and point you to someone who does that work.',
      },
      {
        q: 'What tools do you cover?',
        a: 'Any subscription: CRMs, project and documentation tools, Microsoft 365, accounting and the like. For companies on Azure, I can also review cloud resources.',
      },
    ],
  },
  {
    slug: 'tech-help',
    title: 'Tech Help',
    seoTitle: 'Tech Help in Spokane: Home & Office',
    icon: 'monitor',
    directContact: true,
    summary:
      'Everyday tech problems for small offices and households around Spokane: email and domains, computer setup, accounts, backups and custom PC builds.',
    price: 'Quoted before work starts',
    priceNote: `Tell me what’s wrong, and I’ll tell you what it will cost before I start. Small jobs are billed at a base charge, and larger ones are quoted first. ${TAX}`,
    metaDescription:
      'Tech help for small offices and homes in Spokane, WA: email and domain problems, website moves, computer setup, backups and PC builds. On-site or remote.',
    heroTitle: 'Everyday tech problems, sorted out.',
    heroLead:
      'Email that stopped working, a domain nobody can log in to, a new computer that needs setting up. I fix everyday tech problems for small offices and households around Spokane, on-site or remotely, and explain what I did in plain language.',
    signsTitle: 'Sound familiar?',
    signs: [
      'Email stopped sending or receiving, and nobody knows why.',
      'Your website or domain is with a provider you need to leave, and you’re afraid of breaking something.',
      'A new computer needs setting up, or an old one needs wiping and starting fresh.',
      'Nobody is sure who holds the logins for your domain, email or Microsoft 365 account.',
      'There’s no backup, or nobody has checked that the backup works.',
      'You want a PC built for the work you do, not whatever was on the shelf.',
    ],
    includesTitle: 'What I help with',
    includes: [
      'Email and domain problems: DNS records, nameservers and mail that goes missing',
      'Moving a website or email to a new provider, with as little downtime as possible',
      'New computer setup, and resets of old ones, with your files backed up first',
      'Microsoft 365 and Google Workspace accounts, sharing and access',
      'Backups, set up and tested',
      'Custom PC builds, specified for how you’ll use them',
      'On-site around Spokane, or remote wherever you are',
      'A short written note of what I changed, with your logins handed back to you',
    ],
    processTitle: 'How it works',
    process: [
      { title: 'Reach out', text: 'Call, text or email and tell me what’s wrong. I usually reply the same day.' },
      { title: 'Quote', text: 'I tell you what it’s likely to take and what it will cost before I start.' },
      { title: 'Fix', text: 'On-site or remote. Anything that could lose data gets backed up first.' },
      { title: 'Hand back', text: 'You get a note of what changed, and your accounts stay yours.' },
    ],
    stance: 'If a fix costs more than replacing the thing, I’ll tell you before you spend the money.',
    faqs: [
      {
        q: 'Do you help home users, or only businesses?',
        a: 'Both. Small offices and households around Spokane, and remote help for anyone further away.',
      },
      {
        q: 'Do you come on-site?',
        a: 'Yes, around the Spokane area. Many problems, such as email, domains and accounts, can be fixed remotely, which is usually quicker.',
      },
      {
        q: 'How quickly can you help?',
        a: 'I usually reply the same day and tell you when I can get to it. I’m not a 24-hour emergency service.',
      },
      {
        q: 'Will I lose my files?',
        a: 'Before a reset or a move, I back up what’s there and confirm with you what needs to be kept. If something can’t be backed up safely, I’ll tell you before going any further.',
      },
    ],
  },
  {
    slug: 'interactive-vr',
    title: 'Interactive & VR Training',
    seoTitle: 'VR & Interactive Training',
    icon: 'headset',
    summary: 'Interactive training and simulation, including VR, for teams that need people to practice before it counts.',
    price: 'Project-based',
    priceNote: `Scoped per project. ${TAX}`,
    heroImage: {
      name: '/images/office/vr-headset-desk',
      alt: 'A Meta Quest 2 headset and controllers on a desk, with a VR game scene on the monitor behind them',
      widths: [600, 1200],
      width: 1200,
      height: 1898,
    },
    metaDescription:
      'Interactive and VR training and simulation software built in Unity, by a studio that builds VR simulators for fire department EMS training.',
    heroTitle: 'Training people can practice, not just read.',
    heroLead:
      'Some skills are best learned by doing, in a safe place to get it wrong. I build interactive training and simulations, including VR, for businesses and organizations.',
    signsTitle: 'A good fit if',
    signs: [
      'The skill is hands-on, high-stakes or expensive to practice for real.',
      'Slide decks and videos aren’t changing what people do on the job.',
      'You want repeatable scenarios and a way to see how people performed.',
    ],
    includesTitle: 'What’s included',
    includes: [
      'Scenario design with your subject-matter experts',
      'Interactive or VR build, tested with real users',
      'Deployment support and documentation',
      'Optional updates as procedures change',
    ],
    processTitle: 'How a project runs',
    process: [
      { title: 'Listen', text: 'What people need to be able to do, and what goes wrong today.' },
      { title: 'Map', text: 'Scenarios, scope and a prototype plan.' },
      { title: 'Build', text: 'Iterative builds you can try early.' },
      { title: 'Hand off', text: 'Deployment, documentation and training for your team.' },
    ],
    faqs: [
      {
        q: 'Does it need VR headsets?',
        a: 'Not always. Some training works well on a regular computer or tablet. We pick the format that suits the skill and the budget.',
      },
      {
        q: 'Have you released a VR project?',
        a: 'Yes. I have a VR title live on the Meta Quest store, I’m the sole developer on a multiplayer VR training simulator, and I’m a Unity Certified User in VR Development and Programming. See the Games and VR page for more.',
      },
    ],
  },
];

// Display order everywhere (footer, services page). Matches the "What's broken" cards on the home page.
const displayOrder = [
  'software-rescue',
  'custom-software',
  'automation-integrations',
  'ai-implementation',
  'dashboards-reporting',
  'software-cost-review',
  'workflow-checkup',
  'tech-help',
  'interactive-vr',
];
services.sort((a, b) => displayOrder.indexOf(a.slug) - displayOrder.indexOf(b.slug));

export const getService = (slug: string) => services.find((s) => s.slug === slug)!;
