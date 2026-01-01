import { useState } from "react";
import Header from "./Header";
import { useSelector } from "react-redux";

const FavRole = () => {
  // const [favRoles, setFavRoles] = useState([]);
  const favRoles = useSelector((state) => state?.favRole?.roles);
  // console.log("Fav Roles from Redux Store:", favoRoles?.roles);

  return (
    <div className="m-2 border border-gray-300 p-4 rounded-lg">
      {favRoles?.map((role) => (
        <div
          key={role?.roleId}
          className="flex items-center gap-2 border-b border-gray-200 p-2 text-center text-2xl font-semibold"
        >
          {role?.roleName}
        </div>
      ))}
    </div>
  );
};

export default FavRole;
