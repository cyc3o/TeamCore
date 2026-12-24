import PageTop from '../components/PageTop.jsx'
import { Footer } from '../sections/Bottom.jsx'
import { Button } from '../components/ui.jsx'

export default function NotFound() {
  return (
    <>
      <PageTop crumb="Not found" title="This page isn't here."
        lead="The address does not match anything on the site. It may have moved, or the link may be wrong.">
        <div className="actions">
          <Button href="/">Back to home</Button>
          <Button href="/contact" variant="text" icon="arrow-light.svg">Tell us what you were looking for</Button>
        </div>
      </PageTop>
      <main><section className="paper block" /></main>
      <Footer />
    </>
  )
}
