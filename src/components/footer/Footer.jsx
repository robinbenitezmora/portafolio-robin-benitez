import React from 'react'
import { BsLinkedin, BsWhatsapp } from 'react-icons/bs'
import { FaGithub } from 'react-icons/fa'
import './footer.css'

const Footer = () => {
  return (
    <footer>
      <a href="#" className='footer__logo'>ROBIN BENÍTEZ MORA</a>
      <ul className='list'>
        <li><a href="#">Inicio</a></li>
        <li><a href="#about">Sobre mí</a></li>
        <li><a href="#experience">Experiencia</a></li>
        <li><a href="#service">Servicios</a></li>
        <li><a href="#portfolio">Herramientas</a></li>
        <li><a href="#contact">Contacto</a></li>
      </ul>
      <div className='footer__socials'>
        <a href="https://www.linkedin.com/in/robin-benitez-mora" target="_blank" rel="noreferrer" aria-label='LinkedIn'><BsLinkedin /></a>
        <a href="https://github.com/robinbenitezmora" target="_blank" rel="noreferrer" aria-label='GitHub'><FaGithub /></a>
        <a href="https://wa.me/573008060020" target="_blank" rel="noreferrer" aria-label='WhatsApp'><BsWhatsapp /></a>
      </div>
      <div className='footer__notes'>
        <small>&copy; {new Date().getFullYear()} Robin Benítez Mora · Manizales, Colombia</small>
      </div>
    </footer>
  )
}

export default Footer
