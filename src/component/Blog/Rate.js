import StarRatings from "react-star-ratings";
import { useState, useEffect } from "react";
import axios from "axios";
import { useParams } from "react-router-dom";

function Rate() {
  const [rating, setRating] = useState();
  const [vote, setVote] = useState();
  const params = useParams();
  let local = localStorage.getItem("auth");
  let accessToken = localStorage.getItem("token");
  useEffect(() => {
    axios
      .get("http://localhost/laravel8/public/api/blog/rate/" + params.id)
      .then((res) => {
        // console.log(res.data.data);
        const data = res.data.data;
        console.log(data);
        if (data.length > 0) {
          console.log(data.length);
          const rates = data.map((key) => Number(key.rate));
          //console.log(rates);
          let tong = 0;
          for (let i = 0; i < rates.length; i++) {
            //console.log(rates[i]);
            tong += rates[i];
          }
          const tbc = tong / rates.length;
          //console.log(tbc);
          setRating(tbc);
          setVote(data.length);
        }
      })
      .catch((err) => {
        console.log(err);
      });
  }, []);
  function changeRating(newRating, name) {
    if (!local) {
      alert("ban hay dang nhap");
    } else {
      local = JSON.parse(local);
      //console.log(data);
      const datas = {
        user_id: local.id,
        blog_id: params.id,
        rate: newRating,
      };
      //console.log(datas);
      if (accessToken) {
        accessToken = JSON.parse(accessToken);
        //console.log(accessToken);
      }
      let config = {
        headers: {
          Authorization: "Bearer " + accessToken,
          "Content-Type": "application/x-www-form-urlencoded",
          Accept: "application/json",
        },
      };
      axios
        .post(
          "http://localhost/laravel8/public/api/blog/rate/" + params.id,
          datas,
          config
        )
        .then((res) => {
          if (res.data.errors) {
            console.log(res.data.errors);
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
      <StarRatings
        rating={rating}
        starRatedColor="blue"
        changeRating={changeRating}
        numberOfStars={5}
        name="rating"
      />
      <p>votes {vote}</p>
    </>
  );
}
export default Rate;
