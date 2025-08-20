import { useState } from "react";
import Errors from "./Errors";
import axios from "axios";

function Register() {
  const [errors, setErrors] = useState("");
  const [inputs, setInput] = useState({
    name: "",
    email: "",
    password: "",
    phone: "",
    address: "",
    avatar: "",
    level: 0,
  });
  const [avatar, setAvatar] = useState("");
  const [file, setFile] = useState("");

  function handleFiles(e) {
    // setFile(e.target.files);
    // const file = e.target.files[0];
    // setInput((state) => ({
    //   ...state,
    //   avatar: file.name,
    // }));
    const files = e.target.files;
    let reader = new FileReader();
    reader.onload = (e) => {
      //console.log(files);
      setFile(files);
      setAvatar(e.target.result);
    };
    reader.readAsDataURL(files[0]);
  }
  function handleInput(e) {
    const nameInput = e.target.name;
    const valueInput = e.target.value;
    setInput((state) => ({
      ...state,
      [nameInput]: valueInput,
    }));
  }
  function handleSubmit(e) {
    e.preventDefault();
    let errSubmit = {};
    let flag = true;
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (inputs.name == "") {
      errSubmit.name = "Vui long nhap ten";
      flag = false;
    }
    if (inputs.email == "") {
      errSubmit.email = "Vui long nhap email";
      flag = false;
    }
    if (inputs.email != "" && !emailRegex.test(inputs.email)) {
      errSubmit.email = "Email ko dung dinh dang";
      flag = false;
    }
    if (inputs.password == "") {
      errSubmit.password = "Vui long nhap password";
      flag = false;
    }
    if (inputs.phone == "") {
      errSubmit.phone = "Vui long nhap so dien thoai";
      flag = false;
    }
    if (inputs.address == "") {
      errSubmit.address = "Vui long nhap dia chi";
      flag = false;
    }
    if (file == "") {
      errSubmit.avatar = "vui long chon hinh anh";
      flag = false;
    } else {
      //console.log(getFile);
      let getSize = file[0]["size"];
      if (getSize > 1024 * 1024) {
        errSubmit.avatar = "kich thuoc file qua lon";
        flag = false;
      }
      const arrDuoiFile = ["png", "jpg", "jpeg", "PNG", "JPG"];
      //console.log(arrDuoiFile);
      let getName = file[0]["name"];
      const parts = getName.split(".");
      //console.log(getName);
      const extension = parts[parts.length - 1];
      //console.log(extension);
      if (!arrDuoiFile.includes(extension)) {
        errSubmit.avatar = "ten file ko hop le";
        flag = false;
      }
    }
    if (!flag) {
      setErrors(errSubmit);
    } else {
      setErrors({});
      //inputs["avatar"] = avatar;
      //console.log(inputs);
      axios
        .post("http://localhost/laravel8/public/api/register", {
          email: inputs.email,
          phone: inputs.phone,
          name: inputs.name,
          password: inputs.password,
          avatar: avatar,
          address: inputs.address,
          level: 0,
        })
        .then((res) => {
          if (res.data.errors) {
            console.log(res.data.errors);
            setErrors(res.data.errors);
          } else {
            console.log("thanh cong");
            console.log(res);
          }
        })
        .catch((err) => {
          console.log(err);
        });
    }
  }
  return (
    <>
      <Errors errors={errors} />
      <div className="signup-form">
        <h2>New User Signup!</h2>
        <form
          method="post"
          onSubmit={handleSubmit}
          encType="multipart/form-data"
        >
          <input
            type="text"
            placeholder="Name"
            name="name"
            onChange={handleInput}
          />
          <input
            type="text"
            placeholder="Email Address"
            name="email"
            onChange={handleInput}
          />
          <input
            type="password"
            placeholder="Password"
            name="password"
            onChange={handleInput}
          />
          <input
            type="text"
            placeholder="Phone"
            name="phone"
            onChange={handleInput}
          />
          <input
            type="text"
            placeholder="Address"
            name="address"
            onChange={handleInput}
          />
          <input
            type="file"
            placeholder="Avatar"
            name="avatar"
            onChange={handleFiles}
          />
          <button type="submit" className="btn btn-default">
            Signup
          </button>
        </form>
      </div>
    </>
  );
}
export default Register;
