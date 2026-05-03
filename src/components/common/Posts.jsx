import Post from "./Post";
import PostSkeleton from "../skeletons/PostSkeleton";
import { useQuery } from "@tanstack/react-query";
import { useEffect } from "react";

const Posts = ({ feedType, username, userId }) => {
    const getPostEndpoint = () => {
        switch (feedType) {
            case "forYou":
                return "/api/posts/all";
            case "following":
                return "/api/posts/following";
            case "posts":
                return `/api/posts/user/${username}`;
            case "likes":
                return `/api/posts/likes/${userId}`;
            default:
                return "/api/posts/all";
        }
    };

    const POST_ENDPOINT = getPostEndpoint();

    const {
        data: posts,
        isLoading,
        refetch,
        isRefetching,
    } = useQuery({
        queryKey: ["posts"],
        queryFn: async () => {
            try {
                const res = await fetch(POST_ENDPOINT);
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

    useEffect(() => {
        refetch();
    }, [feedType, refetch, username]);

    return (
        // Added bottom padding so the last post doesn't sit exactly on the edge of the screen
        <div className="pb-24">
            {(isLoading || isRefetching) && (
                <div className='flex flex-col'>
                    <PostSkeleton />
                    <PostSkeleton />
                    <PostSkeleton />
                </div>
            )}
            
            {/* Upgraded Premium Empty State */}
            {!isLoading && !isRefetching && posts?.length === 0 && (
                <div className='flex flex-col items-center justify-center py-16 px-4 text-center'>
                    <p className='text-2xl font-bold text-slate-300 mb-2'>Nothing to see here... yet.</p>
                    <p className='text-slate-500'>Switch tabs or be the first to break the silence! 👻</p>
                </div>
            )}
            
            {/* Posts List */}
            {!isLoading && !isRefetching && posts && (
                <div className='flex flex-col'>
                    {posts.map((post) => (
                        <Post key={post._id} post={post} />
                    ))}
                </div>
            )}
        </div>
    );
};

export default Posts;