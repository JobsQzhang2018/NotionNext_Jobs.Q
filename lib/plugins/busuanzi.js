const keys = ['site_pv', 'page_pv', 'site_uv']

function fetch () {
  const callbackName = 'BusuanziCallback_' + Math.floor(1099511627776 * Math.random())
  const script = document.createElement('script')
  script.src = '//busuanzi.ibruce.info/busuanzi?jsonpCallback=' + callbackName
  script.referrerPolicy = 'no-referrer-when-downgrade'

  for (const key of keys) {
    for (const element of document.getElementsByClassName('busuanzi_container_' + key)) {
      element.style.display = 'none'
    }
  }

  const cleanup = () => {
    clearTimeout(timer)
    script.remove()
    delete window[callbackName]
  }
  const timer = setTimeout(cleanup, 3000)
  script.onerror = cleanup
  window[callbackName] = data => {
    cleanup()
    for (const key of keys) {
      if (!/^\d+$/.test(data?.[key])) continue
      for (const element of document.getElementsByClassName('busuanzi_value_' + key)) {
        element.textContent = data[key]
      }
      for (const element of document.getElementsByClassName('busuanzi_container_' + key)) {
        element.style.display = 'inline'
      }
    }
  }
  document.head.appendChild(script)
  return cleanup
}

module.exports = { fetch }
