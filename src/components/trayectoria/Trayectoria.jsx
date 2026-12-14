import React from 'react'
import './trayectoria.css'

const cargos = [
  {
    empresa: 'Eneracción',
    periodo: '2024 – hoy',
    cargo: 'Ingeniero Comercial',
    logros: [
      'Dirigí la instalación de un sistema solar fotovoltaico de 1 MW que cubre el 50% de la energía de una planta de producción y evita 450 toneladas de CO₂ al año.',
      'Contratos acumulados por más de USD 2 millones en generación distribuida, con análisis de retorno y beneficios de la Ley 1715.',
    ],
  },
  {
    empresa: 'Fypasa Construcciones',
    periodo: '2023 – 2024',
    cargo: 'Ingeniero Mecánico Residente',
    logros: [
      'Revisión de diseños y especificaciones frente a estándares de calidad y seguridad.',
      'Redujimos un 15% el tiempo de espera de los componentes críticos.',
    ],
  },
  {
    empresa: 'Duratex S.A.',
    periodo: '2017 – 2020',
    cargo: 'Ingeniero de Mantenimiento Mecánico',
    logros: [
      'Análisis, compra y montaje de activos por USD 1 millón.',
      'Ahorro medio anual del 8% en mantenimiento y del 9% en almacén de repuestos.',
    ],
  },
  {
    empresa: 'Arroz Diana',
    periodo: '2015 – 2017',
    cargo: 'Jefe de Mantenimiento',
    logros: [
      'Gestión de CAPEX por USD 5 millones al año y control de OPEX por USD 0,8 millones al año.',
    ],
  },
  {
    empresa: 'Cooperativa de Caficultores de Manizales',
    periodo: '2013 – 2015',
    cargo: 'Mantenimiento de plantas de secado',
    logros: [
      'Montaje del sistema de secado en Marquetalia y modificación de la planta de secado de Manzanares (Caldas).',
    ],
  },
  {
    empresa: 'Cassarella – Integrando Ltda.',
    periodo: '2008 – 2013',
    cargo: 'Coordinador de Mantenimiento',
    logros: [
      'Traslado y puesta en marcha de la planta nueva en Belmonte.',
      'Reducción del 50% en tiempos improductivos por máquina y del 20% en gastos de mantenimiento.',
    ],
  },
]

const Trayectoria = () => {
  return (
    <section id='trayectoria'>
      <div className='trayectoria__title'>
        <h5>Dónde he trabajado</h5>
        <h2>Trayectoria</h2>
      </div>
      <div className='container trayectoria__container'>
        {cargos.map(({ empresa, periodo, cargo, logros }) => (
          <article className='trayectoria__item' key={empresa + periodo}>
            <div className='trayectoria__head'>
              <h3>{empresa}</h3>
              <span className='trayectoria__periodo'>{periodo}</span>
            </div>
            <h4>{cargo}</h4>
            <ul>
              {logros.map((l) => (
                <li key={l}>{l}</li>
              ))}
            </ul>
          </article>
        ))}
      </div>
    </section>
  )
}

export default Trayectoria
