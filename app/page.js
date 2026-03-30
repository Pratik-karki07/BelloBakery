"use client";

import { motion } from "framer-motion";
import Carousel from "@/components/Carousel";

export default function Home() {
  return (
      
      <div className=" min-h-screen bg-pink-100/40 text-amber-900 max-w-full overflow-x-hidden">
        <Carousel />
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 1 }}
        >
        </motion.div>
          

          <div className=" grid grid-cols-2 mt-15 ml-20 items-center gap-20">
            <div className=" grid grid-cols-1 ">
              <h1 className=" text-3xl font-bold font-pacifico">
                Make us a part of your celebration!
              </h1>

              <p className=" font-xl mt-5 ">
                We make different types of cakes, pastries and all the baked goodies 
                for your special occasions.
                We  also deliver you a perfect sweet snacks for your everyday cravings.
              
              </p>
              <button className=" bg-amber-900 hover:bg-amber-700/80 text-white font-bold py-2 px-4 rounded-full mt-5 w-60">
                Explore Our Menu
              </button>
            </div>

            <div>
              <img src="HomepageCake.jpg" alt="A delicious cake" className=" rounded-full" />
            </div>

          </div>

          <div className=" bg-linear-to-r from-navcolor/50 to-navcolor">
            <div 
            className=" grid grid-cols-2 mt-20 items-center gap-20 mx-20"
            >

              <h1 className=" text-amber-900 text-3xl font-bold font-pacifico pl-20">
                Try our best Selling...
              </h1>

              <p className=" text-amber-900 text-xl border-l-2 border-amber-900 pl-20 flex "> 
                Here is our best creation that every customer craves. 
                Lightness, fluffiness, and sweetness all in one bite.
                Start from our classic cakes to our specialty pastries,
                each item is crafted with love to ensure a delightful experience.
              </p>
            </div>

            {/* <div className=" grid grid-cols-2 gap-4">
                <img src="Cake.jpg"
                alt="Best Selling Cake" 
                className=" rounded-xl shadow-lg shadow-amber-900/50 size-20"/>

                <img src="Cake.jpg"
                alt="Best Selling Cake" 
                className=" rounded-xl shadow-lg shadow-amber-900/50"/>
              </div> */}
          </div>


      </div>

  );
}
