import React from "react";

function App() {

  return (
   <div className="max-w-6xl mx-auto px-6 py-5 ">
    <div>
      <div className="relative">
        <img src="./image/logo.png" alt="" />
        <img src="./image/Icons.png" alt="" className="absolute bottom-4 top-9 left-9"/>
      </div>
      <div className="flex flex-col lg:flex-row lg:items-center">
       <div>
         <h1 className="text-5xl font-serif leading-snug mb-4">THE eWatch with the<br/>
         newest microchip<br/>
          technology</h1>
          <p className="text-gray-700">
            Lorem ipsum dolor sit amet, consectetur adipiscing<br/>
             elit. Faucibus in libero risus semper habitant arcu<br/>
              eget. Et integer facilisi eget diam.
          </p>
          <div className="py-2 space-x-8 flex">
            <div className="py-2">
              <button className="border px-12 py-1 rounded-md bg-black text-white hover:bg-white hover:text-black">
              <a href="">Order now</a>
            </button>
            </div>
            <div className="py-2">
              <button className="border px-10 py-1 rounded-md border-rounded hover:bg-black hover:text-white">
              <a href="">Explore more</a>
            </button>
            </div>
          </div>
          <div className="py-20 ">
            <div className="border flex space-x-8 rounded-2xl px-15 py-2 ">
            <img src="./image/1.png" alt="" className="w-20"/>
            <img src="./image/2.png" alt="" className="w-20"/>
            <img src="./image/3.png" alt="" className="w-20"/>
            <img src="./image/4.png" alt="" className="w-20"/>
          </div>
          </div>
       </div>
       <div>
        <img src="./image/Image.png" alt="" className=" h-[700px]"/>
       </div>

      </div>
    </div>
   </div>
  )
}

export default App;
