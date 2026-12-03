import { useDispatch, useSelector } from "react-redux"
import { removeProduct } from "../utils/cartSlice";

const Cart = () => {
  const productItems = useSelector((store) => store.product.productItems)

 const totalPrice = productItems.reduce((total, item) => {
   return total + item.price;
 }, 0);

  console.log(productItems);

  const dispatch = useDispatch()
  
  return (
    <div>
      <h1>My cart</h1>
      {productItems.map((data) => (
        <div key={data.id}>
          <h3>{data.title}</h3>
          <p>Price: ${data.price}</p>
          <img src={data.thumbnail} alt={data.title} width="100" />
          <button onClick={() => dispatch(removeProduct(data.id))}>remove item</button>
        </div>
      
      ))}
          <p>Total price:{totalPrice}</p>
    </div>
  );
}

export default Cart
