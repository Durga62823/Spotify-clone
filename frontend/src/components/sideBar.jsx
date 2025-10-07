import React from 'react';
import { assets } from '../assets/assets';

export const SideBar = () => {
    return (
        <div className='h-full bg-black w-[22%] p-1 flex flex-col text-white lg:flex mt-1'>
            <div className='bg-black h-[15%] rounded flex flex-col justify-around'>
                <div className='gap-4 bg-[#121212] h-auto rounded-xl'>
                    <div className='flex items-center gap-3 pl-2 py-2 m-4 size-10'>
                        <img src={assets.home_icon} className='w-6 cursor-pointer' alt='' />
                        <p className='font-bold cursor-pointer'>
                            Home
                        </p>
                    </div>
                    <div className='flex items-center gap-3 pl-2 m-4 size-10'>
                        <img src={assets.search_icon} className='w-6 cursor-pointer' alt='' />
                        <p className='font-bold cursor-pointer'>
                            Search
                        </p>
                    </div>
                </div>
            </div>
            {/* Second component */}
            <div className='bg-[#000000] flex-grow mb-72 mt-2 gap-4 '>
                <div className='bg-[#121212] rounded-xl pb-2'>
                    <div className='flex items-center justify-between p-3'>
                        <div className='flex items-center gap-3'>
                            <img src={assets.stack_icon} className='w-8' alt='' />
                            <p className='font-semibold'>Your Library</p>
                        </div>
                        <div className='flex items-center gap-3'>
                            <img src={assets.arrow_icon} className='w-5' alt='' />
                            <img src={assets.plus_icon} className='w-5' alt='' />
                        </div>
                    </div>
                    <div className='p-4 bg-[#242424] m-2 rounded font-semibold flex flex-col items-start justify-start gap-1 pl-4'>
                        <div className='flex gap-2'>
                            <img src={assets.plus_icon} className='w-6' alt='' />
                            <h1>Create your first playlist</h1>
                        </div>
                        <p className='font-light'>It's easy, we will help you</p>
                        <button className='px-4 py-1.5 bg-white text-[15px] text-black rounded-full mt-4'>
                            Create Playlist
                        </button>
                    </div>
                    <div className='p-4 bg-[#242424] m-2 rounded font-semibold flex flex-col items-start justify-start gap-1 pl-4'>
                        <h1>Let's find some podcasts to follow</h1>
                        <p className='font-light'>We'll keep you updated on new episodes</p>
                        <button className='px-4 py-1.5 bg-white text-[15px] text-black rounded-full mt-4'>
                            Browse Podcasts
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};
