import { useContext, useState } from "react"
import { CartContext } from "../context/CartContext"
import { MdDelete } from "react-icons/md"
import { CiCircleMinus, CiCirclePlus } from "react-icons/ci";

const Cart = () => {
    const {cartItem,setCartItems, deleteCartItem, incrementQuantity, decrementQuantity} = useContext(CartContext)
    
    const totalPrice = cartItem.reduce((total, item) => total + (item.price * item.quantity), 0)

    const [showModal, setShowModal] = useState(false);

    
    return (
        <div className="px-4 md:px-20 lg:px-32 py-6">

            <div className="flex justify-between items-center mb-6">
                <h1 className="text-xl md:text-2xl font-semibold">My Cart</h1>
                <button 
                    onClick={() => setCartItems([])} 
                    className="bg-blue-500 text-white px-3 py-1 rounded text-sm md:text-base">
                    Remove All
                </button>
            </div>

            {cartItem.length === 0 ? (
                <p className="text-center text-gray-500">Your cart is empty</p>
                ) 
            :
            ( 
            <>
                {cartItem.map(items => (
                <div 
                    key={items.id}
                    className="flex flex-col md:flex-row md:items-center justify-between 
                            border rounded-lg p-4 mb-4 gap-4"
                >

                    {/* Left Section */}
                    <div className="flex items-center gap-3">
                        <img 
                            className="w-20 h-20 object-cover rounded"
                            src={items.image_url} 
                            alt={items.title}
                        />
                        <div>
                            <h1 className="font-medium text-sm md:text-lg">
                            {items.title}
                            </h1>
                            <p className="text-xs md:text-sm text-gray-500">
                            By {items.brand}
                            </p>
                        </div>
                    </div>

                    {/* Quantity Section */}
                    <div className="flex items-center gap-2">
                        <CiCircleMinus 
                            className="cursor-pointer text-xl" 
                            onClick={() => decrementQuantity(items.id)} 
                        />
                        <h1 className="text-base md:text-lg">
                            {items.quantity}
                        </h1>
                        <CiCirclePlus 
                            className="cursor-pointer text-xl" 
                            onClick={() => incrementQuantity(items.id)} 
                        />
                    </div>

                    {/* Price Section */}
                    <p className="font-semibold text-sm md:text-lg">
                    RS {items.price * items.quantity} /-
                    </p>

                    {/* Delete Button */}
                    <MdDelete 
                    className="cursor-pointer text-red-500 text-xl" 
                    onClick={() => deleteCartItem(items.id)} 
                    />

                </div>
                ))}

                {/* Total Section */}
                <div className="mt-6 border-t pt-4 flex flex-col md:flex-row justify-between items-center gap-3">
                <div>
                    <h1 className="text-lg md:text-xl font-semibold">
                    Total : RS {totalPrice} /-
                    </h1>
                    <p className="text-sm text-gray-500">
                    {cartItem.length} Items In Cart
                    </p>
                </div>

                <button onClick={() => setShowModal(true)} className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded">
                    Checkout
                </button>
                </div>
            </>
            )}

            {showModal && (
                <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center z-50">
                    
                    <div className="bg-white rounded-lg p-6 w-80 text-center shadow-lg">
                    
                    <h2 className="text-xl font-semibold text-green-600 mb-3">
                        ✅ Order Confirmed!
                    </h2>

                    <p className="text-gray-600 mb-4">
                        Your items have been successfully ordered.
                    </p>

                    <button
                        onClick={() => {
                        setShowModal(false);
                        // setCartItems([]); // Clear cart after checkout
                        }}
                        className="bg-blue-600 text-white px-4 py-2 rounded"
                    >
                        OK
                    </button>

                    </div>
                </div>
                )}
        </div>
    )
}
export default Cart




// import { useContext } from "react"
// import { CartContext } from "../context/CartContext"
// import { MdDelete } from "react-icons/md"
// import { CiCircleMinus, CiCirclePlus } from "react-icons/ci";

// const Cart = () => {
//     const {cartItem,setCartItems, deleteCartItem, incrementQuantity, decrementQuantity} = useContext(CartContext)
    
//     const totalPrice = cartItem.reduce((total, item) => total + (item.price * item.quantity), 0)
    
//     return (
//         <div className="px-30">
//             <button onClick={()=>setCartItems([])} className="bg-blue-500 text-white px-2 py-1 rounded">Remove All</button>
//             <h1 className="text-2xl font-medium">My Cart</h1>
//             {
//                 cartItem.map(items => 
//                     <div className="flex items-center justify-between border p-5 m-2 rounded" key={items.id}>
//                         <div className="flex items-center gap-3">
//                             <img className="w-20 rounded" src={items.image_url} />
//                             <div>
//                                 <h1 className="font-medium">{items.title}</h1>
//                                 <p>By {items.brand}</p>
//                             </div>
//                         </div>
                            
//                          <div className="flex items-center gap-1">
//                             <CiCircleMinus className="cursor-pointer" onClick={() => decrementQuantity(items.id)} />
//                             <h1>{items.quantity}</h1>
//                             <CiCirclePlus className="cursor-pointer" onClick={() => incrementQuantity(items.id)} />
//                          </div>

//                         <p>RS {items.price * items.quantity} /-</p>

//                         <MdDelete className="cursor-pointer" onClick={() => deleteCartItem(items.id)} />
//                     </div>
//                 )
//             }
//             <h1 className="ssmt-5">Total : RS {totalPrice} /-</h1>
//             <p>{cartItem.length} Items In Cart</p>
//             <button className="bg-blue-500 text-white px-2 py-1 rounded">CheckOut</button>
//         </div>
//     )
// }
// export default Cart




