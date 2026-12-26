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
    ['We Think Beyond the Brief', 'We look deeper than the initial requirements to understand your goals, identify opportunities and recommend solutions that make sense.'],
    ['We Take Ownership', 'From planning to delivery, we approach every project with accountability, attention to detail and a commitment to quality.'],
    ['We Believe in Collaboration', 'The best outcomes happen when people work together. We keep communication open and involve our partners throughout the journey.'],
    ["We Build for What's Next", 'We create solutions with scalability, adaptability and long-term value in mind, so your technology can grow alongside your business.'],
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
  ['Business-First Thinking', 'We start with your objectives and challenges to build solutions that serve a real purpose.'],
  ['Collaborative Approach', 'We keep you involved throughout the journey, making decisions together and maintaining clear communication.'],
  ['Built for the Long Run', 'We consider scalability, maintainability and future opportunities from the beginning.'],
  ['Quality at Every Step', 'We focus on thoughtful execution, reliable engineering and the details that make a difference.'],
]

// One entry per service. The slug is the address: /services/<slug>.
export const serviceDetails = {
  'custom-software-development': {
    name: 'Custom Software Development',
    title: 'Software Built Around the Way Your Business Works.',
    lead: "Your business shouldn't have to adapt to the limits of generic software. We build custom solutions shaped around your workflows, challenges and ambitions.",
    intro: {
      eyebrow: 'CUSTOM SOFTWARE SOLUTIONS',
      scene: 'fit',
      point: "That's where custom software makes a difference.",
      title: 'Your Business Is Unique. Your Software Should Be Too.',
      body: [
        "Every business has its own processes, priorities and challenges. Off-the-shelf tools don't always provide the flexibility or functionality needed to support them.",
        'We work closely with you to understand how the work really happens, then build software that fits it. From streamlining internal operations to building complex digital platforms, we focus on software that delivers practical value today and supports what comes next.',
      ],
    },
    // Headings for the two lists below, what we would build it with ({} marks a technology), and the closing: title, text, button.
    capsHead: ['WHAT WE BUILD', 'From First Version to Full Platform.'],
    gainsHead: ['WHY CUSTOM', 'What You Get When It Is Made to Fit.'],
    tools: 'We would build the screens in {React} and {TypeScript}, put {Node.js} or {.NET} behind them, keep the records in {PostgreSQL} and ship it all in {Docker} containers.',
    close: ['Show Us How the Work Really Happens.', "Tell us where generic tools get in your way. We'll explore what software shaped around your process could look like.", 'Discuss your software'],
    capabilities: [
      ['Enterprise Software Development', 'Build tailored enterprise systems that simplify complex operations, connect business processes and support organisational growth.', 'systems'],
      ['SaaS Product Development', 'Develop subscription software designed around your product vision, users and business model.', 'plans'],
      ['MVP Development', 'Bring your core product idea to life with a focused first version that validates assumptions and gathers real feedback.', 'slice'],
      ['API Development & Integration', 'Connect applications, services and business systems to create smoother, more connected workflows.', 'connect'],
      ['Software Modernisation', 'Improve existing applications with updated technology, better performance and architecture designed for future needs.', 'renew'],
      ['Custom Web Applications', 'Create platforms, portals, dashboards and business tools built to your specific requirements.', 'dashboard'],
    ],
    advantages: [
      ['Fits Your Workflow', 'Built around the way your business operates, instead of changing your processes to fit generic tools.', 'piece'],
      ['Grows with Your Business', 'Flexible solutions that evolve as your requirements, customers and operations expand.', 'rise'],
      ['Connects Your Systems', 'Brings your tools and platforms together to reduce disconnected workflows.', 'plug'],
      ['Gives You More Control', 'Greater flexibility over functionality, integrations and the direction of your product.', 'sliders'],
    ],
  },
  'ai-powered-software-solutions': {
    name: 'AI-Powered Software Solutions',
    title: 'Intelligence That Earns Its Place in the Product.',
    lead: 'Intelligent products and automations that turn your data into faster decisions and a measurable advantage.',
    intro: {
      eyebrow: 'AI THAT DOES REAL WORK',
      scene: 'decision',
      point: 'Start small, measure it, then widen it.',
      title: 'Start With the Decision, Not the Model.',
      body: [
        'The useful question is never which model to use. It is which decision takes too long today, and what would change if it took minutes instead.',
        'We work backwards from that: the workflow, the data you already hold, the people who act on the answer. Then we build the smallest system that moves it, and keep a person in the loop wherever the cost of being wrong is high.',
      ],
    },
    capsHead: ['WHERE AI HELPS', 'Put Intelligence Next to the Work.'],
    gainsHead: ['WHY IT HOLDS UP', 'Trust It Because You Can Check It.'],
    tools: 'We would reach a hosted model through {OpenAI APIs}, or run an open one with {PyTorch}. {Python} carries the pipelines, and {PostgreSQL} holds the data underneath.',
    close: ['Which Decision Takes Too Long Today?', "Tell us about it, and about the data you already hold. We'll look for the smallest system that moves it.", 'Discuss your workflow'],
    capabilities: [
      ['Workflow Automation', 'Take the repeated, rule-shaped work off people and leave them the judgement calls.', 'automate'],
      ['Document and Data Extraction', 'Turn contracts, invoices and records into structured data your systems can use.', 'extract'],
      ['Assistants and Copilots', 'Put retrieval and reasoning next to the work, grounded in your own content.', 'assistant'],
      ['Forecasting and Scoring', 'Rank, predict and prioritise so attention lands where it pays off.', 'rank'],
      ['Model Integration', 'Connect hosted or open models to your product with evaluation and cost control in place.', 'model'],
      ['Evaluation and Guardrails', 'Measure quality before release and keep measuring it after.', 'guardrails'],
    ],
    advantages: [
      ['Grounded in Your Data', 'Answers come from your own content, with the source attached.', 'sources'],
      ['A Person Stays in Charge', 'Automation proposes; your team decides where it matters.', 'person'],
      ['Measured, Not Assumed', 'We agree what good looks like and test against it.', 'ruler'],
      ['Costs You Can Predict', 'We size the model to the task and watch what each call costs.', 'coins'],
    ],
  },
  'blockchain-web3-development': {
    name: 'Blockchain & Web3 Development',
    title: 'Decentralised Products Built for Real Use.',
    lead: 'Smart contracts, decentralised applications, wallet integrations and blockchain infrastructure, built with security and real-world usability in mind.',
    intro: {
      eyebrow: 'WEB3 & BLOCKCHAIN',
      scene: 'sign',
      point: 'Safe contracts, and screens that explain themselves.',
      title: 'Build the Next Generation of Digital Products.',
      body: [
        'Web3 products live or die on two things: whether the contract is safe, and whether an ordinary person can use the thing without fear.',
        'We build for both. Contracts are written to be read, tested and reviewed. The interface around them explains what is about to happen before a signature is asked for.',
      ],
    },
    capsHead: ['WHAT WE BUILD', 'From the Contract to the Signature.'],
    gainsHead: ['WHY IT IS SAFER', 'Safe to Sign. Simple to Use.'],
    tools: 'We would write the contracts in {Solidity} for {Ethereum}, or for {Polygon} where low fees matter. {Web3.js} speaks to the wallet, {Chainlink} brings outside data in and {IPFS} stores the files.',
    close: ['What Should Your Contract Do?', "Tell us what people will sign and what it should do for them. We'll explore the contract, the network and the screens around it.", 'Discuss your Web3 product'],
    capabilities: [
      ['Smart Contract Engineering', 'Contracts written for review, with tests that cover the paths that cost money.', 'contract'],
      ['Decentralised Applications', 'Interfaces that make on-chain actions legible to people who are not developers.', 'onchain'],
      ['Wallet & Protocol Integration', 'Connect wallets, chains and protocols without surprising the person signing.', 'wallet'],
      ['Token and Payment Flows', 'Design issuance, transfers and fee handling around what the product actually needs.', 'payments'],
      ['Infrastructure & Indexing', 'Nodes, indexers and storage that keep the product responsive.', 'servers'],
      ['Security-Focused Delivery', 'Threat modelling, internal review and an audit trail before anything goes live.', 'shield'],
    ],
    advantages: [
      ['Security from the First Commit', 'Not a final review. It shapes the design.', 'shield'],
      ['Readable On-Chain Logic', 'Contracts your own team and an auditor can follow.', 'glasses'],
      ['Usable by Normal People', 'Clear state, clear costs, clear consequences.', 'tap'],
      ['Chain-Aware Choices', 'We pick the network for the product, not for the headline.', 'compass'],
    ],
  },
  'web-application-development': {
    name: 'Web Application Development',
    title: 'Fast, Resilient Web Applications.',
    lead: 'Web applications built with modern technology and clean, scalable architecture.',
    intro: {
      eyebrow: 'WEB APPLICATIONS',
      scene: 'uptime',
      point: 'Quick on day one. Still sensible a year later.',
      title: 'Speed Is a Feature. So Is Staying Up.',
      body: [
        'A web application is judged in the first second and then every day after. We build for both: a first paint that arrives quickly, and an architecture that still makes sense a year in.',
        'That means server rendering where it helps, careful state, real error and empty states, and a deployment path that lets you ship on a Tuesday without holding your breath.',
      ],
    },
    capsHead: ['WHAT GOES INTO IT', 'Everything Behind a Page That Holds.'],
    gainsHead: ['WHY IT LASTS', 'Fast Today. Easy to Change Tomorrow.'],
    tools: 'We would build the screens in {React} with {TypeScript}, render them on the server with {Next.js}, cache with {Redis} and let {CI/CD} carry every release.',
    close: ['What Should Open in the First Second?', "Tell us who will use it and what they need to get done. We'll explore how to make it quick and how to keep it up.", 'Discuss your web app'],
    capabilities: [
      ['Product Web Apps', 'Dashboards, portals and tools that people use all day.', 'dashboard'],
      ['Design Systems', 'A shared component library so screens stay consistent as the product grows.', 'kit'],
      ['Performance Engineering', 'Budgets, measurement and the work that keeps pages quick on real devices.', 'speed'],
      ['Accessibility', 'Keyboard paths, semantics and contrast handled as part of the build.', 'focus'],
      ['API and Data Layers', 'Caching, pagination and error handling that hold up under load.', 'servers'],
      ['Testing and Release', 'Automated checks and a pipeline that makes releases ordinary.', 'pipeline'],
    ],
    advantages: [
      ['Quick on Real Networks', 'Measured on the devices your users actually hold.', 'gauge'],
      ['Built to Be Changed', 'Clear boundaries, so the next feature is not a rebuild.', 'stack'],
      ['Reliable Under Load', 'Caching and limits planned before the traffic arrives.', 'pulse'],
      ['Consistent Interface', 'One system behind every screen.', 'layout'],
    ],
  },
  'hire-software-developers': {
    name: 'Hire Software Developers',
    title: 'Add Senior Engineers to Your Team.',
    lead: 'Vetted engineers who join your team quickly, with flexible engagement models and hands-on technical leadership.',
    intro: {
      eyebrow: 'DEDICATED TEAMS',
      scene: 'context',
      point: 'That understanding is what we bring to your team.',
      title: 'People Who Carry Context, Not Just Tickets.',
      body: [
        'Adding people to a team is easy. Adding people who understand why the product is the way it is takes longer, and that is the part we take seriously.',
        'Our engineers join your rituals, your repository and your review process. They are senior enough to disagree with you, and to explain why.',
      ],
    },
    capsHead: ['WAYS TO WORK WITH US', 'Take One Engineer or a Whole Team.'],
    gainsHead: ['WHAT CHANGES', 'They Work the Way Your Team Works.'],
    tools: 'Your repository decides. We work in {React} and {Angular} at the front, in {Node.js}, {Java} and {Python} behind it, and with {AWS} and {Kubernetes} underneath.',
    close: ['Tell Us About the Gap in Your Team.', "What are you building, and where do you need more depth? We'll explore whether one engineer, a team or a short engagement fits best.", 'Discuss your team'],
    capabilities: [
      ['Dedicated Product Teams', 'A standing team with its own lead, working to your roadmap.', 'team'],
      ['Team Extension', 'Individual engineers inside your existing team and process.', 'extend'],
      ['Technical Leadership', 'Architecture, review and mentoring where you need the depth.', 'review'],
      ['Discovery and Shaping', 'Short engagements to turn a vague idea into a plan you can cost.', 'shape'],
      ['Handover and Documentation', 'We write down what we learned, so it stays with you.', 'handover'],
      ['Flexible Engagement', 'Scale the team with the work, not with the contract.', 'flex'],
    ],
    advantages: [
      ['Senior by Default', 'No handoff to a junior bench after the pitch.', 'medal'],
      ['In Your Process', 'Your repository, your standards, your review.', 'branch'],
      ['Clear Ownership', 'Someone is accountable for the outcome, not the hours.', 'key'],
      ['Easy to Scale Back', 'The team grows and shrinks with the roadmap.', 'shrink'],
    ],
  },
  'mobile-app-development': {
    name: 'Mobile App Development',
    title: 'Experiences That Move With Your Users.',
    lead: 'Native-quality mobile products designed for the moments that matter most to your customers.',
    intro: {
      eyebrow: 'MOBILE PRODUCTS',
      scene: 'interrupted',
      point: 'Good mobile software expects to be interrupted.',
      title: 'Built for a Phone in One Hand.',
      body: [
        'Mobile is not a smaller desktop. It is interrupted, offline sometimes, and held in one hand while something else is happening.',
        'We design for that: fast launches, work that survives a lost connection, and gestures that match the platform rather than fighting it.',
      ],
    },
    capsHead: ['WHAT WE BUILD', 'From First Screen to the App Stores.'],
    gainsHead: ['HOW IT FEELS', 'An App That Behaves Like One.'],
    tools: 'We would write iOS in {Swift} and Android in {Kotlin}. When one codebase is the better trade, it is {React Native} or {Flutter}, with {Firebase} as the hosted backend.',
    close: ['What Should Your App Do in One Hand?', "Tell us about the moment your customers reach for their phone. We'll explore the right way to build for it.", 'Discuss your app'],
    capabilities: [
      ['Native iOS and Android', 'Swift and Kotlin where the platform depth matters.', 'native'],
      ['Cross-Platform', 'React Native and Flutter when one codebase is the better trade.', 'onecode'],
      ['Offline and Sync', 'Work that keeps working when the signal does not.', 'offline'],
      ['Device Integration', 'Camera, location, notifications and biometrics done properly.', 'sensors'],
      ['Store Release', 'Review, staged rollout and the paperwork around it.', 'rollout'],
      ['Crash and Performance', 'Monitoring from the first release, not the first complaint.', 'pulse'],
    ],
    advantages: [
      ['Feels Native', 'Platform conventions respected, not approximated.', 'finger'],
      ['Launches Fast', 'Measured cold starts, not just warm ones.', 'bolt'],
      ['Survives Bad Networks', 'Queued work and honest state.', 'nowifi'],
      ['Ready for Review', 'Store requirements handled before submission.', 'seal'],
    ],
  },
}

