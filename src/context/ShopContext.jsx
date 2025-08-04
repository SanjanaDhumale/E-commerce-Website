import React, { createContext, useState } from 'react'
import all_product from '../components/Assets/all_product'

export let ShopContext = createContext(null);

let getDefaultCart = () => {
    let cart = {};
    for(let index=0; index < all_product.length; index++) {
        cart[index] = 0;
    }
    return cart;
}

const ShopContextProvider = ({children}) => {

    let [cartItems, setCartItems] = useState(getDefaultCart())

    let addToCart = (itemId) => {
        setCartItems((prev) => ({ ...prev, [itemId]: prev[itemId] + 1 }))
        console.log(addToCart);
    }

    let removeToCart = (itemId) => {
        setCartItems((prev) => ({ ...prev, [itemId]: prev[itemId] - 1}))
    }

    console.log(cartItems);
    let contextValue = { all_product, cartItems, addToCart, removeToCart }
    
    return (
        <ShopContext.Provider value = {contextValue}>
            {children}
        </ShopContext.Provider>
    )
}

export default ShopContextProvider