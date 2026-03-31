import React from 'react'
import User from './getusers/User'
import "./App.css"
import {createBrowserRouter, RouterProvider} from "react-router-dom"
import AddUser from './adduser/AddUser'
import Update from './updateuser/Update'
const App = () => {
  const route =createBrowserRouter([
    {
      path:"/",
      element:<User/>,
    },
    {
      path:"/add",
      element:<AddUser/>
    },
    {
      path:"/update/:id",
      element:<Update/>,
    },
  ])
  return (
    <div className='App'>
      <RouterProvider router={route}></RouterProvider>
    </div>
  )
}

export default App
