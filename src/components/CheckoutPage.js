const styles = {
    page: {
        padding:"25px",
        maxWidth:"600px",
        margin:"auto",
        background:"white",
        borderRadius:"10px",
        boxShadow:"0 5px 15px rgba(0,0,0,0.2)"
    },
    input: {
        width:"100%",
        padding:"10px",
        marginBottom:"10px",
        borderRadius:"6px",
        border:"1px solid #ccc"
    },
    summaryItem: {
        display:"flex",
        justifyContent:"space-between",
        borderBottom:"1px solid #ddd",
        padding:"8px 0"
    },
    total: {
        fontSize: "18px",
        fontWeight:"bold",
        marginTop:"15px"

    },
    button: {
        marginTop:"20px",
        width:"100%",
        padding:"12px",
        background:"lightblue",
        border:"none",
        color:"black",
        fontSize:"16px",
        fontWeight:"bold",
        borderRadius:"6px",
        cursor:"pointer",
        transition : "transform 0.2s ease",

    }


}



function CheckoutPage({cartItems, onPlaceOrder}) {

    const total = cartItems.reduce((sum,item) => sum+item.price*(item.quantity || 1), 0);
    return (
        <div style={styles.page}>
            <h2>Checkout</h2>

            <h3>Shipping Details</h3>
            <input style={styles.input} placeholder="Full Name"/><br/><br/>
            <input style={styles.input} placeholder="Address"/><br/><br/>
            <input style={styles.input} placeholder="Phone Number"/><br/><br/>

            <h3>Order Summary</h3>

            {cartItems.map((item) =>(
                <div key={item.id} style={styles.summaryItem}>
                  <span>{item.name} x {item.quantity}</span>
                  <span>₹{item.price * item.quantity}</span>
                     
                </div>   
            ))}

            <p style={styles.total}>Total: ₹{total}</p>

            <button style={styles.button} onClick={onPlaceOrder}
              onMouseEnter={(e) => (e.currentTarget.style.transform = "scale(1.05)")}
              onMouseLeave={(e) => (e.currentTarget.style.transform = "scale(1)")}

             
            >Proceed to Payment</button>



        </div>
    );
}

export default CheckoutPage;