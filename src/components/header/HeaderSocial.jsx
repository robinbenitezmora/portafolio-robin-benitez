import React from 'react';
import { BsLinkedin } from 'react-icons/bs';
import { BsWhatsapp } from 'react-icons/bs';
import { MdOutlineEmail } from 'react-icons/md';

const HeaderSocial = () => {
  return (
    <div className='header__socials'>
      <a href='https://www.linkedin.com/in/robin-benitez-mora' target='_blank' rel='noreferrer' aria-label='LinkedIn'><BsLinkedin /></a>
      <a href='https://wa.me/573008060020' target='_blank' rel='noreferrer' aria-label='WhatsApp'><BsWhatsapp /></a>
      <a href='mailto:robinbenitez@yahoo.com' aria-label='Correo'><MdOutlineEmail /></a>
    </div>
  )
}

export default HeaderSocial
