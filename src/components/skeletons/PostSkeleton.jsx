const PostSkeleton = () => {
    return (
        <div className='flex gap-3 sm:gap-4 items-start p-4 sm:p-5 border-b border-white/5 w-full bg-transparent'>
            
            {/* Avatar Skeleton */}
            <div className='flex-shrink-0 mt-1'>
                <div className='w-11 h-11 rounded-full bg-slate-800 animate-pulse ring-1 ring-white/5'></div>
            </div>

            {/* Content Skeleton */}
            <div className='flex flex-col flex-1 gap-4 w-full mt-1'>
                
                {/* Header line (Name & Username) */}
                <div className='flex gap-2 items-center'>
                    <div className='h-3.5 w-28 bg-slate-700 rounded-full animate-pulse'></div>
                    <div className='h-3 w-16 bg-slate-800 rounded-full animate-pulse'></div>
                </div>

                {/* Text lines */}
                <div className='flex flex-col gap-2.5'>
                    <div className='h-3 w-[85%] bg-slate-800 rounded-full animate-pulse'></div>
                    <div className='h-3 w-[60%] bg-slate-800 rounded-full animate-pulse'></div>
                </div>

                {/* Image block */}
                <div className='h-48 sm:h-64 w-full rounded-2xl bg-slate-800 animate-pulse border border-white/5 mt-1'></div>

                {/* Action Bar Skeletons */}
                <div className='flex justify-between items-center mt-1 max-w-md pr-4'>
                    <div className='h-6 w-6 bg-slate-800 rounded-full animate-pulse'></div>
                    <div className='h-6 w-6 bg-slate-800 rounded-full animate-pulse'></div>
                    <div className='h-6 w-6 bg-slate-800 rounded-full animate-pulse'></div>
                    <div className='h-6 w-6 bg-slate-800 rounded-full animate-pulse'></div>
                </div>

            </div>
        </div>
    );
};

export default PostSkeleton;