import React from 'react';
import './Header.css';

const Header = () => {
    return (
        <div className="header">
            <div className="absolute flex flex-col items-start gap-[10px] max-w-[50%] bottom-[10%] left-[6vw] FadeIn">
                <h2 className="text-6xl text-white font-bold">Order Your Favaourite Food here</h2>
                <p className="text-lg text-white">Choose from our delicious menu and enjoy fresh meals delivered fast, and Explore a variety of tasty dishes and order your favorites easily.</p>
                <button className="text-[#747474] px-4 py-2 font-bold rounded-full bg-white cursor-pointer">View Menu</button>
            </div>
        </div>
    )
}

export default Header;