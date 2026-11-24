
import React, { useEffect, useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { addWatchListApi, deleteMovieApi, getWatchListApi, movieDetailsApi } from '../service/apiService'
import { toast } from 'react-toastify'
import { FaBookmark } from 'react-icons/fa'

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
    const addToWatchList=async()=>
    {
      const status=await getWatchListApi()
      const watchListArray=status.data
      const existingItem=watchListArray.find(item=>item?.title==movie?.title)
      if(existingItem)
      {
        toast.warning("The movie already exists in your Watchlist!!")
      }
     else
     {
        const response=await addWatchListApi(movie)
      if(response.status==201)
       {
        toast.success("Movie added to watchlist")
       }
     }
  
    }
  return ( 
    <div >  
      <div  className='row pt-3 align-items-center'>
        <div className='col-lg-6'>
             <img src={movie?.poster} style={{height:'600px',width:'600px',marginLeft:'100px'}}/>
        </div>
        <div className='col-lg-6 vh-100'>
          <h1 className='text-center fs-1 fw-bold'>{movie?.title}</h1>
          <h3 className='my-4'><b>Year:</b> {movie?.year}</h3>
          <h3 className='my-4'><b>Description:</b> {movie?.description}</h3>
          
          <h3 className='my-4'><b>Language:</b> {movie?.language}</h3>
          <h3 className='my-4'><b>Genre: </b>{movie?.genre}</h3>
          <h3 className='my-4'><b>Director:</b> {movie?.director}</h3>
          <h3 className='my-4'><b>Rating:</b> {movie?.rating}</h3>
          <div className='d-flex justify-content-center align-items-center pt-6'>
           <Link to={`/edit-movie/${movie?.id}`}> <button className='btn btn-warning '>Edit Details</button></Link>
           <button className='btn btn-danger mx-5' onClick={deleteMovie}>Delete</button>
            <button onClick={addToWatchList} className='btn btn-success mx-2'>
            <FaBookmark className='me-2'/>
              Add to Watchlist
              </button>

            </div>
        </div>
      </div>
    </div>
  )
}

export default Moviedetails  