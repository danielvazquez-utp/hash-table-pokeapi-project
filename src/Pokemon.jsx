import { useEffect, useState } from "react";
import { HashTable } from "./HashTable";

function Pokemon() {

  // Definición de estilos para la imagen del pokemon
  const imgStyle = {
    width: "200px",
    margin: "20px 0 20px 0"
  }

  // Objetos de estado
  // Estan asociados a elementos que se van a renderizar 
  const [idpokemon, setIdpokemon] = useState(1);
  const [pokedata, setPokedata] = useState({});
  const [table, setTable] = useState(new HashTable(5));

  // Función para incrememtar el id del pokemon
  const handleAddIdPokemon = async () => {
    setIdpokemon(idpokemon + 1);
    await fetchPokemonData(idpokemon);
    
  }

  // Función para decrementar el id del pokemon
  const handleSubtractIdPokemon = async () => {
    if (idpokemon > 1) {
      setIdpokemon(idpokemon - 1);
      await fetchPokemonData(idpokemon);
    }
  }

  // Función para reiniciar el id del pokemon
  const handleResetIdPokemon = async () => {
    setIdpokemon(1);
    await fetchPokemonData(idpokemon);
  }

  // Función que recupera los datos de un pokemon a partir de su id usando la API de pokeapi.co
  const fetchPokemonData = async (pokemonId) => {
    try {
      const response = await fetch(`https://pokeapi.co/api/v2/pokemon/${pokemonId}`);
      const data = await response.json();
      setPokedata(data);
      table.insert(data.id, { name: data.name, abilities: data.abilities, sprites: data.sprites });
      console.log(table);
    }
    catch (error) {
      console.error("Error fetching Pokemon data:", error);
    }
  }

  // useEffect para cargar los datos del pokemon al renderizar el componente Pokemon por primera vez

  useEffect( () => {
    // invocar función para cargar los datos del pokemon
    fetchPokemonData(idpokemon);
  }, [])
  
  
  return (
    <div>
        <div>Pokemon</div>
        <h1>({ pokedata ? pokedata.id : null }) { pokedata ? pokedata.name : "Cargando..." }</h1>

        <div>
          {
            pokedata && pokedata.abilities ? (
              <>
                {pokedata.abilities.map((ability, index) => (
                  <span className="btn btn-success btn-sm btn-disabled m-1" key={index}>{ability.ability.name} </span>
                ))
                }
              </>
            ) : null
          }
        </div>

        <div>
          
          {
            pokedata && pokedata.sprites ? (
              <>
              <img style={imgStyle} src={ pokedata.sprites.front_default ? pokedata.sprites.front_default : null } alt="Pokemon" />
              <img style={imgStyle} src={ pokedata.sprites.back_default ? pokedata.sprites.back_default : null } alt="Pokemon" />
              </>
            ) : (<p>Cargando imagen...</p>)
          }
          
        </div>
        
        <button className="btn btn-warning btn-lg m-1" onClick={() => handleSubtractIdPokemon()  }>
          <i className="fas fa-arrow-left"></i>
          Atras
        </button>
        <button className="btn btn-primary btn-lg m-1" onClick={() => handleAddIdPokemon() }>
          <i className="fas fa-arrow-right"></i>
          Adelante
        </button>
        <button className="btn btn-danger btn-lg m-1" onClick={() => handleResetIdPokemon() }>
          <i className="fas fa-redo"></i>
          Reinciar
        </button>

        <div className="mt-3">
          <h2>Hash Table, Carga: {table.load_ptc.toFixed(2)*100}% </h2>
          {
            table.table.map((bucket, index) => (
              <span key={index} className="bg-primary">
                <strong>Bucket {index}:</strong>
                {bucket.map((entry, entryIndex) => (
                  <span key={entryIndex} className="bg-secondary m-1 p-1 d-block">
                    ({entry.key}) {entry.value.name}
                  </span>
                ))}
              </span>
            ))
          }
        </div>
    </div>
  )
}

export default Pokemon