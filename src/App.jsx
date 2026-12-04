import React from 'react'
import { useState } from 'react'
import "./App.css"
const App = () => {
  const [search,setSearch] =useState("");
  const [result,setResult]=useState(null);
  const [error,seterror]=useState("");
  const [loading,setloading]=useState(false);

async function searchMovie(e){
      e.preventDefault();
      let apikey="60c027a6"
      let url=`https://www.omdbapi.com/?apikey=${apikey}&s=${encodeURIComponent(search)}`;
      try{
        setloading(true);
        const res= await fetch (url);
        if(!res.ok){
          throw new Error("Movie not found");
        }
        const data =await res.json();
        setResult(data);
      }
      catch(err){
        seterror(err.message);
        
      }
      finally{
        setloading(false);
      }
    }
  return (
  <>
    
    <div className='container'>
      <h1>Movie Search App</h1>
      <form onSubmit={searchMovie}>
        <input type="search" value={search} onChange={(e)=>setSearch(e.target.value)}></input>
        <button>Search</button>
      </form>
      {error && <span>error</span>}
      {loading && <span>Loadinggg....</span>}

      <div className='movie-List'>{result && (result.Search.map((val)=>(
        <div className='movie'>
          <img src={val.Poster} alt="image" />
          <h2>{val.Title}</h2>
        </div>
      )))}</div>
    </div>
    </>
  )
}

export default App