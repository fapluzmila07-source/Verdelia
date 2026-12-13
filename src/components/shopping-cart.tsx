import {createContext,useContext,useState,type ReactNode} from 'react';
import {addCartItem,type CartItem} from '@/lib/cart';
const CartContext=createContext<{items:CartItem[];add:(productId:string,variantId:string)=>void;setQuantity:(variantId:string,quantity:number)=>void}|null>(null);
export function ShoppingCart({children}:{children:ReactNode}){
 const [items,setItems]=useState<CartItem[]>([]);
 return <CartContext.Provider value={{items,add:(productId,variantId)=>setItems(current=>addCartItem(current,productId,variantId)),setQuantity:(variantId,quantity)=>setItems(current=>quantity<=0?current.filter(item=>item.variantId!==variantId):current.map(item=>item.variantId===variantId?{...item,quantity:Math.floor(quantity)}:item))}}>{children}</CartContext.Provider>;
}
export function useShoppingCart(){const cart=useContext(CartContext);if(!cart)throw new Error('ShoppingCart provider missing');return cart;}