import React from 'react'
import { createBrowserRouter, RouterProvider, Outlet } from 'react-router-dom'
import { BlogProvider } from './context/Context'
import ScrollToTop from "./ScrollToTop"

// Pages
import Home from './Home'
import About from './pages/about/About'
import Blogs from './pages/Blog/Blogs'

// Layout Component - սա թույլ է տալիս կրկնվող բաները պահել մի տեղում
const AppLayout = () => (
  <>
    <ScrollToTop />
    <Outlet /> {/* Այստեղ կտեղադրվեն քո էջերը (Home, About և այլն) */}
  </>
)

const App = () => {
  const router = createBrowserRouter([
    {
      element: <AppLayout />, // Բոլոր էջերը կունենան ScrollToTop ավտոմատ
      children: [
        {
          path: '/',
          element: <Home />,
        },
        {
          path: '/about',
          element: <About />,
        },
        {
          path: '/blogs/:name',
          element: (
            <div className='w-screen'>
              <Blogs />
            </div>
          ),
        },
      ],
    },
  ])

  return (
    <BlogProvider>           
      <RouterProvider router={router} />
    </BlogProvider>
  )
}

export default App