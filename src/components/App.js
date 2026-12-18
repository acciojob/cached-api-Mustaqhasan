import React, { useEffect, useRef } from "react";
import "./../styles/App.css";
import { useState, useMemo } from "react";

const App = () => {
  const [arr, setArr] = useState([]);
  const [loading, setLoading] = useState(false);
  const [input, setInput] = useState("");

  const cache = useRef(null);

  useEffect(() => {
     if (cache.current !== null) {
       console.log("Data from cache");
       setArr(cache.current);
       return;
     }

     setLoading(true);

     fetch("https://jsonplaceholder.typicode.com/posts")
       .then((response) => {
         if (!response.ok) {
           throw new Error("Failed to fetch posts");
         }
         return response.json();
       })
       .then((data) => {
         cache.current = data;
         setArr(data);
       })
       .catch((error) => {
         console.log(error);
       })
       .finally(() => {
         setLoading(false);
       });
  }, [input]);

  const memoizedData = useMemo(() => {
    return arr;
  }, [arr]);
  return (
    <div>
      <input value={input} onChange={(e) => setInput(e.target.value)}></input>
      {/* <button>click</button> */}
      {loading ? (
        <h1>loading...</h1>
      ) : (
        memoizedData.map((item, i) => (
          <div key={i}>
            <h3>{item.title}</h3>
            <p>{item.body}</p>
          </div>
        ))
      )}
    </div>
  );
};

export default App;
