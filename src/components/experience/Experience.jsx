import React from 'react'
import { BsPatchCheckFill } from 'react-icons/bs'
import './experience.css'

const energia = [
  { title: 'Vapor y procesos térmicos', detail: 'Calderas, trampas, condensado y aislamiento' },
  { title: 'Secado industrial', detail: 'Aire caliente, hornos y ventilación' },
  { title: 'Energía solar fotovoltaica', detail: 'Proyectos con beneficios de la Ley 1715' },
  { title: 'Mantenimiento industrial', detail: 'Dirección de departamentos y contratistas' },
]

const gestion = [
  { title: 'Gerencia de proyectos', detail: 'Estándar PMI: alcance, costo, cronograma y riesgo' },
  { title: 'Evaluación de inversiones', detail: 'Retorno de inversión, CAPEX y OPEX' },
  { title: 'Licitaciones electromecánicas', detail: 'Propuestas, presupuestos e interventoría' },
  { title: 'Python y análisis de datos', detail: 'Modelos y herramientas de cálculo propias' },
]

const Column = ({ className, title, items }) => (
  <div className={className}>
    <h3>{title}</h3>
    <div className='experience__content'>
      {items.map(({ title: t, detail }) => (
        <article className='experience__details' key={t}>
          <BsPatchCheckFill className='experience__details-icon' />
          <div>
            <h4>{t}</h4>
            <small className='text-light'>{detail}</small>
          </div>
        </article>
      ))}
    </div>
  </div>
)

const Experience = () => {
  return (
    <section id='experience'>
      <div className='experience__title'>
        <h5>Lo que sé hacer</h5>
        <h2>Mi experiencia</h2>
      </div>
      <div className='experience__container container'>
        <Column className='experience__frontend' title='Ingeniería y energía' items={energia} />
        <Column className='experience__backend' title='Gestión y herramientas' items={gestion} />
      </div>
    </section>
  )
}

export default Experience
