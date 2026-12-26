import * as Backend from './Backend.jsx'
import * as Mobile from './Mobile.jsx'
import * as Ai from './Ai.jsx'
import * as DevOps from './DevOps.jsx'
import * as Project from './Project.jsx'

const all = { 'backend-engineer': Backend, 'mobile-engineer': Mobile, 'ai-engineer': Ai, 'devops-engineer': DevOps, 'project-manager': Project }
// One kind of drawing for every role that keeps its own file.
export const more = (kind) => Object.fromEntries(Object.entries(all).map(([slug, file]) => [slug, file[kind]]))
