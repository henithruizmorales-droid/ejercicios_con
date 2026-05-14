import React, { useState } from 'react';

function FormularioPerfil() {
  const [usuario, setUsuario] = useState({ nombre: '', email: '' });

  const manejarCambio = (e) => {
    setUsuario({
      ...usuario,
      [e.target.name]: e.target.value
    });
  };

  return (
    <div style={{ border: '1px solid #ccc', padding: '15px' }}>
      <h3>Perfil de Usuario</h3>
      <input 
        name="nombre" 
        placeholder="Nombre" 
        onChange={manejarCambio} 
      />
      <input 
        name="email" 
        placeholder="Email" 
        onChange={manejarCambio} 
      />
      <p>Vista previa: {usuario.nombre} ({usuario.email})</p>
    </div>
  );
}

export default FormularioPerfil;