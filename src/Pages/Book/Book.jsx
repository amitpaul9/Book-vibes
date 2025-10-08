import { Star } from "lucide-react";
import React from "react";
import { Link } from "react-router";

const Book = ({ book }) => {
  // console.log(book);

  const { bookId, image, category, author, bookName, rating } = book;
  return (
    <Link to={`/bookdetails/${bookId}`}>
      <div className="card border border-[#13131315] shadow-xs p-5">
        <figure className=" bg-[#F3F3F3] rounded-2xl h-60">
          <img src={image} alt="Shoes" className="h-40 w-28 m-5" />
        </figure>
        <div className="card-body">
          <div className="flex justify-between">
            <div>
              <p className="text-[#23BE0A] bg-[#23BE0A05] rounded-3xl px-2">
                Young Adult
              </p>
            </div>
            <div>
              <p className="text-[#23BE0A] bg-[#23BE0A05] rounded-3xl px-2">
                Identity
              </p>
            </div>
          </div>
          <h2 className="card-title">{bookName}</h2>
          <p>By: {author}</p>
          <p className="text-[#13131315]">
            -------------------------------------------------------------------
          </p>
          <div className="flex justify-between">
            <div>
              <p>{category}</p>
            </div>
            <div>
              <p className="flex gap-1 items-center">
                {rating} <Star className=" w-4 h-4"></Star>
              </p>
            </div>
          </div>
        </div>
      </div>
    </Link>
  );
};

export default Book;
