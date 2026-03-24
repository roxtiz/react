import { useState } from "react";

export default function App() {
  const [numero, setNumero] = useState(0);

  return (
    <div>
      <h1>{numero}</h1>
      <button onClick={() => setNumero(numero + 1)}>+1</button>
      <button onClick={() => setNumero(numero - 1)}>-1</button>
    </div>
  );
}
