import PageTop from '../components/PageTop.jsx'
import { Footer } from '../sections/Bottom.jsx'
import { Button } from '../components/ui.jsx'
import NotFoundPuzzle from './notfound/NotFoundPuzzle.jsx'
import NotFoundWays from './notfound/NotFoundWays.jsx'
import './notfound/notfound.css'

export default function NotFound() {
  return (
    <>
      <PageTop className="nf-top" crumb="Not Found" title="This Page Isn't Here."
        lead="The address does not match anything on the site. It may have moved, or the link may be wrong.">
        <div className="actions">
          <Button href="/">Back to home</Button>
          <Button href="/contact" variant="text">Tell us what you were looking for</Button>
        </div>
      </PageTop>
      <main>
        <section className="paper block nf-block">
          <div className="wrap nf-page"><NotFoundPuzzle /><NotFoundWays /></div>
        </section>
      </main>
      <Footer />
    </>
  )
}
