import { useState, useEffect } from 'react';
import Header from "./components/Header";
import Guitar from "./components/Guitar";
import Footer from './components/Footer';
import { db } from "./components/data/db";

import { useCart } from './hooks/useCart';


function App() {
//custom hooks
  const {data,cart,addToCard,removeFromCart,decreaseQuantity,increaseQuantity,clearCart,isEmpty,
    cartTotal}=useCart();
  
  return (
    
      <body>
        <Header 
         cart={cart}
         removeFromCart={removeFromCart}
         increaseQuantity={increaseQuantity}
         decreaseQuantity={decreaseQuantity}
         clearCart={clearCart}
         isEmpty={isEmpty}
         cartTotal={cartTotal}
         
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
                     //setCart={setCart}
                  />);
              })
            }
          </div>
        </main>
        <Footer />
      </body>
  )
}

export default App;
