import React, { useState, useEffect } from "react";

function Counter() {
  const [count, setCount] = useState(0);

  // This useEffect runs only once after the component mounts
  useEffect(() => {
    console.log("Component mounted! This runs only once.");
  }, []); // empty dependency array

  // This useEffect runs every time count changes
  useEffect(() => {
    console.log("Count changed:", count);
  }, [count]); // count is a dependency

  return (
    <div>
      <h1>Count: {count}</h1>
      <button onClick={() => setCount(count + 1)}>Increment</button>
    </div>
  );
}

export default Counter;
