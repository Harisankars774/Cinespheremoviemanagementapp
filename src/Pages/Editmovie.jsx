import React, { useEffect, useState } from 'react'
import { movieDetailsApi,editMovieApi } from '../service/apiService'
import { useNavigate, useParams } from 'react-router-dom'
import { TextField, Button } from '@mui/material'
import { toast } from 'react-toastify'
function Editmovie()
 {
       const navigate=useNavigate()
       const{id}=useParams()
       const[editMovieDetails,setEditMovieDetails]=useState({
 
      }
       )
  const getDetails=async()=>
  {
      const response= await movieDetailsApi(id)
      if(response.status==200)
      {
         setEditMovieDetails(response.data)
      }
  }
  useEffect(()=>
  {
    getDetails()
  },[])
  const editMovie=async()=>
  {
       const response= await editMovieApi(id,editMovieDetails)
       if(response.status==200)
       {
        
          toast.success("Movie details updated successfully")
            navigate("/")
       }
  }
  return (
    <div className='d-flex justify-content-center align-items-center flex-column'>
              <h1 className='text-info mt-2 fw-bold'>EDIT MOVIE</h1>
    
           
             < div className='row p-3 ' style={{marginLeft:'10px',marginRight:'30px'}}>
                <TextField className='mb-3' id="standard-basic-title" label="Movie name: " variant="outlined" value={   editMovieDetails?.title} onChange={(e)=>setEditMovieDetails({...editMovieDetails,title:e.target.value})}  />
                   <TextField className='mb-3' id="standard-basic-poster" label="Poster url: " variant="outlined" value={   editMovieDetails?.poster} onChange={(e)=>setEditMovieDetails({...editMovieDetails,poster:e.target.value})}  />
                 <TextField className='mb-3' id="standard-basic-year" label="Year: " variant="outlined" value={   editMovieDetails?.year} onChange={(e)=>setEditMovieDetails({...editMovieDetails,year:e.target.value})} />
                 <TextField className='mb-3' id="standard-basic-description" label="Description: " variant="outlined" multiline value={   editMovieDetails?.description} onChange={(e)=>setEditMovieDetails({...editMovieDetails,description:e.target.value})} />
                <TextField className='mb-3' id="standard-basic-language" label="Language: " variant="outlined" value={   editMovieDetails?.language} onChange={(e)=>setEditMovieDetails({...editMovieDetails,language:e.target.value})} />
                 <TextField className='mb-3' id="standard-basic-genre" label="Genre: " variant="outlined" value={   editMovieDetails?.genre} onChange={(e)=>setEditMovieDetails({...editMovieDetails,genre:e.target.value})} />
                <TextField className='mb-3' id="standard-basic-director" label="Director: " variant="outlined" value={   editMovieDetails?.director} onChange={(e)=>setEditMovieDetails({...editMovieDetails,director:e.target.value})} />
                 <TextField className='mb-3' id="standard-basic-rating" label="Rating: " variant="outlined" value={   editMovieDetails?.rating} onChange={(e)=>setEditMovieDetails({...editMovieDetails,rating:e.target.value})} />
             </div>
              <Button className='my-2' variant='contained' onClick={editMovie} >Update details</Button>
            </div> 
  )
}

export default Editmovie    