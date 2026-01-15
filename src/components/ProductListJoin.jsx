import React from 'react'

function ProductListJoin() {
    return (
        <div className=''>


            <div className=" flex w-full h-[246px] p-6 items-center shadow" >
                <div className="img-part h-[200px] w-[200px] bg-amber-700">
                    {/* <img src="" alt="" /> */}
                </div>

                <div className="details-part h-[200px] flex w-[690px]  gap-4 mx-8 ">
                    <div className='w-[70%] flex flex-col mt-5 gap-4'>
                        <span className="text-gray-400">Sponsord</span>
                        <div> title</div>
                        <div>discription</div>
                    </div>
                    <div className='w-[30%] flex flex-col items-center mt-5 gap-4'>
                        <div>price</div>
                        <div>rating</div>


                    </div>
                    
                </div>
            </div>



        </div>
    )
}

export default ProductListJoin