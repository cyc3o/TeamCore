// Content for every page beyond home. The wording comes from the Ryvont design file.

export const about = {
  story: {
    eyebrow: 'OUR STORY',
    title: 'More Than a Technology Company. A Partner in Progress.',
    body: [
      'Ryvont is a software development company built around one simple belief: great technology should make a meaningful difference.',
      'We bring strategy, design and engineering together to help businesses solve real problems and bring new ideas to life. From the first conversation to the final delivery, we combine thoughtful strategy, technical expertise and collaborative thinking to build solutions that create lasting value.',
      'Today our team continues to push boundaries, delivering purposeful digital solutions for businesses operating in the USA and beyond.',
    ],
  },
  trust: [
    ['We think beyond the brief', 'We look deeper than the initial requirements to understand your goals, identify opportunities and recommend solutions that make sense.'],
    ['We take ownership', 'From planning to delivery, we approach every project with accountability, attention to detail and a commitment to quality.'],
    ['We believe in collaboration', 'The best outcomes happen when people work together. We keep communication open and involve our partners throughout the journey.'],
    ["We build for what's next", 'We create solutions with scalability, adaptability and long-term value in mind, so your technology can grow alongside your business.'],
  ],
  milestones: [
    ['START', 'Where It Began', 'Ryvont was founded with a vision to help businesses turn ideas into practical, impactful software solutions.'],
    ['GROWTH', 'Growing Through Experience', 'As our work evolved, so did our team, capabilities and approach. Every project brought new challenges, perspectives and opportunities to improve.'],
    ['NOW', "Building What's Next", "We're continuing to help businesses move forward through purposeful technology and strong partnerships."],
  ],
  purpose: [
    ['Our Mission', 'To empower businesses through thoughtful technology and reliable software solutions that simplify challenges, unlock opportunities and create meaningful impact.'],
    ['Our Vision', 'To become a trusted technology partner for businesses worldwide, shaping a future where innovation and human potential work together to make a difference.'],
  ],
  values: [
    ['Integrity', "We believe in honest communication and doing what's right."],
    ['Innovation', 'We stay curious, explore new possibilities and embrace better ways of working.'],
    ['Collaboration', 'We grow stronger by sharing ideas and working toward common goals.'],
    ['Excellence', 'We hold ourselves to high standards in every detail of our work.'],
    ['Ownership', 'We take responsibility for our commitments and the outcomes we deliver.'],
  ],
}

export const difference = [
  ['Business-first thinking', 'We start with your objectives and challenges to build solutions that serve a real purpose.'],
  ['Collaborative approach', 'We keep you involved throughout the journey, making decisions together and maintaining clear communication.'],
  ['Built for the long run', 'We consider scalability, maintainability and future opportunities from the beginning.'],
  ['Quality at every step', 'We focus on thoughtful execution, reliable engineering and the details that make a difference.'],
]

