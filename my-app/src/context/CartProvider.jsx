import { Outlet } from "react-router-dom"
import { CartContext } from "./CartContext"
import { useState, useEffect } from "react"

const CartProvider = () => {
    const [cartItem, setCartItems] = useState(JSON.parse(localStorage.getItem('cartItems')) || [])

    useEffect(() => {
        localStorage.setItem('cartItems', JSON.stringify(cartItem))
    }, [cartItem])

    // const addToCart = (item) => setCartItems(prev =>[...prev, {...item, quantity: item.quantity || 1}])

    const addToCart = (item) => {
        setCartItems(prev => {
            const existingItem = prev.find(product => product.id === item.id);

            if (existingItem) {
            // If item already exists → increase quantity
            return prev.map(product =>
                product.id === item.id
                ? { ...product, quantity: product.quantity + (item.quantity || 1) }
                : product
            );
            } else {
            // If new item → add normally
            return [...prev, { ...item, quantity: item.quantity || 1 }];
            }
        });
    };

    
    const deleteCartItem = (id) => setCartItems(prev =>prev.filter(item => item.id !== id))
    
    const incrementQuantity = (id) => {
        setCartItems(prev => prev.map(item => 
            item.id === id ? {...item, quantity: item.quantity + 1} : item
        ))
    }
    
    const decrementQuantity = (id) => {
        setCartItems(prev => prev.reduce((acc, item) => {
            if(item.id === id) {
                if(item.quantity > 1) {
                    acc.push({...item, quantity: item.quantity - 1})
                }
                // if quantity is 1, don't add to acc (removes item)
            } else {
                acc.push(item)
            }
            return acc
        }, []))
    }
    
    console.log(cartItem)
    return (
        <CartContext.Provider value = {{cartItem, setCartItems, addToCart, deleteCartItem, incrementQuantity, decrementQuantity}}>
            <Outlet />
        </CartContext.Provider>
    )

}
export default CartProvider