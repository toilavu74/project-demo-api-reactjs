import axios from "axios";
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

function Index() {
  const [getData, setData] = useState("");
  useEffect(() => {
    axios.get("http://localhost/laravel8/public/api/blog").then((res) => {
      setData(res.data.blog.data);
      //console.log(res.data.blog.data);
    });
  }, []);
  function renderData() {
    if (getData.length > 0) {
      return getData.map((key, value) => {
        const data = key;
        return (
          <div className="single-blog-post" key={value}>
            <h3>{data.title}</h3>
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
            <a href="">
              <img
                src={
                  "http://localhost/laravel8/public/upload/Blog/image/" +
                  key.image
                }
                alt=""
              />
            </a>
            <p>{key.description}</p>
            <Link className="btn btn-primary" to={"/blog-detail/" + key.id}>
              Read More
            </Link>
          </div>
        );
      });
    }
  }
  return (
    <>
      <div className="col-sm-9">
        <div className="blog-post-area">
          <h2 className="title text-center">Latest From our Blog</h2>
          {renderData()}
          <div className="pagination-area">
            <ul className="pagination">
              <li>
                <a href="" className="active">
                  1
                </a>
              </li>
              <li>
                <a href="">2</a>
              </li>
              <li>
                <a href="">3</a>
              </li>
              <li>
                <a href="">
                  <i className="fa fa-angle-double-right"></i>
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </>
  );
}
export default Index;
