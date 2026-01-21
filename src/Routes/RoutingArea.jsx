import React from 'react'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import App from '../App'
import Amazon from '../Amazon/Amazon'
import store from '../Utility/Store'
import { Provider } from 'react-redux'
import Dashboard from '../Dashboard/Dashboard'

const RoutingArea = () => {
    const ways = createBrowserRouter([
        {path:"/",element:<App/>,children:[
           {path:"/",element:<Amazon/>},
           {path:"/dashboard",element:<Dashboard/>},

        ]}
    ])
  return (
    <Provider store={store}>

     <RouterProvider router={ways}/>
      
    </Provider>
  )
}

export default RoutingArea