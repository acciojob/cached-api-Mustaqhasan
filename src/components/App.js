
import React from "react";
import './../styles/App.css';
import {useState, useMemo} from "react"

const App = () => {
  const [arr,setArr]=useState([])
  const data = useMemo(()=>{
    fetch(`https://jsonplaceholder.typicode.com/posts`).then((res)=>res.json()).then((data)=>setArr(data))
  },[])
  return (
    <div>
  {
    arr.map((item,i)=>{
      return (
        <div key={i}>
          <p>{item.title}</p>
            <p>{item.body}</p>
        </div>
      )
    })
  }
    </div>
  )
}

export default App
