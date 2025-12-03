const styles = {
    box: {
        padding: "30px",
        maxWidth:"500px",
        margin:"80px auto",
        background:"white",
        borderRadius:"10px",
        textAlign:"center",
        boxShadow:"0 5px 15px rgba(0,0,0,0.2)",

    },
    icon: {
        fontSize: "60px",
        color:"green"
    },
    button: {
        marginTop: "20px",
        padding: "10px 25px",
        background:"lightblue",
        color:"black",
        border: "none",
        borderRadius:"6px",
        cursor:"pointer",
        fontSize:"16px",
        fontWeight:"bold",
        transition: "transform 0.2s ease"
    }

};


function OrderSuccess({onBackHome}) {
    return(
        <div style={styles.box}>
            <div style={styles.icon}>✅</div>
            <h2>Order Placed successfully!</h2>
            <p>Thank you for shopping with us.</p>


            <button style={styles.button} onClick={onBackHome}
              onMouseEnter={(e) => (e.currentTarget.style.transform = "scale(1.05") }
              onMouseLeave={(e) => (e.currentTarget.style.transform = "scale(1)")}
              
              
            >Back to Home</button>

        </div>
    );
}

export default OrderSuccess;