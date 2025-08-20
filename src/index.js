import React from "react";
import ReactDOM from "react-dom/client";
import "./index.css";
import App from "./App";
import reportWebVitals from "./reportWebVitals";
import { Route, BrowserRouter, Routes } from "react-router-dom";
import Blog from "./component/Blog/Index";
import BlogDetail from "./component/Blog/Detail";
import Login from "./component/Member/Index";
import Home from "./Home";
import Account from "./component/Member/Account";
import MyProduct from "./component/Member/MyProduct";
import AddProduct from "./component/Member/AddProduct";
import EditProduct from "./component/Member/EditProduct";
import ProductDetail from "./component/Product/ProductDetail";
import Cart from "./component/Product/Cart";

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(
  <React.StrictMode>
    <BrowserRouter>
      <App>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/blog" element={<Blog />} />
          <Route path="/blog-detail/:id" element={<BlogDetail />} />
          <Route path="/login" element={<Login />} />
          <Route path="/account" element={<Account />} />
          <Route path="/add-product" element={<AddProduct />} />
          <Route path="/my-product" element={<MyProduct />} />
          <Route path="/edit-product/:id" element={<EditProduct />} />
          <Route path="/product-detail/:id" element={<ProductDetail />} />
          <Route path="/cart/" element={<Cart />} />
        </Routes>
      </App>
    </BrowserRouter>
  </React.StrictMode>
);

// If you want to start measuring performance in your app, pass a function
// to log results (for example: reportWebVitals(console.log))
// or send to an analytics endpoint. Learn more: https://bit.ly/CRA-vitals
reportWebVitals();
