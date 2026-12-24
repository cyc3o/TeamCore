const a = (f) => `/assets/home/${f}`
export { a }

// Titles become addresses: 'Blockchain & Web3 Development' -> 'blockchain-web3-development'.
export const slug = (s) => s.toLowerCase().replace(/&/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')

export const nav = [['About Us', false, '/about'], ['Products', false, '/products'], ['Services', true, '/services'], ['Technologies', true, '/technologies'], ['Industries', true, '/industries'], ['Downloads', false, '/downloads'], ['Blog', false, '/blog']]

export const services = [
  ['orbit', 'AI-Powered Software Solutions', 'Intelligent products and automations that turn your data into faster decisions and a measurable competitive advantage.'],
  ['panels', 'Custom Software Development', 'Purpose-built software engineered around your unique workflows, users, and long-term business goals.'],
  ['hex', 'Blockchain & Web3 Development', 'We create decentralized applications, smart contracts, wallet integrations, and blockchain infrastructure with security and real-world usability in mind.', 'Explore Service'],
  ['window', 'Web Application Development', 'Fast, resilient web applications built with modern technology and clean, scalable architecture.'],
  ['diamond', 'Hire Software Developers', 'Add vetted engineers to your team quickly, with flexible engagement models and hands-on technical leadership.'],
  ['phone', 'Mobile App Development', 'Native-quality mobile products designed for the moments that matter most to your customers.'],
]

// slug names the cover (soft-*.webp) and the recording (demo-*.mp4); line is its short promise, ratio the recording's shape
export const work = [
  { slug: 'docqora', thought: 'What If A Word File Opened Without The Wait? Docqora Is Out, And You Can Use It Today.', status: 'Released', title: 'Docqora', line: 'Word Files, Without The Wait.', ratio: '1360/850', repo: 'Docqora', text: 'A Fast Native Word Processor. Opens Word Files, Writes Equations, Tracks Changes And Exports Clean PDF.' },
  { slug: 'mirrorforge', thought: 'What If You Could See How Any App Works, Then Build Your Own? MirrorForge Is Ready To Try.', status: 'Released', title: 'MirrorForge', line: 'Study Any Software, Then Forge Your Own.', ratio: '1920/1080', repo: 'MirrorForge', text: 'Shows How Websites, Apps And Games Work, Then Builds Your Own Version With AI.' },
  { slug: 'qmetiooma', thought: 'What If A Browser Kept You Private From The Start? Q-metiooma Is Open, And Ready Today.', status: 'Released', title: 'Q-metiooma Browser', line: 'Browse Fast. Stay Private.', ratio: '1320/852', repo: 'Q-metiooma-Browser', text: 'A Fast, Private Desktop Web Browser With Tor Windows, For Windows, macOS And Linux.' },
  { slug: 'studioultra', thought: 'What If A Pro Video Editor Was Built In Rust? Studio Ultra Is In Alpha, Still Taking Shape.', status: 'Alpha', title: 'Studio Ultra', line: 'Pro Video Editing, Built In Rust.', ratio: '848/448', repo: 'StudioUltra', text: 'A Professional Video Editor Written In Rust, With Its Own H.264, HEVC, ProRes And AAC Codecs.' },
  { slug: 'texelvane', thought: 'What If Painting 3D Textures Cost Nothing? Texelvane Is Free, Open Source And Ready Today.', status: 'Released', title: 'Texelvane', line: 'Paint 3D Textures, For Free.', ratio: '960/480', repo: 'Texelvane', text: 'Free, Open-Source 3D Texture Painting With GPU Path Tracing And Game-Ready PBR Export.' },
]

export const why = [
  ['why-1.webp', 'Senior By Default', 'No handoffs to junior teams. You work directly with experienced strategists, designers, and engineers.'],
  ['why-2.webp', 'Built For Momentum', 'Tight feedback loops, clear priorities and working software early.'],
  ['why-3.webp', 'Business-Minded', 'We tie every technical decision to the outcome it should move.'],
  ['why-4.webp', 'Partners, Not Vendors', 'We share the goal, speak up early and stay after launch.'],
]

// [name, group, what it is]. Kept in group order so each group sits together in the honeycomb.
export const toolkitGroups = ['Frontend', 'Backend', 'AI & Tools', 'Web3']
export const toolkit = [
  ['React', 'Frontend', 'Interfaces built from small, reusable components.'],
  ['Next.js', 'Frontend', 'React with server rendering, for pages that load fast and rank well.'],
  ['TypeScript', 'Frontend', 'JavaScript with types, so mistakes surface before release.'],
  ['Angular', 'Frontend', 'A complete framework for large, structured web apps.'],
  ['Node.js', 'Backend', 'JavaScript on the server, for APIs and real-time features.'],
  ['Python', 'Backend', 'A clear language for services, automation and data work.'],
  ['Laravel', 'Backend', 'A PHP framework with auth, queues and mail ready to use.'],
  ['PostgreSQL', 'Backend', 'A relational database that keeps critical data consistent.'],
  ['MongoDB', 'Backend', 'A document database for data that changes shape.'],
  ['PyTorch', 'AI & Tools', 'A framework for training and running machine learning models.'],
  ['Docker', 'AI & Tools', 'Packages an app so it runs the same on every machine.'],
  ['Figma', 'AI & Tools', 'Shared design files, from first wireframe to final screen.'],
  ['Ethereum', 'Web3', 'The network most smart contracts and tokens run on.'],
  ['Bitcoin', 'Web3', 'The original network for sending value without a bank.'],
  ['Polygon', 'Web3', 'Ethereum-compatible, with quicker and cheaper transactions.'],
  ['Avalanche', 'Web3', 'A smart contract platform with fast confirmation.'],
  ['Polkadot', 'Web3', 'Connects separate blockchains so they can work together.'],
  ['Chainlink', 'Web3', 'Brings real-world data into smart contracts.'],
  ['IPFS', 'Web3', 'Stores files across a network, found by their content.'],
  ['Filecoin', 'Web3', 'A marketplace for decentralised file storage.'],
  ['Web3.js', 'Web3', 'Connects a web app to an Ethereum wallet and contracts.'],
]

// Figures as designed. Confirm each one is true before the site goes live.
export const stats = [[200, 'Successful Projects'], [130, 'Software Developers'], [9, 'Years of Expertise']]

export const steps = [
  ['Prototyping', "We assist our clients and their users in visualizing the aesthetics and interactions of the final product before it's built, utilizing design and prototyping tools."],
  ['Agile Development', 'We combine agile development methods with traditional approaches to guarantee a reliable delivery schedule and high-quality end product.'],
  ['Software Specifications', 'We create software specifications (design documents) to ensure that customers receive exactly what they expect and have agreed upon regarding functionality, user interface (UI) design, and user experience (UX).'],
]

export const industries = [
  ['Healthcare', 'HIPAA-compliant artificial intelligence (AI) for clinical operations, patient interaction, and medical documentation management. Designed for environments where regulatory compliance is paramount.'],
  ['Education', 'Learning platforms and tools that are clear for students and simple for staff to run.'],
  ['Retail', 'Commerce, inventory and customer experiences that hold up at peak demand.'],
  ['Real Estate', 'Listing, deal and property operations brought into one reliable workflow.'],
]

export const faqs = [
  ['What types of companies do you work with?', 'We partner with ambitious startups, scale-ups, and enterprise teams across fintech, healthcare, SaaS, commerce, and emerging technology. The common thread is a meaningful problem and a commitment to quality.', ['Fintech', 'Healthcare', 'SaaS', 'Commerce'], 'fa-grid'],
  ['How much does a typical project cost?', 'It depends on scope. After a short discovery conversation we give you an estimate with clear assumptions.', ['Short call', 'Assumptions', 'Estimate'], 'fa-steps'],
  ['How long does it take to build a product?', 'A focused first release usually takes a few months. We agree on milestones before work starts.', ['Milestones', 'Build', 'First release'], 'fa-rail'],
  ['Can you work with our existing team?', 'Yes. We can own a workstream or add engineers to your team.', ['Own a workstream', 'Add engineers'], 'fa-split'],
  ['What happens after launch?', 'We can stay on for fixes, monitoring and new features.', ['Fixes', 'Monitoring', 'New features'], 'fa-stack'],
]

export const web3 = ['Web3 Product Development', 'Smart Contract Engineering', 'Wallet & Protocol Integration', 'Security-Focused Delivery']

// Ryvont's own promises, taken from what the site already says. Swap in customer reviews only when they are real and permitted.
export const promises = [
  ['You work directly with experienced strategists, designers and engineers. No handoffs to junior teams.', 'Senior people only', 'Our team'],
  ['We agree on milestones before work starts, and you see working software early.', 'Progress you can see', 'How we build'],
  ['After a short discovery conversation, you get an estimate with clear assumptions.', 'Clear estimates', 'Pricing'],
  ['We tie every technical decision to the outcome it should move for your business.', 'Outcomes first', 'How we decide'],
  ['Launch is not goodbye. We can stay on for fixes, monitoring and new features.', 'Here after launch', 'Support'],
]

export const footer = {
  'Why Ryvont': ['About Us', 'Services', 'Technologies', 'Case Studies', 'Downloads', 'Industries', 'Insights', 'FAQ', 'Career'],
  Solutions: ['AI Product Development', 'Digital Product Engineering', 'Web Application Development', 'Platform Modernization', 'Dedicated Product Teams'],
}
