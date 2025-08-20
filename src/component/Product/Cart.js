import axios from "axios";
import { useContext, useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { CartContext } from "../../context/CartContext";
import { useDispatch } from "react-redux";
import { setValue } from "../../redux/CartCounter";

function Cart() {
  const dispatch = useDispatch();
  const { setCart } = useContext(CartContext);
  const [items, setItems] = useState([]);
  let getLocal = localStorage.getItem("cart");
  let cart;
  if (getLocal) {
    cart = JSON.parse(getLocal);
    //console.log(getLocal);
  }
  useEffect(() => {
    axios
      .post("http://localhost/laravel8/public/api/product/cart", cart)
      .then((res) => {
        if (res.data.errors) {
          console.log(res.data.errors);
        } else {
          //console.log(res.data.data);
          setItems(res.data.data);
        }
      })
      .catch((err) => {
        console.log(err);
      });
  }, []);
  function deleteItemCart(e) {
    e.preventDefault();
    //console.log(e);
    const id = e.target.id;
    //console.log(id);
    delete cart[id];
    const newLocal = JSON.stringify(cart);
    localStorage.setItem("cart", newLocal);
    axios
      .post("http://localhost/laravel8/public/api/product/cart", cart)
      .then((res) => {
        if (res.data.errors) {
          console.log(res.data.errors);
        } else {
          //console.log(res.data.data);
          const data = res.data.data;
          setItems(res.data.data);
          let totalQty = 0;
          if (Object.keys(data).length > 0) {
            Object.keys(data).forEach((key) => {
              //console.log(data[key].qty.qty);
              const qty = data[key].qty.qty;
              totalQty += qty;
            });
          }
          setCart(totalQty);
          dispatch(setValue(totalQty));
        }
      })
      .catch((err) => {
        console.log(err);
      });
  }
  function increaseItemCart(e, id) {
    e.preventDefault();
    console.log(id);
    if (cart[id]) {
      cart[id].qty += 1;
    }
    const newLocal = JSON.stringify(cart);
    localStorage.setItem("cart", newLocal);
    axios
      .post("http://localhost/laravel8/public/api/product/cart", cart)
      .then((res) => {
        if (res.data.errors) {
          console.log(res.data.errors);
        } else {
          //console.log(res.data.data);
          const data = res.data.data;
          setItems(res.data.data);
          let totalQty = 0;
          if (Object.keys(data).length > 0) {
            Object.keys(data).forEach((key) => {
              //console.log(data[key].qty.qty);
              const qty = data[key].qty.qty;
              totalQty += qty;
            });
          }
          setCart(totalQty);
          dispatch(setValue(totalQty));
        }
      })
      .catch((err) => {
        console.log(err);
      });
  }
  function reduceItemCart(e, id) {
    e.preventDefault();
    if (cart[id]) {
      if (cart[id].qty <= 1) {
        alert("Ko dc xoa");
      } else {
        cart[id].qty -= 1;
      }
    }
    const newLocal = JSON.stringify(cart);
    localStorage.setItem("cart", newLocal);
    axios
      .post("http://localhost/laravel8/public/api/product/cart", cart)
      .then((res) => {
        if (res.data.errors) {
          console.log(res.data.errors);
        } else {
          //console.log(res.data.data);
          const data = res.data.data;
          setItems(res.data.data);
          let totalQty = 0;
          if (Object.keys(data).length > 0) {
            Object.keys(data).forEach((key) => {
              //console.log(data[key].qty.qty);
              const qty = data[key].qty.qty;
              totalQty += qty;
            });
          }
          setCart(totalQty);
          dispatch(setValue(totalQty));
        }
      })
      .catch((err) => {
        console.log(err);
      });
  }
  let subTotal = 0;
  function renderProduct() {
    if (items.length > 0) {
      return items.map((key, index) => {
        const img = JSON.parse(key.image);
        const userId = key.id_user;
        //console.log(img[0]);
        const image =
          "http://localhost/laravel8/public/upload/product/" +
          userId +
          "/" +
          img[0];
        const total = key.price * key.qty.qty;
        subTotal += total;
        return (
          <tr key={index}>
            <td className="cart_product">
              <Link href="#">
                <img src={image} width="80" alt="" />
              </Link>
            </td>
            <td className="cart_description">
              <h4>
                <Link href="#">{key.name}</Link>
              </h4>
              <p>
                Web ID:
                {key.id}
              </p>
            </td>
            <td className="cart_price">
              <p>${key.price}</p>
            </td>
            <td className="cart_quantity">
              <div className="cart_quantity_button">
                <Link
                  className="cart_quantity_up"
                  href="#"
                  onClick={(e) => increaseItemCart(e, key.id)}
                >
                  +
                </Link>
                <input
                  className="cart_quantity_input"
                  type="text"
                  name="quantity"
                  value={key.qty.qty}
                  autocomplete="off"
                  size="2"
                />
                <Link
                  className="cart_quantity_down"
                  href="#"
                  onClick={(e) => reduceItemCart(e, key.id)}
                >
                  -
                </Link>
              </div>
            </td>
            <td className="cart_total">
              <p className="cart_total_price">${total}</p>
            </td>
            <td className="cart_delete">
              <Link
                id={key.id}
                className="cart_quantity_delete"
                href="#"
                onClick={deleteItemCart}
              >
                <i className="fa fa-times"></i>
              </Link>
            </td>
          </tr>
        );
      });
    }
  }
  return (
    <div className="col-sm-9">
      <section id="cart_items">
        <div className="breadcrumbs">
          <ol className="breadcrumb">
            <li className="active">Shopping Cart</li>
          </ol>
        </div>
        <div className="table-responsive cart_info">
          <table className="table table-condensed">
            <thead>
              <tr className="cart_menu">
                <td className="image">Item</td>
                <td className="description"></td>
                <td className="price">Price</td>
                <td className="quantity">Quantity</td>
                <td className="total">Total</td>
                <td></td>
              </tr>
            </thead>
            <tbody>{renderProduct()}</tbody>
          </table>
        </div>
      </section>
      <section id="do_action">
        <div className="heading">
          <h3>What would you like to do next?</h3>
          <p>
            Choose if you have a discount code or reward points you want to use
            or would like to estimate your delivery cost.
          </p>
        </div>
        <div className="row">
          <div className="col-sm-6">
            <h2>hi</h2>
          </div>
          <div className="col-sm-6">
            <div className="total_area">
              <ul>
                <li>
                  Cart Sub Total <span>{subTotal}</span>
                </li>
                <li>
                  Eco Tax <span>$2</span>
                </li>
                <li>
                  Shipping Cost <span>Free</span>
                </li>
                <li>
                  Total <span>$560</span>
                </li>
              </ul>
              <Link className="btn btn-default update" href="">
                Update
              </Link>
              <Link className="btn btn-default check_out" href="">
                Check Out
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
export default Cart;
