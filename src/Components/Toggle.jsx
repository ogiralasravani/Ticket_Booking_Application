import React, {useState} from "react"

function Toggle() {
  const [count, setCount] = useState(0)

  return (
    <>
    <button onClick={()=>setCount(count+1)}>Increment</button>
    <p>{count}</p>
      
    </>
  )
  
}

export default Toggle
