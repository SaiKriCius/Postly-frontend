import { CiImageOn } from "react-icons/ci";
import { BsEmojiSmileFill } from "react-icons/bs";
import { useRef, useState } from "react";
import { IoCloseSharp } from "react-icons/io5";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { toast } from "react-hot-toast";

const CreatePost = () => {
    const [text, setText] = useState("");
    const [img, setImg] = useState(null);
    const imgRef = useRef(null);

    const { data: authUser } = useQuery({ queryKey: ["authUser"] });
    const queryClient = useQueryClient();

    const {
        mutate: createPost,
        isPending,
        isError,
        error,
    } = useMutation({
        mutationFn: async ({ text, img }) => {
            try {
                const res = await fetch("/api/posts/create", {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json",
                    },
                    body: JSON.stringify({ text, img }),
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
            setText("");
            setImg(null);
            toast.success("Post created successfully");
            queryClient.invalidateQueries({ queryKey: ["posts"] });
        },
    });

    const handleSubmit = (e) => {
        e.preventDefault();
        createPost({ text, img });
    };

    const handleImgChange = (e) => {
        const file = e.target.files[0];
        if (file) {
            const reader = new FileReader();
            reader.onload = () => {
                setImg(reader.result);
            };
            reader.readAsDataURL(file);
        }
    };

    return (
        // Added a subtle background tint to distinguish the compose area
        <div className='flex p-4 sm:p-5 items-start gap-4 border-b border-white/5 bg-white/[0.02]'>
            
            {/* Glowing Avatar */}
            <div className='avatar flex-shrink-0'>
                <div className='w-11 h-11 rounded-full ring-1 ring-white/10 shadow-[0_0_10px_rgba(59,130,246,0.1)] bg-slate-800'>
                    <img 
                        src={authUser?.profileImg || "/avatar-placeholder.png"} 
                        alt="Profile"
                        className="object-cover"
                    />
                </div>
            </div>

            <form className='flex flex-col gap-3 w-full' onSubmit={handleSubmit}>
                {/* Seamless Text Area */}
                <textarea
                    className='w-full p-2 text-xl resize-none bg-transparent outline-none text-slate-100 placeholder-slate-500 min-h-[80px]'
                    placeholder='What is happening?!'
                    value={text}
                    onChange={(e) => setText(e.target.value)}
                />

                {/* Sleek Image Preview */}
                {img && (
                    <div className='relative w-full rounded-2xl overflow-hidden border border-white/10 mt-2 shadow-lg shadow-black/20'>
                        <button
                            type="button"
                            className='absolute top-3 right-3 bg-black/60 backdrop-blur-md text-slate-200 p-1.5 rounded-full hover:bg-red-500 hover:text-white transition-all duration-300 z-10'
                            onClick={() => {
                                setImg(null);
                                imgRef.current.value = null;
                            }}
                        >
                            <IoCloseSharp className='w-5 h-5' />
                        </button>
                        <img src={img} className='w-full h-auto max-h-[400px] object-cover rounded-2xl' alt="Upload preview" />
                    </div>
                )}

                {/* Polished Action Bar */}
                <div className='flex justify-between items-center border-t py-3 border-white/10 mt-2'>
                    <div className='flex gap-1 items-center'>
                        <div 
                            className='p-2.5 rounded-full hover:bg-blue-500/10 cursor-pointer transition-colors group'
                            onClick={() => imgRef.current.click()}
                        >
                            <CiImageOn className='text-blue-500 w-6 h-6 group-hover:text-blue-400 transition-colors' />
                        </div>
                        <div className='p-2.5 rounded-full hover:bg-blue-500/10 cursor-pointer transition-colors group'>
                            <BsEmojiSmileFill className='text-blue-500 w-5 h-5 group-hover:text-blue-400 transition-colors' />
                        </div>
                    </div>
                    
                    <input type='file' accept='image/*' hidden ref={imgRef} onChange={handleImgChange} />
                    
                    {/* The Neon Post Button */}
                    <button 
                        className='neon-button rounded-full px-6 py-2 font-bold tracking-wide disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:shadow-none'
                        disabled={isPending || (!text.trim() && !img)}
                    >
                        {isPending ? "Posting..." : "Post"}
                    </button>
                </div>

                {/* Styled Error Message */}
                {isError && (
                    <div className='text-red-400 bg-red-500/10 border border-red-500/20 p-3 rounded-xl text-sm'>
                        {error.message}
                    </div>
                )}
            </form>
        </div>
    );
};

export default CreatePost;