import { Link } from "@nextui-org/link";
import { FacebookIcon, InstagramIcon, LinkedInIcon, TwitterIcon, Logo } from "@/components/icons";
import { siteConfig } from "@/config/site";

export const Footer = () => {
    return (
        <footer className="w-full py-16 px-8 md:px-16">
            <div className="w-full bg-white/5 backdrop-blur-md border border-white/10 rounded-[3rem] p-12">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
                    {/* Brand Column */}
                    <div className="flex flex-col gap-6">
                        <div className="flex items-center gap-2">
                            <Logo size={40} className="text-white" />
                            <p className="font-bold text-2xl text-white text-left">Robot Rakitan</p>
                        </div>
                        <div className="space-y-4 text-left">
                            <p className="text-white font-medium leading-relaxed">
                                Robot Rakitan merupakan solusi anda untuk Web, Mobile dan IoT
                            </p>
                            <p className="font-semibold text-white">
                                Team Robot Rakitan
                            </p>
                        </div>
                    </div>

                    {/* Contact Info Column */}
                    <div className="flex flex-col gap-6">
                        <h3 className="font-bold text-xl text-white">Contact Info</h3>
                        <div className="flex flex-col gap-4">
                            <Link
                                href="mailto:info@robotrakitan.com"
                                className="text-white font-medium hover:text-blue-400 transition-colors"
                            >
                                info@robotrakitan.com
                            </Link>
                            <Link
                                href="tel:+6287744013060"
                                className="text-white font-medium hover:text-blue-400 transition-colors"
                            >
                                (+62) 877 4401 3060
                            </Link>
                        </div>
                    </div>

                    {/* Location Column */}
                    <div className="flex flex-col gap-6">
                        <h3 className="font-bold text-xl text-white">Location</h3>
                        <p className="text-white font-medium leading-relaxed">
                            Malang, Jawa Timur, Indonesia
                        </p>
                    </div>

                    {/* Follow Us Column */}
                    <div className="flex flex-col gap-6">
                        <h3 className="font-bold text-xl text-white">Follow Us</h3>
                        <div className="flex gap-4">
                            <Link
                                href="#"
                                className="w-12 h-12 flex items-center justify-center rounded-xl bg-white/10 border border-white/20 text-white hover:bg-blue-600 hover:border-blue-600 hover:scale-110 transition-all duration-300"
                            >
                                <FacebookIcon size={20} />
                            </Link>
                            <Link
                                href="#"
                                className="w-12 h-12 flex items-center justify-center rounded-xl bg-white/10 border border-white/20 text-white hover:bg-pink-600 hover:border-pink-600 hover:scale-110 transition-all duration-300"
                            >
                                <InstagramIcon size={20} />
                            </Link>
                            <Link
                                href="#"
                                className="w-12 h-12 flex items-center justify-center rounded-xl bg-white/10 border border-white/20 text-white hover:bg-blue-700 hover:border-blue-700 hover:scale-110 transition-all duration-300"
                            >
                                <LinkedInIcon size={20} />
                            </Link>
                            <Link
                                href="#"
                                className="w-12 h-12 flex items-center justify-center rounded-xl bg-white/10 border border-white/20 text-white hover:bg-black hover:border-white hover:scale-110 transition-all duration-300"
                            >
                                <TwitterIcon size={20} />
                            </Link>
                        </div>
                    </div>
                </div>

                {/* Copyright */}
                <div className="pt-8 border-t border-white/10 text-center">
                    <p className="text-white font-medium text-sm">
                        © 2025 All rights reserved | <span className="font-bold text-white">Team Robot Rakitan</span>
                    </p>
                </div>
            </div>
        </footer>
    );
};
