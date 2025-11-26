import React from 'react'
import './Menus.css';
import Menuimg from '../../Assets/food.jpg'
import Menuimg1 from '../../Assets/menuitem1.png'
import Homemenuitem from './Homemenuitmes';
export default function Menus() {
  return (
    <section className='ourmenussec'>
        <div className="menutop">
            <div className="leftpart">
                <div className="img">
                    <img src={Menuimg} alt="menu img" />
                </div>
                <div className="menusoffer">
                    <h3>Tasty Thursdays</h3>
                    <p>20% Off</p>
                    <button className="btnonline">Order nOw <i class='bxr  bx-cart-minus'  ></i> </button>
                </div>
            </div>
            <div className="leftpart">
                <div className="img">
                    <img src={Menuimg} alt="menu img" />
                </div>
                <div className="menusoffer">
                    <h3>Tasty Thursdays</h3>
                    <p>20% Off</p>
                    <button className="btnonline">Order nOw <i class='bxr  bx-cart-minus'  ></i> </button>
                </div>
            </div>
        </div>
            <div className="menus">
                <div className="heading">
                    <h2>Our Menus</h2>
                </div>
                <div className="ourmenus">
                    <Homemenuitem 
                    menuitemImg={Menuimg1}
                    menuitemTile={"Delicious Pizza"}
                    menuitemPara={"Veniam debitis quaerat officiis quasi cupiditate quo, quisquam velit, magnam voluptatem repellendus sed eaque"}
                    menuitemRate={"$20"}
                    />

                    <Homemenuitem 
                    menuitemImg={Menuimg1}
                    menuitemTile={"Delicious Burger"}
                    menuitemPara={"Veniam debitis quaerat officiis quasi cupiditate quo, quisquam velit, magnam voluptatem repellendus sed eaque"}
                    menuitemRate={"$15"}
                    />

                     <Homemenuitem 
                    menuitemImg={Menuimg1}
                    menuitemTile={"Delicious Burger"}
                    menuitemPara={"Veniam debitis quaerat officiis quasi cupiditate quo, quisquam velit, magnam voluptatem repellendus sed eaque"}
                    menuitemRate={"$15"}
                    />

                    {/* <div className="menuitem">
                        <div className="menuitemimg">
                            <img src={Menuimg1} alt="" />
                        </div>
                        <div className="menuitemcontent">
                            <h3>Delicious Pizza</h3>
                            <p>Veniam debitis quaerat officiis quasi cupiditate quo, quisquam velit, magnam voluptatem repellendus sed eaque</p>
                            <div className="price">
                                <h3>$20</h3>
                                <div className="menuitemicon">
                                    <i class='bxr  bx-cart'  ></i> 
                                </div>
                            </div>
                        </div>
                    </div>
                     <div className="menuitem">
                        <div className="menuitemimg">
                            <img src={Menuimg1} alt="" />
                        </div>
                        <div className="menuitemcontent">
                            <h3>Delicious Pizza</h3>
                            <p>Veniam debitis quaerat officiis quasi cupiditate quo, quisquam velit, magnam voluptatem repellendus sed eaque</p>
                            <div className="price">
                                <h3>$20</h3>
                                <div className="menuitemicon">
                                    <i class='bxr  bx-cart'  ></i> 
                                </div>
                            </div>
                        
                        </div>
                    </div>
                     <div className="menuitem">
                        <div className="menuitemimg">
                            <img src={Menuimg1} alt="" />
                        </div>
                        <div className="menuitemcontent">
                            <h3>Delicious Pizza</h3>
                            <p>Veniam debitis quaerat officiis quasi cupiditate quo, quisquam velit, magnam voluptatem repellendus sed eaque</p>
                            <div className="price">
                                <h3>$20</h3>
                                <div className="menuitemicon">
                                    <i class='bxr  bx-cart'  ></i> 
                                </div>
                            </div>
                        
                        </div>
                    </div> */}
                </div>
            </div>
    </section>
  )
}
