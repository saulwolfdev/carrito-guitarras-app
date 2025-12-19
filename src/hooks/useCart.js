import { useState, useEffect ,useMemo} from 'react';
import { db } from '../components/data/db';


export const useCart=()=>{
      
      const initialCart=()=>{
        const localStorageCart=localStorage.getItem("cart")
        return localStorageCart?JSON.parse(localStorageCart):[]
      }
    
      const [data, setData] = useState(db);
    
      const [cart, setCart] = useState(initialCart);
    
      //item lo usamos como parametro generico
    
    const MAX_ITEMS=5;
    const MIN_ITEMS=1;
    
    
    useEffect(()=>{
        localStorage.setItem("cart",JSON.stringify(cart))
    },[cart])
    
    
      function addToCard(item){
        const itemExist=cart.findIndex((guitar)=>guitar.id===item.id)
        if(itemExist>=0){
          if(cart[itemExist].quantity>=MAX_ITEMS) return;
          const updatedCard=[...cart];
          updatedCard[itemExist].quantity++;
          setCart(updatedCard);
        }else{
          item.quantity=1
          setCart([...cart,item])
        }
        
      }
    
    function removeFromCart(id){
        //Option 1 prevState
        setCart(prevCart=>prevCart.filter(guitar=>guitar.id!==id));
    }
    
    
    function decreaseQuantity(id){
      console.log("Decrementando")
       const updatedCard=cart.map((item)=>{
        if(item.id===id && item.quantity>MIN_ITEMS){
            return{
              ...item,
              quantity:item.quantity-1
            }
        }
        return item;
       })
       setCart(updatedCard)
    }
    
    function increaseQuantity(id){
       console.log("Aumentando")
        const updatedCard=cart.map((item)=>{
          if(item.id===id && item.quantity<MAX_ITEMS){
              return{
                ...item,
                quantity:item.quantity+1
              }
          }
          return item;
        })
        setCart(updatedCard)
    }
    
    function clearCart(){
      setCart([])
    }
    

 //State Derivado
   // const isEmpty=()=>cart.length===0;
// Computer property
    const isEmpty=useMemo(()=>cart.length===0,[cart])

    const cartTotal=useMemo(()=>cart.reduce((total,item)=>total+(item.quantity*item.price),0),[cart] )


    return{
    data,
    cart,
    addToCard,
    removeFromCart,
    decreaseQuantity,
    increaseQuantity,
    clearCart,
    isEmpty,
    cartTotal
    }

}