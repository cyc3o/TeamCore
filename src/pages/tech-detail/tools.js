import { toolkit } from '../../data.js'
import { tech } from '../../techs.js'

// What is true of one technology alone, by the address of its group.
// name: [what it is (home page's words where it has them), when it suits, which topics of its group's page it serves,
// a product it could be part of, from what people see to what it runs on]
const pages = {
  frontend: {
    React: [, 'A good fit when screens share many parts and change often.', [2, 5, 0], ['React', 'Node.js', 'PostgreSQL', 'AWS']],
    'Next.js': [, 'A good fit when pages must be found in search and open quickly.', [3, 0, 4], ['Next.js', 'Node.js', 'PostgreSQL', 'Docker']],
    'Vue.js': ['A framework that can take over a page one part at a time.', 'A good fit when an existing site is being renewed step by step.', [1, 2, 0], ['Vue.js', 'Laravel', 'MySQL', 'Docker']],
    Angular: [, 'A good fit when a large team needs one agreed way to work.', [0, 5, 4], ['Angular', '.NET', 'PostgreSQL', 'Kubernetes']],
    TypeScript: [, 'A good fit when several people change the same code for years.', [5, 4, 1], ['TypeScript', 'Node.js', 'MongoDB', 'Google Cloud']],
  },
  backend: {
    'Node.js': [, 'A good fit when many small requests arrive at the same time.', [0, 4, 5], ['React', 'Node.js', 'MongoDB', 'Docker']],
    Python: [, 'A good fit when a product and its data work share one language.', [5, 4, 0], ['Vue.js', 'Python', 'PostgreSQL', 'Google Cloud']],
    PHP: ['A server language made for the web, and the base of many existing sites.', 'A good fit when the system you have already runs on it.', [1, 2, 4], ['Vue.js', 'PHP', 'MySQL', 'AWS']],
    Laravel: [, 'A good fit when a business system needs accounts, mail and queues early.', [2, 5, 0], ['Vue.js', 'Laravel', 'Redis', 'AWS']],
    '.NET': ["Microsoft's platform for services, desktop and web applications.", 'A good fit when the business already works with Microsoft systems.', [4, 2, 1], ['Angular', '.NET', 'PostgreSQL', 'Docker']],
    Java: ['A typed language that runs the same on every server.', 'A good fit when a large system has to stay steady for years.', [3, 2, 5], ['Angular', 'Java', 'MySQL', 'Kubernetes']],
  },
  mobile: {
    'React Native': ['Real native screens for iOS and Android, written with React.', 'A good fit when your web team already works in React.', [2, 1, 4], ['React Native', 'Node.js', 'Firebase', 'AWS']],
    Flutter: ["Google's toolkit that draws one interface on iOS and Android.", 'A good fit when both apps should look exactly alike.', [5, 2, 3], ['Flutter', 'Python', 'Firebase', 'Google Cloud']],
    Swift: ["Apple's own language for iPhone, iPad and Mac apps.", 'A good fit when an app leans on what the iPhone does best.', [0, 4, 3], ['Swift', 'Node.js', 'PostgreSQL', 'AWS']],
    Kotlin: ["The language Google recommends for Android apps.", 'A good fit when an older Android app written in Java is moving forward.', [1, 0, 5], ['Kotlin', 'Java', 'MySQL', 'Google Cloud']],
  },
  ai: {
    Python: [, 'A good fit for the steps around a model: collecting, cleaning and checking.', [1, 2, 5], ['React', 'Node.js', 'Python', 'PostgreSQL']],
    TensorFlow: ['A framework for training models and running them on servers, phones and in browsers.', 'A good fit when a trained model has to run in many places.', [3, 4, 5], ['Flutter', 'Python', 'TensorFlow', 'Google Cloud']],
    PyTorch: [, 'A good fit when a model has to be shaped and tried out many times.', [2, 3, 5], ['React', 'Python', 'PyTorch', 'Kubernetes']],
    'OpenAI APIs': ['Hosted language models that a product reaches over the internet.', 'A good fit when you want to test an idea before training anything.', [0, 4, 1], ['Next.js', 'Node.js', 'OpenAI APIs', 'Redis']],
  },
  data: {
    PostgreSQL: [, 'A good fit when records must stay correct and reports must agree.', [2, 0, 5], ['Next.js', 'Python', 'PostgreSQL', 'AWS']],
    MySQL: ['A relational database found behind many existing websites.', 'A good fit when a web product reads far more than it writes.', [1, 3, 5], ['React', 'PHP', 'MySQL', 'Docker']],
    MongoDB: [, 'A good fit when records of the same kind rarely look the same.', [4, 0, 1], ['Angular', 'Node.js', 'MongoDB', 'Google Cloud']],
    Redis: ['A store that keeps data in memory, so answers come back quickly.', 'A good fit when the same question is asked again and again.', [3, 4], ['Next.js', 'Laravel', 'Redis', 'AWS']],
    Firebase: ["Google's hosted database, sign-in and messaging for apps.", 'A good fit when a first version should not need its own server.', [0, 4, 1], ['Flutter', 'Firebase', 'Google Cloud']],
  },
  web3: {
    Ethereum: [, 'A good fit when a contract should work with the tokens and wallets people already use.', [1, 5, 0], ['React', 'Web3.js', 'Ethereum', 'IPFS']],
    Solidity: ['The language most Ethereum contracts are written in.', 'A good fit when rules about value must run the same for everyone.', [5, 3, 1], ['React', 'Web3.js', 'Solidity', 'Ethereum']],
    Polygon: [, 'A good fit when people make many small transactions.', [3, 0, 2], ['Next.js', 'Web3.js', 'Solidity', 'Polygon']],
    'Web3.js': [, 'A good fit when a website you already have should talk to a wallet.', [2, 0, 4], ['TypeScript', 'Web3.js', 'Ethereum', 'IPFS']],
    Chainlink: [, 'A good fit when a contract depends on a price or an event outside the chain.', [4, 5, 0], ['React', 'Web3.js', 'Solidity', 'Chainlink']],
    IPFS: [, 'A good fit when a file must be provably the same one, wherever it is kept.', [0, 4], ['Vue.js', 'Web3.js', 'Polygon', 'IPFS']],
  },
  cloud: {
    AWS: ["Amazon's cloud: servers, storage and databases rented as they are needed.", 'A good fit when needs are broad and will keep changing.', [0, 3, 1], ['React', 'Python', 'PostgreSQL', 'AWS']],
    'Google Cloud': ["Google's cloud for servers, storage and data analysis.", 'A good fit when the product leans on data or on Firebase.', [1, 2, 3], ['Flutter', 'Node.js', 'Firebase', 'Google Cloud']],
    Docker: [, 'A good fit when “it works on my machine” keeps coming up.', [5, 4, 1], ['Vue.js', 'Python', 'PostgreSQL', 'Docker']],
    Kubernetes: ['Runs containers across many machines and restarts the ones that fail.', 'A good fit when many services have to grow and shrink on their own.', [3, 5, 2], ['Angular', 'Java', 'Docker', 'Kubernetes']],
    'CI/CD': ['Every change is tested and released by the same automatic steps.', 'A good fit when releases are rare because they feel risky.', [4, 0, 5], ['TypeScript', 'CI/CD', 'Docker', 'AWS']],
  },
}
export const about = (group, name) => {
  const [is, suits, topics, path] = pages[group][name]
  return { is: is || toolkit.find(([n]) => n === name)[2], suits, topics, path }
}