// One entry per service. The slug is the address: /services/<slug>.
export const serviceDetails = {
  'custom-software-development': {
    name: 'Custom Software Development',
    title: 'Software Built Around the Way Your Business Works.',
    lead: "Your business shouldn't have to adapt to the limits of generic software. We build custom solutions shaped around your workflows, challenges and ambitions.",
    intro: {
      eyebrow: 'CUSTOM SOFTWARE SOLUTIONS',
      title: 'Your Business Is Unique. Your Software Should Be Too.',
      body: [
        "Every business has its own processes, priorities and challenges. Off-the-shelf tools don't always provide the flexibility or functionality needed to support them.",
        'We work closely with you to understand how the work really happens, then build software that fits it. From streamlining internal operations to building complex digital platforms, we focus on software that delivers practical value today and supports what comes next.',
      ],
    },
    capabilities: [
      ['Enterprise software development', 'Build tailored enterprise systems that simplify complex operations, connect business processes and support organisational growth.'],
      ['SaaS product development', 'Develop subscription software designed around your product vision, users and business model.'],
      ['MVP development', 'Bring your core product idea to life with a focused first version that validates assumptions and gathers real feedback.'],
      ['API development & integration', 'Connect applications, services and business systems to create smoother, more connected workflows.'],
      ['Software modernisation', 'Improve existing applications with updated technology, better performance and architecture designed for future needs.'],
      ['Custom web applications', 'Create platforms, portals, dashboards and business tools built to your specific requirements.'],
    ],
    advantages: [
      ['Fits your workflow', 'Built around the way your business operates, instead of changing your processes to fit generic tools.'],
      ['Grows with your business', 'Flexible solutions that evolve as your requirements, customers and operations expand.'],
      ['Connects your systems', 'Brings your tools and platforms together to reduce disconnected workflows.'],
      ['Gives you more control', 'Greater flexibility over functionality, integrations and the direction of your product.'],
    ],
  },
  'ai-powered-software-solutions': {
    name: 'AI-Powered Software Solutions',
    title: 'Intelligence That Earns Its Place in the Product.',
    lead: 'Intelligent products and automations that turn your data into faster decisions and a measurable advantage.',
    intro: {
      eyebrow: 'AI THAT DOES REAL WORK',
      title: 'Start With the Decision, Not the Model.',
      body: [
        'The useful question is never which model to use. It is which decision takes too long today, and what would change if it took minutes instead.',
        'We work backwards from that: the workflow, the data you already hold, the people who act on the answer. Then we build the smallest system that moves it, and keep a person in the loop wherever the cost of being wrong is high.',
      ],
    },
    capabilities: [
      ['Workflow automation', 'Take the repeated, rule-shaped work off people and leave them the judgement calls.'],
      ['Document and data extraction', 'Turn contracts, invoices and records into structured data your systems can use.'],
      ['Assistants and copilots', 'Put retrieval and reasoning next to the work, grounded in your own content.'],
      ['Forecasting and scoring', 'Rank, predict and prioritise so attention lands where it pays off.'],
      ['Model integration', 'Connect hosted or open models to your product with evaluation and cost control in place.'],
      ['Evaluation and guardrails', 'Measure quality before release and keep measuring it after.'],
    ],
    advantages: [
      ['Grounded in your data', 'Answers come from your own content, with the source attached.'],
      ['A person stays in charge', 'Automation proposes; your team decides where it matters.'],
      ['Measured, not assumed', 'We agree what good looks like and test against it.'],
      ['Costs you can predict', 'We size the model to the task and watch what each call costs.'],
    ],
  },
  'blockchain-web3-development': {
    name: 'Blockchain & Web3 Development',
    title: 'Decentralised Products Built for Real Use.',
    lead: 'Smart contracts, decentralised applications, wallet integrations and blockchain infrastructure, built with security and real-world usability in mind.',
    intro: {
      eyebrow: 'WEB3 & BLOCKCHAIN',
      title: 'Build the Next Generation of Digital Products.',
      body: [
        'Web3 products live or die on two things: whether the contract is safe, and whether an ordinary person can use the thing without fear.',
        'We build for both. Contracts are written to be read, tested and reviewed. The interface around them explains what is about to happen before a signature is asked for.',
      ],
    },
    capabilities: [
      ['Smart contract engineering', 'Contracts written for review, with tests that cover the paths that cost money.'],
      ['Decentralised applications', 'Interfaces that make on-chain actions legible to people who are not developers.'],
      ['Wallet & protocol integration', 'Connect wallets, chains and protocols without surprising the person signing.'],
      ['Token and payment flows', 'Design issuance, transfers and fee handling around what the product actually needs.'],
      ['Infrastructure & indexing', 'Nodes, indexers and storage that keep the product responsive.'],
      ['Security-focused delivery', 'Threat modelling, internal review and an audit trail before anything goes live.'],
    ],
    advantages: [
      ['Security from the first commit', 'Not a final review. It shapes the design.'],
      ['Readable on-chain logic', 'Contracts your own team and an auditor can follow.'],
      ['Usable by normal people', 'Clear state, clear costs, clear consequences.'],
      ['Chain-aware choices', 'We pick the network for the product, not for the headline.'],
    ],
  },
  'web-application-development': {
    name: 'Web Application Development',
    title: 'Fast, Resilient Web Applications.',
    lead: 'Web applications built with modern technology and clean, scalable architecture.',
    intro: {
      eyebrow: 'WEB APPLICATIONS',
      title: 'Speed Is a Feature. So Is Staying Up.',
      body: [
        'A web application is judged in the first second and then every day after. We build for both: a first paint that arrives quickly, and an architecture that still makes sense a year in.',
        'That means server rendering where it helps, careful state, real error and empty states, and a deployment path that lets you ship on a Tuesday without holding your breath.',
      ],
    },
    capabilities: [
      ['Product web apps', 'Dashboards, portals and tools that people use all day.'],
      ['Design systems', 'A shared component library so screens stay consistent as the product grows.'],
      ['Performance engineering', 'Budgets, measurement and the work that keeps pages quick on real devices.'],
      ['Accessibility', 'Keyboard paths, semantics and contrast handled as part of the build.'],
      ['API and data layers', 'Caching, pagination and error handling that hold up under load.'],
      ['Testing and release', 'Automated checks and a pipeline that makes releases ordinary.'],
    ],
    advantages: [
      ['Quick on real networks', 'Measured on the devices your users actually hold.'],
      ['Built to be changed', 'Clear boundaries, so the next feature is not a rebuild.'],
      ['Reliable under load', 'Caching and limits planned before the traffic arrives.'],
      ['Consistent interface', 'One system behind every screen.'],
    ],
  },
  'hire-software-developers': {
    name: 'Hire Software Developers',
    title: 'Add Senior Engineers to Your Team.',
    lead: 'Vetted engineers who join your team quickly, with flexible engagement models and hands-on technical leadership.',
    intro: {
      eyebrow: 'DEDICATED TEAMS',
      title: 'People Who Carry Context, Not Just Tickets.',
      body: [
        'Adding people to a team is easy. Adding people who understand why the product is the way it is takes longer, and that is the part we take seriously.',
        'Our engineers join your rituals, your repository and your review process. They are senior enough to disagree with you, and to explain why.',
      ],
    },
    capabilities: [
      ['Dedicated product teams', 'A standing team with its own lead, working to your roadmap.'],
      ['Team extension', 'Individual engineers inside your existing team and process.'],
      ['Technical leadership', 'Architecture, review and mentoring where you need the depth.'],
      ['Discovery and shaping', 'Short engagements to turn a vague idea into a plan you can cost.'],
      ['Handover and documentation', 'We write down what we learned, so it stays with you.'],
      ['Flexible engagement', 'Scale the team with the work, not with the contract.'],
    ],
    advantages: [
      ['Senior by default', 'No handoff to a junior bench after the pitch.'],
      ['In your process', 'Your repository, your standards, your review.'],
      ['Clear ownership', 'Someone is accountable for the outcome, not the hours.'],
      ['Easy to scale back', 'The team grows and shrinks with the roadmap.'],
    ],
  },
  'mobile-app-development': {
    name: 'Mobile App Development',
    title: 'Experiences That Move With Your Users.',
    lead: 'Native-quality mobile products designed for the moments that matter most to your customers.',
    intro: {
      eyebrow: 'MOBILE PRODUCTS',
      title: 'Built for a Phone in One Hand.',
      body: [
        'Mobile is not a smaller desktop. It is interrupted, offline sometimes, and held in one hand while something else is happening.',
        'We design for that: fast launches, work that survives a lost connection, and gestures that match the platform rather than fighting it.',
      ],
    },
    capabilities: [
      ['Native iOS and Android', 'Swift and Kotlin where the platform depth matters.'],
      ['Cross-platform', 'React Native and Flutter when one codebase is the better trade.'],
      ['Offline and sync', 'Work that keeps working when the signal does not.'],
      ['Device integration', 'Camera, location, notifications and biometrics done properly.'],
      ['Store release', 'Review, staged rollout and the paperwork around it.'],
      ['Crash and performance', 'Monitoring from the first release, not the first complaint.'],
    ],
    advantages: [
      ['Feels native', 'Platform conventions respected, not approximated.'],
      ['Launches fast', 'Measured cold starts, not just warm ones.'],
      ['Survives bad networks', 'Queued work and honest state.'],
      ['Ready for review', 'Store requirements handled before submission.'],
    ],
  },
}

