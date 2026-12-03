import {BrowserRouter,Routes,Route} from "react-router-dom"
import Header from "./componenets/Header";
import Body from "./componenets/Body";
import Cart from "./componenets/Cart";
import { Provider } from "react-redux";

import { store } from "./utils/store";

const App = () => {
  return (
    <div>
      <Provider store={store}>
        <BrowserRouter>
          <Header />
          <Routes>
            <Route path="/" element={<Body />} />
            <Route path="/cart" element={<Cart />} />
          </Routes>
        </BrowserRouter>
      </Provider>
    </div>
  );
};

export default App;
