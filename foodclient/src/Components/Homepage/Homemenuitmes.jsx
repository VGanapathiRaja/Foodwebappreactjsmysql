import React from "react";
import './Menus.css';
const Homemenuitem =({menuitemImg,menuitemTile,menuitemPara,menuitemRate})=>{
    return(
        <div className="menuitem">
            <div className="menuitemimg">
                <img src={menuitemImg} alt="" />
            </div>
            <div className="menuitemcontent">
                <h3>{menuitemTile}</h3>
                <p>{menuitemPara} </p>
                <div className="price">
                    <h3> {menuitemRate} </h3>
                    <div className="menuitemicon">
                        <i class='bxr  bx-cart'  ></i> 
                    </div>
                </div>
            </div>
        </div>
    )
};
export default Homemenuitem;