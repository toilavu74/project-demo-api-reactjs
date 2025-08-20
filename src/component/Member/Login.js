import { useState } from "react";
import { useNavigate } from "react-router-dom";
import Errors from "./Errors";
import axios from "axios";

function Login() {
  const navigate = useNavigate();
  const [inputs, setInputs] = useState({
    email: "",
    password: "",
    level: 0,
  });
  function handleInput(e) {
    const nameInput = e.target.name;
    const valueInput = e.target.value;
    setInputs((state) => ({
      ...state,
      [nameInput]: valueInput,
    }));
  }
  const [errors, setErrors] = useState("");
  function handleSubmit(e) {
    e.preventDefault();
    let errSubmit = {};
    let flag = true;
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (inputs.email == "") {
      errSubmit.email = "vui long nhap email";
      flag = false;
    }
    if (inputs.email != "" && !emailRegex.test(inputs.email)) {
      errSubmit.email = "email ko dung dinh dang";
      flag = false;
    }
    if (inputs.password == "") {
      errSubmit.password = "vui long nhap password";
      flag = false;
    }
    if (!flag) {
      setErrors(errSubmit);
    } else {
      setErrors({});
      console.log(inputs);
      const data = {
        email: inputs.email,
        password: inputs.password,
        level: 0,
      };
      axios
        .post("http://localhost/laravel8/public/api/login", data)
        .then((res) => {
          if (res.data.errors) {
            console.log(res.data.errors);
            setErrors(res.data.errors);
          } else {
            //console.log("thanh cong");
            //console.log(res);
            const auth = JSON.stringify(res.data.Auth);
            const token = JSON.stringify(res.data.token);
            localStorage.setItem("auth", auth);
            localStorage.setItem("token", token);
            navigate("/");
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
      <div className="login-form">
        <h2>Login to your account</h2>
        <form onSubmit={handleSubmit} method="post">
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
          <span>
            <input type="checkbox" className="checkbox" />
            Keep me signed in
          </span>
          <button type="submit" className="btn btn-default">
            Login
          </button>
        </form>
      </div>
    </>
  );
}
export default Login;
