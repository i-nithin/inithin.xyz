import Image from "next/image"
import nithin from "@/assets/images/nithin.png"

const Hero = () => {
    return(
        <div className="min-h-screen z-100"> 
        <div className="flex flex-col w-[70%] mx-auto h-[400px]">
            <Image src={nithin} alt="nithin" width={400} height={5} className="h-[150px] mt-50 md:mt-30 md:ml-30 " />
            <div className="flex gap-3 md:ml-100 items-center cursor-pointer">
                <h1 className="text-[60px] text-white">Adventure</h1>
                <div className="h-15 w-12 bg-white rounded-xl">
                    <div className="h-15 w-12 bg-red-100 rounded-xl rotate-210 ml-2"></div>
                </div>
                <h1 className="text-[60px] text-white">.</h1>
            </div>
        </div>
        </div>
    )
}

export default Hero