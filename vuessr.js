const { createSSRApp, h } = require('vue')
const { renderToString } = require('@vue/server-renderer')
const server = require('express')()
const template = require('node:fs').readFileSync(require('node:path').join(__dirname, 'index.template.html'), 'utf8')

server.get('*', async (req, res) => {
  try {
    const app = createSSRApp({ render: () => h('div', { class: 'cs' }, '访问的 URL 是： ' + req.url) })
    const content = await renderToString(app)
    res.type('html').send(template.replace('<!--vue-ssr-outlet-->', () => content))
  } catch {
    res.status(500).end('Internal Server Error')
  }
})

if (require.main === module) server.listen(8180)
module.exports = server
