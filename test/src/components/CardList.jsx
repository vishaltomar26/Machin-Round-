import React, { useContext } from "react";
import { PostContext } from "../context/PostContext";

const Card = ({ post }) => {
  const { removePost } = useContext(PostContext);

  return (
    <div className="card">
      <button className="close-btn" onClick={() => removePost(post.id)}>
        ✖
      </button>
      <h3>{post.title}</h3>
      <p>{post.body}</p>
    </div>
  );
};

export default Card;
