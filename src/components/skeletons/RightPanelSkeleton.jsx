const RightPanelSkeleton = () => {
    return (
        <div className='flex items-center justify-between py-3 px-5 w-full bg-transparent'>
            <div className='flex gap-3 items-center overflow-hidden flex-1'>
                
                {/* Avatar Skeleton */}
                <div className='w-11 h-11 rounded-full bg-slate-800 animate-pulse ring-1 ring-white/5 shrink-0'></div>
                
                {/* Text Skeleton */}
                <div className='flex flex-col gap-2 flex-1'>
                    <div className='h-3 w-24 bg-slate-700 rounded-full animate-pulse'></div>
                    <div className='h-3 w-16 bg-slate-800 rounded-full animate-pulse'></div>
                </div>
                
            </div>
            
            {/* Follow Button Skeleton */}
            <div className='ml-2 shrink-0'>
                <div className='h-8 w-[75px] bg-slate-800 rounded-full animate-pulse'></div>
            </div>
        </div>
    );
};

export default RightPanelSkeleton;