import React from "react";
import Banner from "../Banner/Banner";
import { useLoaderData } from "react-router";
import Book from "../../Pages/Book/Book";

const Home = () => {
  const bookData = useLoaderData();

  return (
    <div>
      <Banner></Banner>
      <div className="grid grid-cols-3 gap-5 ">
        {bookData.map((book) => (
          <Book key={book.bookId} book={book}></Book>
        ))}
      </div>
    </div>
  );
};

export default Home;
