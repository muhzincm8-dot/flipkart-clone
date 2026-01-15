import React from 'react'
import { useState, useEffect } from 'react'
import label from "../assets/label.png"

function ProductView() {
    const [product, setProduct] = useState([]);
   

const [count,setCount]= useState(0)
 const addCount =()=>{
    setCount(count+1)
    }
    useEffect(() => {
        async function getProduct() {
            let response = await fetch("https://fakestoreapi.com/products/1")
            let data = await response.json();
            setProduct(data);
            console.log(data);
            console.log("API is calling");
        }
        getProduct()
    }, [count]);

    return (
        <div className='bg-white h-[600px] w-full  flex justify-center '>

            <div className='prod-left w-[416px] '>
                <div className='h-[426px] w-[416px] bg-white shadow '>
                    <img className='h-[416px] w-[316px] ml-12 pt-5' src={product?.image} alt="" />
                </div>

                <div className=' flex gap-3 mt-5'>
                    <button className='h-14 w-[201px] bg-[#fb641b] shadow rounded-sm ' > ADD TO CART</button>
                    <button className='h-14 w-[201px] bg-[#ff9f00] shadow rounded-sm'>BUY NOW</button>
                </div>
               
            </div>


            <div className='prod-right pl-6 h-[700px] w-[1011px] bg-white shadow flex flex-col gap-y-1.5 '>
                <div className='w-[970px] flex justify-between text-gray-500'> <span>Home...</span> <span>Compare <span>Share</span> </span> </div>
                <div className='text-2xl font-extrabold'> {product.title} </div>
                <div className=' font-semibold'> {product.description} </div>
                <div className='flex items-center gap-2 text-gray-400'>
                    <div className='w-10 h-4 bg-green-700 text-xs text-white font-semibold flex justify-center rounded-sm'> {product?.rating?.rate}  </div>
                    <span> {product?.rating?.count} Reviews</span>
                </div>
                <div className='text-green-700 font-semibold '>Special price</div>
                <div className='font-bold text-2xl'> <span className='font-bold text-2xl'>₹</span> {product.price} </div>
 <div>
                    <button onClick={addCount}>add</button>
                    <p> count: {count} </p>
                </div>
                <div className='font-bold'>Availble Offers</div>
                <ul className='flex flex-col gap-1.5'>
                    <li className='flex items-center gap-1'> <img  src={label} alt="tag" className='w-4 h-4'/> Bank Offer5% cashback on Axis Bank Flipkart Debit Card up to ₹750T&C</li>
                    <li className='flex items-center gap-1'> <img src={label} alt="tag" className='w-4 h-4'/> Bank Offer5% cashback on Flipkart SBI Credit Card upto ₹4,000 per calendar quarterT&C</li>
                    <li className='flex items-center gap-1'> <img src={label} alt="tag" className='w-4 h-4'/> Bank OfferFlat ₹50 off on Flipkart Bajaj Finserv Insta EMI Card. Min Booking Amount: ₹2,500T&C</li>
                    <li className='flex items-center gap-1'> <img src={label} alt="tag" className='w-4 h-4'/> <span>Special PriceGet extra 58% offT&C</span></li>
                </ul>

                <div className='w'> </div>
            </div>


        </div>
    )
}

export default ProductView