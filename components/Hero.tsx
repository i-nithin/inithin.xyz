import Image from "next/image"
import nithin from "@/assets/images/nithin.png"
import heartf from "@/assets/images/heartf.png"
import background from "@/assets/images/background.png"

const Hero = () => {
    return(
<div className="min-h-screen relative"> 
  <div className="flex flex-col w-[70%] mx-auto min-h-[400px]">
    <Image 
      src={nithin} 
      alt="nithin" 
      width={400} 
      height={150} 
      className="h-[150px] mt-20 md:mt-25 md:ml-30" 
    />
    <div className="flex flex-col md:flex-row md:ml-80 cursor-pointer items-center gap-3">
      <Image 
        src={heartf}  
        alt="heart" 
        width={100} 
        height={100} 
        className="mx-auto md:mx-0"
      />
      <div className="flex flex-row gap-3 items-center">
        <h1 className="text-4xl md:text-5xl md:text-6xl text-white font-bold">Vibe Coding</h1>
          <div className="md:h-15 h-12 w-9 md:w-12  bg-white rounded-xl">
          <div className="md:h-15 md:w-12 h-12 w-9 bg-red-100 rounded-xl rotate-210 ml-2 p-0 overflow-hidden">
            <Image 
              src={background}  
              alt="background decoration" 
              className="object-cover h-full w-full rotate-210" 
            />
          </div>
        </div>
        <h1 className="text-5xl md:text-6xl text-white">.</h1>
      </div>
    </div>
  </div>
</div>
    )
}

export default Hero