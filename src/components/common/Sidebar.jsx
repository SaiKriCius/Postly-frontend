import XSvg from "../svgs/X";
import { MdHomeFilled } from "react-icons/md";
import { IoNotifications } from "react-icons/io5";
import { FaUser, FaFeather } from "react-icons/fa";
import { Link } from "react-router-dom";
import { BiLogOut } from "react-icons/bi";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import toast from "react-hot-toast";

const Sidebar = () => {
    const queryClient = useQueryClient();
    
    const { mutate: logout } = useMutation({
        mutationFn: async () => {
            try {
                const res = await fetch("/api/auth/logout", {
                    method: "POST",
                });
                const data = await res.json();

                if (!res.ok) {
                    throw new Error(data.error || "Something went wrong");
                }
            } catch (error) {
                throw new Error(error);
            }
        },
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ["authUser"] });
        },
        onError: () => {
            toast.error("Logout failed");
        },
    });

    const { data: authUser } = useQuery({ queryKey: ["authUser"] });

    return (
        // Fixed width wrapper to keep layout stable
        <div className='md:w-[275px] w-20 flex-shrink-0 z-20'>
            {/* The new Floating Glass Card */}
            <div className='sticky top-4 h-[calc(100vh-2rem)] glass-panel rounded-3xl flex flex-col justify-between p-3 md:p-4 hide-scrollbar overflow-y-auto'>
                
                <div className='flex flex-col gap-2'>
                    {/* Logo */}
                    <Link to='/' className='flex justify-center md:justify-start w-fit mb-4'>
                        <div className='p-3 rounded-2xl hover:bg-white/10 transition-colors duration-300'>
                            <XSvg className='w-8 h-8 fill-slate-100' />
                        </div>
                    </Link>

                    {/* Nav Links */}
                    <ul className='flex flex-col gap-2'>
                        <li className='flex justify-center md:justify-start'>
                            <Link
                                to='/'
                                className='group flex gap-4 items-center hover:bg-white/5 transition-all rounded-2xl duration-300 p-3 w-fit md:w-[90%]'
                            >
                                <MdHomeFilled className='w-7 h-7 text-slate-300 group-hover:text-blue-400 transition-colors' />
                                <span className='text-xl hidden md:block text-slate-200 group-hover:text-white transition-colors'>Home</span>
                            </Link>
                        </li>
                        <li className='flex justify-center md:justify-start'>
                            <Link
                                to='/notifications'
                                className='group flex gap-4 items-center hover:bg-white/5 transition-all rounded-2xl duration-300 p-3 w-fit md:w-[90%]'
                            >
                                <IoNotifications className='w-7 h-7 text-slate-300 group-hover:text-violet-400 transition-colors' />
                                <span className='text-xl hidden md:block text-slate-200 group-hover:text-white transition-colors'>Notifications</span>
                            </Link>
                        </li>
                        <li className='flex justify-center md:justify-start'>
                            <Link
                                to={`/profile/${authUser?.username}`}
                                className='group flex gap-4 items-center hover:bg-white/5 transition-all rounded-2xl duration-300 p-3 w-fit md:w-[90%]'
                            >
                                <FaUser className='w-6 h-6 text-slate-300 mx-0.5 group-hover:text-blue-400 transition-colors' />
                                <span className='text-xl hidden md:block text-slate-200 group-hover:text-white transition-colors'>Profile</span>
                            </Link>
                        </li>
                    </ul>

                    {/* Glowing Post Button */}
                    <Link to='/' className='w-full mt-6 flex justify-center md:justify-start'>
                        {/* Desktop Button */}
                        <button className='hidden md:block w-[90%] neon-button font-bold text-lg rounded-2xl py-3.5 tracking-wide'>
                            Post
                        </button>
                        {/* Mobile Button */}
                        <button className='md:hidden neon-button rounded-full p-3.5 flex justify-center items-center'>
                            <FaFeather className='w-6 h-6' />
                        </button>
                    </Link>
                </div>

                {/* Bottom User Profile Card */}
                {authUser && (
                    <Link
                        to={`/profile/${authUser.username}`}
                        className='mt-auto flex gap-3 items-center transition-colors duration-300 hover:bg-white/5 p-2 rounded-2xl w-full border border-transparent hover:border-white/10'
                    >
                        <div className='avatar'>
                            <div className='w-10 h-10 rounded-full ring-2 ring-blue-500/50 shadow-[0_0_10px_rgba(59,130,246,0.3)]'>
                                <img 
                                    src={authUser?.profileImg || "/avatar-placeholder.png"} 
                                    alt="Profile"
                                    className="object-cover"
                                />
                            </div>
                        </div>
                        <div className='flex justify-between items-center flex-1 hidden md:flex overflow-hidden'>
                            <div className='flex flex-col truncate pr-2'>
                                <p className='text-slate-100 font-bold text-sm truncate'>
                                    {authUser?.fullName}
                                </p>
                                <p className='text-slate-400 text-sm truncate'>
                                    @{authUser?.username}
                                </p>
                            </div>
                            <div 
                                className='p-2 hover:bg-red-500/20 hover:text-red-500 text-slate-400 rounded-xl transition-all duration-300'
                                onClick={(e) => {
                                    e.preventDefault();
                                    logout();
                                }}
                                title="Logout"
                            >
                                <BiLogOut className='w-5 h-5 cursor-pointer' />
                            </div>
                        </div>
                    </Link>
                )}
            </div>
        </div>
    );
};

export default Sidebar;