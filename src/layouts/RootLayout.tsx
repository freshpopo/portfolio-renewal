import { useEffect, useRef } from 'react'
import { Outlet, useLocation } from 'react-router'
import Header from '../components/layout/Header'
import Footer from '../components/layout/Footer'

export default function RootLayout() {
  const { pathname } = useLocation()
  const mainRef = useRef<HTMLElement>(null)
  const previousPath = useRef(pathname)

  useEffect(() => {
    if (previousPath.current !== pathname) {
      window.scrollTo({ top: 0, behavior: 'instant' })
      mainRef.current?.focus({ preventScroll: true })
      previousPath.current = pathname
    }
  }, [pathname])

  return (
    <>
      <Header />
      <main ref={mainRef} className="container" tabIndex={-1} id="main-content">
        <Outlet />
      </main>
      <Footer />
    </>
  )
}
