import App from "../App";
import PostDetails from "../pages/PostDetails";
import Posts from "../pages/Posts";

const { createBrowserRouter } = require("react-router-dom");

const router=createBrowserRouter([{
    path:"/",
    element:<Posts/>
},
{
    path:"/posts/:id",

    element:<PostDetails/>
   
}

]);