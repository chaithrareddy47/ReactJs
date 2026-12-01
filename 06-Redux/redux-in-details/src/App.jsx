import Counter from "./componenets/Counter"
import {Provider}  from "react-redux"
import { store } from "./utils/store";
import Like from "./componenets/Like";


const App = () => {
  return (
    <Provider store={store}>
      <div>
        <h1>Redux </h1>
        <Counter />
        <Like/>
      </div>
    </Provider>
  );
}

export default App
