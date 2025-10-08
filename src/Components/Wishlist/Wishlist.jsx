import React, { useEffect, useState } from "react";
import { useLoaderData } from "react-router";
import { Tab, Tabs, TabList, TabPanel } from "react-tabs";
import "react-tabs/style/react-tabs.css";
import { getStoredBook } from "../../utilities/addtoDB";
import { Star } from "lucide-react";

const Wishlist = () => {
  const data = useLoaderData();
  console.log(data);

  const [wishlist, setWishlist] = useState([]);

  useEffect(() => {
    const storedData = getStoredBook();
    const convertedStoredData = storedData.map((id) => parseInt(id));

    const myWishlist = data.filter((book) =>
      convertedStoredData.includes(book.bookId)
    );
    setWishlist(myWishlist);
  }, [data]);
  console.log(wishlist);
  return (
    <div>
      <div className="mt-3 bg-[#13131305] work-sans text-3xl font-bold h-18 flex justify-center items-center rounded-2xl">
        <h2>Books</h2>
      </div>
      <div></div>

      <Tabs className="mt-10">
        <TabList>
          <Tab>Wishlist</Tab>
          <Tab>Readlist</Tab>
        </TabList>

        <TabPanel>
          {wishlist.map((book) => (
            <div className="grid grid-cols-3 ">
              <div className="card border border-[#13131315] shadow-xs p-5">
                <figure className=" bg-[#F3F3F3] rounded-2xl h-60">
                  <img src={book.image} alt="Shoes" className="h-40 w-28 m-5" />
                </figure>
                <div className="card-body">
                  <div className="flex justify-between"></div>
                  <h2 className="card-title">{book.bookName}</h2>
                  <p>By: {book.author}</p>
                  <p className="text-[#13131315]">
                    -------------------------------------------------------------------
                  </p>
                  <div className="flex justify-between">
                    <div>
                      <p>{book.category}</p>
                    </div>
                    <div>
                      <p className="flex gap-1 items-center">
                        {book.rating} <Star className=" w-4 h-4"></Star>
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </TabPanel>
        <TabPanel>
          <h2>Any content 2</h2>
        </TabPanel>
      </Tabs>
    </div>
  );
};

export default Wishlist;
