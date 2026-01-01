// import FavRole from "./components/FavRole";
// import Header from "./components/Header";
// import { Home } from "./components/Home";
// import Login from "./components/login";
// import { Route, BrowserRouter as Router, Routes } from "react-router-dom";

// const App = () => {
//   return (
//     <>
//       {/* note: we cannot render a router inside another router */}
//       <Router>
//         {/* when we want to render a component inside all the component then we have to wrap it inside the Router */}
//         <Routes>
//           <Route path="/" element={<Login />} />
//           <Header />

//           <Route path="/home" element={<Home />} />
//           <Route path="/favRole" element={<FavRole />} />
//         </Routes>
//       </Router>
//     </>
//   );
// };

// export default App;

import { Route, BrowserRouter as Router, Routes } from "react-router-dom";
import Login from "./components/login";
import FavRole from "./components/FavRole";
import Layout from "./components/Layout";
import Home from "./components/Home";

const App = () => {
  return (
    <Router>
      <Routes>
        {/*  No Header */}
        <Route path="/" element={<Login />} />

        {/*  Header included */}
        <Route element={<Layout />}>
          <Route path="/home" element={<Home />} />
          <Route path="/favRole" element={<FavRole />} />
        </Route>
      </Routes>
    </Router>
  );
};

export default App;
