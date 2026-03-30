"use client";

import { useState } from "react";
import { User, Menu, SearchIcon, ShoppingCart, X } from "lucide-react";
import Link from "next/link";
import { motion } from "framer-motion";

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <>
      {/* Navbar */}
      <nav className="fixed top-0 z-50 w-full bg-navcolor backdrop-blur border-b-2 border-amber-900 ">
        <div className="mx-auto max-w-7xl px-4">
          <div className="flex h-20 items-center justify-between">
            {/* logo */}
            <Link href="/" className="flex items-center justify-center text-2xl font-bold text-amber-900 gap-2">
              <img src="/logobello.png" alt="Logo of the company" className="size-16"/>
              <h1 className=" font-pacifico text-3xl text-amber-900">Bello Bakery </h1>
            </Link>

            {/* Desktop Menu */}
            <div className=" hidden md:flex items-center gap-8 text-sm">
              <NavItem href="/">Home</NavItem>
              <NavItem href="/menu">Menu</NavItem>
              <NavItem href="/about">About Us</NavItem>
              <NavItem href="/contact">Contact</NavItem>
            </div>

            <div className=" hidden md:flex items-center gap-8">
              <div>
              <input type="text"
              placeholder="Search items" 
              className=" rounded-full border-2 border-amber-900 bg-pink-100 px-4 py-2 placeholder:text-amber-900/60 placeholder:italic font-extralight " />

              <SearchIcon size={16} 
              className=" inline-block text-amber-900 -translate-x-7 border-amber-900" />
              </div>

              <NavItem href="/cart" className="text-amber-900">
                <ShoppingCart size={24} /> 
              </NavItem>
              <User size={24} className=" text-amber-900" />
            </div>

             {/* Mobile Menu Button  */}
            <button
              onClick={() => setOpen(true)}
              className="md:hidden text-amber-900 hover:text-white"
            >
              <Menu size={26} />
            </button>

          </div>
        </div>
      </nav>

      {/* overlay  */}
      {open &&(
        <div
          onClick={()=> setOpen(false)}
          className="fixed inset-0 z-40 bg-gray-400"  />
        
      )}

      {/* Mobile Sidebar */}
      <sidebar
        className={`fixed left-0 top-0 z-50 h-full w-72 bg-zinc-950 border-r border-zinc-800 transform transition-transform duration-300 ${open ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div className="flex items-center justify-between p-4 border-b border-zinc-800">
          <span className="text-lg font-semibold text-white">Menu</span>
          <button
            onClick={() => setOpen(false)}
            className="text-amber-900 hover:text-white"
          >
            <X size={22} />
          </button>
        </div>

        {/* Mobile Menu */}
        <div className=" flex flex-col gap-2 p-4 text-sm">
          <MobileNavItem href="/">Home</MobileNavItem>
          <MobileNavItem href="/pages/menu">Menu</MobileNavItem>
          <MobileNavItem href="/about">About Us</MobileNavItem>
          <MobileNavItem href="/contact">Contact</MobileNavItem>

        </div>

      </sidebar>
    </>
  );
    
  function NavItem({ href, children }) {
    return (
      <Link href={href} className="text-amber-900 hover:text-gray-900 transition">
        {children}
      </Link>
    );
  }

    function MobileNavItem({ href, children }) {
    return (
      <Link
        href={href}
        className="rounded-lg px-3 py-2 text-amber-900 hover:bg-amber-900 hover:text-gray-900 transition"
      >
        {children}
      </Link>
    );
  }
}
