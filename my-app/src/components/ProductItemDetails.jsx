import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { FaRegSquarePlus, FaStar } from "react-icons/fa6";
import { FiMinusSquare } from "react-icons/fi";
import Cookies from 'js-cookie'
import { ThreeDots } from 'react-loader-spinner'

const ProductItemDetails = () => {
    const [productItemDetails, setProductItemDetails] = useState([])
    console.log(productItemDetails)
    const [loader, setLoader] = useState(true)
    const [err, setErr] = useState(false)
    const {id} = useParams()
    const [count, setCount] = useState(1)

    const jwtToken = Cookies.get('jwt_token')

    useEffect(() => {
        const getProductDetails = async() => {
            try {
                const options = {
                    method : "GET",
                    headers : {
                        Authorization : `Bearer ${jwtToken}`, 
                    }
                }
                const response = await fetch(`https://apis.ccbp.in/products/${id}`,options)
                const data = await response.json()
                if(response.ok){
                    setLoader(false)
                    setProductItemDetails(data)
                    return
                }
                setLoader(false)
                setErr(true)
            }
            catch(err){

            }
            // const response = await fetch(`https://apis.ccbp.in/products/${id}`, {headers: {
            //         Authorization : "bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VybmFtZSI6InJhaHVsIiwicm9sZSI6IlBSSU1FX1VTRVIiLCJpYXQiOjE2MjMwNjU1MzJ9.D13s5wN3Oh59aa_qtXMo3Ec4wojOx0EZh8Xr5C5sRkU"
            //     }})
            // const data = await response.json()


            setProductItemDetails(data)
        }
        getProductDetails()
    }, [id])

    return (
        <div className="p-10">
            {loader ? <div className="flex justify-center">
                        <ThreeDots
                                visible={true}
                                height="80"
                                width="80"
                                color="blue"
                                radius="9"
                                ariaLabel="three-dots-loading"
                                wrapperStyle={{}}
                                wrapperClass=""
                            />
                            </div> 
                            : err ? <h1>Error</h1>:
                       <div>
                    <div className="flex gap-10 mb-3">
                        <img className="w-1/3 rounded-4xl" src={productItemDetails.image_url} alt="" />
                        <div>
                            <h1 className="text-4xl font-medium">{productItemDetails.title}</h1>
                            <h1 className="font-medium mt-3 mb-3">Rs {productItemDetails.price}</h1>
                            <div className="flex gap-3 items-center mb-3">
                                <div className="flex items-center gap-2 px-2  rounded bg-[#3b82f6]">
                                    <button className="  text-white ">{productItemDetails.rating}</button>
                                    <FaStar className="text-white" />
                                </div>
                                <h1 className="font-semibold">{productItemDetails.total_reviews} Reviews</h1>
                            </div>
                            <h1 className="mb-3 text-gray-500 font-semibold">{productItemDetails.description}</h1>
                            <h1 className="font-semibold">Available: <span className="text-gray-500">{productItemDetails.availability}</span></h1>
                            <h1 className="font-semibold">Brand: <span className="text-gray-500">{productItemDetails.brand}</span></h1>
                            <hr className="mt-3 mb-3 text-gray-500"/>
                            <div className="flex  items-center gap-2 mb-3">
                                <FiMinusSquare   onClick={()=>count > 1 && setCount(count - 1)}  />
                                <h1>{count}</h1>
                                <FaRegSquarePlus onClick={()=>setCount(count + 1)} />
                            </div>
                            <button className="border bg-[#3b82f6] text-white px-2 py-0.5 rounded">Add To Cart</button>
                        </div>
                    </div>
                    <h1 className="text-3xl font-medium mt-8 mb-4">Similar Products</h1>
                    <div className="grid grid-cols-4 gap-4">
                        {productItemDetails.similar_products?.map((product) => (
                            <div key={product.id} className=" rounded-lg p-4">
                                <img src={product.image_url} alt={product.title} className="w-full rounded" />
                                <h2 className="font-semibold mt-2">{product.title}</h2>
                                <p>By {product.brand}</p>
                                <div className="flex justify-between items-center mt-5">
                                    <p className="font-medium text-black">Rs {product.price}/-</p>
                                    <div className="bg-blue-500 text-white flex justify-between rounded px-2 py-0.5 items-center w-15">
                                        <button>{product.rating}</button>
                                        <FaStar />
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            }
        </div>
    )
}
export default ProductItemDetails;