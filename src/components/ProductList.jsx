import { useState, useEffect } from "react"
import ProductListJoin from "./ProductListJoin";


function ProductList() {

    const [product, setProduct] = useState([]);
    useEffect(() => {
        async function getProduct() {
            let response = await fetch('https://fakestoreapi.com/products');
            let data = await response.json();
            setProduct(data)
            console.log(data)
        }
        getProduct()
    }, [])


    return (
        <div className="flex w-full h-[1575px] bg-[#e4e7ed]  ">
            <div className="left-div w-[280px] h-[800px] bg-white shadow m-1.5">

            </div>

            <div className="right-div bg-white shadow w-full h-[1570px] m-1.5">
                <div className="pl-5 p-3 flex flex-col gap-3 shadow">
                    <div className="text-gray-500">Home</div>


                    <div className="flex gap-8">
                        <span >Sort By</span>
                        <span>Popularity</span>
                        <span>Price -- Low to High</span>
                        <span>Price -- High to Low</span>
                        <span>Newest First </span>
                    </div>
                </div>
               
               <div>
                 < ProductListJoin />
                < ProductListJoin />
                < ProductListJoin />
                < ProductListJoin />
                < ProductListJoin />
                < ProductListJoin />
               </div>
             
            </div>

        </div>
    )
}

export default ProductList;