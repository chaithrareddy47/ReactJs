
import { useState } from "react"
import { productData } from "../utils/mockData"
import {Heart} from "lucide-react"

const Product = () => {
    const [products] = useState(productData)
    
  return (
    <div className="product-page">
      {products.map((data) => (
        <div key={data.id} className="product-desc">
          <img src={data.image} />
        
              <Heart onClick={() => {
                  console.log("btn lciked")
              }} />
          
          <p>{data.name}</p>
          <p>{data.price}</p>
          <p>{data.category}</p>
        </div>
      ))}
    </div>
  );
}

export default Product
