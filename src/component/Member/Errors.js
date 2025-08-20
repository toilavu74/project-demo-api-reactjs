function Errors(props) {
  const getError = props.errors;
  // console.log(getError);
  function renderErorr() {
    if (Object.keys(getError).length > 0) {
      return Object.keys(getError).map((key, index) => {
        return <li key={index}>{getError[key]}</li>;
      });
    }
  }
  return (
    <>
      <div className="list-error">
        <ul>{renderErorr()}</ul>
      </div>
    </>
  );
}
export default Errors;
