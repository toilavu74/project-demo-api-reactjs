import axios from "axios";
import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import Errors from "./Errors";

function EditProduct() {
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
  const [imageList, setImageList] = useState("");
  const [imageUpload, setImageUpload] = useState("");
  const [checkImage, setCheckImage] = useState([]);
  const [error, setError] = useState("");

  const params = useParams();
  let config = "";
  let auth = localStorage.getItem("auth");
  let accessToken = localStorage.getItem("token");
  if (auth) {
    auth = JSON.parse(auth);
  }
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
      .get(
        "http://localhost/laravel8/public/api/user/product/" + params.id,
        config
      )
      .then((res) => {
        if (res.data.errors) {
          console.log(res.data.errors);
        } else {
          console.log(res.data.data);
          const data = res.data.data;
          setProduct({
            ...data,
            category: data.id_category,
            brand: data.id_brand,
            company: data.company_profile,
            image: data.image,
          });
          setImageList(res.data.data.image);
        }
      });
  }, []);
  //console.log(product);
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
    const nameInput = e.target.name;
    const valueInput = e.target.value;
    setProduct((state) => ({ ...state, [nameInput]: valueInput }));
  }

  function handleFiles(e) {
    const file = e.target.files;
    setImageUpload(file);
    setProduct((state) => ({
      ...state,
      image: file,
    }));
  }

  function handleCheckImage(e) {
    //console.log(e);
    const valueImage = e.target.value;
    const checkedImage = e.target.checked;
    //console.log(checkedImage);
    setCheckImage((state) => {
      if (checkedImage) {
        return [...state, valueImage];
      } else {
        return state.filter((item) => item != valueImage);
      }
    });
  }
  // useEffect(() => {
  //   console.log(checkImage);
  // }, [checkImage]);

  function renderImage() {
    if (imageList.length > 0) {
      return imageList.map((key, index) => {
        const linkImage =
          "http://localhost/laravel8/public/upload/product/" +
          auth.id +
          "/" +
          key;
        return (
          <li key={index}>
            <img src={linkImage} alt="" width="80" />
            <input
              type="checkbox"
              name="checkimage"
              value={key}
              onChange={handleCheckImage}
            />
          </li>
        );
      });
    }
  }

  function handleSubmit(e) {
    e.preventDefault();
    let err = {};
    let flag = true;
    if (product.name == "") {
      err.name = "ban hay nhap name";
      flag = false;
    }
    if (product.price == "") {
      err.price = "ban hay nhap price";
      flag = false;
    }
    if (product.category == "") {
      err.category = "ban hay chon category";
      flag = false;
    }
    if (product.brand == "") {
      err.brand = "ban hay chon brand";
      flag = false;
    }
    if (product.company == "") {
      err.company = "ban hay nhap company";
      flag = false;
    }
    if (product.detail == "") {
      err.detail = "ban hay nhap detail";
      flag = false;
    }
    if (imageUpload == "") {
      err.image = "vui long chon hinh anh";
      flag = false;
    } else if (imageUpload != "" && imageUpload.length > 3) {
      err.image = "vui long chon ko qua 3 hinh anh";
      flag = false;
    } else {
      //console.log(getFile);
      let getSize = imageUpload[0]["size"];
      //console.log(getSize);
      if (getSize > 1024 * 1024) {
        err.image = "kich thuoc file qua lon";
        flag = false;
      }
      const arrDuoiFile = ["png", "jpg", "jpeg", "PNG", "JPG"];
      //console.log(arrDuoiFile);
      let getName = imageUpload[0]["name"];
      const parts = getName.split(".");
      //console.log(getName);
      const extension = parts[parts.length - 1];
      //console.log(extension);
      if (!arrDuoiFile.includes(extension)) {
        err.image = "ten file ko hop le";
        flag = false;
      }
    }
    console.log(checkImage);
    console.log(imageUpload);
    const sumImageList = imageList.length;
    const sumCheckImage = sumImageList - checkImage.length;
    //console.log(sumImageList);
    //console.log(sumCheckImage);
    const sumImageUpload = imageUpload.length;
    let totalImage = sumCheckImage + sumImageUpload;
    //console.log(totalImage);
    if (totalImage > 3) {
      flag = false;
      alert("tong hinh anh chon va xoa <= 3");
    }
    if (!flag) {
      setError(err);
    } else {
      setError({});
      const formData = new FormData();
      formData.append("name", product.name);
      formData.append("price", product.price);
      formData.append("brand", product.brand);
      formData.append("category", product.category);
      formData.append("status", product.status);
      formData.append("sale", product.sale);
      formData.append("company", product.company);
      formData.append("detail", product.detail);
      Object.keys(imageUpload).map((item) => {
        formData.append("file[]", imageUpload[item]);
      });
      checkImage.map((key) => {
        formData.append("avatarCheckBox[]", key);
      });
      axios
        .post(
          "http://localhost/laravel8/public/api/user/product/update/" +
            params.id,
          formData,
          config
        )
        .then((res) => {
          if (res.errors) {
            console.log(res.data.errors);
          } else {
            console.log("update thanh cong");
            console.log(res.data);
          }
        });
    }
  }
  return (
    <div className="col-sm-9">
      <div className="blog-post-area">
        <h2 className="title text-center">Product</h2>
        <div className="signup-form">
          <h2>New Product</h2>
          <Errors errors={error} />
          <form
            onSubmit={handleSubmit}
            method="post"
            encType="multipart/form-data"
          >
            <input
              type="text"
              name="name"
              placeholder="Name"
              value={product.name}
              onChange={handleProduct}
            />
            <input
              type="text"
              name="price"
              placeholder="Price"
              value={product.price}
              onChange={handleProduct}
            />
            <select
              name="category"
              value={product.category}
              onChange={handleProduct}
            >
              {renderCategory()}
            </select>
            <select name="brand" value={product.brand} onChange={handleProduct}>
              {renderBrand()}
            </select>
            <select
              name="status"
              value={product.status}
              onChange={handleProduct}
            >
              <option value="0">New</option>
              <option value="1">Sale</option>
            </select>
            {product.status == 1 && (
              <input
                type="text"
                name="sale"
                placeholder="...%"
                value={product.sale}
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
            <ul className="list-image">{renderImage()}</ul>
            <input
              type="text"
              name="company"
              placeholder="Company"
              value={product.company}
              onChange={handleProduct}
            />
            <textarea
              name="detail"
              placeholder="Detail"
              value={product.detail}
              onChange={handleProduct}
            ></textarea>
            <button type="submit" className="btn btn-default">
              Update
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
export default EditProduct;