// Each technology group becomes a card on /technologies and a page at /technologies/<slug>.
export const techGroups = [
  { slug: 'frontend', name: 'Frontend Development', title: 'Interfaces Built for People.', text: 'We use modern frontend technology to create responsive, accessible and engaging digital experiences.', items: ['React', 'Next.js', 'Vue.js', 'Angular', 'TypeScript'] },
  { slug: 'backend', name: 'Backend Development', title: 'Powering the Logic Behind Every Product.', text: 'Reliable application architecture, APIs and backend systems designed to handle complex business requirements.', items: ['Node.js', 'Python', 'Laravel', '.NET', 'Java'] },
  { slug: 'mobile', name: 'Mobile Development', title: 'Experiences That Move With Your Users.', text: 'High-quality mobile applications with smooth performance and consistent experiences across devices.', items: ['React Native', 'Flutter', 'Swift', 'Kotlin'] },
  { slug: 'ai', name: 'AI & Machine Learning', title: 'Make Your Software More Intelligent.', text: 'Intelligent capabilities that help businesses automate processes, understand data and create smarter products.', items: ['Python', 'TensorFlow', 'PyTorch', 'OpenAI APIs'] },
  { slug: 'data', name: 'Database & Storage', title: 'A Strong Foundation for Your Data.', text: 'Organise, manage and access business data through reliable database and storage technology.', items: ['PostgreSQL', 'MySQL', 'MongoDB', 'Redis', 'Firebase'] },
  { slug: 'web3', name: 'Blockchain & Web3', title: 'Decentralised Products Built for Real Use.', text: 'Secure smart contracts, decentralised applications, wallet experiences and protocol integrations.', items: ['Ethereum', 'Solidity', 'Web3.js', 'Chainlink', 'IPFS'] },
  { slug: 'cloud', name: 'Cloud & DevOps', title: 'Infrastructure Ready to Scale.', text: 'Build, deploy and manage applications with modern cloud infrastructure and development operations.', items: ['Google Cloud', 'Docker', 'Kubernetes', 'CI/CD'] },
]

