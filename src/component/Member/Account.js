import { useState } from "react";
import Errors from "./Errors";
import axios from "axios";

function Account() {
  let local = localStorage.getItem("auth");
  let accessToken = localStorage.getItem("token");
  if (local) {
    local = JSON.parse(local);
    // console.log(local);
  }
  if (accessToken) {
    accessToken = JSON.parse(accessToken);
    // console.log(accessToken);
  }
  const [inputs, setInputs] = useState({
    id: local.id,
    name: local.name,
    email: local.email,
    avatar: local.avatar,
    phone: local.phone,
    password: "",
    address: local.address,
  });
  //console.log(inputs);
  function handleInput(e) {
    e.preventDefault();
    const nameInput = e.target.name;
    const valueInput = e.target.value;
    //console.log(valueInput);
    setInputs((state) => ({ ...state, [nameInput]: valueInput }));
  }
  const [avatar, setAvatar] = useState("");
  const [file, setFile] = useState("");

  function handleFiles(e) {
    const files = e.target.files;
    let reader = new FileReader();
    reader.onload = (e) => {
      //console.log(files);
      setFile(files);
      setAvatar(e.target.result);
    };
    reader.readAsDataURL(files[0]);
  }
  const [errors, setErrors] = useState("");
  function handleSubmit(e) {
    e.preventDefault();
    let err = {};
    let flag = true;
    if (inputs.name == "") {
      err.name = "Ban hay nhap name";
      flag = false;
    }
    if (inputs.phone == "") {
      err.phone = "Ban hay nhap phone";
      flag = false;
    }
    if (inputs.address == "") {
      err.address = "Ban hay nhap address";
      flag = false;
    }
    if (file == "") {
      err.avatar = "vui long chon hinh anh";
      flag = false;
    } else {
      //console.log(getFile);
      let getSize = file[0]["size"];
      if (getSize > 1024 * 1024) {
        err.avatar = "kich thuoc file qua lon";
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
        err.avatar = "ten file ko hop le";
        flag = false;
      }
    }
    if (!flag) {
      setErrors(err);
    } else {
      setErrors({});
      //console.log(inputs);
      let config = {
        headers: {
          Authorization: "Bearer " + accessToken,
          "Content-Type": "application/x-www-form-urlencoded",
          Accept: "application/json",
        },
      };
      axios
        .post(
          "http://localhost/laravel8/public/api/user/update/" + inputs.id,
          {
            email: inputs.email,
            phone: inputs.phone,
            name: inputs.name,
            password: "",
            avatar: avatar,
            address: inputs.address,
          },
          config
        )
        .then((res) => {
          if (res.data.errors) {
            console.log(res.data.errors);
          } else {
            console.log("thanh cong");
            console.log(res);
            const auth = JSON.stringify(res.data.Auth);
            const token = JSON.stringify(res.data.token);
            localStorage.setItem("auth", auth);
            localStorage.setItem("token", token);
          }
        })
        .catch((error) => {
          console.log(error);
        });
    }
  }
  return (
    <div className="col-sm-9">
      <h2 className="title text-center">Update User</h2>
      <div className="signup-form">
        <h2>Information User</h2>
        <Errors errors={errors} />
        <form method="post" onSubmit={handleSubmit}>
          <input
            type="text"
            name="name"
            value={inputs.name}
            onChange={handleInput}
          />
          <input
            type="email"
            name="email"
            readOnly
            value={inputs.email}
            onChange={handleInput}
          />
          <input
            type="text"
            name="phone"
            value={inputs.phone}
            onChange={handleInput}
          />
          <input
            type="text"
            name="address"
            value={inputs.address}
            onChange={handleInput}
          />
          <input
            type="file"
            placeholder="Avatar"
            name="avatar"
            onChange={handleFiles}
          />
          <button type="submit" className="btn btn-default">
            Update
          </button>
        </form>
      </div>
    </div>
  );
}
export default Account;
