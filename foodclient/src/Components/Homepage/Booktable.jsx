import React, { useState } from "react";
import "./Book.css";
import axios from 'axios';
const Booktable =()=>{   
    const [table,setTable] =useState({username:"",usermobile:"",useremail:"",usercount:"",userbookday:""});
    const [err,setErr] = useState("");
    const handleChange =(e)=>{
        setTable({...table,[e.target.name]:e.target.value});
        setErr("")
    };
   
    const handleSubmit =async(e)=>{
        e.preventDefault();
        if(!table.username || !table.usermobile || !table.useremail || !table.usercount || !table.userbookday){
            setErr("Please Fill the data")
        }
        try{
            await axios.post("http://localhost:4000/booktable",table);
            console.log("data passed backend");
            alert("Data sended successfully");
        }
        catch(err){
            if (err){
                alert("Data not sending backend");
            }
        }
        console.log(table);
        console.log("Data Sended successfully");
        setTable({username:"",usermobile:"",useremail:"",usercount:"",userbookday:""})
    }

    return(
        <section className="hoombook">
            <div className="bookleft">
                <form onSubmit={handleSubmit}>
                    <h2>Book TAble Now!...</h2>
                    <div className="inputes">
                        <label htmlFor="username">Customer Name</label>
                        <div>
                            <input 
                        type="text" 
                        name="username"
                        value={table.username}
                        onChange={handleChange}
                        placeholder="Enter your Name" />
                        </div>
                        {err && <p>{err}</p>}
                    </div>
                    <div className="inputes">
                        <label htmlFor="username">Customer Mobile nUmber</label>
                        <div>
                            <input 
                        type="tel" 
                        name="usermobile"
                        value={table.usermobile}
                        onChange={handleChange}
                        placeholder="Enter your Mobile Number" />
                        </div>
                         {err && <p>{err}</p>}
                    </div>
                    <div className="inputes">
                        <label htmlFor="username">Customer email</label>
                        <div>
                            <input 
                        type="emai" 
                        name="useremail"
                        value={table.useremail}
                        onChange={handleChange}
                        placeholder="Enter your email" />
                        </div>
                         {err && <p>{err}</p>}
                    </div>
                    <div className="inputes">
                        <label htmlFor="username">Customer Count</label>
                        <div>
                            <input 
                        type="number" 
                        name="usercount"
                        value={table.usercount}
                        onChange={handleChange}
                        placeholder="Enter your number of count" />
                        </div>
                         {err && <p>{err}</p>}
                    </div>
                    <div className="inputes">
                        <label htmlFor="username">Customer Book day</label>
                        <div>
                            <input 
                        type="date" 
                        value={table.userbookday}
                        onChange={handleChange}
                        name="userbookday" />
                        </div>
                         {err && <p>{err}</p>}
                    </div>
                    <div className="formbtn">
                        <button type="submit">Book Table</button>
                    </div>
                </form>
            </div>
            <div className="bookright">
                <div style={{width: "100%"}}><iframe width="100%" height="400" frameborder="0" scrolling="no" marginheight="0" marginwidth="0" src="https://maps.google.com/maps?width=100%25&amp;height=600&amp;hl=en&amp;q=chennai+(foodapp)&amp;t=&amp;z=14&amp;ie=UTF8&amp;iwloc=B&amp;output=embed"><a href="https://www.mapsdirections.info/it/calcola-la-popolazione-su-una-mappa/">popolazione comuni Italia mappa interattiva</a></iframe></div>
            </div>
        </section>
    )
};
export default Booktable;