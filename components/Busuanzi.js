import busuanzi from '@/lib/plugins/busuanzi'
import { useRouter } from 'next/router'
import { useEffect } from 'react'

export default function Busuanzi () {
  const path = useRouter().asPath.split('#')[0]

  useEffect(() => {
    let cancel
    const start = () => {
      cancel = busuanzi.fetch()
    }
    if (document.readyState === 'complete') {
      start()
    } else {
      window.addEventListener('load', start, { once: true })
    }
    return () => {
      window.removeEventListener('load', start)
      cancel?.()
    }
  }, [path])

  return null
}
