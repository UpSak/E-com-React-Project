import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "./pages/home";
import Nav from "./comp/nav";
import Reg from "./pages/reg";
import Log from "./pages/Login";
import ProductPage from "./pages/productpage";
import DCpage from "./pages/DCpage";
import MarvelPage from "./pages/MarvelPage";
import Cart from "./pages/Cart";
import AddComic from "./pages/addcomic";
import Dashboard from "./pages/Dashboard";
import AdminOrders from "./pages/OwnerOrders";
import OrderHistory from "./pages/userOrderHistory";

function App() {
  return (
    <BrowserRouter>
      <Nav />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/reg" element={<Reg />} />
        <Route path="/log" element={<Log />} />
        <Route path = "/product/:id" element = {<ProductPage/>}></Route>
        <Route path="/DC" element={<DCpage />} />
        <Route path="/Marvel" element={<MarvelPage />} />
        <Route path="/Cart" element={<Cart />} />
        <Route path="/Add" element={<AddComic/>} />
        <Route path = "/Me" element = {<Dashboard/>}/>
        <Route path="/orders" element={<OrderHistory />} />
        <Route path="/admin/orders" element={<AdminOrders />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;

import { Link } from "react-router-dom";