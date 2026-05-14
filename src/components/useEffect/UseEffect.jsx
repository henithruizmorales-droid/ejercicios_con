import React, { useState, useEffect } from 'react';

function Cronometro() {
  const [segundos, setSegundos] = useState(0);

  useEffect(() => {
    // 1. Definimos el efecto: Crear un intervalo
    const intervalo = setInterval(() => {
      setSegundos(s => s + 1);
    }, 1000);

    // 2. Función de limpieza (cleanup):
    // Se ejecuta cuando el componente se desmonta
    return () => clearInterval(intervalo);
  }, []); // [] vacío significa: "Solo ejecuta esto al montar el componente"

  return <h1>Tiempo transcurrido: {segundos}s</h1>;
}