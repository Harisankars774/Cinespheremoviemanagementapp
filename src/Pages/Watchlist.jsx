
import React, { useEffect, useState } from 'react'
import Card from 'react-bootstrap/Card'
import { Link } from 'react-router-dom'
import { deleteWatchListApi, getWatchListApi } from '../service/apiService'
import { toast } from 'react-toastify'

function Watchlist() {
   const[watchList,setWatchList]=useState([])
   const[hover,setHover]=useState(null)

   useEffect(()=>
  {
      getWatchList()
  },[])

   const getWatchList=async()=>
   {
        const response= await getWatchListApi()
        if(response.status==200)
        {
           setWatchList(response.data)
        }
   }

   const removeFromWatchList=async(id)=>
   {
      if(confirm("Are you sure you want to remove this movie from watchlist?"))
    {
          const response=  await deleteWatchListApi(id)
          if(response.status==200)
          {
            toast.success("Movie Removed!!")
          }
          getWatchList()
    }
   }

  return (
    <div>
      <div className='container my-5'>
          <h1 className='text-center text-danger'>MY WATCHLIST</h1>

          {
            watchList.length==0 ?
            <h3 className='text-center text-danger mt-5'>YOUR WATCHLIST IS EMPTY!</h3>
            :
            <div className='row pt-4'>     
             {
                watchList?.map((movie)=>(
                   <div key={movie?.id} className='col-lg-4'>
          <Card className='shadow p-2 w-75 my-2' 
          style={{
        transition: '0.5s ease',
        transform: hover === movie.id ? 'scale(1.05)' : 'scale(1)',
        boxShadow: hover === movie.id
          ? '0px 8px 20px rgba(0,0,0,0.3)'
          : 'none',
        cursor: 'pointer'
      }}  
      onMouseEnter={() => setHover(movie.id)}
      onMouseLeave={() => setHover(null)}  >
      <Card.Img variant="top" src={movie?.poster} style={{height:'250px'}} className='w-100' />
      <Card.Body className='text-center'>
        <Card.Title><b>{movie?.title}</b></Card.Title>
        <Card.Text>Year:{movie?.year}</Card.Text>
        <button onClick={()=>removeFromWatchList(movie?.id)} className='btn btn-danger'>Remove from Watchlist</button>
      </Card.Body>
    </Card>    
              </div>
                ))
             }
          </div>
          }
    </div>
    </div>
  )
}

export default Watchlist  
