import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'

/*Parent Layout */
import Parent from './Parent'

/*Pages */
import Home from './Pages/Home'
import Contact from './Pages/Contact'
import Packages from './Pages/Packages' 
import Register from './Pages/Register'
import About from './Pages/About'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import Login from './Authenticationpage/Login'
import Signup from './Authenticationpage/Signup'



// create Router

const router = createBrowserRouter([
  {
    path:"/",
    element:<Parent/>,
    children:[
      {
        index:true,
        element:<Home/>
      },{
        path:"Home",
        element:<Home/>
      },{
        path:"contact",
        element:<Contact/>
      },
      {
        path:"about",
        element:<About/>
      },
      {
        path:"packages",
        element:<Packages/>
      },{
        path:"register",
        element:<Register/>,
        children:[
          {
            path:"login",
            element:<Login/>
          },
          {
            path:"Signup",
            element:<Signup/>
          }
        ]
      }
    ]
  }
])







createRoot(document.getElementById('root')).render(
  <StrictMode>
<RouterProvider router={router}/>
  </StrictMode>,
)
