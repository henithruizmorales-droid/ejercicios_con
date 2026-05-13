import React, { useState } from "react";

const CounterWithLimits = () => {
  const [count, setCount] = useState(0);

  const incrementar = () => {
    if (count < 10) setCount(count + 1);
  };

  const decrementar = () => {
    if (count > 0) setCount(count - 1);
  };

  return (
    <div style={{ padding: "20px", border: "1px solid #ccc", borderRadius: "8px" }}>
      <h3>1. Contador con Límites (0-10)</h3>
      <p>Valor actual: <strong>{count}</strong></p>
      <button onClick={decrementar} disabled={count === 0}>- Restar</button>
      <button onClick={incrementar} disabled={count === 10} style={{ marginLeft: "10px" }}>+ Sumar</button>
    </div>
  );

const StateExercises = () => {
  // --- EJERCICIO 1: CONTADOR BÁSICO (Estado Numérico) ---
  const [count, setCount] = useState(0);

  // --- EJERCICIO 2: INTERRUPTOR DE LUZ (Estado Booleano) ---
  const [isOn, setIsOn] = useState(false);

  // --- EJERCICIO 3: LISTA DE COMPRAS (Estado de Arreglo) ---
  const [items, setItems] = useState([]);
  const [inputValue, setInputValue] = useState("");

  const addItem = () => {
    if (inputValue.trim() !== "") {
      setItems([...items, inputValue]);
      setInputValue("");
    }

    const cardStyle = {
    border: '1px solid #ddd',
    padding: '20px',
    margin: '10px 0',
    borderRadius: '8px',
    backgroundColor: '#f9f9f9'
  };

  return (
    <div style={{ fontFamily: 'sans-serif', maxWidth: '500px', margin: 'auto' }}>
      <h1>Práctica de useState</h1>

      {/* Render Ejercicio 1 */}
      <div style={cardStyle}>
        <h3>1. Contador</h3>
        <p>Valor: {count}</p>
        <button onClick={() => setCount(count + 1)}>Sumar</button>
        <button onClick={() => setCount(count - 1)}>Restar</button>
      </div>

      {/* Render Ejercicio 2 */}
      <div style={{ ...cardStyle, backgroundColor: isOn ? '#fff7ed' : '#f1f5f9' }}>
        <h3>2. Interruptor</h3>
        <p>La luz está: <strong>{isOn ? "ENCENDIDA 💡" : "APAGADA 🌑"}</strong></p>
        <button onClick={() => setIsOn(!isOn)}>Alternar</button>
      </div>

      {/* Render Ejercicio 3 */}
      <div style={cardStyle}>
        <h3>3. Lista de Tareas</h3>
        <input 
          value={inputValue} 
          onChange={(e) => setInputValue(e.target.value)} 
          placeholder="Nueva tarea..."
        />
        <button onClick={addItem}>Añadir</button>
        <ul>
          {items.map((item, index) => <li key={index}>{item}</li>)}
        </ul>
      </div>
    </div>
  );
}
}



export default StateExercises;

export default CounterWithLimits;
 