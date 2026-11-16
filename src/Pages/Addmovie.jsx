
    import React, { useState } from 'react'
    import TextField from '@mui/material/TextField';
import Button from '@mui/material/Button';
import { addMovieApi } from '../service/apiService';
import { toast } from 'react-toastify';
import { useNavigate } from 'react-router-dom';
    
    function Addmovie() {
      const navigate=useNavigate()
      const addMovie=async()=>
      {
          const{title,poster,year,description,language,genre,director,rating}=movieDetails
          if(title && poster && year && description && language &&genre && director && rating)
          {
            const response=await addMovieApi(movieDetails)
            if(response.status==201)
            {
              toast.success("Movie added successfully")
              navigate("/")
            }
          }
          else
          {
             alert("Please fill the details completely")
          }
           
      }  
      const [movieDetails,setMovieDetails]=useState({
        title:"",
        poster:"",
        year:"",
        description:"",
        language:"",
        genre:"",
        director:"",
        rating:""
      })
      return (
        <div className='d-flex justify-content-center align-items-center flex-column'>
          <h1 className='text-info mt-2 fw-bold'>ADD MOVIE</h1>

        <p className="text-secondary text-center mb-4">
          Add your favourite movie to the Cinesphere collection
        </p>
         < div className='row p-3 ' style={{marginLeft:'10px',marginRight:'30px'}}>
            <TextField id="standard-basic-title" label="Movie name: " variant="standard" value={movieDetails?.title} onChange={(e)=>setMovieDetails({...movieDetails,title:e.target.value})}  />
               <TextField id="standard-basic-poster" label="Poster url: " variant="standard" value={movieDetails?.poster} onChange={(e)=>setMovieDetails({...movieDetails,poster:e.target.value})}  />
             <TextField id="standard-basic-year" label="Year: " variant="standard" value={movieDetails?.year} onChange={(e)=>setMovieDetails({...movieDetails,year:e.target.value})} />
             <TextField id="standard-basic-description" label="Description: " variant="standard" multiline value={movieDetails?.description} onChange={(e)=>setMovieDetails({...movieDetails,description:e.target.value})} />
            <TextField id="standard-basic-language" label="Language: " variant="standard" value={movieDetails?.language} onChange={(e)=>setMovieDetails({...movieDetails,language:e.target.value})} />
             <TextField id="standard-basic-genre" label="Genre: " variant="standard" value={movieDetails?.genre} onChange={(e)=>setMovieDetails({...movieDetails,genre:e.target.value})} />
            <TextField id="standard-basic-director" label="Director: " variant="standard" value={movieDetails?.director} onChange={(e)=>setMovieDetails({...movieDetails,director:e.target.value})} />
             <TextField id="standard-basic-rating" label="Rating: " variant="standard" value={movieDetails?.rating} onChange={(e)=>setMovieDetails({...movieDetails,rating:e.target.value})} />
         </div>
          <Button variant='contained' onClick={addMovie}>Submit details</Button>
        </div>
      )
    }
    
    export default Addmovie