const roles = { frontend: 'Screen', backend: 'Server', mobile: 'App', ai: 'Model', data: 'Data', web3: 'Chain', cloud: 'Cloud' }
// Where the group's name would say too little.
const own = { 'Web3.js': 'Wallet', Solidity: 'Contract', Chainlink: 'Outside Data', IPFS: 'Files', Redis: 'Cache', Docker: 'Container', 'CI/CD': 'Release' }
// A station of a path: the page's own group is tried first, since Python stands in two.
export const station = (name, home) => {
  const g = tech.find((t) => t[3] === home && t[2].some(([n]) => n === name)) || tech.find((t) => t[2].some(([n]) => n === name))
  return { name, group: g[3], role: own[name] || roles[g[3]], line: g[2].find(([n]) => n === name)[1] }
}

// The words that belong to one group's page: what we build, what it joins, and the closing band.
export const words = {
  frontend: { build: 'Screens That Fit the Work.', joins: 'A Screen Is Only as Good as What Answers It.', end: 'Which Screen Slows Your People Down?', text: 'Show us the one that gets the most complaints. We can start there and work outwards.' },
  backend: { build: 'Systems That Do the Heavy Lifting.', joins: 'One Backend. Every Screen That Needs It.', end: 'What Should Your System Handle Next?', text: 'Tell us what it does today and where it struggles. We will help you decide what to keep and what to change.' },
  mobile: { build: 'Apps for Real Hands and Real Networks.', joins: 'The App Is the Part They Hold.', end: 'What Should Your App Do First?', text: 'Tell us who will hold it and where they will be. That usually settles native or cross-platform.' },
  ai: { build: 'Intelligence With a Job to Do.', joins: 'A Model Needs a Product Around It.', end: 'Which Task Would You Hand Over First?', text: 'Bring us one repeated task and a few real examples. That is enough to see whether AI earns its place.' },
  data: { build: 'Data You Can Find, Trust and Restore.', joins: 'Everything Else Reads From Here.', end: 'What Is Your Data Trying to Tell You?', text: 'Tell us which question takes too long to answer today. We will look at how the data behind it is kept.' },
  web3: { build: 'On-Chain Products People Understand.', joins: 'A Contract Still Needs a Product.', end: 'Does Your Idea Belong On-Chain?', text: 'Describe the product and who will use it. If a database would serve you better, we will say so.' },
  cloud: { build: 'Infrastructure You Barely Notice.', joins: 'Where Everything Else Runs.', end: 'How Calm Is Your Release Day?', text: 'Tell us how a change reaches your customers today. We will look for the steps a machine should do.' },
}
