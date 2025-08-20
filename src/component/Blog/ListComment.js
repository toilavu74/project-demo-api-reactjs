import { Link } from "react-router-dom";

function ListComment(props) {
  const data = props.comment;
  const setReplyToId = props.setReplyToId;

  function showComment() {
    if (Object.keys(data).length > 0) {
      return Object.keys(data).map((key, index) => {
        const idCmt = data[key].id;
        const id_comment = data[key].id_comment;
        const img =
          "http://localhost/laravel8/public/upload/user/avatar/" +
          data[key].image_user;

        function handleRepComment(e) {
          e.preventDefault();
          setReplyToId(idCmt);
        }

        if (Number(id_comment) === 0) {
          return (
            <div key={index}>
              <li className="media">
                <Link className="pull-left" href="#">
                  <img width="80" className="media-object" src={img} alt="" />
                </Link>
                <div className="media-body">
                  <ul className="sinlge-post-meta">
                    <li>
                      <i className="fa fa-user"></i> {data[key].name_user}
                    </li>
                    <li>
                      <i className="fa fa-clock-o"></i> 1:33 pm
                    </li>
                    <li>
                      <i className="fa fa-calendar"></i> DEC 5, 2013
                    </li>
                  </ul>
                  <p>{data[key].comment}</p>
                  <Link className="btn btn-primary" onClick={handleRepComment}>
                    <i className="fa fa-reply"></i>Replay
                  </Link>
                </div>
              </li>
              {Object.keys(data).map((keys, indexs) => {
                const reply = data[keys];
                if (Number(reply.id_comment) === idCmt) {
                  const imgReply =
                    "http://localhost/laravel8/public/upload/user/avatar/" +
                    reply.image_user;

                  function handleReplyChild(e) {
                    e.preventDefault();
                    setReplyToId(reply.id);
                  }

                  return (
                    <li className="media second-media" key={indexs}>
                      <Link className="pull-left" href="#">
                        <img
                          width="80"
                          className="media-object"
                          src={imgReply}
                          alt=""
                        />
                      </Link>
                      <div className="media-body">
                        <ul className="sinlge-post-meta">
                          <li>
                            <i className="fa fa-user"></i> {reply.name_user}
                          </li>
                          <li>
                            <i className="fa fa-clock-o"></i> 1:33 pm
                          </li>
                          <li>
                            <i className="fa fa-calendar"></i> DEC 5, 2013
                          </li>
                        </ul>
                        <p>{reply.comment}</p>
                        <Link
                          className="btn btn-primary"
                          onClick={handleReplyChild}
                        >
                          <i className="fa fa-reply"></i>Replay
                        </Link>
                      </div>
                    </li>
                  );
                }
              })}
            </div>
          );
        }
      });
    }
  }

  return <ul className="media-list">{showComment()}</ul>;
}

export default ListComment;