export const techApproach = [
  ['Purpose-driven selection', 'Every technology decision starts with what your business needs to achieve.'],
  ['Scalable architecture', 'We build with flexibility in mind, so your product can evolve as the business grows.'],
  ['Modern engineering practices', 'Established practices that support performance, maintainability and reliability.'],
  ['Connected ecosystems', 'We bring technologies together to create cohesive products and seamless experiences.'],
]

// Industry pages: /industries/<slug>.
export const industryDetails = {
  healthcare: {
    name: 'Healthcare',
    title: 'Better Technology for More Connected Care.',
    lead: 'Healthcare software that helps providers, teams and patients reach the information and services they need.',
    intro: {
      eyebrow: 'TECHNOLOGY WITH A HUMAN PURPOSE',
      title: "Healthcare Is Complex. The Experience Shouldn't Be.",
      body: [
        'Healthcare technology sits at the intersection of people, sensitive data and high-stakes decisions.',
        'Every decision starts with the people the technology needs to serve — from patient-facing experiences to the connected internal systems behind them.',
      ],
    },
    build: [
      ['Digital health platforms', 'Applications built around clinical workflows and the people running them.'],
      ['Patient experience', 'Interfaces that explain, reassure and ask for the right thing at the right time.'],
      ['Health data & analytics', 'Make clinical and operational information easier to understand and act on.'],
      ['System integration', 'Connect records, devices and third-party services into one working picture.'],
      ['Secure health applications', 'Access, data handling and auditability designed in from the start.'],
      ['Operational tools', 'Scheduling, documentation and the daily work behind the care.'],
    ],
    outcomes: [
      ['More connected care', 'Bring people, processes and information together across the care journey.'],
      ['Clearer experiences', 'Reduce friction for patients, practitioners and operational teams.'],
      ['Useful data', 'Information that supports a decision rather than filling a report.'],
      ['Ready to evolve', 'A foundation that adapts as services, teams and needs change.'],
    ],
    care: {
      eyebrow: 'BUILT WITH CARE',
      title: 'Trust Is Part of the Product.',
      text: 'Security, accessibility and interoperability are not final checks. They shape how we plan, design and engineer healthcare software from the beginning.',
      points: [
        'Privacy and security built into product decisions',
        'Accessible experiences for diverse patient populations',
        'Interoperability with existing healthcare ecosystems',
        'Reliable performance for business-critical workflows',
      ],
    },
  },
  education: {
    name: 'Education',
    title: 'Learning Tools People Actually Want to Use.',
    lead: 'Platforms that are clear for students and simple for staff to run.',
    intro: {
      eyebrow: 'TECHNOLOGY FOR LEARNING',
      title: 'The Best Learning Software Gets Out of the Way.',
      body: [
        'Education products serve two very different people at once: a learner who wants to get on with it, and an administrator who needs to see what happened.',
        'We design for both, and we take seriously that a slow page in a classroom costs everyone in the room.',
      ],
    },
    build: [
      ['Learning platforms', 'Courses, progress and assessment in one place.'],
      ['Student experience', 'Clear paths through material on whatever device is at hand.'],
      ['Administration tools', 'Enrolment, scheduling and reporting without the spreadsheet sprawl.'],
      ['Content pipelines', 'Authoring and publishing that staff can run themselves.'],
      ['Integrations', 'Connect the systems a school or provider already depends on.'],
      ['Analytics', 'See where learners get stuck, early enough to help.'],
    ],
    outcomes: [
      ['Less friction for learners', 'Fewer steps between arriving and learning.'],
      ['Lighter load for staff', 'Routine administration handled by the software.'],
      ['Evidence of progress', 'Reporting that reflects what really happened.'],
      ['Room to grow', 'New cohorts and courses without a rebuild.'],
    ],
    care: {
      eyebrow: 'BUILT WITH CARE',
      title: 'Built for Everyone in the Room.',
      text: 'Accessibility, performance on older devices and clear data handling shape the work from the beginning.',
      points: [
        'Accessible to learners with different needs',
        'Quick on the hardware schools really have',
        'Clear handling of learner data',
        'Reliable through enrolment peaks',
      ],
    },
  },
  retail: {
    name: 'Retail',
    title: 'Commerce That Holds Up at Peak.',
    lead: 'Commerce, inventory and customer experiences that stay reliable when demand spikes.',
    intro: {
      eyebrow: 'RETAIL & COMMERCE',
      title: 'The Busiest Hour Is the One That Counts.',
      body: [
        'Retail software is tested on the day everything happens at once. That is when stock has to be right, checkout has to be quick and support has to know what is going on.',
        'We design for the peak and let the quiet days take care of themselves.',
      ],
    },
    build: [
      ['Commerce platforms', 'Storefronts and checkout built around the catalogue you really have.'],
      ['Inventory and fulfilment', 'One honest picture of stock across channels.'],
      ['Point of sale integration', 'Shop and online working from the same data.'],
      ['Customer experience', 'Accounts, orders and returns that answer the question before support does.'],
      ['Pricing and promotions', 'Rules the commercial team can run without a release.'],
      ['Analytics', 'What sold, what did not, and what to do about it.'],
    ],
    outcomes: [
      ['Survives the peak', 'Capacity planned for the busiest hour of the year.'],
      ['Stock you can trust', 'Fewer oversells, fewer apologies.'],
      ['Faster checkout', 'Fewer steps between wanting it and buying it.'],
      ['Teams in control', 'Merchandising changes without engineering.'],
    ],
    care: {
      eyebrow: 'BUILT WITH CARE',
      title: 'Payments Deserve Caution.',
      text: 'Payment handling, fraud and personal data shape the architecture rather than arriving as a late requirement.',
      points: [
        'Payment flows handled by the provider, not by us',
        'Personal data kept to what the order needs',
        'Load tested before the season, not during it',
        'Clear audit of every price and stock change',
      ],
    },
  },
  'real-estate': {
    name: 'Real Estate',
    title: 'Listings, Deals and Property Operations in One Flow.',
    lead: 'Bring listing, transaction and property operations into one reliable workflow.',
    intro: {
      eyebrow: 'PROPERTY TECHNOLOGY',
      title: 'The Deal Is a Workflow, Not a Document.',
      body: [
        'Property work moves between people: an agent, a buyer, a lender, a manager. Most of the delay sits in the gaps between them.',
        'We build the handoffs: who has it, what is missing and what happens next.',
      ],
    },
    build: [
      ['Listing platforms', 'Search, media and enquiry handling that respects the inventory.'],
      ['Transaction management', 'Every step of a deal, with its documents attached.'],
      ['Property operations', 'Maintenance, tenancy and the daily running of a portfolio.'],
      ['Document workflows', 'Collection, review and signature without the email chain.'],
      ['Portal integrations', 'Syndication to the channels that bring the enquiries.'],
      ['Reporting', 'Portfolio performance the owner can read.'],
    ],
    outcomes: [
      ['Fewer stalled deals', 'The next action is always visible.'],
      ['One source of truth', 'Documents and status in the same place.'],
      ['Less manual chasing', 'Reminders the software sends, not a person.'],
      ['Clearer reporting', 'Numbers that match the records behind them.'],
    ],
    care: {
      eyebrow: 'BUILT WITH CARE',
      title: 'Records That Stand Up Later.',
      text: 'Property decisions get revisited months later, so the trail behind them has to survive.',
      points: [
        'Every status change recorded with who and when',
        'Documents stored against the deal, not a mailbox',
        'Access scoped to the people on the transaction',
        'Exports that work without the application',
      ],
    },
  },
}

