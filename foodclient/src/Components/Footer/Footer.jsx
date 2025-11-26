import React from 'react';
import './Footer.css';
function Footer() {
  return (
    <footer>
            <div className="importantlink">
                <h3>Contact US</h3>
                <ul>
                    <li><i class='bxr  bx-location'  ></i>   <a href="#">Chennai </a></li>
                    <li><i class='bxr  bx-phone'  ></i>    <a href="#">+91 123456 789 </a></li>
                    <li><i class='bxr  bx-envelope'  ></i>    <a href="#"> Feans@gmail.com </a></li>
                </ul>
            </div>
            
            <div className="importantlink">
                <h3>Feane Foods</h3>
                <p>Necessary, making this the first true generator on the Internet. It uses a dictionary of over 200 Latin words, combined with</p>
                <div className="socila">
                    <ul>
                        <li><a href="#"><i class='bxr  bx-send-alt'  ></i> </a></li>
                        <li><a href="#"><i class='bxr  bx-send-alt'  ></i> </a></li>
                        <li><a href="#"><i class='bxr  bx-send-alt'  ></i> </a></li>
                        <li><a href="#"><i class='bxr  bx-send-alt'  ></i> </a></li>
                    </ul>
                </div>
            </div>

            <div className="importantlink">
                <h3>Opening Hours</h3>
                <p>Everyday</p>
                <p>10.00 Am -10.00 Pm</p>
            </div>

    </footer>
  )
}

export default Footer
