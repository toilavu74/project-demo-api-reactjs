import axios from "axios";
import { useEffect, useState } from "react";
import Errors from "./Errors";

function AddProduct() {
  let accessToken = localStorage.getItem("token");
  const [product, setProduct] = useState({
    name: "",
    price: "",
    category: "",
    brand: "",
    image: "",
    status: "",
    sale: 0,
    company: "",
    detail: "",
  });
  const [brand, setBrand] = useState("");
  const [cat, setCat] = useState("");
  const [image, setImage] = useState("");
  const [errors, setErrors] = useState("");
  useEffect(() => {
    axios
      .get("http://localhost/laravel8/public/api/category-brand")
      .then((res) => {
        if (res.errors) {
          console.log(res.data.errors);
        } else {
          //console.log(res.data);
          setCat(res.data.category);
          setBrand(res.data.brand);
        }
      });
  }, []);
  function renderCategory() {
    if (cat.length > 0) {
      return cat.map((key, index) => {
        return (
          <option key={index} value={key.id}>
            {key.category}
          </option>
        );
      });
    }
  }
  function renderBrand() {
    if (brand.length > 0) {
      return brand.map((key, index) => {
        return (
          <option key={index} value={key.id}>
            {key.brand}
          </option>
        );
      });
    }
  }
  function handleProduct(e) {
    const nameProduct = e.target.name;
    const valueProduct = e.target.value;
    setProduct((state) => ({ ...state, [nameProduct]: valueProduct }));
  }

  function handleFiles(e) {
    const file = e.target.files;
    setImage(file);
    setProduct((state) => ({
      ...state,
      image: file,
    }));
  }

  function handleSumit(e) {
    e.preventDefault();
    //console.log(product);
    let error = {};
    let flag = true;
    if (product.name == "") {
      error.name = "ban hay nhap name";
      flag = false;
    }
    if (product.price == "") {
      error.price = "ban hay nhap price";
      flag = false;
    }
    if (product.category == "") {
      error.category = "ban hay chon category";
      flag = false;
    }
    if (product.brand == "") {
      error.brand = "ban hay chon brand";
      flag = false;
    }
    if (product.status == "") {
      error.status = "ban hay chon trang thai";
      flag = false;
    }
    if (product.company == "") {
      error.company = "ban hay nhap company";
      flag = false;
    }
    if (product.detail == "") {
      error.detail = "ban hay nhap detail";
      flag = false;
    }
    if (image == "") {
      error.image = "vui long chon hinh anh";
      flag = false;
    } else if (image != "" && image.length > 3) {
      error.image = "vui long chon ko qua 3 hinh anh";
      flag = false;
    } else {
      //console.log(getFile);
      let getSize = image[0]["size"];
      //console.log(getSize);
      if (getSize > 1024 * 1024) {
        error.image = "kich thuoc file qua lon";
        flag = false;
      }
      const arrDuoiFile = ["png", "jpg", "jpeg", "PNG", "JPG"];
      //console.log(arrDuoiFile);
      let getName = image[0]["name"];
      const parts = getName.split(".");
      //console.log(getName);
      const extension = parts[parts.length - 1];
      //console.log(extension);
      if (!arrDuoiFile.includes(extension)) {
        error.image = "ten file ko hop le";
        flag = false;
      }
    }
    if (!flag) {
      setErrors(error);
    } else {
      setErrors({});
      if (accessToken) {
        accessToken = JSON.parse(accessToken);
        //console.log(accessToken);
      }
      const formData = new FormData();
      formData.append("name", product.name);
      formData.append("price", product.price);
      formData.append("brand", product.brand);
      formData.append("category", product.category);
      formData.append("status", product.status);
      formData.append("sale", product.sale);
      formData.append("company", product.company);
      formData.append("detail", product.detail);
      Object.keys(image).map((item) => {
        formData.append("file[]", image[item]);
        //console.log(image[item]);
      });
      let config = {
        headers: {
          Authorization: "Bearer " + accessToken,
          //"Content-Type": "multipart/form-data",
          Accept: "application/json",
        },
      };
      axios
        .post(
          "http://localhost/laravel8/public/api/user/product/add",
          formData,
          config
        )
        .then((res) => {
          if (res.data.errors) {
            console.log(res.data.errors);
          } else {
            console.log("thanh cong");
            console.log(res);
          }
        });
      //console.log(product);
    }
  }
  return (
    <div className="col-sm-9">
      <div className="blog-post-area">
        <h2 className="title text-center">Product</h2>
        <div className="signup-form">
          <h2>New Product</h2>
          <Errors errors={errors} />
          <form
            method="post"
            encType="multipart/form-data"
            onSubmit={handleSumit}
          >
            <input
              type="text"
              name="name"
              placeholder="Name"
              onChange={handleProduct}
            />
            <input
              type="text"
              name="price"
              placeholder="Price"
              onChange={handleProduct}
            />
            <select name="category" onChange={handleProduct}>
              <option value="">Please chose category</option>
              {renderCategory()}
            </select>
            <select name="brand" onChange={handleProduct}>
              <option value="">Please chose brand</option>
              {renderBrand()}
            </select>
            <select name="status" onChange={handleProduct}>
              <option value="">Status</option>
              <option value="0">New</option>
              <option value="1">Sale</option>
            </select>
            {product.status == "1" && (
              <input
                type="text"
                name="sale"
                placeholder="...%"
                onChange={handleProduct}
              />
            )}
            <input
              type="file"
              id="file"
              multiple
              placeholder="Image"
              name="image"
              onChange={handleFiles}
            />
            <input
              type="text"
              name="company"
              placeholder="Company"
              onChange={handleProduct}
            />
            <textarea
              name="detail"
              placeholder="Detail"
              onChange={handleProduct}
            ></textarea>
            <button type="submit" className="btn btn-default">
              create
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
export default AddProduct;
