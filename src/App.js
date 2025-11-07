import { Route, Routes } from "react-router-dom";
import Login from "./pages/Login";
import Profile from "./pages/Profile";
import Register from "./pages/Register";

function App() {
  return (
    <div className="App">
      
        <Routes>
            <Route path="/" element={<Login></Login>} ></Route>
            <Route path="/register" element={<Register></Register>} ></Route>
            <Route path="/profile" element={<Profile></Profile>} ></Route>
        </Routes>
    </div>
  );
}

export default App;
