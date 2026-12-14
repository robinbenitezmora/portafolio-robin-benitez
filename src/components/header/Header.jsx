import React from 'react'
import HeaderSocial from './HeaderSocial'
import Resume from './Resume'
import ME from '../../assets/robin.jpg'
import './header.css'

const Header = () => {
  return (
    <header>
      <div className='container header__container'>
        <h5>Hola, soy</h5>
        <h1>Robin Benítez Mora</h1>
        <h5 className='text-light'>Ingeniero Mecánico · PMP · Eficiencia energética industrial</h5>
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
