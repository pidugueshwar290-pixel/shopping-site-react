const styles = {
    box: {
        padding : "25px",
        background:"white",
        maxWidth:"500px",
        margin:"80px auto",
        borderRadius:"10px",
        boxShadow:"0 5px 15px rgba(0,0,0,0.2)",
        textAlign:"center"
    },
    option: {
        border:"1px solid #ddd",
        padding:"12px",
        borderRadius:"6px",
        marginBottom:"10px",
        cursor:"pointer",
        textAlign:"left"
    },
    payBtn : {
       marginTop:"20px",
       padding:"12px 30px",
       background:"lightgreen",
       border:"none",
       borderRadius:"6px",
       color:"black",
       fontWeight:"bold",
       fontSize:"16px",
       cursor:"pointer"

    }
    

}



function PaymentPage({total, onPay}) {
    return(
        <div style={styles.box}>
            <h2>Payment</h2>
            <h3>Total Amount: ₹{total}</h3>

            <div style={styles.option}>💳Credit / Debit Card</div>
            <div style={styles.option}>📱UPI</div>
            <div style={styles.option}>💵 Cash on Delivery</div>

            <button style={styles.payBtn} onClick={onPay}>Pay Now</button>
        </div>

    );
}
export default  PaymentPage;