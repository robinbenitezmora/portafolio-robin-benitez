import React from 'react';
import { BsLinkedin } from 'react-icons/bs';
import { FaGithub } from 'react-icons/fa';
import { MdOutlineEmail } from 'react-icons/md';

const HeaderSocial = () => {
  return (
    <div className='header__socials'>
      <a href='https://www.linkedin.com/in/robin-benitez-mora' target='_blank' rel='noreferrer' aria-label='LinkedIn'><BsLinkedin /></a>
      <a href='https://github.com/robinbenitezmora' target='_blank' rel='noreferrer' aria-label='GitHub'><FaGithub /></a>
      <a href='mailto:robinbenitez@yahoo.com' aria-label='Correo'><MdOutlineEmail /></a>
    </div>
  )
}

export default HeaderSocial
