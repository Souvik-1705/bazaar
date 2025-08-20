import { BrowserRouter, Route, Routes } from "react-router-dom";
import Home from "./pages/home/Home";
import Navbar from "./components/nav/Navbar";
import Footer from "./components/footer/Footer";
import Shop from "./pages/shop/Shop";
import Cart from "./pages/cart/Cart";
import Contact from "./pages/contact/Contact";
import Login from "./pages/login/Login";
import Signup from "./pages/signup/Signup";
import ProtectedRoute from "./components/protectedRoute/ProtectedRoute";
import { useDispatch } from "react-redux";
import { useEffect } from "react";
import { logout, verifyToken } from "./redux/AuthSlice";

function App() {
  const dispatch=useDispatch();
  const token=localStorage.getItem("token");

  useEffect(()=>{
    if(token){
      dispatch(verifyToken(token));
    }
    else{
      dispatch(logout())
    }
  },[dispatch,token]);
  
  return (
    <div className="App">
      <BrowserRouter>
      <Navbar/>
      <Routes>
        <Route path="/"element={<Home/>}/>
        <Route path="/shop"element={<Shop/>}/>
        <Route path="/cart" element={<ProtectedRoute><Cart/></ProtectedRoute>}/>
        <Route path="/contact"element={<Contact/>}/>
        <Route path="/login"element={<Login/>}/>
        <Route path="/signup"element={<Signup/>}/>
      </Routes>
      <Footer/>
      </BrowserRouter>
    </div>
  );
}

export default App;
