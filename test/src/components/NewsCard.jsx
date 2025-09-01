import React from "react";
import "../styles/NewsCard.css";

function NewsCard({ id, title, body, date, image, onDelete }) {
  return (
    <div className="card">
      <button className="close-btn" onClick={() => onDelete(id)}>
        ×
      </button>
      <h3 className="card-title">{title}</h3>
      <p className="card-body">{body}</p>
      <p className="card-date">{date}</p>
      <img src={image} alt="news" className="card-img" />
    </div>
  );
}

export default NewsCard;
