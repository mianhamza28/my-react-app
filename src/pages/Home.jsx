import { useState } from "react";

export default function Home() {
  const [count, setCount] = useState(0);
  const appName = import.meta.env.VITE_APP_NAME || "My React App";

  return (
    <div>
      <h1>{appName}</h1>
      <p>Azure Static Web Apps par deploy ho gayi! 🚀</p>
      <button onClick={() => setCount(count + 1)}>Clicked {count} times</button>
    </div>
  );
}
