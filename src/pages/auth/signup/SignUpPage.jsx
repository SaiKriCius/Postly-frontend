import { Link } from "react-router-dom";
import { useState } from "react";

import XSvg from "../../../components/svgs/X";

import { MdOutlineMail } from "react-icons/md";
import { FaUser } from "react-icons/fa";
import { MdPassword } from "react-icons/md";
import { MdDriveFileRenameOutline } from "react-icons/md";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import toast from "react-hot-toast";

const SignUpPage = () => {
    const [formData, setFormData] = useState({
        email: "",
        username: "",
        fullName: "",
        password: "",
    });

    const queryClient = useQueryClient();

    const { mutate, isError, isPending, error } = useMutation({
        mutationFn: async ({ email, username, fullName, password }) => {
            try {
                const res = await fetch("/api/auth/signup", {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json",
                    },
                    body: JSON.stringify({ email, username, fullName, password }),
                });

                const data = await res.json();
                if (!res.ok) throw new Error(data.error || "Failed to create account");
                return data;
            } catch (error) {
                throw error;
            }
        },
        onSuccess: () => {
            toast.success("Account created successfully");
            queryClient.invalidateQueries({ queryKey: ["authUser"] });
        },
    });

    const handleSubmit = (e) => {
        e.preventDefault();
        mutate(formData);
    };

    const handleInputChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    return (
        <div className='max-w-screen-xl mx-auto flex h-screen px-4'>
            
            {/* Left Side: Glowing Branding */}
            <div className='flex-1 hidden lg:flex items-center justify-center'>
                <div className="drop-shadow-[0_0_50px_rgba(59,130,246,0.6)] transform hover:scale-105 transition-transform duration-500">
                    <XSvg className='w-80 fill-slate-100' />
                </div>
            </div>

            {/* Right Side: Glass Sign Up Card */}
            <div className='flex-1 flex flex-col justify-center items-center'>
                
                <div className="glass-panel p-8 sm:p-10 rounded-[2rem] w-full max-w-md shadow-2xl flex flex-col items-center overflow-y-auto hide-scrollbar max-h-[95vh]">
                    
                    {/* Mobile Logo */}
                    <XSvg className='w-16 mb-6 lg:hidden fill-slate-100 drop-shadow-[0_0_20px_rgba(59,130,246,0.5)]' />
                    
                    <h1 className='text-4xl font-extrabold text-white mb-8 tracking-tight'>Join today.</h1>
                    
                    <form className='flex gap-4 flex-col w-full' onSubmit={handleSubmit}>
                        
                        {/* Email Input */}
                        <label className='flex items-center gap-3 bg-white/5 border border-white/10 rounded-2xl px-4 py-3.5 focus-within:border-blue-500/50 focus-within:bg-white/10 focus-within:ring-2 focus-within:ring-blue-500/20 transition-all duration-300'>
                            <MdOutlineMail className="text-slate-400 w-5 h-5 flex-shrink-0" />
                            <input
                                type='email'
                                className='grow bg-transparent outline-none text-slate-100 placeholder-slate-500 text-lg'
                                placeholder='Email'
                                name='email'
                                onChange={handleInputChange}
                                value={formData.email}
                            />
                        </label>

                        {/* Flex Row for Username and Full Name */}
                        <div className='flex gap-4 flex-col sm:flex-row'>
                            {/* Username Input */}
                            <label className='flex items-center gap-3 bg-white/5 border border-white/10 rounded-2xl px-4 py-3.5 focus-within:border-blue-500/50 focus-within:bg-white/10 focus-within:ring-2 focus-within:ring-blue-500/20 transition-all duration-300 flex-1'>
                                <FaUser className="text-slate-400 w-4 h-4 flex-shrink-0" />
                                <input
                                    type='text'
                                    className='grow bg-transparent outline-none text-slate-100 placeholder-slate-500 text-base w-full'
                                    placeholder='Username'
                                    name='username'
                                    onChange={handleInputChange}
                                    value={formData.username}
                                />
                            </label>
                            
                            {/* Full Name Input */}
                            <label className='flex items-center gap-3 bg-white/5 border border-white/10 rounded-2xl px-4 py-3.5 focus-within:border-blue-500/50 focus-within:bg-white/10 focus-within:ring-2 focus-within:ring-blue-500/20 transition-all duration-300 flex-1'>
                                <MdDriveFileRenameOutline className="text-slate-400 w-5 h-5 flex-shrink-0" />
                                <input
                                    type='text'
                                    className='grow bg-transparent outline-none text-slate-100 placeholder-slate-500 text-base w-full'
                                    placeholder='Full Name'
                                    name='fullName'
                                    onChange={handleInputChange}
                                    value={formData.fullName}
                                />
                            </label>
                        </div>

                        {/* Password Input */}
                        <label className='flex items-center gap-3 bg-white/5 border border-white/10 rounded-2xl px-4 py-3.5 focus-within:border-blue-500/50 focus-within:bg-white/10 focus-within:ring-2 focus-within:ring-blue-500/20 transition-all duration-300'>
                            <MdPassword className="text-slate-400 w-5 h-5 flex-shrink-0" />
                            <input
                                type='password'
                                className='grow bg-transparent outline-none text-slate-100 placeholder-slate-500 text-lg'
                                placeholder='Password'
                                name='password'
                                onChange={handleInputChange}
                                value={formData.password}
                            />
                        </label>

                        {/* Submit Button */}
                        <button 
                            className='neon-button rounded-2xl w-full py-4 font-bold text-lg mt-2 shadow-lg disabled:opacity-50 disabled:cursor-not-allowed'
                            disabled={isPending || !formData.email || !formData.username || !formData.fullName || !formData.password}
                        >
                            {isPending ? "Creating Account..." : "Sign up"}
                        </button>

                        {/* Error Message */}
                        {isError && (
                            <div className='text-red-400 bg-red-500/10 border border-red-500/20 p-3 rounded-xl text-sm text-center mt-2'>
                                {error.message}
                            </div>
                        )}
                    </form>

                    {/* Bottom Link */}
                    <div className='flex flex-col gap-3 mt-6 w-full border-t border-white/10 pt-6 text-center'>
                        <p className='text-slate-400'>Already have an account?</p>
                        <Link to='/login' className="w-full">
                            <button className='w-full bg-white/5 border border-white/10 text-slate-200 hover:bg-white/10 hover:text-white transition-all duration-300 rounded-2xl py-3.5 font-bold shadow-sm'>
                                Sign in
                            </button>
                        </Link>
                    </div>

                </div>
            </div>
        </div>
    );
};

export default SignUpPage;