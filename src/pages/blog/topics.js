import { Article, Layers, LayoutGrid, Rocket, Shield, Sparkles, Users } from '../../icons.js'

// The icon and colour each category wears, in the picker and on its cards.
const topics = {
  'Product Engineering': [Rocket, '#2f55e8'],
  'Artificial Intelligence': [Sparkles, '#6a45f0'],
  Strategy: [Layers, '#b8480f'],
  'User Experience': [LayoutGrid, '#0b776b'],
  Engineering: [Shield, '#1f7a3c'],
  Collaboration: [Users, '#b8307a'],
}

export const topic = (category) => topics[category] || [Article, '#3b61f0']
