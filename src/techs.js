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

// The light behind each one.
export const glows = { React: '#1c7fa3', 'Next.js': '#3f52a8', 'Vue.js': '#1f7a55', Angular: '#a01e7a', TypeScript: '#235a9c', 'Node.js': '#2f7a26', Python: '#2c6aa0', PHP: '#4a55b8', Laravel: '#a8281e', '.NET': '#5a2fc4', Java: '#a8500a', 'React Native': '#1c7fa3', Flutter: '#1873b0', Swift: '#b8401c', Kotlin: '#7a2fc4', TensorFlow: '#a84a06', PyTorch: '#b0321a', 'OpenAI APIs': '#12806a', PostgreSQL: '#2a6296', MySQL: '#1f6f94', MongoDB: '#0f7a3e', Redis: '#a8241c', Firebase: '#b06206', Ethereum: '#4456c8', Solidity: '#4a5296', Polygon: '#6432c0', 'Web3.js': '#a84814', Chainlink: '#2450c8', IPFS: '#1f7f8a', AWS: '#9c5c04', 'Google Cloud': '#2c5cb4', Docker: '#1670b8', Kubernetes: '#2856b8', 'CI/CD': '#1f66b8' }
