import { useState } from 'react';

export const Saludo = () => {
  const [nombre, setNombre] = useState('');
  const [mensaje, setMensaje] = useState('');

  return (
    <>
      <input
        placeholder="Escribe tu nombre"
        value={nombre}
        onChange={(e) => setNombre(e.target.value)}
      />
      <button onClick={() => setMensaje(`Hola, ${nombre}`)}>Saludar</button>
      <p>{mensaje}</p>
    </>
  );
};

