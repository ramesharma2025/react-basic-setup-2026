import { useState } from "react";

function Counter() {
  const [count, setCount] = useState(0);

  const handleIncre = (e) => {
    setCount(count + 1);
  };

  const handleDecre = (e) => {
    setCount(count - 1);
  };

  const handleReset = (e) => {
    setCount(0);
  };

  return (
    <div>
      <button onClick={handleIncre}>Increment</button>
      <button onClick={handleDecre}>Decrement</button>
      <button onClick={handleReset}>Reset</button>

      <p>Count: {count}</p>
    </div>
  );
}

export default Counter;
