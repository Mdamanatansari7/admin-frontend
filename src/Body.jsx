
import { Toaster } from "react-hot-toast";
import Header from "./Header";
import { Outlet } from "react-router-dom";


const Body = () => {

  return (
    <div>
      <Toaster/>
      <Header />
      <Outlet />
    </div>
  );
};

export default Body;
