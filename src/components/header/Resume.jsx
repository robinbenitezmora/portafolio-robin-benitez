import React from 'react';
import CV from '../../assets/cv.pdf';

const Resume = () => {
  return (
    <div className='resume'>
      <a href={CV} download='HV-Robin-Benitez-Mora.pdf' className='btn'>Descargar hoja de vida</a>
      <a href="#contact" className='btn-primary-class'>Hablemos</a>
    </div>
  )
}

export default Resume
