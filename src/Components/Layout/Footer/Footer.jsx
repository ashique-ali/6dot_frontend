import React from "react";
import { FaLinkedinIn, FaInstagram, FaXTwitter, FaYoutube, FaDribbble } from "react-icons/fa6";

const Footer = () => {
    return (
        <footer className="bg-[#eef1f6] px-6 md:px-16 py-10">
            <div className="grid md:grid-cols-2 gap-6">

                {/* LEFT BOX */}
                <div className="bg-white rounded-xl p-6 shadow-sm">

                    {/* Logo */}
                    <div className="flex items-center gap-2 mb-6">
                        <h1 className="text-3xl font-bold text-blue-600">6dot</h1>
                        <span className="text-gray-700 font-medium">
                            6Dot <br /> Technologies.
                        </span>
                    </div>

                    {/* Contact */}
                    <div className="grid grid-cols-2 gap-4 text-sm text-gray-700 mb-6">
                        <div>
                            <p className="font-semibold">Hr</p>
                            <p>+91 7600454532</p>
                        </div>
                        <div>
                            <p className="font-semibold">Sale</p>
                            <p>+91 9033465483</p>
                        </div>
                        <div>
                            <p className="font-semibold">Company</p>
                            <p>info@6dottech.com</p>
                        </div>
                        <div>
                            <p className="font-semibold">Hr</p>
                            <p>hr@6dottech.com</p>
                        </div>
                    </div>

                    {/* CTA */}
                    <div>
                        <p className="font-semibold text-gray-800 mb-3">
                            Start a Conversation About Your Project ?
                        </p>
                        <button className="bg-blue-600 text-white px-4 py-2 rounded-md text-sm hover:bg-blue-700">
                            Schedule a Call
                        </button>
                    </div>
                </div>

                {/* RIGHT BOX */}
                <div className="bg-white rounded-xl p-6 shadow-sm">

                    {/* Social Icons */}
                    <div className="flex justify-end gap-3 mb-6">
                        {[FaLinkedinIn, FaInstagram, FaXTwitter, FaYoutube, FaDribbble].map(
                            (Icon, i) => (
                                <div
                                    key={i}
                                    className="bg-black text-white p-2 rounded-full text-xs cursor-pointer"
                                >
                                    <Icon />
                                </div>
                            )
                        )}
                    </div>

                    {/* Links */}
                    <div className="grid grid-cols-3 gap-6 text-sm text-gray-600">

                        {/* Services */}
                        <div>
                            <h3 className="font-semibold text-gray-800 mb-3">Services</h3>
                            <ul className="space-y-2">
                                <li>UX/UI Design</li>
                                <li>Graphics & Logo</li>
                                <li>E-commerce Development</li>
                                <li>Website Development</li>
                                <li>Mobile Application Development</li>
                                <li>Blockchain</li>
                                <li>Web3</li>
                                <li>AI/ML</li>
                            </ul>
                        </div>

                        {/* Company */}
                        <div>
                            <h3 className="font-semibold text-gray-800 mb-3">Company</h3>
                            <ul className="space-y-2">
                                <li>Home</li>
                                <li>About Us</li>
                                <li>Portfolio</li>
                                <li>Pricing</li>
                                <li>Careers</li>
                            </ul>
                        </div>

                        {/* Technologies */}
                        <div>
                            <h3 className="font-semibold text-gray-800 mb-3">
                                Technologies
                            </h3>
                            <ul className="space-y-2">
                                <li>Front-end</li>
                                <li>Back-end</li>
                                <li>UI/UX Design</li>
                                <li>Mobile</li>
                                <li>Database</li>
                            </ul>
                        </div>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;