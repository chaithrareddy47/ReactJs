import Product from "./components/Product"
import Header from "./components/Header"
import WhishListPage from "./components/WhishListPage"

import {BrowserRouter,Route, Routes} from "react-router-dom"
const App = () => {
  return (
    <div>
      <BrowserRouter>
      <Header/>
        <Routes>
          <Route path="/" element={<Product/>} />
          <Route path="/wishlist" element={<WhishListPage/>} />
       </Routes>
       
      </BrowserRouter>
    </div>
  );
}

export default App
