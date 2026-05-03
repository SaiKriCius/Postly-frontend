import { useEffect, useState } from "react";
import useUpdateUserProfile from "../../hooks/useUpdateUserProfile";

const EditProfileModal = ({ authUser }) => {
    const [formData, setFormData] = useState({
        fullName: "",
        username: "",
        email: "",
        bio: "",
        link: "",
        newPassword: "",
        currentPassword: "",
    });

    const { updateProfile, isUpdatingProfile } = useUpdateUserProfile();

    const handleInputChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    useEffect(() => {
        if (authUser) {
            setFormData({
                fullName: authUser.fullName,
                username: authUser.username,
                email: authUser.email,
                bio: authUser.bio,
                link: authUser.link,
                newPassword: "",
                currentPassword: "",
            });
        }
    }, [authUser]);

    // Reusable input class to keep the code clean and consistent
    const inputStyles = "flex-1 bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-slate-100 placeholder-slate-500 outline-none focus:border-blue-500/50 focus:bg-white/10 focus:ring-2 focus:ring-blue-500/20 transition-all duration-300 w-full";

    return (
        <>
            {/* The Trigger Button */}
            <button
                className='btn btn-sm rounded-full px-6 font-bold bg-white/5 border border-white/10 text-slate-200 hover:bg-white/10 hover:text-white transition-all duration-300 shadow-sm'
                onClick={() => document.getElementById("edit_profile_modal").showModal()}
            >
                Edit profile
            </button>

            {/* The Glass Modal */}
            <dialog id='edit_profile_modal' className='modal border-none outline-none'>
                <div className='modal-box bg-slate-900 border border-white/10 shadow-2xl shadow-black/50 rounded-2xl max-w-lg'>
                    <h3 className='font-bold text-xl mb-6 text-slate-100'>Update Profile</h3>
                    
                    <form
                        className='flex flex-col gap-4'
                        onSubmit={(e) => {
                            e.preventDefault();
                            updateProfile(formData);
                        }}
                    >
                        <div className='flex flex-col sm:flex-row gap-4'>
                            <input
                                type='text'
                                placeholder='Full Name'
                                className={inputStyles}
                                value={formData.fullName}
                                name='fullName'
                                onChange={handleInputChange}
                            />
                            <input
                                type='text'
                                placeholder='Username'
                                className={inputStyles}
                                value={formData.username}
                                name='username'
                                onChange={handleInputChange}
                            />
                        </div>
                        
                        <div className='flex flex-col gap-4'>
                            <input
                                type='email'
                                placeholder='Email'
                                className={inputStyles}
                                value={formData.email}
                                name='email'
                                onChange={handleInputChange}
                            />
                            <textarea
                                placeholder='Bio'
                                className={`${inputStyles} resize-none min-h-[100px]`}
                                value={formData.bio}
                                name='bio'
                                onChange={handleInputChange}
                            />
                        </div>

                        <div className='flex flex-col sm:flex-row gap-4'>
                            <input
                                type='password'
                                placeholder='Current Password'
                                className={inputStyles}
                                value={formData.currentPassword}
                                name='currentPassword'
                                onChange={handleInputChange}
                            />
                            <input
                                type='password'
                                placeholder='New Password'
                                className={inputStyles}
                                value={formData.newPassword}
                                name='newPassword'
                                onChange={handleInputChange}
                            />
                        </div>

                        <input
                            type='text'
                            placeholder='Link (e.g., yourwebsite.com)'
                            className={inputStyles}
                            value={formData.link}
                            name='link'
                            onChange={handleInputChange}
                        />

                        <button 
                            className='neon-button rounded-xl w-full py-3.5 font-bold text-lg mt-2 shadow-lg disabled:opacity-50 disabled:cursor-not-allowed'
                            disabled={isUpdatingProfile}
                        >
                            {isUpdatingProfile ? "Updating..." : "Update"}
                        </button>
                    </form>
                </div>
                
                {/* Frosted Backdrop */}
                <form method='dialog' className='modal-backdrop bg-black/60 backdrop-blur-sm'>
                    <button className='outline-none cursor-default'>close</button>
                </form>
            </dialog>
        </>
    );
};

export default EditProfileModal;