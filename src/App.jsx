import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import Home from "./Pages/Home"
import Auth from './pages/Auth'
import Layout from './pages/Layout'
import ProtectedRoute from './components/ProtectedRoute'
<<<<<<< Updated upstream
import Dashboard from './pages/Dashboard'
import Register from './pages/Register'
=======
import AddProducts from './pages/dashboard/AddProducts'
import DashboardLayout from './pages/dashboard/DashboardLayout'
import Products from './pages/dashboard/Products'
import Dashboard from './pages/dashboard/Dashboard'

>>>>>>> Stashed changes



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
<<<<<<< Updated upstream
    element: (
      <ProtectedRoute>
        <Dashboard />
      </ProtectedRoute>
    )
  }
=======
    element: <DashboardLayout />,
    children: [
      {
        path: "/dashboard",
        element: <Dashboard />
      },
      {
        path: "/dashboard/products",
        element: <Products />
      },
      {
        path: "/dashboard/addproducts",
        element: <AddProducts />
         
      },

    ]
  },

>>>>>>> Stashed changes

])




const App = () => {
  return (
    <RouterProvider router={routes} />
  )
}

export default App