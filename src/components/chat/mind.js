import { faqs, services, slug, stats, toolkit, work } from '../../data.js'
import { articles, faqPage, industryDetails, productPages, roles, serviceDetails } from '../../pagedata.js'
import { tech, toolHref } from '../../techs.js'
import files from '../../downloads.json'

// The assistant's mind. Everything it says about Ryvont comes from the pages of this site, and what it does not know it says it does not know.
// It runs in the visitor's browser; nothing typed here leaves the page until the visitor presses Send It.

const flat = (s) => s.toLowerCase().replace(/[’']/g, '').replace(/[^a-z0-9.+#@/\u0900-\u097f\s-]/g, ' ').replace(/\s+/g, ' ').trim()
const lower = (s) => s.charAt(0).toLowerCase() + s.slice(1)
const first = (s) => s.split(/(?<=[.!?])\s/)[0]
const list = (a, and = 'and') => (a.length < 2 ? a.join('') : `${a.slice(0, -1).join(', ')} ${and} ${a.at(-1)}`)

// ---- what it knows -------------------------------------------------------------------------------------------------------------
const stop = new Set('a an the is are am was be do does did you your yours u i me my we our us it its this that these those of to in on for with and or at from by as can could will would should have has had what which who whom how when where why there about if so any some please tell give know want need like just also ka ki ke ko hai hain ho kya kaise aap ap mujhe me mai main mera meri se par pe bhi to tum tumhara apka aapka kar karte karo batao bata do na ye yeh wo vo bhai ryvont company work works working use used using got u kuch ek'.split(' '))
// Words people use for the same thing, in English and in Hinglish.
const same = { site: 'website', sites: 'website', webpage: 'website', apps: 'app', application: 'app', applications: 'app', ios: 'mobile', android: 'mobile', iphone: 'mobile', phone: 'mobile', crypto: 'blockchain', nft: 'blockchain', web3: 'blockchain', ml: 'ai', gpt: 'ai', chatbot: 'ai', automation: 'ai', developers: 'developer', engineers: 'developer', engineer: 'developer', devs: 'developer', dev: 'developer', hospital: 'healthcare', clinic: 'healthcare', medical: 'healthcare', health: 'healthcare', school: 'education', college: 'education', learning: 'education', shop: 'retail', store: 'retail', ecommerce: 'retail', commerce: 'retail', property: 'estate', properties: 'estate', cms: 'software', erp: 'software', crm: 'software', saas: 'software', word: 'document', docs: 'document', documents: 'document', video: 'editor', texture: 'textures', maintenance: 'support', postgres: 'postgresql', mongo: 'mongodb', node: 'node.js', nodejs: 'node.js', next: 'next.js', nextjs: 'next.js', vue: 'vue.js', reactjs: 'react', dotnet: '.net', k8s: 'kubernetes', gcp: 'google', js: 'javascript', qmetiooma: 'q-metiooma', metiooma: 'q-metiooma' }
const words = (s) => flat(s).split(' ').map((w) => w.replace(/^[.-]+(?!net)|[.,-]+$/g, '')).filter((w) => w && !stop.has(w)).map((w) => { const one = w.length > 4 && w.endsWith('s') && !w.endsWith('ss') ? w.slice(0, -1) : w; return same[w] || same[one] || one })

const systems = { windows: 'Windows', macos: 'Mac', linux: 'Linux' }
const known = []
const learn = (kind, name, tags, say, more, link, extra) => known.push({ kind, name, head: new Set(words(`${name} ${tags}`)), body: new Set(words(`${say} ${more || ''}`)), say, more, link, ...extra })

const alias = { orbit: 'chatbot automation model machine learning', panels: 'internal tools mvp platform workflow', hex: 'smart contract dapp token wallet solidity', window: 'website portal dashboard online', diamond: 'team staff augmentation freelancer', phone: 'ios android flutter' }
for (const [key, title, text] of services) {
  const d = serviceDetails[slug(title)]
  learn('service', title, alias[key], text, d && `That covers ${list(d.capabilities.slice(0, 4).map(([n]) => n))}.`, [title, `/services/${slug(title)}`])
}
for (const title of ['Software Development Outsourcing', 'Platform Modernization']) {
  const d = serviceDetails[slug(title)]
  learn('service', title, title === 'Platform Modernization' ? 'legacy old system upgrade migration' : 'outsource whole project end to end', d.lead, `That covers ${list(d.capabilities.slice(0, 4).map(([n]) => n))}.`, [title, `/services/${slug(title)}`])
}
for (const w of work) {
  const p = productPages[w.slug], on = files[w.slug] && [...new Set(files[w.slug].files.map((f) => systems[f.os]))]
  learn('product', w.title, `${w.slug} ${w.title.replace('-', '')} ${w.line}`, `${w.title}: ${w.text}`, p && `${p.body} ${p.note || ''}`, [w.title, `/products/${w.slug}`], { on, status: w.status })
}
for (const [group, line, tools, at] of tech) {
  learn('group', group, `${at} technology`, line, `We work with ${list(tools.map(([n]) => n))}.`, [group, `/technologies/${at}`])
  for (const [n, desc] of tools) if (!known.some((k) => k.kind === 'tool' && k.name === n)) learn('tool', n, '', `Yes, we work with ${n}. ${toolkit.find(([t]) => t === n)?.[2] || `We use it for ${lower(desc)}.`}`, null, [n, toolHref(at, n)])
}
for (const [at, d] of Object.entries(industryDetails)) learn('industry', d.name, at, d.lead, `We build things like ${list(d.build.slice(0, 3).map(([n]) => lower(n)))}.`, [d.name, `/industries/${at}`])
for (const r of roles) learn('role', r.title, 'job career', r.text, r.about, [r.title, `/careers/${r.slug}`])
for (const p of articles) learn('article', p.title, 'article blog', `We wrote about that: “${p.title}”.`, null, ['Read The Article', `/blog/${p.slug}`])
for (const [q, answer] of [...faqs, ...faqPage.categories.flatMap(([, list]) => list)]) learn('faq', q, '', answer, null, null)

const rare = new Map()
for (const k of known) for (const w of new Set([...k.head, ...k.body])) rare.set(w, (rare.get(w) || 0) + 1)
const weight = (w) => Math.log(1 + known.length / (rare.get(w) || known.length))

// How many letters apart two words are, given up on past two.
function apart(a, b) {
  if (Math.abs(a.length - b.length) > 2) return 3
  let row = Array.from({ length: b.length + 1 }, (_, i) => i)
  for (let i = 1; i <= a.length; i++) { const next = [i]; for (let j = 1; j <= b.length; j++) next[j] = Math.min(row[j] + 1, next[j - 1] + 1, row[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1)); row = next }
  return row.at(-1)
}
const vocabulary = [...rare.keys()].filter((w) => w.length > 3)
const mend = (w) => (rare.has(w) || w.length < 5 ? w : vocabulary.find((v) => apart(w, v) <= (w.length > 7 ? 2 : 1)) || w)

function recall(text, kinds) {
  const asked = [...new Set(words(text).map(mend))], full = asked.reduce((s, w) => s + weight(w), 0) || 1
  let best = null
  for (const k of known) {
    if (kinds && !kinds.includes(k.kind)) continue
    let score = 0
    for (const w of asked) score += k.head.has(w) ? weight(w) : k.body.has(w) ? weight(w) * 0.3 : 0
    score *= { service: 1.12, product: 1.15, tool: 1.2, article: 0.8, role: 0.85 }[k.kind] || 1
    // A title said in full beats one that is only touched on.
    score *= 0.75 + 0.25 * ([...k.head].filter((w) => asked.includes(w)).length / k.head.size)
    if (!best || score > best.score) best = { ...k, score }
  }
  return best && { ...best, sure: best.score / full }
}

// ---- how it talks --------------------------------------------------------------------------------------------------------------
const hindi = /[\u0900-\u097f]|\b(kya|kaise|kaisa|kitna|kitne|kitni|mujhe|mereko|chahiye|chaiye|chahie|bhai|aap|aapka|apka|tum|hai|hain|karna|karte|karo|banana|banwana|banate|batao|bata|nahi|nhi|haan|acha|accha|paisa|paise|kab|kahan|kaun|matlab|shukriya|dhanyavad|theek|thik|yaar|samajh|sakte|hoga|lagega|mera|meri|namaste|ke|ki|ka|liye|jo|ek|karein|hum|humein|wala|wali|kuch|aur|kisi)\b/i
const english = /\b(the|is|are|do|does|you|your|what|how|which|where|i|my|we|for|with|can|and)\b/i
const asks = /\?\s*$|^(what|where|who|why|when|which|how|do you|does|can you|can i|are you|is |tell me|kya |kaise|kitn|kab |kahan|kaun|batao)/i
const mail = ['Email Us', 'mailto:info@ryvont.com']
const openers = { en: ['Good question.', 'Sure.', 'Happy to explain.', 'Of course.', 'Glad you asked.'], hi: ['Bilkul.', 'Accha sawaal hai.', 'Haan ji, batata hoon.', 'Zaroor.'] }

const jokes = [['Why do programmers prefer dark mode?', 'Because light attracts bugs.'], ['I told my database a joke.', 'It didn’t get it. Null response.'], ['There are only two hard things in software.', 'Naming things, cache invalidation, and off-by-one errors.']]

export function createMind() {
  let tongue = 'en', name = '', topic = null, flow = null, missed = 0, turn = 0
  const last = {}
  const pick = (key, options) => { let i = Math.floor(Math.random() * options.length); if (options.length > 1 && i === last[key]) i = (i + 1) % options.length; last[key] = i; return options[i] }
  const t = (en, hi) => (tongue === 'hi' ? hi : en)
  const call = () => (name ? `, ${name}` : '')
  const start = () => t('Start A Project', 'Project Shuru Karein')

  // [test, answer]; the first one that fits is used. They cover how people talk; facts are looked up after them.
  const small = [
    [/^(?:please |ryvo )?(?:turn on |switch to |switch |go |enable |use |put on )?(?:the )?(dark|night|raat|light|day|din)(?: ?(?:mode|theme|wala))*(?: (?:on|please|karo|kardo|kar do|kar|chalu karo|on karo|lagao|laga do))*$/, (q) => { const night = /dark|night|raat/.test(flat(q)); return { mood: 'wow', look: night ? 'night' : 'day', say: [night ? t('Lights down. Look, the moon is out.', 'Lo, raat ho gayi. Chaand bhi nikal aaya.') : t('Good morning! Sun’s up.', 'Subah ho gayi! Sooraj nikal aaya.')] } }],
    [/^(hi+|hey+|hello+|hii+|yo|hola|namaste|namaskar|salaam|good (morning|afternoon|evening)|sup|नमस्ते)\b[\s\w]{0,14}$/, () => ({ mood: 'happy', say: [pick('hi', t([`Hey${call()}! Good to see you here.`, `Hi${call()}! Lovely to meet you.`, `Hello${call()}! I was hoping someone would say hi.`], [`Hey${call()}! Accha laga aap aaye.`, `Namaste${call()}! Kaise hain aap?`])), t('Are you building something, or just looking around?', 'Kuch banwana hai, ya bas dekh rahe hain?')], chips: [start(), t('What Do You Do?', 'Aap Kya Karte Ho?'), t('See Your Products', 'Products Dikhao')] })],
    [/\b(how are (you|u)|how r u|hows it going|kaise ho|kaise hain|kya haal|how do you do)\b/, () => ({ mood: 'happy', say: [pick('how', t(['Doing great, thank you for asking! Most people skip that part.', 'Very well! Talking to people is the best part of my day.'], ['Main badhiya hoon, poochne ke liye shukriya!', 'Ekdum mast! Aap sunaiye.'])), t('How is your day going?', 'Aapka din kaisa ja raha hai?')] })],
    [/\b(are you|r u|ru|aap|tum|kya aap)\b.{0,16}\b(human|real|person|bot|robot|ai|insaan|insan|admi|aadmi|chatgpt)\b/, () => ({ mood: 'happy', say: [t('I’m a robot, and proud of it. My name is Ryvo.', 'Main ek robot hoon, aur khush hoon. Mera naam Ryvo hai.'), t('I know this website well. For everything else there are real people at info@ryvont.com.', 'Is website ke baare mein sab jaanta hoon. Baaki sab ke liye info@ryvont.com par asli log hain.')], card: mail })],
    [/\b(who are you|your name|tumhara naam|aapka naam|kaun ho|what are you)\b/, () => ({ mood: 'happy', say: [t('I’m Ryvo, Ryvont’s robot assistant.', 'Main Ryvo hoon, Ryvont ka robot assistant.'), name ? t(`And you’re ${name}. See, I remember.`, `Aur aap ${name} hain. Dekha, yaad hai mujhe.`) : t('And what should I call you?', 'Aur aapko kya bulaun?')] })],
    [/\b(thanks?|thank you|thx|ty|shukriya|dhanyavad|dhanyawad|thanku)\b/, () => ({ mood: 'love', heart: true, say: [pick('thx', t([`Any time${call()}. That made my day.`, `You’re very welcome${call()}!`, 'My pleasure, truly.'], [`Arre, koi baat nahi${call()}!`, `Aapka swagat hai${call()}. Dil khush ho gaya.`]))] })],
    [/\b(bye|goodbye|see you|cya|good night|alvida|chalta hoon|chalti hoon|phir milte)\b/, () => ({ mood: 'love', say: [t(`Bye${call()}! I’ll be right here in the corner if you need me.`, `Bye${call()}! Main yahin corner mein hoon, jab chaho bulana.`)] })],
    [/\b(joke|funny|make me laugh|chutkula|hasao|bored|bore)\b/, () => { const [a, b] = pick('joke', jokes); return { mood: 'happy', say: [a, b], chips: [t('Another Joke', 'Ek Aur Joke')] } }],
    [/\b(haha+|hehe+|lol|lmao|rofl)\b/, () => ({ mood: 'happy', say: [pick('ha', t(['Ha! Glad that landed.', 'You have a good laugh, I can tell.'], ['Haha! Maza aaya na?', 'Chalo, aap hanse to!']))] })],
    [/\b(stupid|useless|idiot|dumb|bad bot|hate you|bakwas|bekar|bewakoof|pagal|not helpful|worst|sucks)\b/, () => ({ mood: 'sorry', say: [t('Ouch. Sorry, I clearly let you down there.', 'Oh ho. Maaf kijiye, maine theek se madad nahi ki.'), t('Would a real person help more? They reply within one business day.', 'Kisi insaan se baat karna behtar rahega? Ek business day mein jawab aata hai.')], card: mail, chips: [start()] })],
    [/\b(love (it|this|you)|awesome|amazing|great (work|site|website|job)|beautiful|cool|nice (site|website|work)|mast|zabardast|kamaal|badhiya|bahut accha|impressive)\b/, () => ({ mood: 'love', heart: true, say: [pick('wow', t(['Aw, thank you! I’ll pass that on to the team.'.replace('I’ll pass that on to the team.', 'The team put real care into it.'), 'That means a lot. I’m blushing, and I don’t even have skin.'], ['Arre waah, shukriya! Team ne dil se banaya hai.', 'Sunkar accha laga. Sharma gaya main to!'])), t('Did anything catch your eye?', 'Kuch khaas pasand aaya?')] })],
    [/\b(sad|stressed|tired|frustrated|worried|confused|overwhelmed|pareshan|thak gaya|tension|samajh nahi)\b/, () => ({ mood: 'sorry', say: [t('I’m sorry, that sounds like a lot.', 'Samajh sakta hoon, ye mushkil lagta hai.'), t('Tell me the messy version. We can take it one piece at a time.', 'Jaisa bhi hai, bata dijiye. Ek ek karke dekhte hain.')], chips: [start(), t('What Do You Do?', 'Aap Kya Karte Ho?')] })],
    [/\b(price|pricing|cost|costs|budget|charge|charges|rate|rates|quote|estimate|how much|expensive|cheap|kitna paisa|kitne paise|kitna lagega|kitne ka|kitne ki|kitne me|kitne mein|paisa|paise|kharcha)\b/, () => ({ mood: 'calm', say: [t('Honest answer: it depends on scope, so I won’t throw a made-up number at you.', 'Sach bataun to ye kaam par depend karta hai, isliye main andaze se number nahi dunga.'), t('After a short discovery call you get an estimate with every assumption written down.', 'Ek chhoti si call ke baad aapko estimate milta hai, saari baatein likhi hui.')], chips: [start(), t('How Long Does It Take?', 'Kitna Time Lagega?')] })],
    [/\b(how long|how much time|timeline|deadline|duration|how fast|how soon|kitna time|kitne din|kitna samay|kab tak)\b/, () => ({ mood: 'calm', say: [t('A focused first release usually takes a few months.', 'Pehla focused release aam taur par kuch mahine leta hai.'), t('Milestones are agreed before work starts, so you can hold the team to them.', 'Kaam shuru hone se pehle milestones tay ho jaate hain, taaki aap hisaab rakh sakein.')], chips: [start(), t('What Does It Cost?', 'Kitna Kharcha Aayega?')] })],
    [/\b(email|e-mail|contact|call you|phone number|reach you|talk to (a |an )?(human|person|someone|people)|real person|number do|sampark|baat karni)\b/, () => ({ mood: 'happy', say: [t('The best way is info@ryvont.com. A senior engineer reads every message and replies within one business day.', 'Sabse accha tareeka hai info@ryvont.com. Har message ek senior engineer padhta hai aur ek business day mein jawab deta hai.'), t('Or tell me your idea and I’ll pass it on for you.', 'Ya mujhe apna idea bataiye, main aage pahuncha dunga.')], card: mail, chips: [start()] })],
    [/\b(where are you|location|based|office|address|which country|kahan ho|kahan hai|kidhar)\b/, () => ({ mood: 'calm', say: [t('Ryvont works with businesses in the USA and beyond.', 'Ryvont USA aur uske bahar ke businesses ke saath kaam karta hai.'), t('I don’t have a street address to give you, but the team can answer that by email.', 'Office ka poora pata mere paas nahi hai, par team email par bata degi.')], card: mail })],
    [/\b(job|jobs|career|careers|vacancy|hiring|apply|internship|resume|cv|naukri|join your team|openings?)\b/, () => ({ mood: 'happy', say: [t(`We are hiring! The open roles are ${list(roles.map((r) => r.title))}. You can apply on each role’s page.`, `Haan, hum hire kar rahe hain! Ye roles khule hain: ${list(roles.map((r) => r.title), 'aur')}. Har role ke page par apply kar sakte hain.`)], card: ['See Careers', '/careers'] })],
    [/\b(download|downloads|install|installer|windows|mac|macos|linux|setup file)\b/, (q) => {
      const p = recall(q, ['product']), one = p?.sure > 0.35 ? p : topic?.kind === 'product' ? topic : null
      if (one?.on) return { mood: 'happy', say: [t(`${one.name} is ready for ${list(one.on)}.`, `${one.name} ${list(one.on, 'aur')} ke liye taiyaar hai.`), one.status === 'Released' ? t('Pick your system on the downloads page.', 'Downloads page par apna system chun lijiye.') : t(`A heads-up: its status is still “${one.status}”.`, `Ek baat: iska status abhi “${one.status}” hai.`)], card: ['Go To Downloads', '/downloads'], topic: one }
      return { mood: 'happy', say: [t(`You can download ${list(work.map((w) => w.title))}.`, `Aap ${list(work.map((w) => w.title), 'aur')} download kar sakte hain.`), t('Which one are you after?', 'Aapko kaunsa chahiye?')], card: ['Go To Downloads', '/downloads'], chips: work.slice(0, 3).map((w) => w.title) }
    }],
    [/\b(product|products|your apps|your software|portfolio|case stud|what have you built|apna software)\b/, () => ({ mood: 'wow', say: [t('Ooh, my favourite topic. We build our own software too:', 'Ye mera favourite topic hai. Hum apna software bhi banate hain:'), t('Swipe through, and ask me about any of them.', 'Dekhiye, aur kisi ke baare mein bhi poochiye.')], shelf: 'products', card: ['See All Products', '/products'] })],
    [/\b(what (do|does|can) (you|ryvont|u|the company)( guys)? (do|offer|build|make)|services?|what you do|kya karte|kya kaam|kya kya banate|kya banate|help me with)\b/, () => ({ mood: 'happy', say: [t('In one line: we turn ideas into software people enjoy using.', 'Ek line mein: hum ideas ko aise software mein badalte hain jo logon ko pasand aaye.'), t(`That means AI software, custom software, Web3, web apps, mobile apps, and developers who join your team.`, `Yaani AI software, custom software, Web3, web apps, mobile apps, aur aapki team ke liye developers.`)], shelf: 'services', card: ['See Services', '/services'], chips: [t('What Does It Cost?', 'Kitna Kharcha Aayega?'), start()] })],
    [/\b(experience|how many (projects|developers|people|years)|team size|how big|kitne log|kitna experience|track record)\b/, () => ({ mood: 'wow', say: [t(`${list(stats.map(([n, l]) => `${n}+ ${l.toLowerCase()}`))}.`, `${list(stats.map(([n, l]) => `${n}+ ${l.toLowerCase()}`), 'aur')}.`), t('You work directly with senior people, no handoffs.', 'Aap seedha senior logon ke saath kaam karte hain.')] })],
    [/\b(own the (code|software)|source code|who owns|intellectual property|ip rights|code mera|code kiska)\b/, () => ({ mood: 'happy', say: [t('You do. The code, the repository and the documentation are yours.', 'Aapka. Code, repository aur documentation, sab aapka hota hai.')] })],
    [/\b(after launch|support|maintain|maintenance|launch ke baad|baad mein)\b/, () => ({ mood: 'happy', say: [t('Launch is not goodbye. We can stay on for fixes, monitoring and new features.', 'Launch ke baad bhi hum saath rehte hain: fixes, monitoring aur naye features ke liye.'), t('The level of cover is agreed in advance.', 'Kitna support chahiye, ye pehle hi tay ho jaata hai.')] })],
    [/^(yes|yeah|yep|yup|sure|ok|okay|haan|han|ha|ji|theek hai|thik hai|accha|acha|k|hmm+|good|fine|i see)[\s!.]*$/, () => ({ mood: 'happy', say: [topic?.more ? t(`A little more on ${topic.name}: ${lower(topic.more)}`, `${topic.name} par thoda aur: ${lower(topic.more)}`) : t('Good. What should we look at next?', 'Accha. Ab kya dekhein?')], card: topic?.more ? topic.link : null, chips: [start(), t('See Your Products', 'Products Dikhao')], topic: topic?.more ? { ...topic, more: null } : topic })],
    [/^(no|nope|nah|nahi|nhi|not really|nothing)[\s!.]*$/, () => ({ mood: 'calm', say: [t('No problem at all. I’m here if something comes up.', 'Koi baat nahi. Kuch chahiye ho to main yahin hoon.')] })],
  ]

  const wants = /\b(start (a |my )?project|project shuru|hire|quote for|(i|we) (want|need|am looking|are looking|would like|wanna)\b.{0,30}\b(app|website|site|software|platform|system|bot|store|shop|dashboard|portal|tool|game|mvp|product|developers?)|(build|make|develop|create) (me |us )?(an?|my|our)\b|have an idea|got an idea|my idea|(app|website|site|software|store|system) (chahiye|chaiye|banwana|banwani|banana|banani)|banwana hai|banwani hai|kaam karwana)\b/
  const naming = /\b(?:my name is|i am called|call me|mera naam)\s+([a-z\u0900-\u097f]{2,16})/i
  const title = (s) => s.charAt(0).toUpperCase() + s.slice(1).toLowerCase()

  // Taking down an idea: what, who, where to answer. The visitor sees all of it before anything is sent.
  function ask() {
    if (!flow.details) return { mood: 'wow', say: [t('Ooh, I love this part.', 'Waah, ye to mera favourite hissa hai.'), t('Tell me the idea. What should it do, and who is it for?', 'Idea bataiye. Ye kya karega, aur kiske liye hai?')] }
    if (!flow.name) return { mood: 'happy', say: [pick('idea', t(['That sounds worth building.', 'I can already picture it.', 'Oh, that’s a good one.'], ['Ye to banane layak hai.', 'Main abhi se soch pa raha hoon ise.'])), t('Who should the team reply to? Just your name.', 'Team kise jawab de? Bas apna naam likh dijiye.')] }
    if (!flow.email) return { mood: 'happy', say: [t(`Lovely to meet you, ${flow.name.split(' ')[0]}.`, `Milkar accha laga, ${flow.name.split(' ')[0]}.`), t('And which email should they write to?', 'Aur kis email par likhein?')] }
    return { mood: 'happy', say: [t('Here’s what I wrote down. Shall I send it?', 'Maine ye likha hai. Bhej doon?')], brief: { ...flow } }
  }
  function collect(text) {
    const q = flat(text)
    if (/^(cancel|stop|never ?mind|forget it|rehne do|chhodo|chodo|leave it|no thanks)\b/.test(q)) { flow = null; return { mood: 'calm', say: [t('No worries, I’ve thrown the note away. Nothing was sent.', 'Koi baat nahi, note hata diya. Kuch nahi bheja gaya.')] } }
    const found = text.match(/[^\s@<>,;]+@[^\s@<>,;]+\.[a-z]{2,}/i)
    if (found) flow.email = found[0]
    // A question in the middle gets its answer, and then the note goes on where it was.
    const aside = () => { const a = answer(text), step = ask(); return { ...a, say: [...a.say, step.say.at(-1)], chips: null, brief: step.brief } }
    if (!found && asks.test(q + (/\?\s*$/.test(text) ? '?' : ''))) return aside()
    if (!flow.details) {
      if (!found) { if (q.split(' ').length < 3) return { mood: 'think', say: [t('Give me a little more than that. One or two sentences is plenty.', 'Thoda aur bataiye. Ek do line kaafi hai.')] }; flow.details = text.trim() }
      return ask()
    }
    if (!flow.name) {
      if (!naming.test(text) && !found && (q.split(' ').length > 5 || (words(text).length > 0 && words(text).every((w) => rare.has(w))))) return aside()
      const n = (text.match(naming)?.[1] || text.replace(/\b(i am|im|i’m|i'm|its|it’s|mera naam|hai|hu|hoon|main|name is|my)\b/gi, ' ').replace(found?.[0] || '', ' ').replace(/[^a-z\u0900-\u097f\s.-]/gi, ' ')).trim().split(/\s+/).filter(Boolean).slice(0, 3)
      if (!n.length) return found ? ask() : { mood: 'think', say: [t('Sorry, I missed the name. What should they call you?', 'Maaf kijiye, naam samajh nahi aaya. Aapko kya bulayein?')] }
      flow.name = n.map(title).join(' '); name = title(n[0])
      return ask()
    }
    if (found) return ask()
    if (!flow.email && !/@|\.(com|in|net|org|io|co)\b/.test(text) && recall(text)?.sure > 0.5) return aside()
    if (!flow.email) return { mood: 'think', say: [t('Hmm, that doesn’t look like an email address. Could you check it once?', 'Hmm, ye email address jaisa nahi lag raha. Ek baar dekhenge?')] }
    if (/^(yes|yeah|yep|sure|ok|okay|send|send it|haan|han|bhej do|bhejo|ji)\b/.test(q)) return { send: true }
    flow.details += `\n${text.trim()}`
    return ask()
  }

  function answer(text) {
    const q = flat(text), me = text.match(naming)
    if (!/[\p{L}\p{N}]/u.test(text)) return { mood: 'happy', say: [t('Ha, I’ll take that as a good sign.', 'Haha, isse main accha ishara samajhta hoon.'), t('What would you like to know?', 'Kya jaanna chahenge?')] }
    if (me && !flow) {
      name = title(me[1])
      if (q.split(' ').length < 7) return { mood: 'love', say: [t(`${name}! That’s a lovely name.`, `${name}! Bahut pyaara naam hai.`), t('So, what brings you here today?', 'To bataiye, aaj kaise aana hua?')], chips: [start(), t('See Your Products', 'Products Dikhao')] }
    }
    const hit = recall(text), named = hit && ['product', 'tool'].includes(hit.kind) && hit.sure > 0.55
    if (topic && /\b(tell me more|more (about|on|details?)|go on|continue|aur batao|aur bata|detail|details|explain)\b/.test(q) && !(hit?.sure > 0.6)) return topic.more
      ? { mood: 'happy', say: [topic.more], card: topic.link, topic: { ...topic, more: null } }
      : { mood: 'calm', say: [t(`That’s most of what I know about ${topic.name}. The page has the rest.`, `${topic.name} ke baare mein mujhe itna hi pata hai. Baaki page par hai.`)], card: topic.link }
    if (!/\bdownload|install\b/.test(q) || !named) for (const [is, say] of small) {
      if (!is.test(q)) continue
      if (named && !/\b(price|cost|how much|kitna|windows|mac|linux)\b/.test(q)) break
      return say(text)
    }
    if (/\bdownload|install\b/.test(q)) return small.find(([is]) => is.test('download'))[1](text)
    if (hit && (hit.sure > 0.34 || (hit.score > 2.4 && hit.sure > 0.24))) {
      topic = hit; missed = 0
      const lead = turn % 2 && !/^Yes/.test(hit.say) ? pick('open', openers[tongue]) : ''
      const say = hit.kind === 'service' ? [`${lead} ${t(`${hit.name} is one of the things we do.`, `${hit.name}? Haan, ye hum karte hain.`)}`.trim(), hit.say]
        : hit.kind === 'role' ? [t(`${hit.name} is an open role. You can apply on its page.`, `${hit.name} ka role abhi khula hai. Uske page par apply kar sakte hain.`), hit.say]
        : hit.kind === 'product' ? [`${lead} ${hit.say}`.trim(), t(`Its status right now: ${hit.status}.`, `Abhi iska status hai: ${hit.status}.`)]
        : [`${lead} ${hit.say}`.trim()]
      return { mood: hit.kind === 'product' ? 'wow' : 'happy', say, card: hit.link, chips: hit.kind === 'product' ? [t(`Download ${hit.name}`, `Download ${hit.name}`), t('Tell Me More', 'Aur Batao')] : hit.more ? [t('Tell Me More', 'Aur Batao'), start()] : [start()] }
    }
    missed++
    return missed < 2
      ? { mood: 'think', say: [pick('lost', t(['Hmm, I’m not sure I know that one, and I’d rather not guess.', 'You’ve got me there. I don’t have an answer to that.'], ['Hmm, ye mujhe pakka nahi pata, aur main andaza nahi lagana chahta.', 'Iska jawab mere paas nahi hai.'])), t('Try asking about our services, products, costs or timelines.', 'Services, products, kharcha ya time ke baare mein poochiye.')], chips: [t('What Do You Do?', 'Aap Kya Karte Ho?'), t('What Does It Cost?', 'Kitna Kharcha Aayega?'), start()] }
      : { mood: 'sorry', say: [t('Sorry, that’s beyond me too. A person will do better here.', 'Maaf kijiye, ye bhi mujhse bahar hai. Yahan ek insaan behtar madad karega.')], card: mail, chips: [start()] }
  }

  return {
    // quiet: a button was pressed, so its English says nothing about the language the visitor writes in.
    reply(text, quiet) {
      turn++
      if (!quiet && /[a-z\u0900-\u097f]{2}/i.test(text) && !(flow && text.includes('@'))) { if (hindi.test(text)) tongue = 'hi'; else if (english.test(text)) tongue = 'en' }
      if (flow) return collect(text)
      if (wants.test(flat(text)) && !/\?\s*$/.test(text)) {
        const told = flat(text).split(' ').length > 6 && !/^(start|project)/.test(flat(text))
        flow = { details: told ? text.trim() : '', name: '', email: '' }
        if (name && told) flow.name = name
        return ask()
      }
      const out = answer(text)
      if (out.topic) topic = out.topic
      return out
    },
    drop() { flow = null },
    // One line about where a link leads.
    about(href) {
      if (href.startsWith('mailto:')) return href.slice(7)
      const k = known.find((x) => x.link?.[1] === href), w = work.find((x) => href === `/products/${x.slug}`)
      return w ? w.line : k?.kind === 'article' ? k.name : { service: 'One Of Our Services', tool: 'Technology We Use', group: 'Technologies', industry: 'Industry We Work In', role: 'Role Profile' }[k?.kind] || 'On This Website'
    },
    sent() { const who = flow?.name.split(' ')[0]; flow = null; return { mood: 'love', say: [t(`Sent! Thank you for trusting us with it, ${who}.`, `Bhej diya! Bharosa karne ke liye shukriya, ${who}.`), t('You’ll hear back within one business day. I’m a little excited.', 'Ek business day mein jawab aa jayega. Main to excited hoon.')] } },
    failed: () => ({ mood: 'sorry', say: [t('Oh no, that didn’t go through. Your note is still here, so try once more, or email it.', 'Oh ho, ye nahi gaya. Note yahin hai, ek baar phir try kijiye, ya email kar dijiye.')], card: mail, brief: { ...flow } }),
  }
}
