const ProfileHeaderSkeleton = () => {
    return (
        <div className='flex flex-col w-full bg-transparent pb-4'>
            
            {/* Sticky Header Skeleton */}
            <div className='flex gap-6 px-4 py-3 items-center border-b border-white/5'>
                <div className='w-9 h-9 rounded-full bg-slate-800 animate-pulse shrink-0'></div>
                <div className='flex flex-col gap-2'>
                    <div className='h-4 w-24 bg-slate-700 rounded-full animate-pulse'></div>
                    <div className='h-3 w-16 bg-slate-800 rounded-full animate-pulse'></div>
                </div>
            </div>

            {/* Cover Image & Avatar Skeleton */}
            <div className='relative h-48 sm:h-64 w-full bg-slate-800 animate-pulse border-b border-white/5'>
                <div className='absolute -bottom-16 left-4 sm:left-6 w-32 h-32 rounded-full bg-slate-700 animate-pulse ring-4 ring-slate-900 shadow-xl'></div>
            </div>

            {/* Action Button Skeleton */}
            <div className='flex justify-end px-4 sm:px-6 mt-4 min-h-[40px] items-center'>
                <div className='h-9 w-28 bg-slate-800 rounded-full animate-pulse'></div>
            </div>

            {/* Profile Info Skeleton */}
            <div className='flex flex-col gap-4 mt-6 px-4 sm:px-6'>
                <div className='flex flex-col gap-2'>
                    <div className='h-6 w-48 bg-slate-700 rounded-full animate-pulse'></div>
                    <div className='h-4 w-24 bg-slate-800 rounded-full animate-pulse mt-1'></div>
                    <div className='h-4 w-[90%] bg-slate-800 rounded-full animate-pulse mt-3'></div>
                    <div className='h-4 w-[70%] bg-slate-800 rounded-full animate-pulse'></div>
                </div>

                <div className='flex gap-4 flex-wrap mt-2'>
                    <div className='h-4 w-32 bg-slate-800 rounded-full animate-pulse'></div>
                    <div className='h-4 w-32 bg-slate-800 rounded-full animate-pulse'></div>
                </div>

                <div className='flex gap-5 mt-2'>
                    <div className='h-4 w-24 bg-slate-800 rounded-full animate-pulse'></div>
                    <div className='h-4 w-24 bg-slate-800 rounded-full animate-pulse'></div>
                </div>
            </div>
        </div>
    );
};

export default ProfileHeaderSkeleton;