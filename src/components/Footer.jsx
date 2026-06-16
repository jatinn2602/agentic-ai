import assets from "../assets/assets"


const Footer = ({theme}) => {
  return (
    <div className="bg-slate-50 dark:bg-gray-800 pt-10 sm:pt-10 px-4 py-10 sm:px-10 lg:px-24 xl:px-40">
        <div className="flex justify-between lg:items-center max-lg:flex-col gap-20">
            <div className="space-y-5 text-sm text-gray-700 dark:text-gray-400 ">
                <img src={theme==='dark'?assets.logo_dark:assets.logo} alt="" />
                <p className="max-w-md">From strategy to executive, we craft digital solutions that move your buisness forward.</p>

                <ul className="flex gap-8">
                    <li> <a className="hover:text-primary" href="#hero">Hero</a></li>
                    <li> <a className="hover:text-primary" href="#services">Services</a></li>
                    <li> <a className="hover:text-primary" href="#our-work">Our Work</a></li>
                    <li> <a className="hover:text-primary" href="#contact-us">Contact Us</a></li>

                </ul>
            </div>
            <div></div>

        </div>

    </div>
  )
}

export default Footer