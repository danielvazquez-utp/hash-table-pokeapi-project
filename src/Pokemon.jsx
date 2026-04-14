function Pokemon() {
  return (
    <div>
        <div>Pokemon</div>
        <h1>Id: 0</h1>
        <h1>Nombre: </h1>
        <button onClick={() => alert('You clicked the Pokemon button!')}>Adelante</button>
        <button onClick={() => alert('You clicked the Pokemon button!')}>Atras</button>
        <button onClick={() => alert('You clicked the Pokemon button!')}>Reinciar</button>
    </div>
  )
}

export default Pokemon