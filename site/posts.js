// =============================================================================
// POSTS — the list of blog posts shown on blog.html and (latest 3) on the home page.
//
// Each post is a plain HTML file in blog/. To add one:
//   1. Copy blog/_template.html to blog/<id>.html and write the post there.
//   2. Add an entry below. Newest posts appear first automatically.
//
// Fields:
//   id        URL-safe slug, matches the file name: blog/<id>.html
//   title     post title
//   date      'YYYY-MM' (or 'YYYY-MM-DD')
//   summary   one sentence shown under the title in lists
//   url       'blog/<id>.html'
// =============================================================================

window.POSTS = [
  {
    id: 'money-never-moves-twice',
    title: 'Money should never move twice',
    date: '2026-12',
    summary: 'Idempotency, bounded concurrency and honest timeouts: what building a payment system in Go is teaching me.',
    url: 'blog/money-never-moves-twice.html',
  },
];
