
import React, { useEffect, useState } from 'react'
import Card from 'react-bootstrap/Card';
import { displayHomeApi } from '../service/apiService';
import { Link } from 'react-router-dom';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faPlus } from '@fortawesome/free-solid-svg-icons';
import { FaBackward, FaForward } from 'react-icons/fa';

function Home() {

  const[movies,setMovies]=useState([])
  const[dummyMovies,setDummyMovies]=useState([])
  const [hover,setHover]=useState(null)
  const[searchKey,setSearchKey]=useState("")
  const [genre,setGenre]=useState("All Genres")

  const[currentPage,setCurrentPage]=useState(1)
  const moviesPerPage=9
  const totalPages=Math.ceil(movies.length/moviesPerPage)
  const currentPageLastIndex=currentPage * moviesPerPage
  const currentPageFirstIndex=currentPageLastIndex-moviesPerPage
  const visibleMovies=movies.slice(currentPageFirstIndex,currentPageLastIndex)

  useEffect(()=>
  {
    displayDetails()
  },[])

  // Search functionality
  useEffect(()=>
  {
    setMovies(dummyMovies.filter(item=>item?.title.toLowerCase().includes(searchKey.toLowerCase())))
    setCurrentPage(1)
  },[searchKey,dummyMovies])

  // Filter by Genre
  useEffect(()=>
  {
    if(genre==="All Genres")
    {
      setMovies(dummyMovies)
    }
    else if(genre==="Others")
    {
      setMovies(dummyMovies.filter(item=>
        !["Action","Comedy","Thriller","Drama"].some(g=>
          item.genre.toLowerCase().includes(g.toLowerCase())
        )
      ))
    }
    else
    {
      setMovies(dummyMovies.filter(item=>
        item.genre.toLowerCase().includes(genre.toLowerCase())
      ))
    }

    setCurrentPage(1)

  },[genre,dummyMovies])

  const displayDetails=async()=>
  {
    const response=await displayHomeApi()
    if(response.status==200)
    {
      console.log(response.data)
      setMovies(response.data)
      setDummyMovies(response.data)
    }
  }

  return (     
    <div>

      {/* Hero section */}
      <div
        style={{
          height:'100vh',
          background:'url(/landing.jpeg)',
          backgroundSize:'cover',
          backgroundPosition:'center',
          backgroundAttachment:'fixed'
        }}
        className='d-flex justify-content-center align-items-center'
      >
        <div
          style={{backgroundColor:"rgba(0,0,0,0.6)"}}
          className='text-center rounded p-5 w-75 text-light'
        >
          <h1 className='fs-1 fw-bold'>
            Welcome to CINESPHERE
          </h1>
           <h3 className='my-4'>
           The Movie Management App
          </h3>

          <h3 className='my-4'>
            Your ultimate destination for movies
          </h3>

          <a href="#explore" className='btn btn-danger mt-3 px-4'>
            Explore Movies
          </a>
        </div>
      </div>

      <marquee className='bg-dark text-white py-3 fw-bold'>
        🎬 DISCOVER • WATCH • EXPLORE • REPEAT • WELCOME TO CINESPHERE 🎬
      </marquee>

      {/* Explore Movies section */}
      <div className='container-fluid my-5 py-4' id="explore"
        style={{backgroundColor:'#F5F5F5'}}>

        <div className='container'>

          <h1 className='text-danger text-center fw-bold my-4'>
            <p>Explore the World of Movies</p>
          </h1>

          <div className='d-flex justify-content-center align-items-center flex-row'>

            {/* Filter by Genre */}
            <select
              className='form-select w-25 mt-3 me-3'
              value={genre}
              onChange={(e)=>setGenre(e.target.value)}
            >
              <option>All Genres</option>
              <option>Action</option>
              <option>Comedy</option>
              <option>Thriller</option>
              <option>Romantic Drama</option>
              <option>Others</option>
            </select>

            {/* Search */}
            <input
              type='text'
              onChange={(e)=>setSearchKey(e.target.value)}
              className='me-5 form-control w-25 mt-3 pt-2'
              placeholder='Search your favourite movie'
            />

            <Link to={'/add-movie'}>
              <button className='btn btn-success mt-3 ms-5'>
                <FontAwesomeIcon icon={faPlus}/> Add Movie
              </button>
            </Link>

          </div>

          {/* Movie cards */}
          <div className='row pt-4'>
            {
              visibleMovies?.map((movie)=>(
                <div key={movie?.id} className='col-lg-4'>

                  <Card
                    className='shadow p-2 w-75 my-2'
                    style={{
                      transition: '0.5s ease',
                      transform: hover === movie.id ? 'scale(1.05)' : 'scale(1)',
                      boxShadow: hover === movie.id
                        ? '0px 8px 20px rgba(0,0,0,0.3)'
                        : 'none',
                      cursor: 'pointer'
                    }}
                    onMouseEnter={() => setHover(movie.id)}
                    onMouseLeave={() => setHover(null)}
                  >

                    <Card.Img variant="top" src={movie?.poster}
                      style={{height:'250px'}} className='w-100'/>

                    <Card.Body className='text-center'>
                      <Card.Title><b>{movie?.title}</b></Card.Title>
                      <Card.Text>Year: {movie?.year}</Card.Text>
                      <Link to={`/movie-details/${movie?.id}`}>
                        <button className='btn btn-info'>View Details</button>
                      </Link>
                    </Card.Body>

                  </Card>
                </div>
              ))
            }
          </div>

          {/* Pagination */}
          <div className='d-flex justify-content-center align-items-center my-4'>

            <button disabled={currentPage==1}
              onClick={()=>setCurrentPage(currentPage-1)}
              className='btn fs-3'>
              <FaBackward/>
            </button>

            {currentPage} of {totalPages}

            <button disabled={currentPage==totalPages}
              onClick={()=>setCurrentPage(currentPage+1)}
              className='btn fs-3'>
              <FaForward/>
            </button>

          </div>

        </div>
      </div>

    </div>
  )
}

export default Home
