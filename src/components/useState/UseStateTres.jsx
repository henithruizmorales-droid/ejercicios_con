import React, { useState } from 'react';

function ListaTareas() {
  const [tarea, setTarea] = useState("");
  const [lista, setLista] = useState([]);

  const agregarTarea = () => {
    if (tarea.trim() !== "") {
      setLista([...lista, tarea]);
      setTarea(""); 
    }
  };

  return (
    <div>
      <h3>Mis Tareas</h3>
      <input 
        value={tarea} 
        onChange={(e) => setTarea(e.target.value)} 
        placeholder="Nueva tarea..."
      />
      <button onClick={agregarTarea}>Agregar</button>
      
      <ul>
        {lista.map((item, index) => (
          <li key={index}>{item}</li>
        ))}
      </ul>
    </div>
  );
}

export default ListaTareas;