import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import Home from "./Pages/Home"
import Auth from './pages/Auth'
import Layout from './pages/Layout'
import ProtectedRoute from './components/ProtectedRoute'
import Dashboard from './pages/Dashboard'
import Register from './pages/Register'



const routes = createBrowserRouter([
  {
    path: "/",
    element: <Layout />,
    children: [
      {
        path: "/",
        element: <Home />
      },
    ]
  },

  {
    path: "/auth",
    element: <Auth />
  },

  {
    path: "/register",
    element: <Register />
  },

  {
    path: "/dashboard",
    element: (
      <ProtectedRoute>
        <Dashboard />
      </ProtectedRoute>
    )
  }

])




const App = () => {
  return (
    <RouterProvider router={routes} />
  )
}

export default App