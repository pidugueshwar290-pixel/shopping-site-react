const styles = {
    cartItem : {
        display:"flex",
        alignItems:"center",
        gap:"15px",
        borderBottom:"1px solid #ddd",
        padding:"10px 0",
        cursor:"pointer",
        transition:"background 0.2s ease",
        color:"navy",
        
        
        

    },
    image: {
        width:"80px",
        height:"80px",
        objectFit:"cover"


    },
    removeBtn:{
        marginLeft:"20%",
        background:"red",
        color:"white",
        border:"none",
        padding:"6px 10px",
        borderRadius:"5px",
        cursor:"pointer",
        trasition:"transform 0.2s ease"

    },
    name:{
        fontSize:"18px",
        fontWeight:"bold"
    },
    price:{
        fontSize:"18px",
        marginLeft:"30%",
        fontWeight:"bold"
    }, 
    yourcart:{
        color:"navy",
        fontSize:"20px",
    },
    carttotal:{
        color :"navy",
        fontWeight :"20px"
    },
    checkoutbtn: {
        marginTop:"10px",
        padding:"9px",
        width:"9%",
        background:"lightblue",
        border:"none",
        borderRadius:"5px",
        fontWeight:"bold",
        color:"black",
        cursor:"pointer",
        transition:"0.2s ease"

    }



}


function CartPage({cartItems,onRemove,onIncrease,onDecrease,onCheckout}) {
    const total = cartItems.reduce((sum,item) => sum + item.price * (item.quantity || 1) , 0);
    return (
        
        <div>
            <h3 style={styles.yourcart}>Your cart</h3>

            {cartItems.map((item,index) => (
                <div key={index} style={styles.cartItem}
                onMouseEnter={(e) => (e.currentTarget.style.background = "lightblue")}
                onMouseLeave={(e) => {e.currentTarget.style.background = "transparent"}} 
                
                >
                    <img src={item.image} alt={item.name} style={styles.image}/>
                    <h4 style={styles.name}>{item.name}</h4>
                    <p style={styles.price}>₹{item.price}</p>

                   <div style={{display: "flex", alignItems:"center",gap:"10px"}}>
                    <button onClick={() => onDecrease(item.id)}>-</button>
                      <strong>{item.quantity}</strong>
                    <button onClick={() => onIncrease(item.id)}>+</button>
                   </div>
                    
                    

                   

                    <button onClick= { () => onRemove(index)} style={styles.removeBtn } 
                     onMouseEnter={(e) => (e.currentTarget.style.transform = "scale(1.1")}
                     onMouseLeave={(e) => (e.currentTarget.style.transform = "scale(1")}
                    >Remove</button>
                    

                </div>
            ))}
            
            <h3 style={styles.carttotal}>CartTotal = ₹{total}</h3>

            <button style={styles.checkoutbtn} onClick={onCheckout}
              onMouseEnter={(e) => (e.currentTarget.style.transform = "scale(1.05)")}
              onMouseLeave={(e) => (e.currentTarget.style.transform = "scale(1)")}
            
            >Proceed to Checkout</button>

            
        </div>
    );
}
export default CartPage;