function Nosotros() {
  const miembros = [
    { nombre: "Juan Pérez", cargo: "Director" },
    { nombre: "Ana Gómez", cargo: "Subdirectora" },
    { nombre: "Luis Torres", cargo: "Secretario" }
  ];
  // Listado JSON con 3 miembros de junta directiva
  // estructura: [{nombre:"Juan Pérez", cargo: "Director"}]

  return (
    <>
      <h1>Sobre Nosotros</h1>
      <p>Bienvenidos a nuestra organización,
        Aquí la pasión es nuestra motivación.
        Con esfuerzo y dedicación,
        formamos un gran equipo en acción.</p>
      <ul>
        {miembros.map((miembro, idx) => (
          <li key={idx}>
            {miembro.nombre} - {miembro.cargo}
            juntos avanzamos, nunca nos rezago.
          </li>
        ))}
      </ul>
// Texto de bienvenida

    // buccle listando miembros de junta directiva

    </>
  )
}

export default Nosotros