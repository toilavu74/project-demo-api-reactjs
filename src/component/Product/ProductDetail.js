import axios from "axios";
import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";

function ProductDetail() {
  const [product, setProduct] = useState("");
  const [brand, setBrand] = useState("");
  const [imageGallery, setImageGallery] = useState("");
  let params = useParams();
  useEffect(() => {
    axios
      .get("http://localhost/laravel8/public/api/product/detail/" + params.id)
      .then((res) => {
        if (res.data.errors) {
          console.log(res.data.errors);
        } else {
          console.log(res.data.data);
          setProduct(res.data.data);
          const img = JSON.parse(res.data.data.image);
          console.log(img);
          const firstImg =
            "http://localhost/laravel8/public/upload/product/" +
            res.data.data.id_user +
            "/" +
            img[0];

          setImageGallery(firstImg);
        }
      })
      .catch((err) => {
        console.log(err);
      });
    axios
      .get("http://localhost/laravel8/public/api/category-brand")
      .then((res) => {
        if (res.data.errors) {
          console.log(res.data.errors);
        } else {
          console.log(res.data.brand);
          setBrand(res.data.brand);
        }
      })
      .catch((err) => {
        console.log(err);
      });
  }, []);

  function renderProduct() {
    if (Object.keys(product).length > 0) {
      const images = JSON.parse(product.image);
      //console.log(images);
      return (
        <div className="product-details">
          <div className="col-sm-5">
            <div className="view-product">
              <img src={imageGallery} alt="" />
              <Link to={imageGallery} rel="prettyPhoto">
                <h3>ZOOM</h3>
              </Link>
            </div>
            <div
              id="similar-product"
              className="carousel slide"
              data-ride="carousel"
            >
              <div className="carousel-inner">
                {images.map((key, index) => {
                  //console.log(index);
                  let classN = index == 0 ? "item active" : "item";
                  function onClickImage(e) {
                    e.preventDefault();
                    console.log(e.target.src);
                    setImageGallery(e.target.src);
                  }
                  const img1 =
                    "http://localhost/laravel8/public/upload/product/" +
                    product.id_user +
                    "/" +
                    images[0];
                  const img2 =
                    "http://localhost/laravel8/public/upload/product/" +
                    product.id_user +
                    "/" +
                    images[1];
                  const img3 =
                    "http://localhost/laravel8/public/upload/product/" +
                    product.id_user +
                    "/" +
                    images[2];
                  return (
                    <div className={classN} key={index}>
                      <Link href="">
                        <img
                          src={img1}
                          alt=""
                          width="80"
                          onClick={onClickImage}
                        />
                      </Link>
                      <Link href="">
                        <img
                          src={img2}
                          alt=""
                          width="80"
                          onClick={onClickImage}
                        />
                      </Link>
                      <Link href="">
                        <img
                          src={img3}
                          alt=""
                          width="80"
                          onClick={onClickImage}
                        />
                      </Link>
                    </div>
                  );
                })}
              </div>

              <a
                className="left item-control"
                href="#similar-product"
                data-slide="prev"
              >
                <i className="fa fa-angle-left"></i>
              </a>
              <a
                className="right item-control"
                href="#similar-product"
                data-slide="next"
              >
                <i className="fa fa-angle-right"></i>
              </a>
            </div>
          </div>
          <div className="col-sm-7">
            <div className="product-information">
              <img
                src="images/product-details/new.jpg"
                className="newarrival"
                alt=""
              />
              <h2>{product.name}</h2>
              <p>Web ID: {product.id}</p>
              <img src="images/product-details/rating.png" alt="" />
              <span>
                <span>US ${product.price}</span>
                <label>Quantity:</label>
                {/* <input type="text" value="3" name="qty" /> */}
                <button type="button" className="btn btn-fefault cart">
                  <i className="fa fa-shopping-cart"></i>
                  Add to cart
                </button>
              </span>
              <p>
                <b>Availability:</b> In Stock
              </p>
              <p>
                <b>Condition:</b> {product.status == 1 && "New"}
                {product.status == 0 && "Sale"}
              </p>
              <p>
                <b>Brand:</b> E-SHOPPER
              </p>
              <a href="">
                <img
                  src="images/product-details/share.png"
                  className="share img-responsive"
                  alt=""
                />
              </a>
            </div>
          </div>
        </div>
      );
    }
  }
  return <div className="col-sm-9 padding-right">{renderProduct()}</div>;
}
export default ProductDetail;
