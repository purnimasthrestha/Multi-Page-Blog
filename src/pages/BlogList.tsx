import { blogs } from '@/data/blog';
import React from 'react';
import { Link } from 'react-router';

function BlogList() {
  return (
    <div className="min-h-screen bg-amber-200">
      <h1 className="mt-4 text-lg font-bold">Blog Post</h1>
      <div className="flex flex-col gap-2 ml-4 mt-8">
      {blogs.map((blog) => (
        <Link
        key={blog.id}
        to={`/blog-list/${blog.id}`}
        className="hover:underline"
        >
          {blog.title}
        </Link>
      ))}
    </div>
    </div>
  );
}

export default BlogList;