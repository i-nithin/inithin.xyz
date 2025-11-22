import { Avatar, AvatarFallback, AvatarImage } from "./ui/avatar"
import Image from "next/image"
import google from "@/assets/images/google.png"
import github from "@/assets/images/github.png"
import linkedin from "@/assets/images/linkedin.png"
import twitter from "@/assets/images/twitter.png"
import Link from "next/link"
import { FileText } from "lucide-react"

const HoverCards = ({item}: {item: string}) => {

    switch(item){
        case "Home":
            return null
        case "About":
            return(
                <div className="flex justify-between gap-2 p-2">
          <Avatar className="h-15 w-15">
            <AvatarImage src="https://media.licdn.com/dms/image/v2/D5603AQGzXAr367o5ew/profile-displayphoto-crop_800_800/B56ZqnfRPrIcAI-/0/1763746584023?e=1765411200&v=beta&t=IQhsaPJdYEykxmt51nwQGEbbWLH-orW5X0MhsjxjgGo" />
            <AvatarFallback>VC</AvatarFallback>
          </Avatar>
          <div className="space-y-1">
            <h4 className="text-sm font-semibold text-white">Nithin Kumar</h4>
            <p className="text-sm text-white">
              Software Engineer
            </p>
          </div>
        </div>
            )
        case "Code":
            return(
                <div>
                    Code
                </div>
            )
        case "Books":
            return(
                <div>
                    Books
                </div>
            )
        case "Mail":
            return(
                <div className="py-2">
                    <div className="flex justify-between gap-4">
                        <Link href="mailto:nithinkmr2001@gmail.com" className="cursor-pointer">
                        <Avatar className="h-[30px] w-[30px] bg-white">
                            <div className="relative h-full w-full">
                                <Image 
                                    src={google} 
                                    alt="google" 
                                    fill
                                    className="object-cover rounded-full"
                                />
                            </div>
                        </Avatar>
                        </Link>
                        <Link href="https://github.com/i-nithin" className="cursor-pointer">
                        <Avatar >
                            <Image src={github} alt="github" width={50} height={50}/>
                            <AvatarFallback>VC</AvatarFallback>
                        </Avatar>
                        </Link>
                        <Link href="https://x.com/inithink" className="cursor-pointer">
                        <Avatar>
                            <Image src={twitter} alt="twitter" width={50} height={50}/>
                            <AvatarFallback>VC</AvatarFallback>
                        </Avatar>
                        </Link>
                        <Link href="https://linkedin.com/in/i-nithin" className="cursor-pointer">
                        <Avatar>
                            <Image src={linkedin} alt="linkedin" width={50} height={50}/>
                            <AvatarFallback>VC</AvatarFallback>
                        </Avatar>
                        </Link>
                    </div>
                </div>
            )
        case "Docs":
            return (
                <Link href="/">
                <div className="py-2 flex text-white items-center justify-center hover:text-blue-500">
                    <FileText className="w-5 h-5" />
                    <p className="ml-2">nithin.resume</p>
                </div>
                </Link>
            )
    }

    return(
        <div >
           Hover card {item}
        </div>
    )
}

export default HoverCards