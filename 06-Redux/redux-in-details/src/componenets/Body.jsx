

import useFetch from "../utils/useFetch"
import { useDispatch } from "react-redux"
import { addProduct } from "../utils/cartSlice"
  

const Body = () => {
  const dispatch = useDispatch()
    const products = useFetch()
    // console.log(products);
    
   
    return products.length === 0 ? (
      <h1>Loading</h1>
    ) : (
      <div className="product-list">
        {products.map((data) => (
        
            <div className="product-items" key={data.id}>
              <img src={data.images} />
              <p>{data.brand}</p>
              <p>{data.description}</p>
            <button onClick={() => {
              console.log(data)
              dispatch(addProduct(data))
              }}>Add to cart</button>
            </div>
        
        ))}
      </div>
    );
}

export default Body
