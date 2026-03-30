"use client";

import { FacebookIcon, LinkedinIcon, YoutubeIcon, } from "lucide-react";
import Link  from "next/link";


export default function Footer(){
  return(
    <div className="max-w-full">
      <div className=" mt-40 relative bg-navcolor grid grid-cols-1 md:grid-cols-1   ">
        <div className="mx-8 ">
          <div className=" mt-4 mb-4 flex items-center gap-2">
            <img src="/logobello.png" alt="Logo of the company" className=" size-16" />
            <h1 className=" font-pacifico text-2xl text-amber-900">Bello Bakery </h1>
          </div>
          <div  className=" my-4  text-amber-900">
              <p className=" font-pacifico leading-relaxed text-xl mb-6">Freshly Baked Goodness Delivered to Your Doorstep.</p>
          </div>
        </div>

        <div className=" mx-8  text-amber-900 mb-4 flex flex-row gap-2" >

          <h1 className=" font-bold text-2xl mt-4 mb-4">Quick Links</h1>
          <div className=" flex flex-row  gap-50 mt-5 ml-30">
            <Link href="/" className=" hover:text-gray-900 transition">Home</Link>
            <Link href="/about" className=" hover:text-gray-900 transition">Menu</Link>
            <Link href="/project" className=" hover:text-gray-900 transition">About Us</Link>
            <Link href="/contact" className=" hover:text-gray-900 transition">Contact</Link>
          </div>
        </div>



        
      </div>
        <div className="  flex justify-center text-center bg-navcolor py-4 ">
          <p className="text-amber-900 mx-8  border-t-2  border-amber-900 w-full max-w-6xl mb-0 ">
             {new Date().getFullYear()}.  All rights reserved.
          </p>
        </div>
    </div>


  );
}