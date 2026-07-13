import {FaInstagram, FaFacebookF, FaYoutube} from "react-icons/fa";
import {BsTwitterX} from "react-icons/bs";
import {CiMail} from "react-icons/ci";
import {NavLink} from "react-router-dom";

const Footer = () => {
    return (
        <footer className="bg-[#F6F6F7] padding-x py-16 max-container dark:bg-[#141624]">
            <div className="flex max-lg:gap-9 lg:gap-4 flex-wrap max-md:justify-center justify-between">
                {/* Logo and Description */}
                <div className="w-[300px] flex flex-col gap-6 max-md:items-center">
                    <h1 className="text-[#141624] text-2xl dark:text-white">DevScribe</h1>
                    <p className="text-sm text-[#696A75] leading-[1.5] max-md:text-center dark:text-[#97989F]">
                        DevScribe is a user-friendly Content Management System (CMS) that
                        allows easy content creation and management. Built with React.js,
                        Tailwind CSS, and Django, it offers features like user
                        authentication and customizable light/dark themes.
                    </p>
                </div>

                {/* Quick Links */}
                <nav
                    role="navigation"
                    aria-label="Quick Links"
                    className="text-sm flex flex-col gap-4 px-4 max-md:items-center text-[#181A2A] dark:text-white"
                >
                    <p className="font-semibold text-base">Quick Links</p>
                    <ul className="flex flex-col gap-4 text-[#3B3C4A] dark:text-[#97989F]">
                        <li><NavLink to="/">Home</NavLink></li>
                        <li><NavLink to="/about">About</NavLink></li>
                        <li><NavLink to="/blog">Blog</NavLink></li>
                        <li><NavLink to="/archive">Archived</NavLink></li>
                        <li><NavLink to="/author">Author</NavLink></li>
                        <li><NavLink to="/contact">Contact</NavLink></li>
                    </ul>
                </nav>

                {/* Categories */}
                <nav
                    role="navigation"
                    aria-label="Categories"
                    className="text-sm flex flex-col gap-4 px-4 max-md:items-center text-[#181A2A] dark:text-white"
                >
                    <p className="font-semibold text-base">Category</p>
                    <ul className="flex flex-col gap-4 text-[#3B3C4A] dark:text-[#97989F]">
                        <li>Lifestyle</li>
                        <li>Technology</li>
                        <li>Travel</li>
                        <li>Business</li>
                        <li>Economy</li>
                        <li>Sports</li>
                    </ul>
                </nav>

                {/* Newsletter Signup */}
                <div
                    className="bg-white w-[350px] px-6 flex flex-col items-center justify-center gap-2 rounded-lg dark:bg-[#242535] py-6">
                    <h3 className="font-semibold text-xl dark:text-white">Weekly Newsletter</h3>
                    <p className="text-[#696A75] text-base mb-5 dark:text-[#97989F]">
                        Get blog articles and offers via email
                    </p>
                    <div className="w-full relative">
                        <input
                            type="email"
                            placeholder="Your Email"
                            className="border border-[#DCDDDF] rounded-sm h-[40px] px-3 py-3 w-full text-sm dark:bg-[#181A2A]"
                        />
                        <CiMail className="absolute top-[12px] right-[10px] text-base dark:text-[#97989F]"/>
                    </div>
                    <button className="bg-[#4B6BFB] text-white text-base rounded-md w-full py-3">
                        Subscribe
                    </button>
                </div>
            </div>

            {/* Social Icons */}
            <div className="py-6 flex items-center gap-6 cursor-pointer max-md:mt-6 max-md:justify-center">
                <a href="#" aria-label="Instagram"><FaInstagram className="text-xl text-[#141624] dark:text-white"/></a>
                <a href="#" aria-label="Facebook"><FaFacebookF className="text-xl text-[#141624] dark:text-white"/></a>
                <a href="#" aria-label="Twitter"><BsTwitterX className="text-xl text-[#141624] dark:text-white"/></a>
                <a href="#" aria-label="YouTube"><FaYoutube className="text-xl text-[#141624] dark:text-white"/></a>
            </div>
        </footer>
    );
};

export default Footer;
