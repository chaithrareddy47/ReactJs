import { useDispatch, useSelector } from "react-redux"
import { likeBtn } from "../utils/likeSlice"



const Like = () => {
    const like = useSelector((state) => state.likes.likes)
    const dispatch = useDispatch()
  return (
      <div>
          
          <h1>Likes :{like}</h1>
          <button onClick={()=>dispatch(likeBtn())}>🩷</button>
    </div>
  )
}

export default Like
