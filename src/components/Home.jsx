import Header from "./Header";
import { useEffect, useState } from "react";
import axiosInstance from "./api/axiosInstance";

const Home = () => {
  const [roles, setRoles] = useState([]);
  const getUserRoles = async () => {
    try {
      const response = await axiosInstance.get(
        "http://103.217.247.236/HISWEBAPI/api/User/getUserRoles",
        { params: { branchId: localStorage.getItem("branchId") } }
      );
      console.log("response of user roles", response?.data?.data);
      setRoles(response?.data?.data ?? []);
    } catch (error) {
      console.log("error while fetching user roles", error);
    }
  };
  useEffect(() => {
    getUserRoles();
  }, []);

  const changeFavHandler = async (role, e) => {
    console.log("changeFavHandler", e.target.checked);
    console.log("changeFavHandler role", role);
  };
  return (
    <div className="m-2 border border-gray-300 p-4 rounded-lg">
      {roles?.map((role) => (
        <div
          key={role?.roleId}
          className="flex items-center gap-2 border-b border-gray-200 p-2 text-center"
        >
          {role?.roleName}{" "}
          <span>
            <input
              type="checkbox"
              className="h-5 w-5"
              checked={role?.isFavoriteRole}
              onChange={(e) => changeFavHandler(role, e)}
            />
          </span>
        </div>
      ))}
    </div>
  );
};

export default Home;
