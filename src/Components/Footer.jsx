
import React from 'react'
import { FaFacebook, FaInstagram, FaTwitter, FaWhatsapp, FaPhone, FaEnvelope } from 'react-icons/fa'
import { Link } from 'react-router-dom'

function Footer() {
  return (
    <>
      <div style={{backgroundColor:'purple'}} className=" text-white mt-5">

        <div className="container py-4">
          <div className="row">

            <div className="col-md-4 mb-3">
              <h4 className="text-info">Cine sphere</h4>
              <p>
                Explore your favourite movies, discover new releases
                and manage your personal watchlist.
              </p>
            </div>

            <div className="col-md-4 mb-3">
              <h5 className="text-info">Quick Links</h5>
             <Link to={'/'} className='text-light text-decoration-none'> <p>Home</p></Link>
            <Link to={'/watchlist'} className='text-light text-decoration-none'> <p>Watchlist</p></Link>
             <Link to={'/add-movie'}  className='text-light text-decoration-none'><p>Add Movie</p> </Link>
            </div>

            <div className="col-md-4 mb-3">
              <h5 className="text-info">Contact Us</h5>
              <p><FaPhone className="me-2"/> +91 8590403205</p>
              <p><FaEnvelope className="me-2"/> Cinesphere@gmail.com</p>

              <div className="d-flex gap-3 fs-4">
                <FaFacebook />
                <FaInstagram />
                <FaTwitter />
                <FaWhatsapp />
              </div>
            </div>

          </div>
        </div>  

        <div className="text-center py-3">
          <p className="mb-0">
            © 2026 Cinesphere | All Rights Reserved
          </p>
        </div>

      </div>
    </>
  )
}

export default Footer
