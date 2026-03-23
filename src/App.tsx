import { Outlet } from "react-router-dom"
import { Footer } from "./components/Footer"
import { Navbar } from "./components/Navbar"

export const App = () => {
  return (
    <>
    <Navbar />
    <div className="max-w-7xl mx-auto pt-20 px-6">
      <main>
      <Outlet />
      </main>
      <Footer />
    </div>
    </>
  )
}
