import { FaRegComment, FaHeart, FaRegHeart, FaTrash } from "react-icons/fa";
import { BiRepost } from "react-icons/bi";
import { FaRegBookmark } from "react-icons/fa6";
import { useState } from "react";
import { Link } from "react-router-dom";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { toast } from "react-hot-toast";

import LoadingSpinner from "./LoadingSpinner";
import { formatPostDate } from "../../utils/date";

const Post = ({ post }) => {
    const [comment, setComment] = useState("");
    const { data: authUser } = useQuery({ queryKey: ["authUser"] });
    const queryClient = useQueryClient();
    const postOwner = post.user;
    const isLiked = post.likes.includes(authUser._id);

    const isMyPost = authUser._id === post.user._id;
    const formattedDate = formatPostDate(post.createdAt);

    const { mutate: deletePost, isPending: isDeleting } = useMutation({
        mutationFn: async () => {
            try {
                const res = await fetch(`/api/posts/${post._id}`, {
                    method: "DELETE",
                });
                const data = await res.json();

                if (!res.ok) {
                    throw new Error(data.error || "Something went wrong");
                }
                return data;
            } catch (error) {
                throw new Error(error);
            }
        },
        onSuccess: () => {
            toast.success("Post deleted successfully");
            queryClient.invalidateQueries({ queryKey: ["posts"] });
        },
    });

    const { mutate: likePost, isPending: isLiking } = useMutation({
        mutationFn: async () => {
            try {
                const res = await fetch(`/api/posts/like/${post._id}`, {
                    method: "POST",
                });
                const data = await res.json();
                if (!res.ok) {
                    throw new Error(data.error || "Something went wrong");
                }
                return data;
            } catch (error) {
                throw new Error(error);
            }
        },
        onSuccess: (updatedLikes) => {
            queryClient.setQueryData(["posts"], (oldData) => {
                return oldData.map((p) => {
                    if (p._id === post._id) {
                        return { ...p, likes: updatedLikes };
                    }
                    return p;
                });
            });
        },
        onError: (error) => {
            toast.error(error.message);
        },
    });

    const { mutate: commentPost, isPending: isCommenting } = useMutation({
        mutationFn: async () => {
            try {
                const res = await fetch(`/api/posts/comment/${post._id}`, {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json",
                    },
                    body: JSON.stringify({ text: comment }),
                });
                const data = await res.json();

                if (!res.ok) {
                    throw new Error(data.error || "Something went wrong");
                }
                return data;
            } catch (error) {
                throw new Error(error);
            }
        },
        onSuccess: () => {
            toast.success("Comment posted successfully");
            setComment("");
            queryClient.invalidateQueries({ queryKey: ["posts"] });
        },
        onError: (error) => {
            toast.error(error.message);
        },
    });

    const handleDeletePost = () => deletePost();
    const handlePostComment = (e) => {
        e.preventDefault();
        if (isCommenting) return;
        commentPost();
    };
    const handleLikePost = () => {
        if (isLiking) return;
        likePost();
    };

    return (
        <div className='flex gap-3 sm:gap-4 items-start p-5 sm:p-6 border-b border-white/5 hover:bg-gradient-to-r hover:from-white/[0.04] hover:to-transparent transition-all duration-300 relative group/post'>
            
            {/* Avatar */}
            <div className='avatar flex-shrink-0 mt-1 relative'>
                <div className="absolute inset-0 bg-blue-500/30 rounded-full blur-md opacity-0 group-hover/post:opacity-100 transition-opacity duration-500"></div>
                <Link to={`/profile/${postOwner.username}`} className='relative w-12 h-12 rounded-full ring-2 ring-white/10 hover:ring-blue-500 hover:shadow-[0_0_15px_rgba(59,130,246,0.5)] transition-all duration-300 bg-slate-800 block overflow-hidden z-10'>
                    <img src={postOwner.profileImg || "/avatar-placeholder.png"} className="object-cover w-full h-full transform hover:scale-110 transition-transform duration-500" alt="Profile" />
                </Link>
            </div>

            {/* Post Content */}
            <div className='flex flex-col flex-1 min-w-0'>
                {/* Header */}
                <div className='flex justify-between items-start'>
                    <div className='flex gap-2 items-center flex-wrap truncate'>
                        <Link to={`/profile/${postOwner.username}`} className='font-bold text-slate-100 text-[15px] hover:text-blue-400 transition-colors truncate tracking-wide'>
                            {postOwner.fullName}
                        </Link>
                        <span className='text-slate-400 text-[14px] truncate flex gap-1.5 items-center'>
                            <Link to={`/profile/${postOwner.username}`} className="hover:text-blue-400/80 transition-colors">@{postOwner.username}</Link>
                            <span className="w-1 h-1 bg-slate-600 rounded-full"></span>
                            <span className="hover:underline cursor-pointer opacity-80">{formattedDate}</span>
                        </span>
                    </div>

                    {isMyPost && (
                        <div className='flex-shrink-0 ml-2'>
                            {!isDeleting ? (
                                <div 
                                    className="p-2 rounded-full hover:bg-red-500/20 text-slate-500 hover:text-red-400 transition-all duration-300 cursor-pointer active:scale-95 flex items-center justify-center hover:shadow-[0_0_10px_rgba(239,68,68,0.2)]"
                                    onClick={handleDeletePost}
                                    title="Delete Post"
                                >
                                    <FaTrash className='w-3.5 h-3.5' />
                                </div>
                            ) : (
                                <div className="p-2 text-red-500"><LoadingSpinner size='sm' /></div>
                            )}
                        </div>
                    )}
                </div>

                {/* Text & Image */}
                <div className='flex flex-col gap-3 mt-1.5 overflow-hidden'>
                    <p className='text-slate-200 text-[15px] sm:text-base leading-relaxed whitespace-pre-wrap font-light tracking-wide'>{post.text}</p>
                    {post.img && (
                        <div className="mt-3 relative rounded-2xl overflow-hidden border border-white/10 shadow-lg bg-black/40 group-hover/post:border-white/20 transition-all duration-500">
                            <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent opacity-0 group-hover/post:opacity-100 transition-opacity duration-300 z-10 pointer-events-none"></div>
                            <img
                                src={post.img}
                                className='w-full max-h-[500px] object-cover transform transition-transform duration-700 group-hover/post:scale-[1.02]'
                                alt='Post Attachment'
                            />
                        </div>
                    )}
                </div>

                {/* Action Bar */}
                <div className='flex justify-between items-center mt-4 max-w-md w-full pr-4'>
                    
                    {/* Comment */}
                    <div
                        className='flex gap-1.5 items-center cursor-pointer group/action'
                        onClick={() => document.getElementById("comments_modal" + post._id).showModal()}
                    >
                        <div className="p-2.5 rounded-full group-hover/action:bg-blue-500/20 transition-all duration-300 active:scale-90 group-hover/action:shadow-[0_0_12px_rgba(59,130,246,0.2)]">
                            <FaRegComment className='w-4 h-4 text-slate-500 group-hover/action:text-blue-400 transition-colors' />
                        </div>
                        <span className='text-sm text-slate-500 group-hover/action:text-blue-400 transition-colors font-medium'>
                            {post.comments.length > 0 ? post.comments.length : ""}
                        </span>
                    </div>

                    {/* Repost */}
                    <div className='flex gap-1.5 items-center cursor-pointer group/action'>
                        <div className="p-2 rounded-full group-hover/action:bg-green-500/20 transition-all duration-300 active:scale-90 group-hover/action:shadow-[0_0_12px_rgba(34,197,94,0.2)]">
                            <BiRepost className='w-6 h-6 text-slate-500 group-hover/action:text-green-400 transition-colors' />
                        </div>
                        <span className='text-sm text-slate-500 group-hover/action:text-green-400 transition-colors font-medium'></span>
                    </div>

                    {/* Like */}
                    <div className='flex gap-1.5 items-center cursor-pointer group/action' onClick={handleLikePost}>
                        <div className="p-2.5 rounded-full group-hover/action:bg-pink-500/20 transition-all duration-300 active:scale-90 group-hover/action:shadow-[0_0_12px_rgba(236,72,153,0.2)]">
                            {isLiking ? (
                                <LoadingSpinner size='sm' className="text-pink-500" />
                            ) : isLiked ? (
                                <FaHeart className='w-4 h-4 text-pink-500 drop-shadow-[0_0_10px_rgba(236,72,153,0.5)] scale-110' />
                            ) : (
                                <FaRegHeart className='w-4 h-4 text-slate-500 group-hover/action:text-pink-400 transition-colors' />
                            )}
                        </div>
                        <span className={`text-sm font-medium transition-colors ${isLiked ? "text-pink-500" : "text-slate-500 group-hover/action:text-pink-400"}`}>
                            {post.likes.length > 0 ? post.likes.length : ""}
                        </span>
                    </div>

                    {/* Bookmark */}
                    <div className='flex gap-1.5 items-center cursor-pointer group/action'>
                        <div className="p-2.5 rounded-full group-hover/action:bg-violet-500/20 transition-all duration-300 active:scale-90 group-hover/action:shadow-[0_0_12px_rgba(139,92,246,0.2)]">
                            <FaRegBookmark className='w-4 h-4 text-slate-500 group-hover/action:text-violet-400 transition-colors' />
                        </div>
                    </div>
                </div>

                {/* Glass Comments Modal */}
                <dialog id={`comments_modal${post._id}`} className='modal border-none outline-none'>
                    <div className='modal-box bg-slate-900/90 backdrop-blur-2xl border border-white/10 shadow-[0_0_50px_rgba(0,0,0,0.8)] rounded-3xl p-6 md:p-8 max-w-lg'>
                        <h3 className='font-bold text-2xl mb-8 text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-400'>
                            Replies
                        </h3>
                        
                        <div className='flex flex-col gap-5 max-h-[60vh] overflow-y-auto hide-scrollbar pr-2'>
                            {post.comments.length === 0 && (
                                <div className='flex flex-col items-center justify-center py-10 opacity-70'>
                                    <div className="w-16 h-16 rounded-full bg-slate-800 flex items-center justify-center mb-4 border border-white/5 shadow-inner">
                                        <FaRegComment className="w-7 h-7 text-slate-500" />
                                    </div>
                                    <p className='text-slate-300 text-lg font-medium'>No replies yet.</p>
                                    <p className='text-slate-500 text-sm mt-1'>Start the conversation!</p>
                                </div>
                            )}
                            {post.comments.map((comment) => (
                                <div key={comment._id} className='flex gap-4 items-start group/comment'>
                                    <div className='avatar flex-shrink-0'>
                                        <div className='w-11 h-11 rounded-full bg-slate-800 ring-2 ring-white/5 group-hover/comment:ring-white/20 transition-all duration-300'>
                                            <img src={comment.user.profileImg || "/avatar-placeholder.png"} className="object-cover" alt="User" />
                                        </div>
                                    </div>
                                    <div className='flex flex-col bg-white/[0.03] hover:bg-white/[0.06] transition-colors duration-300 p-4 rounded-3xl rounded-tl-sm w-full border border-white/5 shadow-sm'>
                                        <div className='flex items-center gap-2 flex-wrap'>
                                            <span className='font-bold text-slate-200 text-sm tracking-wide'>{comment.user.fullName}</span>
                                            <span className='text-slate-400 text-xs'>@{comment.user.username}</span>
                                        </div>
                                        <div className='text-[15px] text-slate-300 mt-2 whitespace-pre-wrap leading-relaxed'>{comment.text}</div>
                                    </div>
                                </div>
                            ))}
                        </div>

                        <form className='flex gap-3 items-center mt-6 pt-5 border-t border-white/10' onSubmit={handlePostComment}>
                            <input
                                className='w-full bg-slate-950/50 border border-white/10 rounded-full py-3.5 px-5 text-slate-200 focus:outline-none focus:border-blue-500/60 focus:ring-1 focus:ring-blue-500/60 focus:bg-slate-900 transition-all duration-300 placeholder-slate-500 shadow-inner'
                                placeholder='Post your reply...'
                                value={comment}
                                onChange={(e) => setComment(e.target.value)}
                            />
                            <button 
                                className='bg-gradient-to-r from-blue-500 to-indigo-600 hover:from-blue-400 hover:to-indigo-500 text-white rounded-full px-6 py-3.5 font-bold shadow-lg shadow-blue-500/20 hover:shadow-blue-500/40 transform hover:-translate-y-0.5 active:translate-y-0 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none disabled:shadow-none min-w-[100px] flex justify-center'
                                disabled={isCommenting || !comment.trim()}
                            >
                                {isCommenting ? <LoadingSpinner size='sm' /> : "Reply"}
                            </button>
                        </form>
                    </div>
                    <form method='dialog' className='modal-backdrop bg-black/70 backdrop-blur-md'>
                        <button className='outline-none cursor-default'>close</button>
                    </form>
                </dialog>

            </div>
        </div>
    );
};

export default Post;