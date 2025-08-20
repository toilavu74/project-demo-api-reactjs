import axios from "axios";
import { useContext, useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { CartContext } from "../../context/CartContext";
import { setValue } from "../../redux/CartCounter";
import { useDispatch } from "react-redux";

function ProductHome() {
  const [product, setProduct] = useState("");
  const { setCart } = useContext(CartContext);
  const dispatch = useDispatch();
  useEffect(() => {
    axios
      .get("http://localhost/laravel8/public/api/product")
      .then((res) => {
        if (res.data.errors) {
          console.log(res.data.errors);
        } else {
          //console.log(res.data.data);
          setProduct(res.data.data);
        }
      })
      .catch((err) => {
        console.log(err);
      });
  }, []);
  function onClickAddToCart(e) {
    e.preventDefault();
    const id = e.target.id;
    console.log(id);
    const cartItem = {
      id: id,
      qty: 1,
    };
    let cart = {};
    const getLocal = localStorage.getItem("cart");
    if (getLocal) {
      cart = JSON.parse(getLocal);
    }
    if (cart[id]) {
      cart[id].qty += 1;
    } else {
      cart[id] = cartItem;
    }

    const setLocal = JSON.stringify(cart);
    localStorage.setItem("cart", setLocal);

    let totalQty = 0;
    Object.keys(cart).map((key) => {
      totalQty += cart[key].qty;
    });
    setCart(totalQty);
    dispatch(setValue(totalQty));
  }
  function renderProduct() {
    if (product.length > 0) {
      return product.map((key, index) => {
        //console.log(JSON.parse(key.image));
        const images = JSON.parse(key.image);
        const userId = key.id_user;
        const img =
          "http://localhost/laravel8/public/upload/product/" +
          userId +
          "/" +
          images[0];
        return (
          <div className="col-sm-4" key={index}>
            <div className="product-image-wrapper">
              <div className="single-products">
                <div className="productinfo text-center">
                  <img src={img} alt="" />
                  <h2>{key.price}$</h2>
                  <p>{key.name}</p>
                  <Link href="#" className="btn btn-default add-to-cart">
                    <i className="fa fa-shopping-cart"></i>Add to cart
                  </Link>
                </div>
                <div className="product-overlay">
                  <div className="overlay-content">
                    <h2>{key.price}$</h2>
                    <p>
                      <Link to={"/product-detail/" + key.id}>{key.name}</Link>
                    </p>
                    <Link
                      href="#"
                      id={key.id}
                      onClick={onClickAddToCart}
                      className="btn btn-default add-to-cart"
                    >
                      <i className="fa fa-shopping-cart"></i>Add to cart
                    </Link>
                  </div>
                </div>
              </div>
              <div className="choose">
                <ul className="nav nav-pills nav-justified">
                  <li>
                    <Link href="">
                      <i className="fa fa-plus-square"></i>Add to wishlist
                    </Link>
                  </li>
                  <li>
                    <Link href="">
                      <i className="fa fa-plus-square"></i>Add to compare
                    </Link>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        );
      });
    }
  }
  return (
    <div className="col-sm-9 padding-right">
      <div className="features_items">
        <h2 className="title text-center">Features Items</h2>
        {renderProduct()}
      </div>
    </div>
  );
}
export default ProductHome;
