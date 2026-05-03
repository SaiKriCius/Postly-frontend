import { Link } from "react-router-dom";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "react-hot-toast";

import LoadingSpinner from "../../components/common/LoadingSpinner";

import { IoSettingsOutline } from "react-icons/io5";
import { FaUser } from "react-icons/fa";
import { FaHeart } from "react-icons/fa6";

const NotificationPage = () => {
    const queryClient = useQueryClient();
    const { data: notifications, isLoading } = useQuery({
        queryKey: ["notifications"],
        queryFn: async () => {
            try {
                const res = await fetch("/api/notifications");
                const data = await res.json();
                if (!res.ok) throw new Error(data.error || "Something went wrong");
                return data;
            } catch (error) {
                throw new Error(error);
            }
        },
    });

    const { mutate: deleteNotifications } = useMutation({
        mutationFn: async () => {
            try {
                const res = await fetch("/api/notifications", {
                    method: "DELETE",
                });
                const data = await res.json();

                if (!res.ok) throw new Error(data.error || "Something went wrong");
                return data;
            } catch (error) {
                throw new Error(error);
            }
        },
        onSuccess: () => {
            toast.success("Notifications deleted successfully");
            queryClient.invalidateQueries({ queryKey: ["notifications"] });
        },
        onError: (error) => {
            toast.error(error.message);
        },
    });

    return (
        <div className='w-full min-h-screen glass-panel rounded-none sm:rounded-3xl overflow-hidden flex flex-col mb-10'>
            
            {/* Sticky Frosted Header */}
            <div className='sticky top-0 z-20 bg-slate-900/60 backdrop-blur-md flex justify-between items-center p-4 border-b border-white/5'>
                <p className='font-bold text-xl text-slate-100 tracking-wide'>Notifications</p>
                
                {/* Premium Dropdown */}
                <div className='dropdown dropdown-end'>
                    <div tabIndex={0} role='button' className='p-2 rounded-full hover:bg-white/10 transition-colors duration-200 cursor-pointer'>
                        <IoSettingsOutline className='w-5 h-5 text-slate-300' />
                    </div>
                    <ul
                        tabIndex={0}
                        className='dropdown-content z-[1] menu p-2 shadow-2xl bg-slate-900 border border-white/10 rounded-2xl w-52 mt-2'
                    >
                        <li>
                            <a 
                                onClick={deleteNotifications}
                                className='text-red-400 hover:bg-red-500/10 hover:text-red-500 font-semibold transition-colors rounded-xl py-3'
                            >
                                Delete all notifications
                            </a>
                        </li>
                    </ul>
                </div>
            </div>

            {/* Loading State */}
            {isLoading && (
                <div className='flex justify-center h-40 items-center'>
                    <LoadingSpinner size='lg' />
                </div>
            )}

            {/* Premium Empty State */}
            {notifications?.length === 0 && (
                <div className='flex flex-col items-center justify-center py-20 px-4 text-center'>
                    <p className='text-2xl font-bold text-slate-300 mb-2'>All caught up!</p>
                    <p className='text-slate-500'>No new notifications to show. Go mingle! 👻</p>
                </div>
            )}

            {/* Notification List */}
            <div className='flex flex-col pb-24'>
                {notifications?.map((notification) => (
                    <div 
                        className='border-b border-white/5 hover:bg-white/[0.02] transition-colors duration-300' 
                        key={notification._id}
                    >
                        <Link to={`/profile/${notification.from.username}`} className='flex gap-4 p-4 sm:p-5 items-start group'>
                            
                            {/* Glowing Notification Icon */}
                            <div className='flex-shrink-0 mt-1.5'>
                                {notification.type === "follow" && (
                                    <FaUser className='w-7 h-7 text-blue-500 drop-shadow-[0_0_8px_rgba(59,130,246,0.6)]' />
                                )}
                                {notification.type === "like" && (
                                    <FaHeart className='w-7 h-7 text-pink-500 drop-shadow-[0_0_8px_rgba(236,72,153,0.6)]' />
                                )}
                            </div>

                            {/* Content */}
                            <div className='flex flex-col gap-2 flex-1'>
                                {/* Avatar */}
                                <div className='avatar'>
                                    <div className='w-9 h-9 rounded-full bg-slate-800 ring-1 ring-white/10 group-hover:ring-blue-500/50 group-hover:shadow-[0_0_10px_rgba(59,130,246,0.3)] transition-all duration-300 overflow-hidden'>
                                        <img 
                                            src={notification.from.profileImg || "/avatar-placeholder.png"} 
                                            alt={notification.from.username}
                                            className="object-cover"
                                        />
                                    </div>
                                </div>
                                
                                {/* Notification Text */}
                                <div className='text-[15px] text-slate-300 mt-1'>
                                    <span className='font-bold text-slate-100 group-hover:text-blue-400 group-hover:underline transition-colors'>
                                        @{notification.from.username}
                                    </span>{" "}
                                    {notification.type === "follow" ? "followed you" : "liked your post"}
                                </div>
                            </div>

                        </Link>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default NotificationPage;