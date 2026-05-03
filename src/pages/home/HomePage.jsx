import { useState } from "react";

import Posts from "../../components/common/Posts";
import CreatePost from "./CreatePost";

const HomePage = () => {
    const [feedType, setFeedType] = useState("forYou");

    return (
        <div className='w-full min-h-screen glass-panel rounded-none sm:rounded-3xl overflow-hidden flex flex-col mb-10'>
            
            {/* Sticky Frosted Header */}
            <div className='sticky top-0 z-10 bg-slate-900/60 backdrop-blur-md flex w-full border-b border-white/5'>
                
                {/* For You Tab */}
                <div
                    className='flex justify-center flex-1 p-4 hover:bg-white/5 transition-all duration-300 cursor-pointer relative group'
                    onClick={() => setFeedType("forYou")}
                >
                    <span className={`transition-colors duration-200 ${feedType === "forYou" ? "text-slate-100 font-bold" : "text-slate-400 group-hover:text-slate-200"}`}>
                        For you
                    </span>
                    {feedType === "forYou" && (
                        <div className='absolute bottom-0 w-16 h-1 rounded-t-full bg-blue-500 shadow-[0_0_12px_rgba(59,130,246,0.8)]'></div>
                    )}
                </div>

                {/* Following Tab */}
                <div
                    className='flex justify-center flex-1 p-4 hover:bg-white/5 transition-all duration-300 cursor-pointer relative group'
                    onClick={() => setFeedType("following")}
                >
                    <span className={`transition-colors duration-200 ${feedType === "following" ? "text-slate-100 font-bold" : "text-slate-400 group-hover:text-slate-200"}`}>
                        Following
                    </span>
                    {feedType === "following" && (
                        <div className='absolute bottom-0 w-16 h-1 rounded-t-full bg-blue-500 shadow-[0_0_12px_rgba(59,130,246,0.8)]'></div>
                    )}
                </div>
            </div>

            {/* CREATE POST INPUT */}
            <CreatePost />

            {/* POSTS FEED */}
            <Posts feedType={feedType} />
            
        </div>
    );
};

export default HomePage;