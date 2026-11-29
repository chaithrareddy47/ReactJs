
import { createBrowserRouter, Outlet } from 'react-router-dom'
import Body from './components/Body'
import Header from './components/Header'

import Contact from "./components/Contact"
import Error from './components/Error'
import RestaurantMenu from './components/RestaurantMenu'
import { lazy, Suspense } from 'react'

import { Provider } from 'react-redux'
import appStore from './utils/appStore'


const About = lazy(() => import("./components/About"))

const App = () => {
  return (
    <Provider store={appStore}>
      <div>
        <Header />
        <Outlet />
      </div>
    </Provider>
  );
}
const appRouter = createBrowserRouter([
  {
    path: "/",
    element: <App />,
    children: [
      {
        path: "/",
        element: <Body />,
      },
      {
        path: "/about",
        element: (
        
            <Suspense fallback={<h2>Loading page...</h2>}>
              <About />
            </Suspense>
         
        ),
      },
      {
        path: "/contact",
        element: <Contact />,
      },
      {
        path: "/restaurant/:resId",
        element: <RestaurantMenu />,
      },
      
    ],
    errorElement: <Error />,
  },
]);



export default appRouter

