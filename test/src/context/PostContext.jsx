import React, { useState, useEffect } from "react";
import { PostContext } from "./PostContext";

const PostProvider = ({ children }) => {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [currentPage, setCurrentPage] = useState(1);
  const postsPerPage = 6;

  // Fetch API data
  useEffect(() => {
    setTimeout(() => {
      fetch("https://jsonplaceholder.typicode.com/posts")
        .then((res) => res.json())
        .then((data) => {
          setPosts(data);
          setLoading(false);
        });
    }, 5000);
  }, []);

  // Delete a card
  const removePost = (id) => {
    const updatedPosts = posts.filter((post) => post.id !== id);
    setPosts(updatedPosts);
  };

  // Pagination logic
  const indexOfLastPost = currentPage * postsPerPage;
  const indexOfFirstPost = indexOfLastPost - postsPerPage;
  const currentPosts = posts.slice(indexOfFirstPost, indexOfLastPost);
  const totalPages = Math.ceil(posts.length / postsPerPage);

  return (
    <PostContext.Provider
      value={{
        posts,
        loading,
        currentPosts,
        totalPages,
        currentPage,
        setCurrentPage,
        removePost,
      }}
    >
      {children}
    </PostContext.Provider>
  );
};

export default PostProvider;
