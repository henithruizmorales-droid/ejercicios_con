import React, { useState } from 'react';

function Contador() {
  const [pasos, setPasos] = useState(0);

  return (
    <div style={{ textAlign: 'center', padding: '20px' }}>
      <h2>Pasos hoy: {pasos}</h2>
      <button onClick={() => setPasos(pasos + 1)}>Caminar</button>
      <button onClick={() => setPasos(0)}>Reiniciar</button>
    </div>
  );
}

export default Contador;

/* El Contador (Estado Simple)
Este es el uso más puro de useState.

El estado inicial: Al ejecutar useState(0), React reserva un espacio en su memoria interna para un número y lo inicializa en 0.

La actualización: Cuando haces clic en el botón, llamas a setPasos(pasos + 1). Esto no cambia la variable pasos actual 
(que es una constante), sino que le dice a React: "Oye, para la próxima vez que dibujes este componente, el valor de pasos debe ser el actual + 1".

El Renderizado: React vuelve a ejecutar la función Contador. Esta vez, al llegar a la línea del hook, pasos ya no vale 0, sino 1.*/