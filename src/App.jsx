import { BrowserRouter, Routes, Route } from "react-router-dom";
import Signup from "./components/pages/signup";
import LogIn from "./components/pages/LogIn";
import Home from "./components/pages/Home";

const App = () => {
  // const navigate = useNavigate();
  return (
    <>
      <BrowserRouter>
        <Routes>
          <Route path="/signup" element={<Signup />} />
          <Route path="/login" element={<LogIn />} />
          <Route path="/" element={<Home />} />
        </Routes>
      </BrowserRouter>
    </>
  );
};

export default App;
