import React from "react";
import './Header.css'
import { Link } from "react-router-dom";
class Header extends React.Component{
    
    render(){
        return( 
            <header>    
                <div className="logo">
                    <h1>Feans Food</h1>
                    <div className="menutoogle">
                        <i class='bxr  bx-menu'  ></i> 
                    </div>
                </div>  
                <div className="menus">
                    <ul>
                        <li><Link to="/">Home</Link></li>
                        <li><Link to="/menu">Menus</Link></li>
                        <li><Link to="/about">About</Link></li>
                        <li><Link to="/book">Book Table</Link></li>
                        <li><Link to="/contact">Contact us</Link></li>
                    </ul>
                </div>
                <div className="logoicon">
                    <ul>
                        <li><Link to="#"><i class='bxr  bx-user'  ></i> </Link></li>
                        <li><Link to="#"><i class='bxr  bx-cart-minus'  ></i>  </Link></li>
                        <li><Link to="#"><i class='bxr  bx-search-plus'  ></i> </Link></li>
                        <li className="btnonline"><Link to="#">Onli book</Link></li>
                    </ul>
                </div>
            </header>
        )
    }
};
export default Header;