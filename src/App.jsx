import { useState, useEffect } from 'react';
import Header from "./components/Header";
import Guitar from "./components/Guitar";
import Footer from './components/Footer';
import { db } from "./components/data/db";
function App() {
  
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


  return (
    <>
      <body>
        <Header 
         cart={cart}
         removeFromCart={removeFromCart}
         increaseQuantity={increaseQuantity}
         decreaseQuantity={decreaseQuantity}
         clearCart={clearCart}
         
        />
        <main className="container-xl mt-5">
          <h2 className="text-center">Nuestra Colección</h2>
          <div className="row mt-5">
            {
              data.map((guitar) => {
                return (
                  <Guitar key={guitar.id}
                    guitar={guitar}
                    cart={cart}
                     addToCard={addToCard}
                     setCart={setCart}
                  />);
              })
            }
          </div>
        </main>
        <Footer />
      </body>

    </>
  )
}

export default App;
