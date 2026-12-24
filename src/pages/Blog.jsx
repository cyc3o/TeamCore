import { useState } from 'react'
import PageTop from '../components/PageTop.jsx'
import Cta from '../components/Cta.jsx'
import { Footer } from '../sections/Bottom.jsx'
import { articles, blogCategories } from '../pagedata.js'
import { Eyebrow } from '../components/ui.jsx'
import { Cards } from './parts.jsx'
import FrontPage from './blog/FrontPage.jsx'
import Lines from './blog/Lines.jsx'
import Picker from './blog/Picker.jsx'
import './blog/blog.css'

export const PostCards = ({ items }) => (
  <Cards className="post-cards" items={items} render={(p, i) => (
    <a key={p.slug} href={`/blog/${p.slug}`} style={{ '--i': i }}>
      <img src={`/assets/pages/${p.photo}.webp`} alt="" loading="lazy" />
      <p>{p.category} · {p.read}</p>
      <h3>{p.title}</h3>
      <span className="read-on">Read Article</span>
    </a>
  )} />
)

export default function Blog() {
  const [pick, setPick] = useState(blogCategories[0])
  return (
    <>
      <PageTop pic="blog" crumb="Blog" title={<>Ideas for Building<br />What's Next.</>}
        lead="Practical perspectives on software, product strategy, emerging technology and the decisions that turn ambitious ideas into meaningful digital products." />
      <main>
        <section className="paper block">
          <div className="wrap">
            <div className="bl-top">
              <div>
                <Eyebrow>LATEST ARTICLES</Eyebrow>
                <h2>Perspectives Worth Sharing.</h2>
                <p>Ideas from our work across strategy, design, technology and engineering.</p>
              </div>
              <Picker items={blogCategories} value={pick} onPick={setPick} label="Article categories" />
            </div>
            <FrontPage items={articles} pick={pick === blogCategories[0] ? '' : pick} />
          </div>
        </section>
        <section className="paper block bl-ideas">
          <div className="wrap">
            <Eyebrow>THE CENTRAL IDEAS</Eyebrow>
            <h2>One Line From Each Article.</h2>
            <Lines items={articles} />
          </div>
        </section>
        <Cta title="Have an Idea You'd Like to Explore?" action="Start a conversation" second="Explore our services" secondHref="/services"
          text="Bring us the challenge, context and ambition. We'll help turn them into technology that works." />
      </main>
      <Footer />
    </>
  )
}
