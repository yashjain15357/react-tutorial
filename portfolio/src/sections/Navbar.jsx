import React from "react";
import { useState } from "react";
import { motion } from "motion/react"
function Navigation() {
    return (
        <ul className="flex-row gap-6 nav-ul sm:flex text-amber-300 ">
            <li className="nav-li">
                <a href="#home" className="nav-link">Home</a>
            </li>
            <li className="nav-li">
                <a href="#home" className="nav-link">About</a>
            </li>
            <li className="nav-li">
                <a href="#home" className="nav-link">Work</a>
            </li>
            <li className="nav-li">
                <a href="#home" className="nav-link">Home</a>
            </li>


        </ul>
    )
}
const Navbar = () => {
    const [isOpen, setIsOpen] = useState(false)
    return <div className="w-full fixed insert-x-0 z-20 backdrop-blur-lg bg-primary/40">
        <div className="mx-auto c-space max-w-7xl">
            <div className="flex items-center justify-between py-2 sm:py-0">
                <a href="" className="text-xl font-bold transition-colors text-neutral-400 hover:text-white ">YASH</a>
                <button onClick={() =>
                    setIsOpen(!isOpen)
                }
                    className="flex cursor-pointer text-neutral-400 hover:text-white focus:outline-none sm:hidden"
                > <img src={isOpen ? "src/assets/close.svg" : "src/assets/menu.svg"} alt="toggle" className="w-6 h-6 " /> </button>

                <nav
                    className="hidden sm:flex">
                    <Navigation />
                </nav>

            </div>
        </div>
        {isOpen ? (<motion.div
            className="block overflow-hidden text-center sm:hidden"
            initial={{opacity:0, x:100}}
            animate={{opacity:1, x:0}}
            style={{maxHeight:"100vh"}}>
            <nav className="pd-5 ">
                <Navigation />
            </nav>
        </motion.div>) : null}

    </div>
}

export default Navbar;


