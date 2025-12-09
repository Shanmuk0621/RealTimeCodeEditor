import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import { Toaster } from 'react-hot-toast'   // ✅ FIXED

import Home from "../src/pages/Home.jsx"
import CodeEditor from "../src/pages/CodeEditor.jsx"
import Room from './pages/Room.jsx'
import PricingSection from './pages/Pricing.jsx'
import FeaturesSection from './pages/Features.jsx'

const router = createBrowserRouter([
  {
    path: "/",
    element: <App />,
    children: [
      {
        path: "/",
        element: <Home />
      },
      {
        path: "/room",
        element: <Room />
      },
      {
        path: "/editor/:roomId",
        element: <CodeEditor />
      },
      {
        path: "/pricing",
        element: <PricingSection />
      },
      {
        path: "/features",
        element: <FeaturesSection />
      }
    ]
  }
])

createRoot(document.getElementById('root')).render(
  <>
    <RouterProvider router={router} />
    <Toaster 
      position="top-right" 
      toastOptions={{
        success: {
          style: { background: "#4aed88", color: "#fff" }  // ✅ corrected syntax
        }
      }} 
    />
  </>,
)