// Each technology group becomes a card on /technologies and a page at /technologies/<slug>.
export const techGroups = [
  { slug: 'frontend', name: 'Frontend Development', title: 'Interfaces Built for People.', text: 'We use modern frontend technology to create responsive, accessible and engaging digital experiences.', items: ['React', 'Next.js', 'Vue.js', 'Angular', 'TypeScript'] },
  { slug: 'backend', name: 'Backend Development', title: 'Powering the Logic Behind Every Product.', text: 'Reliable application architecture, APIs and backend systems designed to handle complex business requirements.', items: ['Node.js', 'Python', 'PHP', 'Laravel', '.NET', 'Java'] },
  { slug: 'mobile', name: 'Mobile Development', title: 'Experiences That Move With Your Users.', text: 'High-quality mobile applications with smooth performance and consistent experiences across devices.', items: ['React Native', 'Flutter', 'Swift', 'Kotlin'] },
  { slug: 'ai', name: 'AI & Machine Learning', title: 'Make Your Software More Intelligent.', text: 'Intelligent capabilities that help businesses automate processes, understand data and create smarter products.', items: ['Python', 'TensorFlow', 'PyTorch', 'OpenAI APIs'] },
  { slug: 'data', name: 'Database & Storage', title: 'A Strong Foundation for Your Data.', text: 'Organise, manage and access business data through reliable database and storage technology.', items: ['PostgreSQL', 'MySQL', 'MongoDB', 'Redis', 'Firebase'] },
  { slug: 'web3', name: 'Blockchain & Web3', title: 'Decentralised Products Built for Real Use.', text: 'Secure smart contracts, decentralised applications, wallet experiences and protocol integrations.', items: ['Ethereum', 'Solidity', 'Polygon', 'Web3.js', 'Chainlink', 'IPFS'] },
  { slug: 'cloud', name: 'Cloud & DevOps', title: 'Infrastructure Ready to Scale.', text: 'Build, deploy and manage applications with modern cloud infrastructure and development operations.', items: ['Google Cloud', 'Docker', 'Kubernetes', 'CI/CD'] },
]

