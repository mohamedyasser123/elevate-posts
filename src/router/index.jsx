import { createBrowserRouter } from "react-router-dom";
import Posts from "../pages/Posts";
import PostDetails from "../pages/PostDetails";
import CreatePostForm from "../forms/CreatePostForm";

export const router = createBrowserRouter([
  {
    path: "/",
    element: <Posts />,
  },
  {
    path: "/posts/:id",
    element: <PostDetails />,
  },
  {
    path: "/create-post",
    element: <CreatePostForm />,
  },
  
]);