import { useEffect, useRef, useState } from "react";
import { Link, useParams } from "react-router-dom";

import Posts from "../../components/common/Posts";
import ProfileHeaderSkeleton from "../../components/skeletons/ProfileHeaderSkeleton";
import EditProfileModal from "./EditProfileModal";

import { POSTS } from "../../utils/db/dummy"; // (Note: Keeping your dummy import for the post count as requested)

import { FaArrowLeft } from "react-icons/fa6";
import { IoCalendarOutline } from "react-icons/io5";
import { FaLink } from "react-icons/fa";
import { MdEdit, MdCameraAlt } from "react-icons/md";
import { useQuery } from "@tanstack/react-query";
import { formatMemberSinceDate } from "../../utils/date";

import useFollow from "../../hooks/useFollow";
import useUpdateUserProfile from "../../hooks/useUpdateUserProfile";

const ProfilePage = () => {
    const [coverImg, setCoverImg] = useState(null);
    const [profileImg, setProfileImg] = useState(null);
    const [feedType, setFeedType] = useState("posts");

    const coverImgRef = useRef(null);
    const profileImgRef = useRef(null);

    const { username } = useParams();

    const { follow, isPending } = useFollow();
    const { data: authUser } = useQuery({ queryKey: ["authUser"] });

    const {
        data: user,
        isLoading,
        refetch,
        isRefetching,
    } = useQuery({
        queryKey: ["userProfile"],
        queryFn: async () => {
            try {
                const res = await fetch(`/api/users/profile/${username}`);
                const data = await res.json();
                if (!res.ok) {
                    throw new Error(data.error || "Something went wrong");
                }
                return data;
            } catch (error) {
                throw new Error(error);
            }
        },
    });

    const { isUpdatingProfile, updateProfile } = useUpdateUserProfile();

    const isMyProfile = authUser._id === user?._id;
    const memberSinceDate = formatMemberSinceDate(user?.createdAt);
    const amIFollowing = authUser?.following.includes(user?._id);

    const handleImgChange = (e, state) => {
        const file = e.target.files[0];
        if (file) {
            const reader = new FileReader();
            reader.onload = () => {
                state === "coverImg" && setCoverImg(reader.result);
                state === "profileImg" && setProfileImg(reader.result);
            };
            reader.readAsDataURL(file);
        }
    };

    useEffect(() => {
        refetch();
    }, [username, refetch]);

    return (
        <div className='w-full min-h-screen glass-panel rounded-none sm:rounded-3xl overflow-hidden flex flex-col mb-10'>
            
            {/* HEADER */}
            {(isLoading || isRefetching) && <ProfileHeaderSkeleton />}
            {!isLoading && !isRefetching && !user && <p className='text-center text-xl mt-10 text-slate-400'>User not found 👻</p>}
            
            <div className='flex flex-col'>
                {!isLoading && !isRefetching && user && (
                    <>
                        {/* Sticky Frosted Top Bar */}
                        <div className='sticky top-0 z-20 bg-slate-900/70 backdrop-blur-md flex gap-6 px-4 py-3 items-center border-b border-white/5'>
                            <Link to='/' className="p-2 rounded-full hover:bg-white/10 transition-colors duration-200">
                                <FaArrowLeft className='w-5 h-5 text-slate-100' />
                            </Link>
                            <div className='flex flex-col'>
                                <p className='font-bold text-lg text-slate-100'>{user?.fullName}</p>
                                <span className='text-xs text-slate-400'>{POSTS?.length} posts</span>
                            </div>
                        </div>

                        {/* COVER IMG */}
                        <div className='relative group/cover h-48 sm:h-64 w-full bg-slate-800 overflow-hidden border-b border-white/5'>
                            <img
                                src={coverImg || user?.coverImg || "/cover.png"}
                                className='h-full w-full object-cover'
                                alt='cover image'
                            />
                            {isMyProfile && (
                                <div
                                    className='absolute top-4 right-4 rounded-full p-2.5 bg-black/50 backdrop-blur-md cursor-pointer opacity-0 group-hover/cover:opacity-100 transition-all duration-300 hover:bg-black/70 shadow-lg'
                                    onClick={() => coverImgRef.current.click()}
                                >
                                    <MdCameraAlt className='w-5 h-5 text-white' />
                                </div>
                            )}

                            <input
                                type='file'
                                hidden
                                accept='image/*'
                                ref={coverImgRef}
                                onChange={(e) => handleImgChange(e, "coverImg")}
                            />
                            <input
                                type='file'
                                hidden
                                accept='image/*'
                                ref={profileImgRef}
                                onChange={(e) => handleImgChange(e, "profileImg")}
                            />
                            
                            {/* USER AVATAR */}
                            <div className='avatar absolute -bottom-16 left-4 sm:left-6 z-10'>
                                <div className='w-32 h-32 rounded-full ring-4 ring-slate-900 bg-slate-800 relative group/avatar shadow-xl'>
                                    <img src={profileImg || user?.profileImg || "/avatar-placeholder.png"} className="object-cover w-full h-full" />
                                    {isMyProfile && (
                                        <div 
                                            className='absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 group-hover/avatar:opacity-100 cursor-pointer transition-opacity duration-300 rounded-full'
                                            onClick={() => profileImgRef.current.click()}
                                        >
                                            <MdCameraAlt className='w-8 h-8 text-white opacity-80 hover:opacity-100 transition-opacity' />
                                        </div>
                                    )}
                                </div>
                            </div>
                        </div>

                        {/* ACTION BUTTONS */}
                        <div className='flex justify-end px-4 sm:px-6 mt-4 min-h-[40px] items-center gap-3'>
                            {(coverImg || profileImg) && (
                                <button
                                    className='neon-button rounded-full px-6 py-2 font-bold shadow-lg text-sm'
                                    onClick={async () => {
                                        await updateProfile({ coverImg, profileImg });
                                        setProfileImg(null);
                                        setCoverImg(null);
                                    }}
                                >
                                    {isUpdatingProfile ? "Saving..." : "Save Changes"}
                                </button>
                            )}

                            {isMyProfile ? (
                                <EditProfileModal authUser={authUser} />
                            ) : (
                                <button
                                    className={`btn btn-sm rounded-full px-6 font-bold border-none transition-all duration-300 ${amIFollowing ? 'bg-white/10 text-white hover:bg-red-500/20 hover:text-red-500' : 'bg-slate-100 text-slate-900 hover:bg-white shadow-[0_0_15px_rgba(255,255,255,0.2)]'}`}
                                    onClick={() => { follow(user?._id); refetch(); }}
                                >
                                    {isPending ? "Loading..." : amIFollowing ? "Unfollow" : "Follow"}
                                </button>
                            )}
                        </div>

                        {/* PROFILE INFO */}
                        <div className='flex flex-col gap-4 mt-6 px-4 sm:px-6'>
                            <div className='flex flex-col'>
                                <span className='font-extrabold text-xl sm:text-2xl text-slate-100'>{user?.fullName}</span>
                                <span className='text-sm text-slate-400'>@{user?.username}</span>
                                <span className='text-[15px] text-slate-200 mt-3 leading-relaxed'>{user?.bio}</span>
                            </div>

                            <div className='flex gap-4 flex-wrap mt-1'>
                                {user?.link && (
                                    <div className='flex gap-1.5 items-center'>
                                        <FaLink className='w-4 h-4 text-slate-500' />
                                        <a
                                            href={user?.link.startsWith('http') ? user?.link : `https://${user?.link}`}
                                            target='_blank'
                                            rel='noreferrer'
                                            className='text-[15px] text-blue-400 hover:underline hover:text-blue-300 transition-colors'
                                        >
                                            {user?.link.replace(/(^\w+:|^)\/\//, '')} {/* Cleans up link display */}
                                        </a>
                                    </div>
                                )}
                                <div className='flex gap-1.5 items-center'>
                                    <IoCalendarOutline className='w-4 h-4 text-slate-500' />
                                    <span className='text-[15px] text-slate-400'>Joined {memberSinceDate}</span>
                                </div>
                            </div>

                            <div className='flex gap-5 mt-2'>
                                <div className='flex gap-1.5 items-center hover:underline cursor-pointer'>
                                    <span className='font-bold text-slate-200 text-[15px]'>{user?.following.length}</span>
                                    <span className='text-slate-500 text-[15px]'>Following</span>
                                </div>
                                <div className='flex gap-1.5 items-center hover:underline cursor-pointer'>
                                    <span className='font-bold text-slate-200 text-[15px]'>{user?.followers.length}</span>
                                    <span className='text-slate-500 text-[15px]'>Followers</span>
                                </div>
                            </div>
                        </div>

                        {/* TABS */}
                        <div className='flex w-full border-b border-white/5 mt-6'>
                            {/* Posts Tab */}
                            <div
                                className='flex justify-center flex-1 p-4 hover:bg-white/5 transition-all duration-300 cursor-pointer relative group'
                                onClick={() => setFeedType("posts")}
                            >
                                <span className={`transition-colors duration-200 ${feedType === "posts" ? "text-slate-100 font-bold" : "text-slate-400 group-hover:text-slate-200"}`}>
                                    Posts
                                </span>
                                {feedType === "posts" && (
                                    <div className='absolute bottom-0 w-16 h-1 rounded-t-full bg-blue-500 shadow-[0_0_12px_rgba(59,130,246,0.8)]' />
                                )}
                            </div>
                            
                            {/* Likes Tab */}
                            <div
                                className='flex justify-center flex-1 p-4 hover:bg-white/5 transition-all duration-300 cursor-pointer relative group'
                                onClick={() => setFeedType("likes")}
                            >
                                <span className={`transition-colors duration-200 ${feedType === "likes" ? "text-slate-100 font-bold" : "text-slate-400 group-hover:text-slate-200"}`}>
                                    Likes
                                </span>
                                {feedType === "likes" && (
                                    <div className='absolute bottom-0 w-16 h-1 rounded-t-full bg-blue-500 shadow-[0_0_12px_rgba(59,130,246,0.8)]' />
                                )}
                            </div>
                        </div>
                    </>
                )}

                {/* USER'S POSTS FEED */}
                <Posts feedType={feedType} username={username} userId={user?._id} />
            </div>
        </div>
    );
};

export default ProfilePage;