import { Link } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";

import useFollow from "../../hooks/useFollow";

import RightPanelSkeleton from "../skeletons/RightPanelSkeleton";
import LoadingSpinner from "./LoadingSpinner";

const RightPanel = () => {
    const { data: suggestedUsers, isLoading } = useQuery({
        queryKey: ["suggestedUsers"],
        queryFn: async () => {
            try {
                const res = await fetch("/api/users/suggested");
                const data = await res.json();
                if (!res.ok) {
                    throw new Error(data.error || "Something went wrong!");
                }
                return data;
            } catch (error) {
                throw new Error(error.message);
            }
        },
    });

    const { follow, isPending } = useFollow();

    // Preserve space even if empty to keep layout from shifting
    if (suggestedUsers?.length === 0) return <div className='hidden lg:block w-[350px]'></div>;

    return (
        <div className='hidden lg:block w-[350px] flex-shrink-0 z-20'>
            {/* The new Floating Glass Card */}
            <div className='glass-panel rounded-3xl sticky top-4 overflow-hidden flex flex-col py-2'>
                <h2 className='font-extrabold text-xl px-5 py-3 text-slate-100 tracking-wide'>
                    Who to follow
                </h2>
                
                <div className='flex flex-col'>
                    {/* Loading Skeletons */}
                    {isLoading && (
                        <div className="p-4 flex flex-col gap-4">
                            <RightPanelSkeleton />
                            <RightPanelSkeleton />
                            <RightPanelSkeleton />
                            <RightPanelSkeleton />
                        </div>
                    )}

                    {/* User List */}
                    {!isLoading &&
                        suggestedUsers?.map((user) => (
                            <Link
                                to={`/profile/${user.username}`}
                                className='group flex items-center justify-between py-3 px-5 hover:bg-white/5 transition-all duration-300'
                                key={user._id}
                            >
                                <div className='flex gap-3 items-center overflow-hidden'>
                                    <div className='avatar flex-shrink-0'>
                                        {/* Avatar gets a subtle ring that glows on hover */}
                                        <div className='w-11 h-11 rounded-full ring-1 ring-white/10 group-hover:ring-blue-500/50 group-hover:shadow-[0_0_10px_rgba(59,130,246,0.3)] transition-all duration-300 bg-slate-800'>
                                            <img 
                                                src={user.profileImg || "/avatar-placeholder.png"} 
                                                alt={user.fullName}
                                                className="object-cover"
                                            />
                                        </div>
                                    </div>
                                    <div className='flex flex-col truncate'>
                                        <span className='font-bold text-slate-100 tracking-tight truncate group-hover:text-blue-400 transition-colors'>
                                            {user.fullName}
                                        </span>
                                        <span className='text-sm text-slate-400 truncate'>
                                            @{user.username}
                                        </span>
                                    </div>
                                </div>
                                <div className='ml-2 flex-shrink-0'>
                                    <button
                                        className='btn btn-sm bg-slate-100 text-slate-900 hover:bg-white rounded-full font-bold border-none px-4 min-w-[75px] shadow-[0_0_10px_rgba(255,255,255,0.1)] hover:shadow-[0_0_15px_rgba(255,255,255,0.3)] transition-all duration-300'
                                        onClick={(e) => {
                                            e.preventDefault();
                                            follow(user._id);
                                        }}
                                    >
                                        {isPending ? <LoadingSpinner size='sm' className="text-slate-900" /> : "Follow"}
                                    </button>
                                </div>
                            </Link>
                        ))}
                </div>
            </div>
        </div>
    );
};

export default RightPanel;