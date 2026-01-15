import React from 'react'
import { BrowserRouter,createBrowserRouter,Route,Router, Routes,RouterProvider } from 'react-router-dom'
import Nav from './components/Nav'
import NavBottom from './components/NavBottom'
import ProductList from './components/ProductList'
import ProductView from './components/ProductView'
import Home from './components/Home'
import ProductView2,{loader as productViewLoader} from './components/productView2'
import { Error } from './components/Error'

const App = () => {
  return (
    <div>
<Nav/>
<NavBottom/>
<BrowserRouter> 
<Routes>
  

  <Route path='/' element={<Home/>} />
 <Route path='/products' element={<ProductList/>} />
  { <Route path='/products/:id' element={<ProductView/>}  /> }


</Routes>
</BrowserRouter>
    </div>
  )
}
export default App ;


// const router= createBrowserRouter([
//   {path:'/', element: <Home />},
//   { path:"/products", element: <ProductList/>},
//   {path:'/products/:id',element:<ProductView2/>, loader:productViewLoader},
// {path:'*', element:<Error/>}
// ])


// const App =()=>{
//   return <RouterProvider router={router}/>
// }

// export default App
