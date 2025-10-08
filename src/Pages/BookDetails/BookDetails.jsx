import React from "react";
import { useLoaderData, useParams, Link } from "react-router";
import { addToStoreDB } from "../../utilities/addtoDB";

const BookDetails = () => {
  const { id } = useParams();
  const bookId = parseInt(id);
  const data = useLoaderData();
  const bookData = data.find((book) => book.bookId === bookId);
  const {
    image,
    bookName,
    category,
    author,
    tags,
    review,
    rating,
    publisher,
    yearOfPublishing,
    totalPages,
  } = bookData;

  const addToDB = (id) => {
    addToStoreDB(id);
  };

  return (
    <div className="mt-8 flex justify-center gap-10 text-center ">
      <div className="p-15 bg-[#13131305] flex justify-center items-center rounded-2xl">
        <img src={image} alt="" className="w-[425px] h-[550px]" />
      </div>
      <div className="flex-1 text-left">
        <h1 className="font-bold text-4xl">{bookName}</h1>
        <p className="text-[#13131380]">By: {author}</p>
        <div className="divider"></div>
        <p className="text-[#13131380]">{category}</p>
        <div className="divider"></div>
        <p>Review: {review}</p>
        <div className="mt-3 flex gap-5 ">
          Tag:{" "}
          {tags.map((tag) => (
            <p className="text-[#23BE0A] bg-[#23BE0A05] rounded-2xl px-1">
              {tag}
            </p>
          ))}
        </div>
        <div className="divider"></div>
        <div className="text-[#13131380]">
          <p>Number of Pages: {totalPages}</p>
          <p>Publisher: {publisher}</p>
          <p>Year of Publishing: {yearOfPublishing}</p>
          <p>Rating: {rating}</p>
        </div>
        <div className="mt-2 flex gap-3">
          <Link
            to="/wishlist"
            onClick={() => addToDB(id)}
            className="btn bg-white rounded-lg "
          >
            Mark as Read
          </Link>
          <Link
            to={"/wishlist"}
            className="btn bg-[#50B1C9] text-white rounded-lg"
          >
            Add to Wishlist
          </Link>
        </div>
      </div>
    </div>
  );
};

export default BookDetails;
