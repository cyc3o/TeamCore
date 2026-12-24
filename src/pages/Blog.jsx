import { useState } from 'react'
import PageTop from '../components/PageTop.jsx'
import Cta from '../components/Cta.jsx'
import { Footer } from '../sections/Bottom.jsx'
import { articles, blogCategories } from '../pagedata.js'
import { Cards, Segments, SplitHead } from './parts.jsx'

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
  const shown = pick === blogCategories[0] ? articles : articles.filter((p) => p.category === pick)
  return (
    <>
      <PageTop pic="blog" crumb="Blog" title={<>Ideas for Building<br />What's Next.</>}
        lead="Practical perspectives on software, product strategy, emerging technology and the decisions that turn ambitious ideas into meaningful digital products." />
      <main>
        <section className="paper block">
          <div className="wrap">
            <SplitHead eyebrow="LATEST ARTICLES" title={<>Perspectives Worth<br />Sharing.</>}>
              <p>Ideas from our work across strategy, design, technology and engineering.</p>
            </SplitHead>
            <Segments items={blogCategories} value={pick} onPick={setPick} label="Article categories" />
            <PostCards key={pick} items={shown} />
          </div>
        </section>
        <Cta title="Have an Idea You'd Like to Explore?" action="Start a conversation" second="Explore our services" secondHref="/services"
          text="Bring us the challenge, context and ambition. We'll help turn them into technology that works." />
      </main>
      <Footer />
    </>
  )
}
