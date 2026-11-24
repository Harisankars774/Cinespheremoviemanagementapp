import axiosService from "../api/axiosService"

 export  const displayHomeApi=async()=>
   {
      return await axiosService("GET","/movies",{})
   }

export const movieDetailsApi=async(movieId)=>
{
   return await axiosService("GET",`/movies/${movieId}`,{})
}

export const addMovieApi=async(movieDetails)=>
{
   return await axiosService("POST","/movies",movieDetails)
}

export const editMovieApi=async(movieId,movieDetails)=>
{
   return await axiosService("PUT",`/movies/${movieId}`,movieDetails)
}

export const deleteMovieApi=async(movieId)=>
{
   return await axiosService("DELETE",`/movies/${movieId}`,{})
}

export const addWatchListApi=async(movieDetails)=>
{
   return await axiosService("POST","/watchlist",movieDetails)
}

export const getWatchListApi=async()=>
{
   return await axiosService("GET","/watchlist",{})
}

export const deleteWatchListApi=async(movieId)=>
{
   return await axiosService("DELETE",`/watchlist/${movieId}`,{})
}
