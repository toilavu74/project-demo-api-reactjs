import axios from "axios";
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
function MyProduct() {
  const [product, setProduct] = useState("");
  let accessToken = localStorage.getItem("token");
  let config = {};
  if (accessToken) {
    accessToken = JSON.parse(accessToken);
    config = {
      headers: {
        Authorization: "Bearer " + accessToken,
        //"Content-Type": "application/x-www-form-urlencoded",
        Accept: "application/json",
      },
    };
  }
  useEffect(() => {
    axios
      .get("http://localhost/laravel8/public/api/user/my-product", config)
      .then((res) => {
        if (res.data.errors) {
          console.log(res.data.errors);
        } else {
          //console.log(res.data);
          //console.log(res.data.data);
          setProduct(res.data.data);
        }
      })
      .catch((err) => {
        console.log(err);
      });
  }, []);
  function renderProduct() {
    if (Object.keys(product).length > 0) {
      //console.log(product);
      return Object.keys(product).map((key, index) => {
        //console.log(key);
        let idUser = product[key].id_user;
        let image = product[key].image;
        let idProduct = product[key].id;
        image = JSON.parse(image);
        //console.log(image[0]);
        return (
          <tr key={index}>
            <td className="cart_product">
              <Link>
                <img
                  src={
                    "http://localhost/laravel8/public/upload/product/" +
                    idUser +
                    "/" +
                    image[0]
                  }
                  alt=""
                  width="100"
                />
              </Link>
            </td>
            <td className="cart_description">
              <h4>
                <Link>{product[key].name}</Link>
              </h4>
            </td>
            <td className="cart_price">
              <p>${product[key].price}</p>
            </td>

            <td className="cart_total">
              <Link to={"/edit-product/" + idProduct}>edit</Link>
              <Link onClick={() => handleDeleteProduct(idProduct)}>delete</Link>
            </td>
          </tr>
        );
      });
    }
  }
  function handleDeleteProduct(id) {
    axios
      .get(
        "http://localhost/laravel8/public/api/user/product/delete/" + id,
        config
      )
      .then((res) => {
        if (res.data.errors) {
          console.log(res.data.errors);
        } else {
          console.log("xoa thanh cong");
          //console.log(res);
          setProduct(res.data.data);
        }
      })
      .catch((err) => {
        console.log(err);
      });
  }
  return (
    <div className="col-sm-9">
      <div className="table-responsive cart_info">
        <table className="table table-condensed">
          <thead>
            <tr className="cart_menu">
              <td className="image">image</td>
              <td className="description">name</td>
              <td className="price">price</td>
              <td className="total">action</td>
            </tr>
          </thead>
          <tbody>{renderProduct()}</tbody>
        </table>
      </div>
    </div>
  );
}
export default MyProduct;
