import { useState , useEffect} from "react";
import Navbar from "./components/Navbar";
import ProductsCard from "./components/ProductsCard";
import CartPage from "./components/CartPage";
import CheckoutPage from "./components/CheckoutPage";
import OrderSuccess from "./components/OrderSuccess";
import PaymentPage from "./components/PaymentPage";



//css styling

const styles = {

  appLight: {
    backgroundColor:"#f2f2f2",
    minHeight:"100vh"
  },
  appDark: {
    backgroundColor:"#121212",
    // color:"black",
    minHeight:"100vh"

  },
  grid: {
    display:"grid",
    gridTemplateColumns:"repeat(auto-fill, minmax(220px,1fr))",
    gap:"20px",
    padding:"20px"

  },
  pageFade: {
    animation:"fade 0.4s ease-in-out"
  }
 
}


const Products = [
  {  id: 1, name: "iPhone 15", price: 69999, image: require("./images/iphone1.jpg") },
  { id: 2, name: "Samsung S24", price: 89999, image: require("./images/samsungs24.jpg") },
  { id: 3, name: "Boat Headphones", price: 1999, image: require("./images/boatheadphones.jpg") },
  { id: 4, name: "AirPods Pro", price: 24999, image: require("./images/airpods.jpg") }
];




function App() {

  //use states
//const[cartCount,setCartCount] = useState(0);
const[cartItems,setCartItems] = useState(() =>{
  const savedCart = localStorage.getItem("cart");
  return savedCart ? JSON.parse(savedCart) : [];
});
const cartCount = cartItems.reduce((total,item) => total+(item.quantity || 1), 0);

const[showPayment,setShowPayment] = useState(false);
const[showCart,setShowCart] = useState(false);
const[searchTerm,setSearchTerm]= useState("");
const[isDarkMode,setIsDarkMode] = useState(false);
const[showCheckout,setShowCheckOut] = useState(false);
const[showSuccess,setShowSuccess] = useState(false);


useEffect(() => {
  localStorage.setItem("cart", JSON.stringify(cartItems));
}, [cartItems]);

//functions
function handleAddToCart(item) {
  const existingItem = cartItems.find((cartItem) => cartItem.id === item.id);

  if(existingItem) {
    const updatedCart = cartItems.map((cartItem) =>
      cartItem.id === item.id
       ? {...cartItem, quantity:(cartItem.quantity ||  1) +1 } 

       :cartItem
       
    );

    setCartItems(updatedCart);

  }else {
    setCartItems([
      ...cartItems,{...item, quantity:1}
    ]);

  }
}

// function handleAddToCart(item) {
//   setCartItems([...cartItems,item]);   before adding quantity feature
//   //setCartCount(cartCount+1);
// };

function handleRemoveFromCart(index) {
  const updatedCart = [...cartItems];
  updatedCart.splice(index,1);
  setCartItems(updatedCart);
  //setCartCount(cartCount-1);
}

//increase button
function increaseQuantity(id) {
  const updatedCart = cartItems.map((item) => item.id === id ? {...item,quantity:item.quantity + 1} : item);
  setCartItems(updatedCart);
}
function decreaseQuantity(id) {
  const updatedCart = cartItems.map((item) => item.id === id && item.quantity > 1 ? {...item, quantity:item.quantity -1} : item);
  setCartItems(updatedCart);
}

//Place order function
// function placeOrder() {
//   alert("order placed successfully");
//   setCartItems([]);
//   setShowCheckOut(false);       //old 
//   setShowCart(false);
//   setShowSuccess(true);
// }

function completePayment() {
  alert("Payment Successful!");
  setCartItems([]);
  setShowPayment(false);
  setShowSuccess(true);

}
 

function goToPayment() {
  setShowCheckOut(false);
  setShowPayment(true);
}



function openCartPage() {
  setShowCart(true);
  setShowCheckOut(false);
}  

function openCheckoutPage() {
  setShowCheckOut(true);
  setShowCart(false);
}

function openProductPage() {
  setShowCart(false);
  setShowCheckOut(false);

};

//filter 
const filteredProducts = Products.filter((item) => 
item.name.toLowerCase().includes(searchTerm.toLowerCase())
);

  return(

    <div style={{
      ...(isDarkMode ? styles.appDark : styles.appLight),
      ...styles.pageFade
    }}
    >

         <Navbar cartCount={cartCount}
                 onLogoClick={openProductPage}
                 onCartClick={openCartPage}
                 onSearch = {setSearchTerm}
                 isDarkMode ={isDarkMode}
                 onToggleTheme={() => setIsDarkMode(!isDarkMode)}
                 
         
         />
        {showSuccess ? (
             <OrderSuccess onBackHome={() => setShowSuccess(false)} />


        ) : showPayment ? (
            <PaymentPage
              total = {cartItems.reduce((sum,item) => sum + item.price * (item.quantity || 1), 0)} 
              onPay = {completePayment}
            
            />


        ) : showCheckout ? (
            <CheckoutPage
               cartItems={cartItems}
               onPlaceOrder={goToPayment}
            />

        ) : showCart ? (
            <CartPage
               cartItems={cartItems}
               onRemove={handleRemoveFromCart}
               onIncrease={increaseQuantity}
               onDecrease={decreaseQuantity}
               isDarkMode={isDarkMode}
               onCheckout={openCheckoutPage}
             />

        ) : (
             <div style={styles.grid}>
                {filteredProducts.map((item) => (
             <ProductsCard
                 key={item.id}
                 name={item.name}
                 price={item.price}
                 image={item.image}
                 onAddToCart={() => handleAddToCart(item)}
               />
             ))}
            </div>
          )}


  

    </div>
    
  );

}
export default App;