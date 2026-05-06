import Link from 'next/link';
import React from 'react';

const Navbar = () => {
    return (
      <div className="flex justify-between items-center p-3 bg-gray-200">
        <p className="text-green-500 font-bold text-2xl">
          Express <span className="text-yellow-500 font-bold">js</span>
        </p>
        <div className="font-bold text-black flex items-center gap-7">
          <Link href={"/"}><p>Home</p></Link>
          <Link href={"/post"}><p>Post</p></Link>
         <Link href={"new"}> <p>New Post</p></Link>
        </div>
        <button className="font-bold text-black">Login</button>
      </div>
    );
};

export default Navbar;