export const industryApproach = [
  ['Understand the context', 'We learn the workflows, regulations and people that shape your industry.'],
  ['Design for real work', 'We build around the decisions and tasks users face every day.'],
  ['Engineer for change', 'We create adaptable foundations that can evolve with your market.'],
]

export const blogCategories = ['All articles', 'Product engineering', 'Artificial intelligence', 'Strategy', 'User experience', 'Engineering']

export const articles = [
  {
    slug: 'mvp-to-scalable-product',
    category: 'Product engineering',
    read: '8 min read',
    cover: 'post-1.webp',
    title: 'From MVP to Scalable Product: The Decisions That Matter',
    lead: 'Scaling is less about predicting every future requirement and more about creating a foundation that leaves the right options open.',
    quote: 'Build enough structure to support the next stage of learning without making the product too rigid to change.',
    body: [
      ['', 'An MVP is built to answer a focused question: does this solve a problem people care about? When the answer becomes yes, the next challenge arrives quickly. The product needs to support more users, more workflows and higher expectations without losing the speed that made early progress possible.'],
      ['', 'This transition is where product and engineering decisions compound. Shortcuts that were sensible in validation can become sources of friction at scale. The goal is not to over-engineer the first release. It is to recognise which decisions are easy to reverse and which ones will shape the product for years.'],
      ['Scale the learning before the technology', 'Teams often respond to early traction by immediately planning for scale. But the first priority should be scaling what the team knows. Which workflows drive repeat use? Where do users struggle? Which assumptions have evidence behind them, and which are still guesses?'],
      ['', 'A strong product roadmap connects those insights to technical investment. Capacity, reliability and architecture should grow in response to real patterns, not imagined complexity.'],
      ['Separate the foundation from the features', 'As a product expands, boundaries matter. Clear separation between core logic, integrations and data creates room for each part of the product to evolve. This does not require a complex distributed architecture. A well-structured application is often the most effective starting point.'],
      ['', "The best architecture is one the team can understand and operate confidently. It should match the product's actual needs, the capabilities of the people building it, and the pace at which the business needs to move."],
      ['Treat reliability as a product experience', 'Users may never see monitoring dashboards or deployment pipelines, but they experience the outcome of those investments every day. A product that feels fast, available and trustworthy creates confidence. Reliability is not only an engineering metric; it is part of the brand promise.'],
      ['Build for the team you are becoming', 'Product scale also means team scale. Conventions that lived in one person\u2019s head need to become shared practices. Clear documentation, consistent code review, thoughtful ownership and a visible decision history make it easier for new people to contribute without slowing everyone else down.'],
    ],
    points: [
      'Keep the product architecture modular enough to change without a full rebuild.',
      'Invest early in the workflows that make the product valuable, not every possible feature.',
      'Make observability, security and data quality part of the foundation.',
      'Document why important technical decisions were made, not only what was chosen.',
    ],
  },
  {
    slug: 'where-ai-creates-real-value',
    category: 'Artificial intelligence',
    read: '6 min read',
    cover: 'post-2.webp',
    title: 'Where AI Creates Real Value in a Digital Product',
    lead: 'The useful question is not which model to use. It is which decision currently takes too long.',
    quote: 'Automation earns its place when it removes a wait, not when it removes a person.',
    body: [
      ['', 'Most AI features that disappoint were added to a product because the technology was available, not because a specific piece of work was slow, repetitive or error-prone. Starting from the model is the wrong end of the problem.'],
      ['Start with the wait', 'Find the point where someone is waiting: for a document to be read, a record to be matched, a draft to be written, a decision to be prioritised. That wait is measurable, and anything that shortens it is worth something to the business.'],
      ['Keep the person in the loop where it counts', 'The strongest pattern is still proposal and approval. The system does the gathering and the drafting; a person makes the call where being wrong is expensive. Users trust that arrangement, and it gives you a steady stream of corrections to learn from.'],
      ['Ground the answer in your own content', 'General knowledge is rarely the differentiator. What matters is your policies, your records, your history. Retrieval over your own content, with the source attached to the answer, turns a plausible response into a checkable one.'],
      ['Decide what good looks like before you ship', 'Write down the cases the feature must get right, and measure against them before release and after. Without that, every change is a guess and every complaint is a surprise.'],
    ],
    points: [
      'Pick one workflow with a measurable wait, not a general assistant.',
      'Show the source behind every generated answer.',
      'Keep approval with a person wherever a mistake is costly.',
      'Track quality and cost per request from the first release.',
    ],
  },
  {
    slug: 'choosing-a-technology-stack',
    category: 'Strategy',
    read: '7 min read',
    cover: 'post-3.webp',
    title: 'Choosing a Technology Stack for Long-Term Product Growth',
    lead: "The right stack is the one your team can operate confidently at the pace your business needs to move.",
    quote: 'Choose the boring option for the parts you cannot afford to rewrite.',
    body: [
      ['', 'Technology choices are easy to make for the wrong reasons: a conference talk, a benchmark, a preference carried over from a previous job. The cost of those reasons arrives later, usually when the person who made the choice has moved on.'],
      ['Match the stack to the team', "A technology the team already understands will almost always outperform a theoretically better one they are learning on a deadline. Capability is part of the architecture."],
      ['Separate the reversible from the permanent', 'A component library can be swapped in a quarter. A data model, an authentication approach or a hosting arrangement will outlive several of them. Spend the deliberation where reversal is expensive.'],
      ['Prefer the well-worn path', 'For the foundations, popularity is a feature. It means documentation, hiring, security updates and an answer when something breaks at an inconvenient hour.'],
      ['Leave room to change your mind', 'Clear boundaries between parts of the system are what make a later change possible. The point is not to predict the future correctly; it is to keep the cost of being wrong low.'],
    ],
    points: [
      'Write down the decision and the reason, not just the choice.',
      'Keep integrations behind a boundary you control.',
      'Favour technology your team can operate without a specialist.',
      'Revisit the choice when the product changes shape, not on a schedule.',
    ],
  },
  {
    slug: 'strong-product-partnership',
    category: 'Collaboration',
    read: '5 min read',
    cover: 'post-1.webp',
    title: 'What a Strong Product Partnership Looks Like in Practice',
    lead: 'Good partnerships are visible in the small habits, long before they show up in the results.',
    quote: 'The health of a partnership shows in how quickly bad news travels.',
    body: [
      ['', 'Every engagement starts with goodwill. What separates the ones that work is a set of unglamorous habits that hold up when something goes wrong.'],
      ['Bad news arrives early', 'A slipped estimate raised in week two is a planning problem. The same slip raised in week eight is a credibility problem. Partnerships that work make it safe to say so immediately.'],
      ['Decisions have owners', 'Open questions without a named owner quietly become delays. Each one should have a person and a date, visible to both sides.'],
      ['Working software, often', 'Status reports describe progress. Running software demonstrates it. Short cycles with something to look at keep the conversation grounded in what exists.'],
      ['The handover is planned, not improvised', 'Documentation, access and context should be transferred throughout, so the end of an engagement is an event on a calendar rather than a scramble.'],
    ],
    points: [
      'Agree how disagreement gets raised, before you need it.',
      'Give every open decision an owner and a date.',
      'Show running software rather than status.',
      'Treat handover as part of the work, not the end of it.',
    ],
  },
  {
    slug: 'design-system-as-a-product',
    category: 'User experience',
    read: '6 min read',
    cover: 'post-2.webp',
    title: 'Why Your Design System Should Be Treated Like a Product',
    lead: 'A design system without an owner, a roadmap and users is just a folder of components.',
    quote: 'If nobody is responsible for the design system, everybody quietly works around it.',
    body: [
      ['', 'Design systems fail in a predictable way. They launch with enthusiasm, drift as deadlines arrive, and end up as one of several competing sources of truth.'],
      ['It has users, so talk to them', 'The users are the designers and engineers building screens. If adopting a component is slower than writing one, they will write one, and they will be right to.'],
      ['It needs an owner and a version', 'Someone has to decide what goes in, what breaks and when. Versioned releases and a changelog turn a shared folder into something a team can depend on.'],
      ['Document the decision, not just the component', 'The valuable part is often why a pattern exists and when not to use it. That is what stops the system being re-litigated every quarter.'],
      ['Measure adoption', 'Count where the system is used and where it is bypassed. The bypasses are the roadmap.'],
    ],
    points: [
      'Give the system a named owner and a release cadence.',
      'Make the supported path the fastest path.',
      'Document when not to use a pattern.',
      'Track adoption and treat the gaps as work.',
    ],
  },
  {
    slug: 'secure-software-without-slowing-down',
    category: 'Engineering',
    read: '6 min read',
    cover: 'post-3.webp',
    title: 'Building Secure Software Without Slowing Down Delivery',
    lead: 'Security that arrives at the end is expensive. Security built into the path of least resistance is nearly free.',
    quote: 'The secure way has to also be the easy way, or it will not be the way.',
    body: [
      ['', 'The usual complaint about security is that it slows delivery. Often what slows delivery is reviewing security late, when the findings require rework rather than a decision.'],
      ['Decide the risks once, early', 'A short threat-modelling conversation at design time costs an hour and removes whole categories of late surprise.'],
      ['Automate the checks that never need judgement', 'Dependency scanning, secret detection and static analysis belong in the pipeline, where they fail fast and cost nothing to re-run.'],
      ['Make the safe path the default', 'Templates, shared libraries and sensible defaults do more for security than any policy document. If the correct approach is also the quickest, it wins.'],
      ['Keep an honest record', 'Logging who did what, and being able to answer that question later, is the difference between an incident and a crisis.'],
    ],
    points: [
      'Model the threats at design time, not at review time.',
      'Put the mechanical checks in the pipeline.',
      'Ship secure defaults in shared libraries.',
      'Make access and change history answerable.',
    ],
  },
]

