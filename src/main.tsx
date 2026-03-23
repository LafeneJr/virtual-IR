import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import { App } from './App.tsx'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import WorkFlow from './components/WorkFlow.tsx'
import Testimonial from './components/Testimonial.tsx'
import Pricing from './components/Pricing.tsx'
import FeatureSection from './components/Features.tsx'
import HeadSection from './components/HeadSection.tsx'

const router = createBrowserRouter ([
  {
    path: "/",
    element: <App />,
    children: [
      {
        index: true,
        element: <HeadSection />
      },

      {
        path: "workflow",
        element: <WorkFlow />,
      },

      {
        path: "testimonials",
        element: <Testimonial />,
      },

      {
        path: "pricing",
        element: <Pricing />,
      },

      {
        path: "features",
        element: <FeatureSection />,
      },
    ]
  }
])

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>
)
