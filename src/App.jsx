import React from 'react'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import Layout from './router/Layout'
import {About,Contact,Home,Service} from './router/pages/page'
const App = () => {
  const router = createBrowserRouter([
    {
      path:'/',
      element: <Layout />,
      children:[
        {
          index: true,
          element: <Home />
        },
        {
          path:'about',
          element:<About />
        },
        {
          path:'service',
          element: <Service />
        },
        {
          path:'contact',
          element: <Contact />
        }
      ]
    }
  ])
  return (
    <RouterProvider router={router} />
  )
}

export default App