export const techApproach = [
  ['Purpose-Driven Selection', 'Every technology decision starts with what your business needs to achieve.'],
  ['Scalable Architecture', 'We build with flexibility in mind, so your product can evolve as the business grows.'],
  ['Modern Engineering Practices', 'Established practices that support performance, maintainability and reliability.'],
  ['Connected Ecosystems', 'We bring technologies together to create cohesive products and seamless experiences.'],
]

// Industry pages: /industries/<slug>.
export const industryDetails = {
  healthcare: {
    buildTitle: 'Tools That Meet Around One Patient.',
    buildText: 'From the first appointment to the record behind it, for patients and the people who care for them.',
    buildMark: 'PATIENT AND CLINIC',
    uses: [['custom-software-development', 'custom software'], ['mobile-app-development', 'mobile apps'], ['ai-powered-software-solutions', 'AI']],
    outcomeTitle: 'What Changes for Patients and Staff.',
    outcomeMark: 'AFTER THE SWITCH',
    ctaTitle: 'Ready to Build a Healthier Digital Experience?',
    ctaText: 'Tell us which part of care is hardest to reach today: for a patient, or for the team looking after them.',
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
      ['Digital Health Platforms', 'Applications built around clinical workflows and the people running them.'],
      ['Patient Experience', 'Interfaces that explain, reassure and ask for the right thing at the right time.'],
      ['Health Data & Analytics', 'Make clinical and operational information easier to understand and act on.'],
      ['System Integration', 'Connect records, devices and third-party services into one working picture.'],
      ['Secure Health Applications', 'Access, data handling and auditability designed in from the start.'],
      ['Operational Tools', 'Scheduling, documentation and the daily work behind the care.'],
    ],
    outcomes: [
      ['More Connected Care', 'Bring people, processes and information together across the care journey.'],
      ['Clearer Experiences', 'Reduce friction for patients, practitioners and operational teams.'],
      ['Useful Data', 'Information that supports a decision rather than filling a report.'],
      ['Ready to Evolve', 'A foundation that adapts as services, teams and needs change.'],
    ],
    care: {
      eyebrow: 'PRIVACY COMES FIRST',
      title: 'Trust Is Part of the Product.',
      text: 'Security, accessibility and interoperability are not final checks. They shape how we plan, design and engineer healthcare software from the beginning.',
      points: [
        'Privacy and Security Built Into Product Decisions',
        'Accessible Experiences for Diverse Patient Populations',
        'Interoperability With Existing Healthcare Ecosystems',
        'Reliable Performance for Business-Critical Workflows',
      ],
    },
  },
  education: {
    buildTitle: 'Everything Between Enrolment and Results.',
    buildText: 'For the learner who wants to get on with it, and the staff who keep it running.',
    buildMark: 'LEARNER AND STAFF',
    uses: [['web-application-development', 'web applications'], ['mobile-app-development', 'mobile apps'], ['ai-powered-software-solutions', 'AI']],
    outcomeTitle: 'What Gets Easier in the Classroom.',
    outcomeMark: 'A LIGHTER SCHOOL DAY',
    ctaTitle: 'Ready to Build a Better Way to Learn?',
    ctaText: 'Tell us who is learning, on which devices, and what your staff still do by hand.',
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
      ['Learning Platforms', 'Courses, progress and assessment in one place.'],
      ['Student Experience', 'Clear paths through material on whatever device is at hand.'],
      ['Administration Tools', 'Enrolment, scheduling and reporting without the spreadsheet sprawl.'],
      ['Content Pipelines', 'Authoring and publishing that staff can run themselves.'],
      ['Integrations', 'Connect the systems a school or provider already depends on.'],
      ['Analytics', 'See where learners get stuck, early enough to help.'],
    ],
    outcomes: [
      ['Less Friction for Learners', 'Fewer steps between arriving and learning.'],
      ['Lighter Load for Staff', 'Routine administration handled by the software.'],
      ['Evidence of Progress', 'Reporting that reflects what really happened.'],
      ['Room to Grow', 'New cohorts and courses without a rebuild.'],
    ],
    care: {
      eyebrow: 'NO ONE LEFT OUT',
      title: 'Built for Everyone in the Room.',
      text: 'Accessibility, performance on older devices and clear data handling shape the work from the beginning.',
      points: [
        'Accessible to Learners With Different Needs',
        'Quick on the Hardware Schools Really Have',
        'Clear Handling of Learner Data',
        'Reliable Through Enrolment Peaks',
      ],
    },
  },
  retail: {
    buildTitle: 'From the Shelf to the Checkout.',
    buildText: 'One set of data behind the shop floor, the website and the support desk.',
    buildMark: 'SHOP AND STOCK',
    uses: [['web-application-development', 'web applications'], ['custom-software-development', 'custom software'], ['mobile-app-development', 'mobile apps']],
    outcomeTitle: 'What Holds When Everyone Shops at Once.',
    outcomeMark: 'READY FOR THE RUSH',
    ctaTitle: 'Ready to Build for Your Busiest Day?',
    ctaText: 'Tell us what goes wrong first when the shop is full. That is a good place to begin.',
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
      ['Commerce Platforms', 'Storefronts and checkout built around the catalogue you really have.'],
      ['Inventory and Fulfilment', 'One honest picture of stock across channels.'],
      ['Point of Sale Integration', 'Shop and online working from the same data.'],
      ['Customer Experience', 'Accounts, orders and returns that answer the question before support does.'],
      ['Pricing and Promotions', 'Rules the commercial team can run without a release.'],
      ['Analytics', 'What sold, what did not, and what to do about it.'],
    ],
    outcomes: [
      ['Survives the Peak', 'Capacity planned for the busiest hour of the year.'],
      ['Stock You Can Trust', 'Fewer oversells, fewer apologies.'],
      ['Faster Checkout', 'Fewer steps between wanting it and buying it.'],
      ['Teams in Control', 'Merchandising changes without engineering.'],
    ],
    care: {
      eyebrow: 'CARE AT THE TILL',
      title: 'Payments Deserve Caution.',
      text: 'Payment handling, fraud and personal data shape the architecture rather than arriving as a late requirement.',
      points: [
        'Payment Flows Handled by the Provider, Not by Us',
        'Personal Data Kept to What the Order Needs',
        'Load Tested Before the Season, Not During It',
        'Clear Audit of Every Price and Stock Change',
      ],
    },
  },
  'real-estate': {
    buildTitle: 'From First Viewing to Signed and Managed.',
    buildText: 'For everyone a property passes through: agent, buyer, lender and manager.',
    buildMark: 'LISTING TO KEYS',
    uses: [['web-application-development', 'web applications'], ['custom-software-development', 'custom software'], ['ai-powered-software-solutions', 'AI']],
    outcomeTitle: 'What Stops Falling Between the Gaps.',
    outcomeMark: 'DEALS THAT KEEP MOVING',
    ctaTitle: 'Ready to Build a Clearer Property Experience?',
    ctaText: 'Tell us where a deal usually waits, and who is waiting for whom. We will start from that gap.',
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
      ['Listing Platforms', 'Search, media and enquiry handling that respects the inventory.'],
      ['Transaction Management', 'Every step of a deal, with its documents attached.'],
      ['Property Operations', 'Maintenance, tenancy and the daily running of a portfolio.'],
      ['Document Workflows', 'Collection, review and signature without the email chain.'],
      ['Portal Integrations', 'Syndication to the channels that bring the enquiries.'],
      ['Reporting', 'Portfolio performance the owner can read.'],
    ],
    outcomes: [
      ['Fewer Stalled Deals', 'The next action is always visible.'],
      ['One Source of Truth', 'Documents and status in the same place.'],
      ['Less Manual Chasing', 'Reminders the software sends, not a person.'],
      ['Clearer Reporting', 'Numbers that match the records behind them.'],
    ],
    care: {
      eyebrow: 'A TRAIL THAT LASTS',
      title: 'Records That Stand Up Later.',
      text: 'Property decisions get revisited months later, so the trail behind them has to survive.',
      points: [
        'Every Status Change Recorded With Who and When',
        'Documents Stored Against the Deal, Not a Mailbox',
        'Access Scoped to the People on the Transaction',
        'Exports That Work Without the Application',
      ],
    },
  },
}

