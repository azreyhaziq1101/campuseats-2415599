import { Suspense } from 'react'
import { Outlet } from 'react-router'
import { useAuth } from '../hooks/useAuth.js'
import Header from './Header.jsx'
import Footer from './Footer.jsx'
import { Loading } from './Status.jsx'

function Layout() {
  const { user } = useAuth()
  return (
    <>
      <Header />
      <main className="container" key={user?.uid ?? 'guest'}>
        <Suspense fallback={<Loading />}>
          <Outlet />
        </Suspense>
      </main>
      <Footer />
    </>
  )
}

export default Layout