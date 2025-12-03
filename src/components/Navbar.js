const styles = {
    navbar: {
        display:"flex",
        justifyContent:"space-between",
        alignItems:"center",
        background:"lightblue",
        padding:"12px 20px",
        color:"black",
        postiton:"sticky",
        top:0,
        zIndex:1000,
        transition:"transform 0.3s ease"


    },
    logo :{
        fontSize:"20px",
        fontWeight:"bold",
        cursor:"pointer"

    },
    search :{
        width:"40%",
        padding:"10px 8px",
        fontWeight:"bold",
        border:"1px solid black"
        


    },
    button: {
        marginRight:"4%",
        padding:"9px 16px",
        backgroundColor:"white",
        cursor:"pointer",
        border:"none",
        borderRadius:"5px",
        fontWeight:"bold",
        transition:"background 0.2s ease, trasnform 0.2s ease"


    },
    themeButton : {
       padding:"6px 10px",
       background:"white",
       color:"black",
       fontWeight:"bold",
       borderRadius:"5px",
       border:"none",
       cursor:"pointer",
       fontSize:"12px",
       transition:"background 0.2s ease, transform 0.2s ease"
    }


};


function Navbar({cartCount,onLogoClick,onCartClick,onSearch,isDarkMode,onToggleTheme}) {
    return(
        <div style={styles.navbar}>
            <div style={styles.logo} onClick={onLogoClick}>Shopping-site</div>

            <input type="text" placeholder="Search Products...."  onChange= {(e) => onSearch(e.target.value)}style={styles.search}/>

            <button style={styles.button} onClick={onCartClick}
              onMouseEnter={(e) => (e.currentTarget.style.transform = "scale(1.05)")}
              onMouseLeave={(e) => (e.currentTarget.style.transform = "scale(1)")}
              
            >  🛒Cart({cartCount})</button>

            <button style={styles.themeButton} onClick={onToggleTheme}
               onMouseEnter={(e) => (e.currentTarget.style.transform = "scale(1.05)")}
               onMouseLeave={(e) => (e.currentTarget.style.transform = "scale(1)")}
            >{isDarkMode ? "light" : "Dark"}</button>


        </div>
    );
    
}
export default Navbar;