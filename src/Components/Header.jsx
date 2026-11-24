
import React from 'react'
import AppBar from '@mui/material/AppBar';
import Box from '@mui/material/Box';
import Toolbar from '@mui/material/Toolbar';
import Typography from '@mui/material/Typography';
import Button from '@mui/material/Button';
import IconButton from '@mui/material/IconButton';
import { Link } from 'react-router-dom';
import Tooltip from '@mui/material/Tooltip';

function Header() {
  const details="CINESPHERE is a Movie Management Application designed to help users explore, manage, and organize their favourite movies in one place. Users can add, edit, delete, and view movie details, as well as create a personal watchlist to save movies they wish to watch later. Our goal is to provide a simple, user-friendly platform for every movie enthusiast."
  return (
     <Box sx={{ flexGrow: 1 }}>
      <AppBar position="static" sx={{backgroundColor:'purple'}}>
        <Toolbar>
          <IconButton
            size="large"
            edge="start"
            color="inherit"
            aria-label="menu"
            sx={{ mr: 2 }}
          >
             <img src='https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQZ2OyuNyp8AniKXzeF-H2eWUNBLxBW1jQ2JTyaDj_unw&s' width={'40px'} alt='no'/>
          </IconButton>
         
          <Typography variant="h6" component="div" sx={{ flexGrow: 1 }}>
           <Link to={'/'} style={{color:'white',textDecoration:'none'}}> Cinesphere</Link>
          </Typography>
            <Button color="inherit"><Link to={'/'} className='text-light text-decoration-none'>Home</Link></Button>
            <Button color="inherit"><Link to={'/watchlist'} className='text-light text-decoration-none mx-3'> Watchlist</Link></Button>
            
          <Tooltip title={details}><Button color="inherit">About Us</Button></Tooltip>  
        </Toolbar>
      </AppBar>
    </Box>
  )
}

export default Header