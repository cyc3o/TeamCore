import { slug } from './data.js'

// Every technology in the menu, by group: name, line, technologies, address. Each has its own page and moving picture.
// Frontend copy is from the design; descriptions for the other groups are written to match.
export const tech = [
  ['Frontend Development', 'Fast, interactive interfaces for modern web products.', [['React', 'Component-driven web interfaces'], ['Next.js', 'Full-stack React framework'], ['Vue.js', 'Progressive UI framework'], ['Angular', 'Enterprise-grade web apps'], ['TypeScript', 'Typed JavaScript at scale']], 'frontend'],
  ['Backend Development', 'Reliable services and APIs behind your product.', [['Node.js', 'JavaScript on the server'], ['Python', 'Services, data and automation'], ['PHP', 'Server-side web apps'], ['Laravel', 'PHP application framework'], ['.NET', 'Enterprise services'], ['Java', 'Large-scale systems']], 'backend'],
  ['Mobile Development', 'Apps for iOS and Android.', [['React Native', 'Cross-platform with React'], ['Flutter', 'One codebase, two stores'], ['Swift', 'Native iOS'], ['Kotlin', 'Native Android']], 'mobile'],
  ['AI & Machine Learning', 'Intelligent features built on your data.', [['Python', 'Modelling and pipelines'], ['TensorFlow', 'Training and serving models'], ['PyTorch', 'Deep learning'], ['OpenAI APIs', 'Language model features']], 'ai'],
  ['Database & Storage', 'A sound foundation for your data.', [['PostgreSQL', 'Relational database'], ['MySQL', 'Relational database'], ['MongoDB', 'Document database'], ['Redis', 'Caching and queues'], ['Firebase', 'Hosted app backend']], 'data'],
  ['Blockchain & Web3', 'Decentralized products built for real use.', [['Ethereum', 'Smart contract platform'], ['Solidity', 'Contract language'], ['Polygon', 'Low-fee scaling'], ['Web3.js', 'Wallet and chain access'], ['Chainlink', 'Oracle networks'], ['IPFS', 'Distributed storage']], 'web3'],
  ['Cloud & DevOps', 'Infrastructure ready to scale.', [['AWS', 'Cloud infrastructure'], ['Google Cloud', 'Cloud infrastructure'], ['Docker', 'Containers'], ['Kubernetes', 'Orchestration'], ['CI/CD', 'Automated delivery']], 'cloud'],
]

export const toolHref = (group, name) => `/technologies/${group}/${slug(name.replace(/\./g, ' ').trim())}`
export const toolsOf = (group) => tech.find((t) => t[3] === group)[2]
export const toolAt = (group, tool) => toolsOf(group).find(([name]) => toolHref(group, name).endsWith(`/${tool}`))

// The light behind each one: clean colour, since it lies thinly over the pale ground.
export const glows = { React: '#22b8f0', 'Next.js': '#6b7dff', 'Vue.js': '#2fd08a', Angular: '#ff5ac8', TypeScript: '#3a8dff', 'Node.js': '#5fd84a', Python: '#46a6ff', PHP: '#7d86ff', Laravel: '#ff6a5c', '.NET': '#9a63ff', Java: '#ff9a2e', 'React Native': '#22b8f0', Flutter: '#33b4ff', Swift: '#ff7a45', Kotlin: '#b45cff', TensorFlow: '#ff9a2a', PyTorch: '#ff6f4a', 'OpenAI APIs': '#1fd0a2', PostgreSQL: '#3f9cf5', MySQL: '#2ab4ea', MongoDB: '#2fd078', Redis: '#ff6355', Firebase: '#ffb020', Ethereum: '#7288ff', Solidity: '#7f8cff', Polygon: '#a066ff', 'Web3.js': '#ff8a45', Chainlink: '#4f80ff', IPFS: '#2cc4d6', AWS: '#ffad33', 'Google Cloud': '#4f94ff', Docker: '#2ea6ff', Kubernetes: '#4f86ff', 'CI/CD': '#38a0ff' }
