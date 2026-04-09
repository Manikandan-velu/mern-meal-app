import React from 'react';
import { menu_list } from '../../assets/assets';

const ExploreMenu = ({ category, setCategory }) => {
    return (
        <div className="flex flex-col gap-[10px]">
            <h1 className="text-2xl text-[#262626] font-medium">Explore Our Menu</h1>
            <p className="max-w-[60%] text-[#808080]">Choose from our delicious menu and enjoy fresh meals delivered fast</p>
            <div className="flex justify-between items-center gap-[30px] text-center mt-2 overflow-x-scroll">
                {menu_list.map((item, index) => {
                    return (
                        <div onClick={() => setCategory(prev => prev === item.menu_name ? "All" : item.menu_name)} key={index}>
                            <img src={item.menu_image} alt='' className={`width-[7.5vw] rounded-full cursor-pointer transition delay-150 ${category === item.menu_name ? 'border-2 border-red-500 ' : ''
                                }`} />
                            <p className="text-[#747474] mt-2 cursor-pointer font-medium">{item.menu_name}</p>
                        </div>
                    )
                })}
            </div>
            <hr className="h-[2px] text-[#e3e3e3] mt-2 mb-6" />
        </div>
    )
}

export default ExploreMenu