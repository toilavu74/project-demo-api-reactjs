import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import axios from "axios";
import Comment from "./Comment";
import ListComment from "./ListComment";
import Rate from "./Rate";
function Detail() {
  let params = useParams();
  //console.log(params);
  const [getData, setData] = useState("");
  const [comment, setComment] = useState("");
  const [replyToId, setReplyToId] = useState(0);
  useEffect(() => {
    axios
      .get("http://localhost/laravel8/public/api/blog/detail/" + params.id)
      .then((res) => {
        //console.log(res.data);
        setData(res.data.data);
        //console.log(res.data.data.comment);
        setComment(res.data.data.comment);
      });
  }, []);
  function renderData() {
    if (Object.keys(getData).length > 0) {
      return (
        <div className="single-blog-post">
          <h3>{getData.title}</h3>
          <div className="post-meta">
            <ul>
              <li>
                <i className="fa fa-user"></i> Mac Doe
              </li>
              <li>
                <i className="fa fa-clock-o"></i> 1:33 pm
              </li>
              <li>
                <i className="fa fa-calendar"></i> DEC 5, 2013
              </li>
            </ul>
            <span>
              <i className="fa fa-star"></i>
              <i className="fa fa-star"></i>
              <i className="fa fa-star"></i>
              <i className="fa fa-star"></i>
              <i className="fa fa-star-half-o"></i>
            </span>
          </div>
          <a href="#">
            <img
              src={
                "http://localhost/laravel8/public/upload/Blog/image/" +
                getData.image
              }
              alt=""
            />
          </a>
          {getData.content}
          <div className="pager-area">
            <ul className="pager pull-right">
              <li>
                <a href="#">Pre</a>
              </li>
              <li>
                <a href="#">Next</a>
              </li>
            </ul>
          </div>
        </div>
      );
    }
  }
  return (
    <>
      <div className="col-sm-9">
        <div className="blog-post-area">
          <h2 className="title text-center">Latest From our Blog</h2>
          {renderData()}
        </div>

        <div className="rating-area">
          {/* <ul className="ratings">
            <li className="rate-this">Rate this item:</li>
            <li>
              <i className="fa fa-star color"></i>
              <i className="fa fa-star color"></i>
              <i className="fa fa-star color"></i>
              <i className="fa fa-star"></i>
              <i className="fa fa-star"></i>
            </li>
            <li className="color">(6 votes)</li>
          </ul> */}
          <div className="ratings">
            <Rate />
          </div>

          <ul className="tag">
            <li>TAG:</li>
            <li>
              <a className="color" href="">
                Pink <span>/</span>
              </a>
            </li>
            <li>
              <a className="color" href="">
                T-Shirt <span>/</span>
              </a>
            </li>
            <li>
              <a className="color" href="">
                Girls
              </a>
            </li>
          </ul>
        </div>

        <div className="socials-share">
          <a href="">
            <img
              src={process.env.PUBLIC_URL + "frontend/images/blog/socials.png"}
              alt=""
            />
          </a>
        </div>

        <div className="media commnets">
          <a className="pull-left" href="#">
            <img
              className="media-object"
              src={process.env.PUBLIC_URL + "frontend/images/blog/man-one.jpg"}
              alt=""
            />
          </a>
          <div className="media-body">
            <h4 className="media-heading">Annie Davis</h4>
            <p>
              Lorem ipsum dolor sit amet, consectetur adipisicing elit, sed do
              eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut
              enim ad minim veniam, quis nostrud exercitation ullamco laboris
              nisi ut aliquip ex ea commodo consequat.
            </p>
            <div className="blog-socials">
              <ul>
                <li>
                  <a href="">
                    <i className="fa fa-facebook"></i>
                  </a>
                </li>
                <li>
                  <a href="">
                    <i className="fa fa-twitter"></i>
                  </a>
                </li>
                <li>
                  <a href="">
                    <i className="fa fa-dribbble"></i>
                  </a>
                </li>
                <li>
                  <a href="">
                    <i className="fa fa-google-plus"></i>
                  </a>
                </li>
              </ul>
              <a className="btn btn-primary" href="">
                Other Posts
              </a>
            </div>
          </div>
        </div>
        <div className="response-area">
          <h2>3 RESPONSES</h2>
          <ListComment setReplyToId={setReplyToId} comment={comment} />
        </div>
        <Comment
          replyToId={replyToId}
          setReplyToId={setReplyToId}
          setComment={setComment}
        />
      </div>
    </>
  );
}
export default Detail;
