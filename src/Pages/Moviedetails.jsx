
import React, { useEffect, useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { deleteMovieApi, movieDetailsApi } from '../service/apiService'
import { toast } from 'react-toastify'

function Moviedetails() {
  const navigate=useNavigate()
    const[movie,setMovie]=useState()
    const{id}=useParams()
    useEffect(()=>
    {
      movieDetails()
    },[])    
    const movieDetails=async()=>
    {
       const response=await movieDetailsApi(id)
       if(response.status==200)
       {
           setMovie(response.data)
       }
    }
    const deleteMovie=async()=>
    {
      if(confirm("Are you sure you want to delete this movie?"))
      {
          const response= await  deleteMovieApi(id)
          if(response.status==200)
          {
            toast.success("Movie deleted succesfully")
             navigate("/")
          }
         
      }
    }
  return (
    <div>  
      <div  className='row pt-3 align-items-center'>
        <div className='col-lg-6'>
             <img src={movie?.poster} style={{height:'400px',width:'400px',marginLeft:'100px'}}/>
        </div>
        <div className='col-lg-6'>
          <h1 className='text-center fs-1 fw-bold'>{movie?.title}</h1>
          <h3 className='lh-4'><b>Year:</b> {movie?.year}</h3>
          <h3 className='lh-4'><b>Description:</b> {movie?.description}</h3>
          
          <h3 className='lh-4'><b>Language:</b> {movie?.language}</h3>
          <h3 className='lh-4'><b>Genre: </b>{movie?.genre}</h3>
          <h3 className='lh-4'><b>Director:</b> {movie?.director}</h3>
          <h3 className='lh-4'><b>Rating:</b> {movie?.rating}</h3>
          <div className='d-flex justify-content-center align-items-center mt-2'>
           <Link to={`/edit-movie/${movie?.id}`}> <button className='btn btn-warning '>Edit Details</button></Link>
           <button className='btn btn-danger mx-5' onClick={deleteMovie}>Delete</button>

            </div>
        </div>
      </div>
    </div>
  )
}

export default Moviedetails