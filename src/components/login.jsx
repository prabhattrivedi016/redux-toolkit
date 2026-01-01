import { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { useDispatch } from "react-redux";
import { fetchUserRoles } from "./redux/Features/favRoleSlice";

const Login = () => {
  const dispatch = useDispatch();
  //used for navigation after login

  //   note: useNavigate is a hook from react-router-dom that allows programmatic navigation between routes in a React application.
  //useNavigate only works inside a Router.
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    userName: "",
    password: "",
    rememberMe: false,
  });

  const inputHandler = (e) => {
    const { name, value, type, checked } = e.target;
    // setFormData({ ...formData, [name]: value });
    setFormData({ ...formData, [name]: type === "checkbox" ? checked : value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const payload = {
      branchId: 1,
      ...formData,
    };
    try {
      const response = await axios.post(
        "http://103.217.247.236/HISWEBAPI/api/User/userLogin",
        payload
      );
      console.log("payload", payload);
      //   console.log("response", response?.data?.data);
      localStorage.setItem("accessToken", response?.data?.data?.accessToken);
      localStorage.setItem("branchId", response?.data?.data?.branchId);
      localStorage.setItem("userId", response?.data?.data?.userId);

      if (response?.status === 200) {
        dispatch(fetchUserRoles());
        navigate("/home");
      }
    } catch (error) {
      console.log("error while logging in", error);
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 m-2 ">
      <h1 className="text-center italic text-green-500 text-2xl font-bold mb-4">
        Please Login first
      </h1>
      <form
        className="flex flex-col items-center gap-2"
        onSubmit={handleSubmit}
      >
        <input
          type="text"
          placeholder="User Name"
          className="border border-blue-300 w-60 h-10 rounded-lg p-2 mb-4"
          value={formData?.userName}
          onChange={inputHandler}
          name="userName"
        />
        <input
          type="password"
          placeholder="Password"
          className="border border-blue-300 w-60 h-10 rounded-lg p-2 mb-4"
          value={formData?.password}
          onChange={inputHandler}
          name="password"
        />
        <div className="flex items-center mb-4">
          <input
            type="checkbox"
            className=" h-5 w-5 "
            name="rememberMe"
            value={formData?.rememberMe}
            onChange={inputHandler}
          />{" "}
          <span className="ml-5">Remember Me</span>
        </div>
        <button
          type="submit"
          className="p-2 bg-blue-500 rounded-lg w-30 text-white text-xl"
        >
          {" "}
          Login
        </button>
      </form>
    </div>
  );
};

export default Login;
