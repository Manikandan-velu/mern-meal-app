import React, { useState } from 'react';
import { assets } from '../../assets/assets';
import "./Navbar.css";

export const Navbar = () => {
    const [menu, setMenu] = useState("menu");
    return (
        <div className="py-4 pb-0 flex justify-between items-center">
            <img src={assets.logo} alt='' className="w-[150px]" />
            <ul className="flex gap-15 text-lg list-none">
                <li onClick={() => setMenu("home")} className={menu === "home" ? "active" : ""}>Home</li>
                <li onClick={() => setMenu("menu")} className={menu === "menu" ? "active" : ""}>Menu</li>
                <li onClick={() => setMenu("mobile-app")} className={menu === "mobile-app" ? "active" : ""}>Mobile app</li>
                <li onClick={() => setMenu("contact")} className={menu === "contact" ? "active" : ""}>Contact</li>
            </ul>
            <div className="flex items-center gap-10">
                <img src={assets.search_icon} alt='' />
                <div className="relative">
                    <img src={assets.basket_icon} alt='' />
                    <div className="absolute min-w-[10px] min-h-[10px] bg-[#FF6347] rounded-sm top-[-8px] right-[-8px]"></div>
                </div>
                <button className="bg-transparent text-base py-2 px-4 border border-[#dddddd] rounded-xl cursor-pointer transition duration-300 hover:bg-[#fff4f2]">Sign In</button>
            </div>
        </div>
    )
}
