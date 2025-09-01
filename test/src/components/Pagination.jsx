import React, { useContext } from "react";
import { PostContext } from "../context/PostContext";

const Pagination = () => {
  const { totalPages, currentPage, setCurrentPage } = useContext(PostContext);

  const handleClick = (page) => {
    setCurrentPage(page);
  };

  return (
    <div className="pagination">
      {Array.from({ length: totalPages }, (_, index) => (
        <button
          key={index + 1}
          className={currentPage === index + 1 ? "active" : ""}
          onClick={() => handleClick(index + 1)}
        >
          {index + 1}
        </button>
      ))}
    </div>
  );
};

export default Pagination;
