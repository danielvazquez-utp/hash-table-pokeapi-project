import { useState, useEffect } from "react";
import { HashTable } from "./HashTable";

function Pokemon() {

  // Objetos de estado
  const [pokemonId, setPokemonId] = useState(0);
  const [pokedata, setPokedata] = useState({});
  const [table, setTable] = useState(new HashTable(5));

  // Definiendo estilos para <img>
  const imgStyles = {
    width: '200px',
    marginBottom: '20px',
    marginTop: '20px',
  };

  // Función para disminuir el pokemonId
  const handleLessPokemonId = async () => {
    if (pokemonId > 0) {
      setPokemonId(pokemonId - 1);
      const data = await fetchPokemonData(pokemonId - 1);
      setPokedata(data);
      console.log(data);
    }
  };

  // Función para aumentar el pokemonId
  const handleMorePokemonId = async () => {
    setPokemonId(pokemonId + 1);
    const data = await fetchPokemonData(pokemonId + 1);
    setPokedata(data);
    table.insert(data.id, {name: data.name, abilities: data.abilities});
    console.log(data);
    console.log(table.table);
  };

  // Función para reiniciar el pokemonId
  const handleResetPokemonId = async () => {
    setPokemonId(0);
    const data = await fetchPokemonData(0);
    setPokedata(data);
    console.log(data);
  };

  // Función para recuperar los datos de un pokemon a través de pokeapi.co
  const fetchPokemonData = async (id) => {
    try {
      const response = await fetch(`https://pokeapi.co/api/v2/pokemon/${id}`);
      const data = await response.json();
      return data;
    } catch (error) {
      console.error('Error fetching Pokemon data:', error);
    }
  };
  

  return (
    <div className="mt-5">
        <div className="mt-2 mb-5">Pokemon API, Hash Table</div>
        <h1>({pokemonId}) {pokedata ? pokedata.name : 'Cargando...'}</h1>
        <div className="text-left">
          {pokedata && pokedata.abilities ? (
            <>
              
                {pokedata.abilities.map((ability, index) => (
                  <>
                  <span className="btn btn-sm btn-warning btn-disabled m-1" key={index}>{ability.ability.name}</span>
                  </>
                ))}
            </>
          ) : (null)}
        </div>
        <div>
          {pokedata && pokedata.sprites && pokedata.sprites.front_default ? (
            <img src={pokedata.sprites.front_default} alt={pokedata.name} title={pokedata.name} style={imgStyles} />
          ) : (
            <img src="src/assets/pokeball.png" style={imgStyles} />
          )}
          {pokedata && pokedata.sprites && pokedata.sprites.back_default ? (
            <img src={pokedata.sprites.back_default} alt={pokedata.name} title={pokedata.name} style={imgStyles} />
          ) : (null)}
        </div>
        
        <button className="btn btn-primary btn-lg m-1" onClick={() => handleLessPokemonId()} >
          <i className="fas fa-arrow-left"></i>
          Atras
        </button>
        <button className="btn btn-primary btn-lg m-1" onClick={() => handleMorePokemonId()} >
          <i className="fas fa-arrow-right"></i>
          Adelante
        </button>
        <button className="btn btn-danger btn-lg m-1" onClick={() => handleResetPokemonId()} >
          <i className="fas fa-redo"></i>
          Reinciar
        </button>
    </div>
  )
}

export default Pokemon