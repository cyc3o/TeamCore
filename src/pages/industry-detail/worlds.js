import {
  BookOpen, Buildings, ClockCounterClockwise, DeviceMobile, Devices, EnvelopeSimple, Export, Eye, Fingerprint, Flask, Folder, Gauge, Globe, Handbag, HouseLine, House,
  IdentificationCard, Key, Lifebuoy, MathOperations, Newspaper, Package, PersonArmsSpread, Plugs, ShieldCheck, ShoppingBag, Sneaker, Stethoscope, Storefront, Student, TShirt,
  Tag, TrendUp, Users, UsersThree, CreditCard, FileText, Heartbeat, Wrench, Database,
} from '@phosphor-icons/react'
import { a } from '../../data.js'

// What each industry looks like: its photo, the screen that steps out of it, one drawing per solution,
// one before-and-after pair per impact, and an icon per point of care. The lists follow the order in pagedata.js.
export const worlds = {
  healthcare: {
    wide: '/assets/pages/health-intro.webp', side: '/assets/pages/health-care.webp', scene: 'tidy',
    solutions: [
      ['flow', { icons: [Stethoscope, Heartbeat, FileText] }], ['ask', { icon: Heartbeat }], ['trend'],
      ['join', { icons: [FileText, Heartbeat, Plugs] }], ['lock', { icon: Fingerprint }], ['plan', { wide: true }],
    ],
    impacts: [['gather', { icons: [Users, Stethoscope, FileText] }], ['steps'], ['signal'], ['grow']],
    care: [ShieldCheck, PersonArmsSpread, Plugs, Gauge],
  },
  education: {
    wide: a('ind-edu.webp'), side: '/assets/pages/ind-context.webp', scene: 'clear',
    solutions: [
      ['course', { icons: [MathOperations, Flask, BookOpen] }], ['devices', { icon: BookOpen }], ['plan'],
      ['publish', { icon: BookOpen }], ['join', { icons: [Student, IdentificationCard, Plugs] }], ['bars', { heights: [150, 138, 128, 58, 112, 104, 96], pick: 3, icon: Lifebuoy }],
    ],
    impacts: [['steps'], ['load'], ['signal'], ['grow']],
    care: [PersonArmsSpread, Devices, Eye, Gauge],
  },
  retail: {
    wide: a('ind-retail.webp'), side: '/assets/pages/ind-real.webp', scene: 'peak',
    solutions: [
      ['shop', { icons: [TShirt, Sneaker, Handbag], top: ShoppingBag }], ['shelf', { icon: Package }], ['pair', { icon: Sneaker, ends: [Storefront, Globe] }],
      ['ask', { icon: Package }], ['rules', { icon: Tag }], ['bars', { heights: [96, 128, 62, 112, 40, 143, 84], pick: 5, icon: TrendUp }],
    ],
    impacts: [['peak'], ['stock'], ['steps'], ['control']],
    care: [CreditCard, IdentificationCard, Gauge, ClockCounterClockwise],
  },
  'real-estate': {
    wide: a('ind-estate.webp'), side: '/assets/pages/ind-change.webp', scene: 'hand',
    solutions: [
      ['shop', { icons: [House, Buildings, HouseLine], top: EnvelopeSimple }], ['deal', { icon: FileText }], ['building', { icon: Wrench }],
      ['sign'], ['fan', { icon: HouseLine, ends: [Globe, DeviceMobile, Newspaper] }], ['bars', { heights: [88, 122, 104, 143, 74, 128, 98], pick: 3, icon: Key, homes: true }],
    ],
    impacts: [['next'], ['gather', { icons: [FileText, Folder, Database] }], ['remind'], ['signal']],
    care: [ClockCounterClockwise, Folder, UsersThree, Export],
  },
}
