import React from 'react'
import { BiCheck } from 'react-icons/bi'
import './service.css'

const services = [
  {
    title: 'Diagnóstico energético',
    items: [
      'Recorrido de planta para ubicar dónde se pierde la energía.',
      'Vapor: trampas, aislamiento, purgas y retorno de condensado.',
      'Secado y aire caliente: fugas, aberturas y aislamiento de hornos.',
      'Motores, transmisiones y aire comprimido.',
      'Ahorro estimado con supuestos y fuentes a la vista.',
    ],
  },
  {
    title: 'Estructuración de proyectos',
    items: [
      'Alcance, presupuesto, cronograma y riesgos bajo el estándar PMI.',
      'Presupuestos con costos unitarios verificables.',
      'Propuestas para convocatorias y organizaciones sin ánimo de lucro.',
      'Licitaciones electromecánicas.',
      'Interventoría y seguimiento a contratistas.',
    ],
  },
  {
    title: 'Evaluación de inversiones',
    items: [
      'Retorno de inversión, VPN y TIR de cada medida de ahorro.',
      'Comparación de CAPEX y OPEX entre alternativas.',
      'Beneficios tributarios de la Ley 1715 aplicados al proyecto.',
      'Sistemas solares fotovoltaicos para autoconsumo.',
      'Informes claros para decidir la inversión.',
    ],
  },
]

const Service = () => {
  return (
    <section id='service'>
      <div className='service__title'>
        <h5>Lo que te ofrezco</h5>
        <h2>Servicios</h2>
      </div>
      <div className='container service__container'>
        {services.map(({ title, items }) => (
          <article className='service' key={title}>
            <div className='service__head'>
              <h3>{title}</h3>
            </div>
            <ul className='service__list'>
              {items.map((item) => (
                <li key={item}>
                  <BiCheck className='service__list-icon' />
                  <p>{item}</p>
                </li>
              ))}
            </ul>
          </article>
        ))}
      </div>
    </section>
  )
}

export default Service
