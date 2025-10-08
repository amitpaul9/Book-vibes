import React from "react";
import { createBrowserRouter } from "react-router";
import Root from "../Pages/Root/Root";
import ErrorPage from "../Pages/Errors/ErrorPage";
import Home from "../Components/Home/Home";
import BookDetails from "../Pages/BookDetails/BookDetails";
import Wishlist from "../Components/Wishlist/Wishlist";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: Root,
    errorElement: <ErrorPage></ErrorPage>,
    children: [
      {
        index: true,
        loader: () => fetch("/booksData.json"),
        path: "/",
        Component: Home,
      },
      {
        path: "/bookdetails/:id",
        loader: () => fetch("/booksData.json"),
        Component: BookDetails,
      },
      {
        path: "/wishlist",
        loader: () => fetch("/booksData.json"),
        Component: Wishlist,
      },
    ],
  },
]);
