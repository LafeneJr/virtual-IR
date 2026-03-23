import { Menu, X } from "lucide-react"
import { navitems } from "../constants"
import { useState } from "react"
import { Link, NavLink } from "react-router-dom";

export const Navbar = () => {
    const [mobileDrawerOpen, setMobileDrawerOpen] = useState(false);

    const toggleNavbar = () => {
        setMobileDrawerOpen(!mobileDrawerOpen);
    }

  return (
    <nav className="sticky top-0 z-50 py-3 backdrop-blur-lg border-b border-neutral-700/80">
        <div className="container px-4 mx-auto relative text-5m">
             <div className="flex justify-between items-center">
                <Link to="/">
                <div className="flex item-center flex-shrink-0">
                    <span className="text-2xl font-extrabold text-red-600 -tracking-wider">Virtual-R</span>
                </div>
                </Link>
                <ul className="hidden lg:flex ml-14 space-x-20">
                    {navitems.map((item, index) => (
                        <li key={index}>
                            <NavLink to={item.to}>
                                {item.label}
                            </NavLink>
                        </li>
                    ))}
                </ul>
                <div className="hidden lg:flex justify-center space-x-12 items-center">
                    <a href="#" className="py-2 px-3 border rounded-md hover:bg-amber-700">
                        Sign In
                    </a>
                    <a href="#"
                    className="bg-gradient-to-r from-orange-500 to-orange-800 py-2 px-3 rounded-b-md shadow">
                        Create Account
                    </a>
                </div>
                <div className="lg:hidden md:flex flex-col justify-end">
                    <button onClick={toggleNavbar}>
                        {mobileDrawerOpen ? <X /> : <Menu />}
                    </button>
                </div>  
            </div>
            {mobileDrawerOpen && (
                <div className="fixed right-0 z-20 bg-neutral-900 w-full p-12 flex flex-col justify-center items-center lg:hidden">
                    <ul>
                        {navitems.map((item, index) => (
                            <li key={index} className="py-4">
                                <NavLink to={item.to}>
                                    {item.label}
                                </NavLink>
                            </li>
                        ))}
                    </ul>
                    <div className="flex space-x-6 items-center">
                        <a href="#" className="py-2 px-3 border rounded-md hover:bg-amber-700">
                            Sign In
                        </a>
                        <a href="#"
                        className="bg-gradient-to-r from-orange-500 to-orange-800 py-2 px-3 rounded-b-md shadow">
                            Create Account
                        </a>
                    </div>
                </div>
            )}
        </div>
    </nav>
  )
}