export const faqPage = {
  categories: [
    ['General questions', [
      ['What does Ryvont do?', 'We help businesses turn ideas into reliable digital solutions. We work across custom software development, web and mobile applications, SaaS platforms and other technology shaped around what the business actually needs.'],
      ['What makes Ryvont different from other software companies?', 'You work directly with senior strategists, designers and engineers, and we tie every technical decision to the outcome it should move. We would rather tell you something is a bad idea early than build it quietly.'],
      ['Which industries do you work with?', 'Healthcare, education, retail, real estate, fintech, SaaS and emerging technology. The common thread is a meaningful problem and a commitment to quality rather than a particular sector.'],
      ['Where is Ryvont based, and who do you work with?', 'We work with businesses in the USA and beyond, from early-stage teams to established organisations modernising what they already run.'],
    ]],
    ['Services & solutions', [
      ['What types of software do you develop?', 'Custom business software, web applications, mobile apps, SaaS platforms, AI-powered features and Web3 products, along with the integrations that connect them to what you already use.'],
      ['Can you help turn an idea into a fully developed product?', 'Yes. We can support the whole journey: shaping the idea, designing it, building the first release and continuing after launch.'],
      ['Can you improve or modernise an existing application?', 'Yes. We often start by reading what exists, agreeing what is worth keeping and improving it in stages rather than rewriting everything at once.'],
      ['Do you provide both design and development?', 'Yes. Design and engineering sit on the same team here, which is why screens tend to survive contact with the code.'],
    ]],
    ['Project & collaboration', [
      ['How does your development process work?', 'Discovery and requirements, then strategy and architecture, then design and development in short cycles with working software you can see throughout.'],
      ['How long does it take to complete a project?', 'A focused first release usually takes a few months. We agree on milestones before work starts so the schedule is something you can hold us to.'],
      ['How much does it cost to develop custom software?', 'It depends on scope. After a short discovery conversation we give you an estimate with the assumptions written down, so you can see what would change it.'],
      ['How do we stay updated throughout the project?', 'Short, regular cycles with something running to look at, a shared view of what is in progress, and bad news raised the week it happens.'],
      ['Can we work with your team on a long-term basis?', 'Yes. Many partnerships continue past the first release as a standing team, with the size adjusted to the roadmap.'],
    ]],
    ['Support & maintenance', [
      ['Do you provide support after the product launches?', 'Yes. We can stay on for fixes, monitoring and new features, with the level of cover agreed in advance.'],
      ['Can you integrate new features into an existing product?', 'Yes, including products we did not originally build. We start by understanding the existing architecture before adding to it.'],
      ['Will I own the software developed for my business?', 'Yes. You own the code, the repository and the documentation that comes with it.'],
    ]],
  ],
}

