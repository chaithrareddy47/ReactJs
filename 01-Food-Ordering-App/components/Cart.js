import { useSelector } from "react-redux"
import RestaurantMenu from "./RestaurantMenu"


const Cart = () => {
    const cartItems = useSelector((store)=>(store.cart.items))
  return (
    <div>
         
          <div>
              <RestaurantMenu items={cartItems} />
          </div>
    </div>
  )
}

export default Cart
