import React from 'react'
import HeaderSocial from './HeaderSocial'
import Resume from './Resume'
import ME from '../../assets/robin-sonrisa.jpg'
import PORTADA from '../../assets/portada-vapor.svg'
import './header.css'

const Header = () => {
  return (
    <header>
      <div className='container header__container'>
        <img src={PORTADA} alt='Robin Benítez Mora · Ingeniero Mecánico · PMP · Eficiencia energética industrial' className='header__portada' />
        <div className='header__texto'>
          <h5>Hola, soy</h5>
          <h1>Robin Benítez Mora</h1>
          <h5 className='text-light'>Ingeniero Mecánico · PMP · Eficiencia energética industrial</h5>
        </div>
        <Resume />
        <HeaderSocial />
        <div className='image'>
          <img src={ME} alt='Robin Benítez Mora' className='me' />
        </div>
        <a href="#contact" className='scroll__down'>Desliza</a>
      </div>
    </header>
  )
}

export default Header
