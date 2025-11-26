import React from 'react'
import { useState } from 'react'
export default function Book() {
    const [dark,setDark] =useState(false)
  return (
    <div style={{
        padding:"75px 60px",
        backgroundColor: dark ? "blue":"yellow",
        color: dark ? "white" :"black"
    }}>
        booktable
        <button onClick={()=>setDark(!dark)}>change Theme</button>
    </div>
  )
}