export const industryApproach = [
  ['Understand the Context', 'We learn the workflows, regulations and people that shape your industry.'],
  ['Design for Real Work', 'We build around the decisions and tasks users face every day.'],
  ['Engineer for Change', 'We create adaptable foundations that can evolve with your market.'],
]

export const blogCategories = ['All Articles', 'Product Engineering', 'Artificial Intelligence', 'Strategy', 'User Experience', 'Engineering', 'Collaboration']

export const articles = [
  {
    slug: 'mvp-to-scalable-product',
    photo: 'post-mvp',
    pointsTitle: 'Decisions That Preserve Momentum',
    final: ['Leave the Right Doors Open.', 'You do not need to predict the final shape of the product. You need a clear view of the next meaningful stage and a foundation that can adapt when new evidence arrives.'],
    category: 'Product Engineering',
    read: '8 min read',
    cover: 'post-1.webp',
    title: 'From MVP to Scalable Product: The Decisions That Matter',
    lead: 'Scaling is less about predicting every future requirement and more about creating a foundation that leaves the right options open.',
    quote: 'Build enough structure to support the next stage of learning without making the product too rigid to change.',
    body: [
      ['', 'An MVP is built to answer a focused question: does this solve a problem people care about? When the answer becomes yes, the next challenge arrives quickly. The product needs to support more users, more workflows and higher expectations without losing the speed that made early progress possible.'],
      ['', 'This transition is where product and engineering decisions compound. Shortcuts that were sensible in validation can become sources of friction at scale. The goal is not to over-engineer the first release. It is to recognise which decisions are easy to reverse and which ones will shape the product for years.'],
      ['Scale the Learning Before the Technology', 'Teams often respond to early traction by immediately planning for scale. But the first priority should be scaling what the team knows. Which workflows drive repeat use? Where do users struggle? Which assumptions have evidence behind them, and which are still guesses?'],
      ['', 'A strong product roadmap connects those insights to technical investment. Capacity, reliability and architecture should grow in response to real patterns, not imagined complexity.'],
      ['Separate the Foundation from the Features', 'As a product expands, boundaries matter. Clear separation between core logic, integrations and data creates room for each part of the product to evolve. This does not require a complex distributed architecture. A well-structured application is often the most effective starting point.'],
      ['', "The best architecture is one the team can understand and operate confidently. It should match the product's actual needs, the capabilities of the people building it, and the pace at which the business needs to move."],
      ['Treat Reliability as a Product Experience', 'Users may never see monitoring dashboards or deployment pipelines, but they experience the outcome of those investments every day. A product that feels fast, available and trustworthy creates confidence. Reliability is not only an engineering metric; it is part of the brand promise.'],
      ['Build for the Team You Are Becoming', 'Product scale also means team scale. Conventions that lived in one person\u2019s head need to become shared practices. Clear documentation, consistent code review, thoughtful ownership and a visible decision history make it easier for new people to contribute without slowing everyone else down.'],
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
    photo: 'post-ai',
    category: 'Artificial Intelligence',
    read: '6 min read',
    cover: 'post-2.webp',
    title: 'Where AI Creates Real Value in a Digital Product',
    lead: 'The useful question is not which model to use. It is which decision currently takes too long.',
    quote: 'Automation earns its place when it removes a wait, not when it removes a person.',
    body: [
      ['', 'Most AI features that disappoint were added to a product because the technology was available, not because a specific piece of work was slow, repetitive or error-prone. Starting from the model is the wrong end of the problem.'],
      ['Start with the Wait', 'Find the point where someone is waiting: for a document to be read, a record to be matched, a draft to be written, a decision to be prioritised. That wait is measurable, and anything that shortens it is worth something to the business.'],
      ['Keep the Person in the Loop Where It Counts', 'The strongest pattern is still proposal and approval. The system does the gathering and the drafting; a person makes the call where being wrong is expensive. Users trust that arrangement, and it gives you a steady stream of corrections to learn from.'],
      ['Ground the Answer in Your Own Content', 'General knowledge is rarely the differentiator. What matters is your policies, your records, your history. Retrieval over your own content, with the source attached to the answer, turns a plausible response into a checkable one.'],
      ['Decide What Good Looks Like Before You Ship', 'Write down the cases the feature must get right, and measure against them before release and after. Without that, every change is a guess and every complaint is a surprise.'],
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
    photo: 'post-stack',
    category: 'Strategy',
    read: '7 min read',
    cover: 'post-3.webp',
    title: 'Choosing a Technology Stack for Long-Term Product Growth',
    lead: "The right stack is the one your team can operate confidently at the pace your business needs to move.",
    quote: 'Choose the boring option for the parts you cannot afford to rewrite.',
    body: [
      ['', 'Technology choices are easy to make for the wrong reasons: a conference talk, a benchmark, a preference carried over from a previous job. The cost of those reasons arrives later, usually when the person who made the choice has moved on.'],
      ['Match the Stack to the Team', "A technology the team already understands will almost always outperform a theoretically better one they are learning on a deadline. Capability is part of the architecture."],
      ['Separate the Reversible from the Permanent', 'A component library can be swapped in a quarter. A data model, an authentication approach or a hosting arrangement will outlive several of them. Spend the deliberation where reversal is expensive.'],
      ['Prefer the Well-Worn Path', 'For the foundations, popularity is a feature. It means documentation, hiring, security updates and an answer when something breaks at an inconvenient hour.'],
      ['Leave Room to Change Your Mind', 'Clear boundaries between parts of the system are what make a later change possible. The point is not to predict the future correctly; it is to keep the cost of being wrong low.'],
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
    photo: 'post-partner',
    category: 'Collaboration',
    read: '5 min read',
    cover: 'post-1.webp',
    title: 'What a Strong Product Partnership Looks Like in Practice',
    lead: 'Good partnerships are visible in the small habits, long before they show up in the results.',
    quote: 'The health of a partnership shows in how quickly bad news travels.',
    body: [
      ['', 'Every engagement starts with goodwill. What separates the ones that work is a set of unglamorous habits that hold up when something goes wrong.'],
      ['Bad News Arrives Early', 'A slipped estimate raised in week two is a planning problem. The same slip raised in week eight is a credibility problem. Partnerships that work make it safe to say so immediately.'],
      ['Decisions Have Owners', 'Open questions without a named owner quietly become delays. Each one should have a person and a date, visible to both sides.'],
      ['Working Software, Often', 'Status reports describe progress. Running software demonstrates it. Short cycles with something to look at keep the conversation grounded in what exists.'],
      ['The Handover is Planned, not Improvised', 'Documentation, access and context should be transferred throughout, so the end of an engagement is an event on a calendar rather than a scramble.'],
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
    photo: 'post-system',
    category: 'User Experience',
    read: '6 min read',
    cover: 'post-2.webp',
    title: 'Why Your Design System Should Be Treated Like a Product',
    lead: 'A design system without an owner, a roadmap and users is just a folder of components.',
    quote: 'If nobody is responsible for the design system, everybody quietly works around it.',
    body: [
      ['', 'Design systems fail in a predictable way. They launch with enthusiasm, drift as deadlines arrive, and end up as one of several competing sources of truth.'],
      ['It Has Users, So Talk to Them', 'The users are the designers and engineers building screens. If adopting a component is slower than writing one, they will write one, and they will be right to.'],
      ['It Needs an Owner and a Version', 'Someone has to decide what goes in, what breaks and when. Versioned releases and a changelog turn a shared folder into something a team can depend on.'],
      ['Document the Decision, not Just the Component', 'The valuable part is often why a pattern exists and when not to use it. That is what stops the system being re-litigated every quarter.'],
      ['Measure Adoption', 'Count where the system is used and where it is bypassed. The bypasses are the roadmap.'],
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
    photo: 'post-secure',
    category: 'Engineering',
    read: '6 min read',
    cover: 'post-3.webp',
    title: 'Building Secure Software Without Slowing Down Delivery',
    lead: 'Security that arrives at the end is expensive. Security built into the path of least resistance is nearly free.',
    quote: 'The secure way has to also be the easy way, or it will not be the way.',
    body: [
      ['', 'The usual complaint about security is that it slows delivery. Often what slows delivery is reviewing security late, when the findings require rework rather than a decision.'],
      ['Decide the Risks Once, Early', 'A short threat-modelling conversation at design time costs an hour and removes whole categories of late surprise.'],
      ['Automate the Checks That Never Need Judgement', 'Dependency scanning, secret detection and static analysis belong in the pipeline, where they fail fast and cost nothing to re-run.'],
      ['Make the Safe Path the Default', 'Templates, shared libraries and sensible defaults do more for security than any policy document. If the correct approach is also the quickest, it wins.'],
      ['Keep an Honest Record', 'Logging who did what, and being able to answer that question later, is the difference between an incident and a crisis.'],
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
    ['General Questions', [
      ['What does Ryvont do?', 'We help businesses turn ideas into reliable digital solutions. We work across custom software development, web and mobile applications, SaaS platforms and other technology shaped around what the business actually needs.'],
      ['What makes Ryvont different from other software companies?', 'You work directly with senior strategists, designers and engineers, and we tie every technical decision to the outcome it should move. We would rather tell you something is a bad idea early than build it quietly.'],
      ['Which industries do you work with?', 'Healthcare, education, retail, real estate, fintech, SaaS and emerging technology. The common thread is a meaningful problem and a commitment to quality rather than a particular sector.'],
      ['Where is Ryvont based, and who do you work with?', 'We work with businesses in the USA and beyond, from early-stage teams to established organisations modernising what they already run.'],
    ]],
    ['Services & Solutions', [
      ['What types of software do you develop?', 'Custom business software, web applications, mobile apps, SaaS platforms, AI-powered features and Web3 products, along with the integrations that connect them to what you already use.'],
      ['Can you help turn an idea into a fully developed product?', 'Yes. We can support the whole journey: shaping the idea, designing it, building the first release and continuing after launch.'],
      ['Can you improve or modernise an existing application?', 'Yes. We often start by reading what exists, agreeing what is worth keeping and improving it in stages rather than rewriting everything at once.'],
      ['Do you provide both design and development?', 'Yes. Design and engineering sit on the same team here, which is why screens tend to survive contact with the code.'],
    ]],
    ['Project & Collaboration', [
      ['How does your development process work?', 'Discovery and requirements, then strategy and architecture, then design and development in short cycles with working software you can see throughout.'],
      ['How long does it take to complete a project?', 'A focused first release usually takes a few months. We agree on milestones before work starts so the schedule is something you can hold us to.'],
      ['How much does it cost to develop custom software?', 'It depends on scope. After a short discovery conversation we give you an estimate with the assumptions written down, so you can see what would change it.'],
      ['How do we stay updated throughout the project?', 'Short, regular cycles with something running to look at, a shared view of what is in progress, and bad news raised the week it happens.'],
      ['Can we work with your team on a long-term basis?', 'Yes. Many partnerships continue past the first release as a standing team, with the size adjusted to the roadmap.'],
    ]],
    ['Support & Maintenance', [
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

// Why a well-chosen stack pays off; shown on every technology page.
export const techWhy = [
  ['Reusable Components', 'Create consistent experiences while making development and future updates more efficient.'],
  ['Flexible Architecture', 'Adapt your application to changing requirements and expanding product features.'],
  ['Interactive Experiences', 'Deliver responsive products that make complex work easier to do.'],
  ['Maintainable Codebase', 'Support long-term product development with organised, well-tested code.'],
]

// The rest of each technology page: /technologies/<slug>.
export const techPages = {
  frontend: {
    short: 'FRONTEND', title: 'Flexible Development. Exceptional User Experiences.', lead: 'The frontend is the part of your product people actually touch.',
    body: ['Reusable components and a flexible architecture make a strong foundation for modern web applications.', 'We use them to create responsive, maintainable and performance-focused products that feel effortless to use.'],
    build: [['Custom Web Interfaces', 'Tailored interfaces built around your workflows and user needs.'], ['Frontend Modernization', 'Improve existing applications with updated architecture and reusable components.'], ['Interactive User Interfaces', 'Responsive interfaces with dynamic components and smooth interactions.'], ['Performance Optimization', 'Improve responsiveness and loading through thoughtful implementation.'], ['API Integration', 'Connect your interface with backend services and third-party platforms.'], ['Design Systems', 'Shared components that keep every screen consistent as the product grows.']],
    questions: [['Which framework should we use?', 'It depends on your product and your team. React and Next.js suit most web products; Vue.js and Angular are strong choices when your team already works in them.'], ['Can you modernize an existing frontend?', 'Yes. We usually work screen by screen, so the product keeps running while it improves.'], ['Do you handle accessibility?', 'Yes. Keyboard paths, semantics and contrast are part of the build rather than a later fix.'], ['Can you work with our design team?', 'Yes. We can build from your designs, or provide design and development together.']],
  },
  backend: {
    short: 'BACKEND', title: 'Reliable Systems. Clear Business Logic.', lead: 'The backend is where your product keeps its promises.',
    body: ['Well-structured services and APIs make complex business rules easier to change and safer to run.', 'We build them to be readable, tested and observable, so problems surface early.'],
    build: [['API Development', 'Clear, documented interfaces for your web, mobile and partner products.'], ['System Modernization', 'Move older systems forward in stages, without stopping the business.'], ['Business Platforms', 'Internal systems shaped around the way your teams work.'], ['Performance Engineering', 'Find the slow paths, fix them and keep measuring.'], ['Third-Party Integration', 'Connect payments, identity and the services you already use.'], ['Background Processing', 'Queues and scheduled work that recover when something fails.']],
    questions: [['Which backend language is best?', 'The one your team can operate with confidence, provided it fits the workload. We help you weigh both.'], ['Do we need microservices?', 'Often not. A well-structured single application is usually the better starting point.'], ['Can you work with our existing database?', 'Yes. We start by understanding the current data and improve it in stages.'], ['How do you handle security?', 'Access, data handling and risk are considered from the first design conversation.']],
  },
  mobile: {
    short: 'MOBILE', title: 'Made for the Device. Built for the Moment.', lead: 'Mobile products are used in short, interrupted moments.',
    body: ['Native and cross-platform tools each have their place, and the right choice depends on the product.', 'We design for real devices, real networks and the way people actually hold a phone.'],
    build: [['Native Applications', 'Swift and Kotlin apps where platform depth matters.'], ['App Modernization', 'Bring older apps up to date with current platform standards.'], ['Cross-Platform Products', 'One codebase for iOS and Android with React Native or Flutter.'], ['Performance Optimization', 'Faster launches and smoother scrolling on everyday devices.'], ['Device Integration', 'Camera, location, notifications and biometrics.'], ['Offline Experiences', 'Work that continues when the connection does not.']],
    questions: [['Native or cross-platform?', 'Cross-platform suits most products. Native makes sense when you rely heavily on device features or platform-specific design.'], ['Do you handle store submission?', 'Yes. We prepare the listing, the review and a staged release.'], ['Can you take over an existing app?', 'Yes. We begin with a review of the code, the crashes and the release process.'], ['Can the app work offline?', 'Yes, when it is planned from the start. We design the sync behaviour with you.']],
  },
  ai: {
    short: 'AI', title: 'Useful Intelligence. Measured Results.', lead: 'AI earns its place when it improves a decision or removes a repeated task.',
    body: ['Modern models can read, classify, predict and summarise at a scale people cannot.', 'We ground them in your data, measure their quality and keep people in control where it matters.'],
    build: [['AI Assistants', 'Answers grounded in your own content, with sources attached.'], ['Workflow Automation', 'Take repeated steps off people and leave them the judgement.'], ['Document Understanding', 'Turn contracts, invoices and records into structured data.'], ['Prediction and Scoring', 'Rank and forecast so attention lands where it counts.'], ['Model Integration', 'Connect hosted or open models to your existing product.'], ['Quality Evaluation', 'Test the results before release and keep testing after.']],
    questions: [['Do we need our own model?', 'Rarely at the start. An existing model connected to your data usually answers the question first.'], ['Is our data safe?', 'We agree what leaves your systems, where it goes and how long it is kept before anything is built.'], ['How do you measure quality?', 'We define what a good answer looks like with you, then test against real examples.'], ['What does it cost to run?', 'It depends on volume and model size. We estimate it early and monitor it in use.']],
  },
  data: {
    short: 'DATA', title: 'Well-Organised Data. Better Decisions.', lead: 'Almost everything your product does depends on its data.',
    body: ['The right storage makes information quick to find and hard to lose.', 'We choose and design it around how your product reads, writes and grows.'],
    build: [['Data Modelling', 'Structures that reflect how your business really works.'], ['Database Migration', 'Move data safely, with checks and a way back.'], ['Reporting Views', 'Information shaped for the people who need to act on it.'], ['Query Optimization', 'Find the slow queries and make them quick.'], ['Data Integration', 'Bring separate sources into one dependable picture.'], ['Backup and Recovery', 'Restores that are tested, not only scheduled.']],
    questions: [['Relational or document database?', 'Relational is the safer default. A document database helps when the shape of the data varies widely.'], ['Can you migrate us without downtime?', 'Often, yes. We run old and new side by side where the system allows it.'], ['Can you speed up our current database?', 'Usually. Indexes, queries and caching solve many problems before a migration is needed.'], ['Do you set up backups?', 'Yes, and we rehearse restoring them.']],
  },
  web3: {
    short: 'WEB3', title: 'Secure Contracts. Understandable Products.', lead: 'A Web3 product has to be safe, and people have to be able to use it.',
    body: ['Smart contracts, wallets and protocols open new kinds of products when they are built with care.', 'We write contracts to be reviewed, and interfaces that explain what is about to happen.'],
    build: [['Decentralized Applications', 'Clear interfaces for on-chain products.'], ['Contract Upgrades', 'Plan and carry out changes to live protocols with care.'], ['Wallet Experiences', 'Connection and signing flows that people understand.'], ['Gas Optimization', 'Lower transaction costs without making contracts harder to read.'], ['Protocol Integration', 'Connect to the networks and data feeds your product needs.'], ['Smart Contracts', 'Solidity written for testing and independent review.']],
    questions: [['Which network should we build on?', 'It depends on your users, transaction costs and the protocols you need. We compare the options with you.'], ['Do you audit contracts?', 'We test and review our own work, and recommend an independent audit before value is at stake.'], ['Does our product need a blockchain?', 'Not always. If a database would serve you better, we will say so.'], ['Can you add Web3 to an existing product?', 'Yes. Wallet sign-in and token features can be added alongside what you have.']],
  },
  cloud: {
    short: 'CLOUD', title: 'Dependable Infrastructure. Confident Releases.', lead: 'Good infrastructure makes releasing software an ordinary event.',
    body: ['Containers, automation and monitoring give your team a repeatable path to production.', 'We set up what your product needs now and leave clear room for what comes next.'],
    build: [['Cloud Foundations', 'Environments defined in code and easy to reproduce.'], ['Cloud Migration', 'Move existing applications in planned, reversible steps.'], ['Monitoring', 'See what is happening before your customers tell you.'], ['Cost and Performance', 'Match resources to real demand.'], ['CI/CD Pipelines', 'Automated checks and releases for every change.'], ['Container Platforms', 'Docker and Kubernetes where the scale justifies them.']],
    questions: [['Do we need Kubernetes?', 'Only when the scale or number of services calls for it. Many products run well on something simpler.'], ['Can you reduce our cloud bill?', 'Often. We look at unused resources, sizing and storage first.'], ['Can you work in our own account?', 'Yes. The infrastructure and access stay with you.'], ['Can you automate our releases?', 'Yes. We build a pipeline that tests each change and releases it the same way every time.']],
  },
}

// Product pages. The facts come from each project's README; versions and files are in downloads.json.
export const productPages = {
  docqora: {
    title: 'A Word Processor That Keeps Up With You.', capsTitle: 'Everything You Need to Finish the Document.', usesTitle: 'Made for Documents That Matter.',
    lead: 'Docqora Opens Your Word Files, Lets You Write Without Waiting And Exports A Clean PDF.', body: 'It Is A Real Desktop Program Written In Rust, Not A Web Page In A Window.', note: 'No Account Is Needed, And Your Documents Stay On Your Computer.',
    caps: [['Write and Lay Out', 'Styles, Tables, Pictures, Charts, Footnotes, Columns And A Table Of Contents.'], ['Real Equations', 'Type An Equation The Way You Would Say It. It Stays Editable In The Word File.'], ['Review Together', 'Track Changes, Comment In The Margin And Compare Two Versions.'], ['Clean PDF Export', 'Turn A Finished Word File Into A PDF On Your Own Computer.']],
    uses: [['Reports and Theses', 'Long Documents With Equations, Notes And Contents.'], ['Contract Review', 'Follow Every Change And Accept Or Reject It.'], ['Many Languages', 'Built-In Fonts Cover Hindi, Thai, Japanese, Arabic And More.']],
  },
  mirrorforge: {
    title: 'See How Software Works. Then Build Your Own.', capsTitle: 'Everything You Need to Study and Build.', usesTitle: 'Designed for Curious Builders.',
    lead: 'MirrorForge Shows How Websites, Apps And Games Work, Then Builds Your Own Version With AI.', body: 'It Is A Desktop App Written In Rust, With 336 Tools For Inspection And Building.', note: 'Study Software You Own Or Have Permission To Inspect.',
    caps: [['Look Inside', 'Study Programs, Websites, Game Files, Archives And Databases.'], ['19 Starting Points', 'Build In Rust, Python, React, Next.js, Godot, Unity And More.'], ['Your Choice of AI', 'Works With Coding Agents You Already Use, Or An AI API Key.'], ['Many Languages', 'English Plus 16 Translations Of The Interface.']],
    uses: [['Learning', 'Understand How A Finished Product Is Put Together.'], ['Prototyping', 'Move From A Reference To A First Version Of Your Own.'], ['Technical Research', 'Inspect Formats And Structure In One Place.']],
  },
  qmetiooma: {
    title: 'A Browser That Minds Its Own Business.', capsTitle: 'Everything You Need to Browse Privately.', usesTitle: 'Designed for Private Browsing.',
    lead: 'Q-metiooma Is A Private Desktop Browser Built On Chromium.', body: 'Privacy Tools Are Part Of The Browser Itself, So There Is Nothing Extra To Install.', note: 'Open Source Under The MIT License, So Anyone Can Read How It Works.',
    caps: [['Tor Windows', 'Open A Window That Runs Through Tor, With A Kill Switch.'], ['Tracker Blocking', 'Ads And Trackers Are Blocked In The Network Layer.'], ['Ghost Tabs', 'Use A Separate Tab For Browsing You Do Not Want To Keep.'], ['Panic Mode', 'Clear The Screen Quickly When You Need To.']],
    uses: [['Everyday Browsing', 'Fewer Ads And Trackers Without Extra Setup.'], ['Sensitive Research', 'Use A Tor Window When The Topic Calls For It.'], ['Shared Computers', 'Leave Less Behind When You Finish.']],
  },
  studioultra: {
    title: 'Edit, Grade and Mix in One Native Editor.', capsTitle: 'Everything You Need to Finish the Cut.', usesTitle: 'Designed for Careful Editing.',
    lead: 'Studio Ultra Is A Professional Non-Linear Video Editor Written In Pure Rust.', body: 'It Works On Exact Integer Time And Runs Natively On Windows, macOS And Linux.', note: 'Studio Ultra Is In Alpha. Keep A Copy Of Important Projects.',
    caps: [['Timeline Editing', 'Familiar Panels And Workspaces, Built On Exact Integer Time.'], ['Color Grading', 'Grade Each Shot In A Dedicated Color Workspace.'], ['Audio Mixing', 'Mix Sound With Live Loudness Meters.'], ['Its Own Codecs', 'H.264, HEVC, ProRes And AAC Support Written For The Editor.']],
    uses: [['Documentaries', 'Titles, Captions, Music And Archive Footage On One Timeline.'], ['Short Films', 'Cut, Grade And Mix Without Changing Programs.'], ['Automation', 'Use The Separate Command-Line Tool For Repeated Work.']],
  },
  texelvane: {
    title: 'Paint Materials Straight Onto the Model.', capsTitle: 'Everything You Need to Texture a Model.', usesTitle: 'Designed for 3D Artists.',
    lead: 'Texelvane Is Free, Open-Source 3D Texture Painting Software.', body: 'Open A glTF, FBX, USD Or OBJ Mesh, Paint It And Export Textures For Your Engine Or Renderer.', note: 'It Runs On Your Own Computer And Is Open Source.',
    caps: [['Layers and Masks', 'Stack Materials And Paint Wear And Detail By Hand.'], ['Mesh Map Baking', 'Bake Ambient Occlusion And Curvature From The Model.'], ['GPU Path Tracing', 'See Materials Under Realistic Light As You Work.'], ['PBR Export', 'Export Game-Ready Texture Maps For Your Engine.']],
    uses: [['Game Art', 'Prepare Textures For Real-Time Engines.'], ['Product Models', 'Give A 3D Model Believable Materials.'], ['Technical Art', 'Use The Command Line For Repeated Work.']],
  },
}
