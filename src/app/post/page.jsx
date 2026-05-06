import PostCard from '@/component/PostCard';
import React from 'react';

const PostPage = async() => {
    const res = await fetch("http://localhost:5000/post");
    const post =await res.json()
    console.log(post)
    return (
        <div>
            <h2 className='font-bold text-3xl text-center py-5 underline'>All Post</h2>
            <div className='grid grid-cols-3 gap-4 max-w-6xl mx-auto'>
                {
                    post.map(post => <PostCard key={post.id} post={post}></PostCard>)
                }
            </div>
            
        </div>
    );
};

export default PostPage;