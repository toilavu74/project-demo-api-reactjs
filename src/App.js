import "./App.css";
import Header from "./component/Layout/Header";
import Footer from "./component/Layout/Footer";
import Sidebar from "./component/Layout/Sidebar";
import { useLocation } from "react-router-dom";
import SidebarAccount from "./component/Layout/SidebarAccount";
import { CartContext } from "./context/CartContext";
import { useEffect, useState } from "react";
import { Provider } from "react-redux";
import { store } from "./redux/store";

function App(props) {
  let params = useLocation();
  const [cart, setCart] = useState(0);
  useEffect(() => {
    let getLocal = localStorage.getItem("cart");
    let sum = 0;
    if (getLocal) {
      getLocal = JSON.parse(getLocal);
      Object.keys(getLocal).map((key) => {
        const qty = getLocal[key].qty;
        //console.log(qty);
        sum += qty;
      });
      setCart(sum);
    }
  }, []);

  return (
    <>
      <Provider store={store}>
        <CartContext.Provider value={{ cart, setCart }}>
          <Header />
          <section>
            <div className="container">
              <div className="row">
                {params["pathname"].includes("account") ||
                params["pathname"].includes("my-product") ||
                params["pathname"].includes("edit-product") ||
                params["pathname"].includes("add-product") ? (
                  <SidebarAccount />
                ) : (
                  <Sidebar />
                )}
                {props.children}
              </div>
            </div>
          </section>

          <Footer />
        </CartContext.Provider>
      </Provider>
    </>
  );
}

export default App;
