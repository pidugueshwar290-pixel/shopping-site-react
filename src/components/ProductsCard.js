import { useState } from "react";

const styles = {
    card : {
        border:"1px solid lightgray",
        borderRadius:"10px",
        padding:"15px",
        textAlign:"center",
        background:"white",
        boxShadow:"0 2px 8px rgba(0,0,0,0.1)",
        transition:"transform 0.3s ease, box-shadow 0.3s ease",
        cursor:"pointer"



    },
    cardHover : {

        transform:"translateY(-5px)",
        boxShadow:"0 6px 15px rgba(0,0,0,0.2)"
    },
    
    image : {
        width:"150px",
        height:"150px",
        objectFit:"cover",
        marginBottom:"10px"

    },


    price : {
        fontSize:"16px",
        fontWeight:"bold"

    },
    button: {

        padding:"8px 15px",
        background:"lightblue",
        borderRadius:"5px",
        fontWeight:"bold",
        cursor:"pointer",
        transition : "background 0.2s ease, transform 0.2s ease"


    }
};





function ProductsCard({image,name,price,onAddToCart}) {
    const[isHovered,setIsHovered] = useState(false);
    return(
        <div style={{
            ...styles.card, 
            ...(isHovered ? styles.cardHover : {})

        }}
         onMouseEnter={() => setIsHovered(true)}
         onMouseLeave={() => setIsHovered(false)}
        
        >
            <img src={image} alt={name} style={styles.image}/>

            <h3  style={styles.name}>{name}</h3>

            <p style={styles.price}>₹{price}</p>

            <button onClick={onAddToCart} style={styles.button} 
              onMouseEnter={(e) => (e.currentTarget.style.transform = "scale(1.05)")}
              onMouseLeave={(e) => (e.currentTarget.style.transform = "scale(1)")}
            >Add To Cart</button>
        </div>
    );
}
export default ProductsCard;