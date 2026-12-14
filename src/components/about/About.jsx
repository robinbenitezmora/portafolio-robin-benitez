import React from 'react'
import ME from '../../assets/robin_2.jpg'
import { FaAward } from 'react-icons/fa'
import { FiUsers } from 'react-icons/fi'
import { VscFolderLibrary } from 'react-icons/vsc'
import './about.css'

const About = () => {
  return (
    <section id='about'>
      <div className='about__title'>
        <h5>Conóceme</h5>
        <h2>Sobre mí</h2>
      </div>
      <div className='container about__container'>
        <div className='about__me'>
          <div className='about__me-image'>
            <img src={ME} alt='Robin Benítez Mora' />
          </div>
        </div>
        <div className='about__content'>
          <div className='about__cards'>
            <article className='about__card'>
              <FaAward className='about__card-icon' />
              <h5>PMP®</h5>
              <small>Certificado por el PMI desde 2020</small>
            </article>
            <article className='about__card'>
              <VscFolderLibrary className='about__card-icon' />
              <h5>CAPEX</h5>
              <small>USD 5 millones al año gestionados</small>
            </article>
            <article className='about__card'>
              <FiUsers className='about__card-icon' />
              <h5>Solar</h5>
              <small>Instalación de 1 MW dirigida</small>
            </article>
          </div>
          <p>
            Soy Ingeniero Mecánico (UTP), especialista en Gerencia de Proyectos (EAFIT) y Project Management Professional (PMP).
            He dirigido departamentos de mantenimiento y ejecutado proyectos industriales y de energía en el Eje Cafetero.
            Hoy me dedico a la eficiencia energética industrial: vapor, secado y procesos térmicos, y curso el Máster Universitario
            en Energías Renovables y Eficiencia Energética de la UDIMA. Soy afiliado de ACAIRE. Apoyo mis diagnósticos
            con análisis de datos en Python: consumos, tendencias y estimación de ahorros.
          </p>
          <a href="#contact" className='btn btn-primary'>Hablemos</a>
        </div>
      </div>
    </section>
  )
}

export default About
