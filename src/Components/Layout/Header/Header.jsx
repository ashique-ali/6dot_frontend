import React, { useState } from "react";
import { FaBars } from "react-icons/fa";

const Header = () => {
    const [open, setOpen] = useState(false);

    return (
        <header className="w-full bg-white shadow-sm" style={{position: "sticky", top: 0, zIndex: "999"}}>
            <div className="flex items-center justify-between px-6 md:px-16 py-4">

                <h1 className="text-3xl font-bold text-blue-600">6dot</h1>

                {/* Desktop Menu */}
                <nav className="hidden md:flex items-center gap-8 text-sm">
                    <a href="#">Services •</a>
                    <a href="#">Technologies •</a>
                    <a href="#">Industries •</a>
                    <a href="#">Portfolios •</a>
                    <a href="#">Case Studies •</a>
                    <a href="#">Company •</a>
                </nav>

                {/* Right */}
                <div className="flex items-center gap-3">
                    <button className="hidden md:block border px-4 py-2 rounded-md text-sm">
                        Apply Job
                    </button>
                    <button className="hidden md:block bg-blue-600 text-white px-4 py-2 rounded-md text-sm">
                        Contact Us
                    </button>

                    {/* Mobile Icon */}
                    <FaBars
                        className="md:hidden text-xl cursor-pointer"
                        onClick={() => setOpen(!open)}
                    />
                </div>
            </div>

            {/* Mobile Menu */}
            {open && (
                <div className="md:hidden px-6 pb-4 space-y-3 text-sm">
                    <a href="#" className="block">Services</a>
                    <a href="#" className="block">Technologies</a>
                    <a href="#" className="block">Industries</a>
                    <a href="#" className="block">Portfolios</a>
                    <a href="#" className="block">Case Studies</a>
                    <a href="#" className="block">Company</a>
                </div>
            )}
        </header>
    );
};

export default Header;