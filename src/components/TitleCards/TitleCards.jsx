import React,{useEffect, useRef, useState} from 'react'
import './TitleCards.css'
import cards_data from '../../assets/cards/Cards_data' 
import { Link } from 'react-router-dom'



const TitleCards = ({title, category}) => {

  const[apiData, setApiData] = useState([])

  const cardsRef = useRef()

  const options = {
  method: 'GET',
  headers: {
    accept: 'application/json',
    Authorization: 'Bearer eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiIwYTJjNjBkZmQ4YzlmMDEzMWQzNmU0NTQ5YzRlYWE5NCIsIm5iZiI6MTc1NTI1MDk4OS4wMzQsInN1YiI6IjY4OWYwMTJkMTBlZmM3OTg4ZDhlYzUwYyIsInNjb3BlcyI6WyJhcGlfcmVhZCJdLCJ2ZXJzaW9uIjoxfQ.lsTlhPZwWKarQDdQGodTDQxG0ak9dWrswENaeMZovGM'
  }
};


  useEffect(() => {

    fetch(`https://api.themoviedb.org/3/movie/${category?category:"now_playing"}?language=en-US&page=1`, options)
  .then(res => res.json())
  .then(res => setApiData(res.results))
  
  cardsRef.current.addEventListener('wheel', handleWheel)
}, [])

const handleWheel = (event) => {
  event.preventDefault();
  cardsRef.current.scrollLeft += event.deltaY;
}


  return (
    <div className='title-cards'>
      <h2>{title?title:"Popular on Netflix"}</h2>
      <div className="card-list" ref={cardsRef}>
        {apiData.map((card, index)=>{
          return <Link to={`/player/${card.id}`} className="card" key={index}>
            <img src={`https://image.tmdb.org/t/p/w500`+card.backdrop_path  } alt="" />
            <p>{card.original_title}</p>
          </Link>
        })}
      </div>

    </div>
  )
}

export default TitleCards
