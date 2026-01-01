import { Link } from "react-router-dom";

const Header = () => {
  return (
    <div className="w-full m-0 p-0 h-16 bg-gray-500 flex items-center justify-center">
      <Link to="/home" className="text-white mx-4 text-xl italic font-bold">
        Home
      </Link>
      <Link to="/favRole" className="text-white mx-4 text-xl italic font-bold">
        Fav Role
      </Link>
    </div>
  );
};

export default Header;
