import { Article, Layers, LayoutGrid, Rocket, Shield, Sparkles, Users } from '../../icons.js'

// The icon and colour each category wears, in the picker and on its cards.
const topics = {
  'Product Engineering': [Rocket, '#4971ff'],
  'Artificial Intelligence': [Sparkles, '#7a5cff'],
  Strategy: [Layers, '#e0662a'],
  'User Experience': [LayoutGrid, '#0f9688'],
  Engineering: [Shield, '#2b8f4a'],
  Collaboration: [Users, '#d3478f'],
}

export const topic = (category) => topics[category] || [Article, '#09143c']
