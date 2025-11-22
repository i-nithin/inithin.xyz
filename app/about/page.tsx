import aboutf from '@/assets/images/aboutf.png'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import Image from 'next/image'

const page = () => {
    return (
        <section>
            <div className='md:w-[35%] w-[90%] mx-auto'>
                <Image src={aboutf} alt="about" width={200} height={200} className='mx-auto'/>
                <div className='w-full flex flex-col -mt-12'>
                    <div className='flex items-center gap-2'>
                        <Avatar className="h-15 w-15 border">
                            <AvatarImage src="https://media.licdn.com/dms/image/v2/D5603AQGzXAr367o5ew/profile-displayphoto-crop_800_800/B56ZqnfRPrIcAI-/0/1763746584023?e=1765411200&v=beta&t=IQhsaPJdYEykxmt51nwQGEbbWLH-orW5X0MhsjxjgGo" />
                            <AvatarFallback>N</AvatarFallback>
                        </Avatar>
                        <div className='ml-6'>
                            <h1 className='text-white text-3xl font-semibold'>Nithin Kumar S</h1>
                            <p className='text-white text-xl font-semibold'>Software Engineer</p>
                        </div>
                    </div>
                </div>
            </div>
            
            <div className='h-[500px] md:h-[450px] md:w-[35%] w-[90%] mx-auto mt-6 flex flex-col gap-6 overflow-y-scroll'>             
                <p className='text-white text-base font-semibold leading-relaxed text-justify'>
                    Spent two amazing years coding in Dubai, turning coffee into code and making backend magic happen! Before that, I kicked off my tech journey with a Bachelor's in Computer Science, where I discovered my inner techno-nerd. I'm all about exploring new technologies and geeking out over cool frameworks. When I'm not glued to my keyboard, you'll probably find me traveling, collecting memories, and sharing my adventures on my blog – go take a peek!
                </p>
                <div className='mt-2'>
                    <h2 className='text-yellow-300 text-2xl font-semibold mb-4'>Work Experience</h2>
                    <div className='flex flex-row gap-6'>
                        <Avatar className="h-10 w-10 border">
                            <AvatarImage src="https://media.licdn.com/dms/image/v2/D560BAQFtgqsF92T18g/company-logo_200_200/company-logo_200_200/0/1684868867568/userflow_logo?e=1765411200&v=beta&t=4PY1y0oIFxC5t2qObacjtgHTUZlZSIogVA1lvw0LVV0" />
                            <AvatarFallback>N</AvatarFallback>
                        </Avatar>
                        <div className='ml-2'>
                            <h1 className='text-white text-lg font-semibold'>Userflow</h1>
                            <p className='text-white text-sm font-normal'>Software Engineer</p>
                        </div>
                        <div>
                            <p className='text-white text-base font-semibold'>Nov 2023 - Present</p>
                        </div>
                    </div>
                    <div className='flex flex-row gap-6 mt-6'>
                        <Avatar className="h-10 w-10 border">
                            <AvatarImage src="https://media.licdn.com/dms/image/v2/D4E0BAQGgPyVdtdajbQ/company-logo_100_100/company-logo_100_100/0/1719256142277/mazosolutions_logo?e=1765411200&v=beta&t=1aVfzFKwM2DQ2SAy-7LaYQRWV1StNNymmcP6-v9ZLwM" />
                            <AvatarFallback>N</AvatarFallback>
                        </Avatar>
                        <div className='ml-2'>
                            <h1 className='text-white text-lg font-semibold'>Mazo Solutions</h1>
                            <p className='text-white text-sm font-normal'>Frontend Developer Intern</p>
                        </div>
                        <div>
                            <p className='text-white text-base font-semibold'>Jan 2023 - Jul 2023</p>
                        </div>
                    </div>
                </div>
                <div className='mt-2'>
                    <h2 className='text-yellow-300 text-2xl font-semibold mb-4'>Education</h2>
                    <div className='flex flex-row gap-6 mt-6'>
                        <Avatar className="h-10 w-10 border">
                            <AvatarImage src="https://media.licdn.com/dms/image/v2/C560BAQFl1P_Atk4SqA/company-logo_100_100/company-logo_100_100/0/1630665075814/jaindeemedtobeuniversity_logo?e=1765411200&v=beta&t=o2upIZacl1xFSK780F708GY1NVvtfddUAll-8DchF14" />
                            <AvatarFallback>N</AvatarFallback>
                        </Avatar>
                        <div className='ml-2'>
                            <h1 className='text-white text-lg font-semibold'>Master of Computer Application</h1>
                            <p className='text-white text-sm font-normal'>Jain University (online)</p>
                        </div>
                        <div>
                            <p className='text-white text-base font-semibold'>2022 - 2024</p>
                        </div>
                    </div>
                    <div className='flex flex-row gap-6 mt-6'>
                        <Avatar className="h-10 w-10 border">
                            <AvatarImage src="https://media.licdn.com/dms/image/v2/D560BAQEgxZ2WlrCIeg/company-logo_100_100/company-logo_100_100/0/1714650077723/sjcbengaluru_logo?e=1765411200&v=beta&t=c86jBSldYenuO0gWCrnZCTd0_AhxjowfK-JVF1UxrMw" />
                            <AvatarFallback>N</AvatarFallback>
                        </Avatar>
                        <div className='ml-2'>
                            <h1 className='text-white text-lg font-semibold'>B.Sc. Physics, Mathematics, Computer Science</h1>
                            <p className='text-white text-sm font-normal'>St. Joseph's College</p>
                        </div>
                        <div>
                            <p className='text-white text-base font-semibold'>2019 - 2022</p>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    )
}

export default page