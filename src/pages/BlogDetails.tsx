import { blogs } from '@/data/blog';
import React from 'react';
import { useParams } from 'react-router';

function BlogDetails() {
  const { id } = useParams();
  const blog = blogs.find(b => b.id === id);
  return (
  <div>
    <h2>{blog?.title}</h2>
    <p>{blog?.content}</p>
  </div>
  );
}

export default BlogDetails;