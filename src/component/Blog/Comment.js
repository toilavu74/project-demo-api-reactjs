import axios from "axios";
import { useState } from "react";
import { Link, useParams } from "react-router-dom";

function Comment(props) {
  const setComment = props.setComment;
  const replyToId = props.replyToId;
  //console.log(replyToId);
  let getLocal = localStorage.getItem("auth");
  let accessToken = localStorage.getItem("token");
  if (getLocal) {
    getLocal = JSON.parse(getLocal);
  }
  if (accessToken) {
    accessToken = JSON.parse(accessToken);
  }
  const param = useParams();
  //console.log(param);
  //console.log(getLocal);
  const [content, setContent] = useState({
    message: "",
  });
  function handleContent(e) {
    //console.log(e.target.value);
    setContent(e.target.value);
  }
  const [error, setError] = useState("");
  function handleSubmitComment() {
    let err = {};
    let flag = true;
    if (!getLocal) {
      alert("ban hay dang nhap de binh luan");
    } else {
      if (content.message == "") {
        err.message = "vui long nhap noi dung";
        flag = false;
      }
    }
    if (!flag) {
      setError(err);
    } else {
      setError({});
      //console.log(content);
      let config = {
        headers: {
          Authorization: "Bearer " + accessToken,
          "Content-Type": "application/x-www-form-urlencoded",
          Accept: "application/json",
        },
      };
      const data = {
        id_user: getLocal.id,
        id_blog: param.id,
        name_user: getLocal.name,
        id_comment: replyToId, //getLocal.id_comment ? getLocal.id_comment : 0,
        comment: content,
        image_user: getLocal.avatar,
      };
      //console.log(data);
      axios
        .post(
          "http://localhost/laravel8/public/api/blog/comment/" + param.id,
          data,
          config
        )
        .then((res) => {
          if (res.data.errors) {
            console.log(res.data.errors);
          } else {
            console.log("thanh cong");
            //console.log(res);
            const data = res.data.data;
            //console.log(data);
            setComment((state) => [...state, data]);
          }
        })
        .catch((err) => {
          console.log(err);
        });
    }
  }
  function renderError() {
    if (Object.keys(error).length > 0) {
      //console.log(error);
      return <i>{error.message}</i>;
    }
  }
  return (
    <div className="replay-box">
      <div className="row">
        <div className="col-sm-12">
          <h2>Leave a replay</h2>
          <div>{renderError()}</div>
          <div className="text-area">
            <div className="blank-arrow">
              <label>Your Name</label>
            </div>
            <span>*</span>
            <textarea
              name="message"
              rows="11"
              onChange={handleContent}
            ></textarea>
            <Link
              onClick={handleSubmitComment}
              className="btn btn-primary"
              href=""
            >
              post comment
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
export default Comment;
