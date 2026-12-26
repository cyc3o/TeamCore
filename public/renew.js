// A tab opened before the site was updated asks for scripts that are gone and is given this one instead (see server/index.js and
// vercel.json). It loads the new version, at most once in 30 seconds.
const old = +sessionStorage.fresh || 0
if (Date.now() - old > 30000) { sessionStorage.fresh = Date.now(); location.reload() }
throw new Error('This page was from an older version of the site')
