
import React, { useEffect } from "react";
import './../styles/App.css';
import {useState, useMemo} from "react"

const App = () => {
  const [arr,setArr]=useState([])
  const [loading,setLoading]=useState(false)
  const [input,setInput]=useState("")

  useEffect(()=>{
    setLoading(true)
    fetch(`https://jsonplaceholder.typicode.com/posts`)
      .then((res) => res.json())
      .then((data) => setArr(data));
      setLoading(false)
    // const fetchPosts = async()=>{
    //   try {
    //     setLoading(true)
    //     const response = await fetch(
    //       `https://jsonplaceholder.typicode.com/posts`
    //     );

    //     if (!response.ok) {
    //       throw new Error("Failed to fetch posts");
    //     }
    //     const data=await response.json()
    //     setArr(data)
    //   } catch (error) {
    //     console.log(error)

    //   }finally{
    //     setLoading(false)
    //   }
    // }

    // fetchPosts();
  },[input])

  const memoizedData = useMemo(()=>{
    return arr
  },[arr])
  return (
    <div>
      <input value={input} onChange={(e)=>setInput(e.target.value)}></input>
      {/* <button>click</button> */}
      {loading ? (<h1>loading...</h1>) : memoizedData.map((item, i) => {
        return (
          <div key={i}>
            <h3>{item.title}</h3>
            <p>{item.body}</p>
          </div>
        );
      })}
    </div>
  );
}

export default App
