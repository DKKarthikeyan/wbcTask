import { Route, Routes } from "react-router-dom";
import Home from "./Screens/Protected/Posts/Home";
import Post from "./Screens/Protected/Posts/Post";
import Profile from "./Screens/Protected/Profile";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import CreateEditPost from "./Screens/Protected/Posts/CreateEditPost";
import Register from "./Screens/Public/Register";
import Login from "./Screens/Public/Login";
import ForgetPassword from "./Screens/Public/ForgetPassword";
import ProtectedLayout from "./shared/ProtectedLayout";
import type { RootState } from "./store";
import { useSelector } from "react-redux";
import Customers from "./Screens/Protected/Customers/Customers";
import PageNotFoundModel from "./shared/PageNotFoundModel";
import CreateEditCustomer from "./Screens/Protected/Customers/CreateEditCustomer";
import ViewCustomer from "./Screens/Protected/Customers/ViewCustomer";
import Dealers from "./Screens/Protected/Dealers/Dealers";
import ViewDealer from "./Screens/Protected/Dealers/ViewDealer";
import CreateEditDealer from "./Screens/Protected/Dealers/CreateEditDealer";

import MutationComp from "./Screens/Practice/MutationComp";
import Users from "./Screens/Protected/Users/Users";
import ViewUser from "./Screens/Protected/Users/ViewUser";
import CreateEditUser from "./Screens/Protected/Users/CreateEditUser";
import Recruitment from "./Screens/Recruitment/Recruitment";
import ContactInfo from "./Screens/Protected/Tradegenio/TradegenioContactInfo";
import TradegenioContactInfo from "./Screens/Protected/Tradegenio/TradegenioContactInfo";

const AppRoutes: React.FC = () => {
  const errorMsg = useSelector(
    (state: RootState) => state.registerLoginUserDetails.error
  );

  return (
    <>
      {!errorMsg && (
        <ToastContainer
          position="top-right"
          autoClose={3000}
          hideProgressBar={false}
          newestOnTop={false}
          closeOnClick
          rtl={false}
          pauseOnFocusLoss
          draggable
          pauseOnHover
        />
      )}

      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/forgetPassword" element={<ForgetPassword />} />
        <Route path="/mutation" element={<MutationComp />} />

        <Route element={<ProtectedLayout />}>
          <Route path="/home" element={<Home />} />
          <Route path="/profile" element={<Profile />} />
          <Route path="/posts/:postId" element={<Post />} />
          <Route path="/post" element={<CreateEditPost />} />
          <Route path="/post/:postId" element={<CreateEditPost />} />
          <Route path="/customers" element={<Customers />} />
          <Route path="/customers/create" element={<CreateEditCustomer />} />
          <Route
            path="/customers/edit/:customerId"
            element={<CreateEditCustomer />}
          />
          <Route
            path="/customers/view/:customerId"
            element={<ViewCustomer />}
          />

          <Route
            path="/comment/:commentId/:postId"
            element={<CreateEditPost />}
          />

          <Route path="/dealers" element={<Dealers />} />
          <Route path="/dealers/create" element={<CreateEditDealer />} />
          <Route
            path="/dealers/edit/:dealerId"
            element={<CreateEditDealer />}
          />
          <Route path="/dealers/view/:dealerId" element={<ViewDealer />} />



          <Route path="/users" element={<Users />} />
          
          <Route path="/users/create" element={<CreateEditUser/>} />

          <Route
            path="/users/edit/:userId"
            element={<CreateEditUser/>}
          />
          <Route
            path="/users/view/:userId"
            element={<ViewUser />}
          />
          <Route path="/recruitment" element={<Recruitment/>} />


            <Route path="/tradegenioContact" element={<TradegenioContactInfo/>} />
        </Route>
        <Route path="/*" element={<PageNotFoundModel />} />

      </Routes>
    </>
  );
};

export default AppRoutes;
