
import React, { useEffect, useState } from 'react'
import Card from 'react-bootstrap/Card'
import { Link } from 'react-router-dom'
import { deleteWatchListApi, getWatchListApi } from '../service/apiService'
import { toast } from 'react-toastify'

function Watchlist() {

  const [watchList, setWatchList] = useState([])
  const [hover, setHover] = useState(null)

  useEffect(() => {
    getWatchList()
  }, [])      

  const getWatchList = async () => {
    const result = await getWatchListApi()
    setWatchList(result.data)
  }

  const removeFromWatchList = async (id) => {
    await deleteWatchListApi(id)
    toast.success('Movie removed from watchlist')
    getWatchList()
  }

  return (
    <div>
      <div className='container my-5'>
        {
          watchList.length == 0 ?
          <h3 className='text-center text-danger mt-5'>YOUR WATCHLIST IS EMPTY!</h3>
          :
          <>
            <h1 className='text-center text-danger'>MY WATCHLIST</h1>

            <div className='row pt-4'>
              {
                watchList?.map((movie) => (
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
                      onMouseLeave={() => setHover(null)}>

                      <Card.Img variant="top" src={movie?.poster} style={{ height: '250px' }} className='w-100' />

                      <Card.Body className='text-center'>
                        <Card.Title><b>{movie?.title}</b></Card.Title>
                        <Card.Text>Year:{movie?.year}</Card.Text>
                        <button onClick={() => removeFromWatchList(movie?.id)} className='btn btn-danger'>Remove from Watchlist</button>
                      </Card.Body>
                    </Card>
                  </div>
                ))
              }
            </div>
          </>
        }
      </div>
    </div>
  )
}

export default Watchlist