export const roles = [
  {
    slug: 'blockchain-engineer',
    team: 'Engineering',
    focus: 'Web3 & smart contracts',
    title: 'Blockchain Engineer',
    text: 'Build smart contracts and wallet-connected experiences that are clear and reliable for the people using them.',
    about: "You'll work on contracts and the interfaces around them, for client projects and for Ryvont's own products. The work is as much about making on-chain actions understandable as it is about writing the contract.",
    doing: [
      'Write, test and review smart contracts with the paths that move value covered first.',
      'Build the interface around a contract so a person can see what they are signing.',
      'Work with security review and fix what it finds before release.',
    ],
    bring: [
      'Experience shipping Solidity contracts that other people have audited or reviewed.',
      'A working understanding of wallets, gas, and the ways a transaction can fail.',
      'The habit of writing tests for the expensive cases, not the easy ones.',
    ],
    nice: ['Experience with more than one chain.', 'Open-source contributions we can read.'],
  },
  {
    slug: 'frontend-engineer',
    team: 'Engineering',
    focus: 'React & TypeScript',
    title: 'Frontend Engineer',
    text: 'Turn complex product workflows into responsive, accessible interfaces that people can use with confidence.',
    about: "You'll build interfaces for client projects and Ryvont's own products. From the first prototype to release, you'll work with designers and engineers to make complex workflows easier to use.",
    doing: [
      'Build reusable React and TypeScript components for web applications.',
      'Work with designers and backend engineers to handle loading, empty and error states.',
      'Use testing and code review to improve accessibility, performance and reliability.',
    ],
    bring: [
      'Experience shipping and maintaining production web interfaces with React and TypeScript.',
      'A strong grasp of semantic HTML, responsive CSS and keyboard accessibility.',
      'Comfort integrating APIs, testing user interactions and explaining technical trade-offs.',
    ],
    nice: ['Experience with design systems.', 'An eye for performance on real devices.'],
  },
  {
    slug: 'product-designer',
    team: 'Design',
    focus: 'Research & interaction design',
    title: 'Product Designer',
    text: 'Work with product and engineering to make complicated software easier to understand and use.',
    about: "You'll shape how products behave, not only how they look: the flows, the states and the words that carry them.",
    doing: [
      'Turn messy problems into flows, prototypes and screens the team can build.',
      'Run light research and use what it tells you, including when it is inconvenient.',
      'Work inside the design system and help it grow.',
    ],
    bring: [
      'A portfolio of product work where you can explain the decisions.',
      'Comfort designing states, edge cases and the unglamorous screens.',
      'The ability to work closely with engineers throughout, not at a handoff.',
    ],
    nice: ['Experience in a regulated or data-heavy domain.', 'Writing skills for interface copy.'],
  },
  {
    slug: 'quality-engineer',
    team: 'Delivery',
    focus: 'Product quality & testing',
    title: 'Quality Engineer',
    text: 'Help teams find problems early and release software with a clear understanding of what was tested.',
    about: "You'll work alongside engineers rather than after them, building the checks that let a team release without holding its breath.",
    doing: [
      'Build and maintain automated tests that run on every change.',
      'Define what "ready to release" means for each product, and make it visible.',
      'Investigate failures and turn them into tests that stop the next one.',
    ],
    bring: [
      'Experience with automated testing for web or mobile products.',
      'A clear way of describing risk and what was and was not covered.',
      'Comfort working inside a delivery team rather than as a gate at the end.',
    ],
    nice: ['Performance or security testing experience.', 'CI pipeline experience.'],
  },
]
