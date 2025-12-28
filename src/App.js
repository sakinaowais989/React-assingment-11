import { useState } from "react";
import Child from "./components/Child";

function App() {
  const [message, setMessage] = useState("Hello from Parent");

  return (
    <div>
      <h2>Parent Component</h2>
      <p>{message}</p>

      {/* Passing message and setMessage function to child */}
      <Child message={message} setMessage={setMessage} />
    </div>
  );
}

export default App;

