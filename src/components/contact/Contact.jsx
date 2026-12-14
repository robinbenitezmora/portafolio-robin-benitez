import React from 'react'
import { MdOutlineEmail } from 'react-icons/md'
import { BsLinkedin, BsWhatsapp } from 'react-icons/bs'
import { useRef } from 'react';
import emailjs from 'emailjs-com';
import './contact.css'

const Contact = () => {
  const form = useRef();

  const sendEmail = (e) => {
    e.preventDefault();
    emailjs.sendForm('service_0vlftjc', 'template_xuaimjh', form.current, '4lU5CDoT-4yiRIs0S')
    e.target.reset();
  };

  return (
    <section id='contact'>
      <div className='contact__title'>
        <h5>Escríbeme</h5>
        <h2>Contacto</h2>
      </div>
      <div className='container contact__container'>
        <div className='contact__options'>
          <article className='contact__option'>
            <MdOutlineEmail className='contact__option-icon' />
            <h4>Correo</h4>
            <h5>robinbenitez@yahoo.com</h5>
            <a href="mailto:robinbenitez@yahoo.com" target="_blank" rel="noreferrer">Enviar correo</a>
          </article>
          <article className='contact__option'>
            <BsLinkedin className='contact__option-icon' />
            <h4>LinkedIn</h4>
            <h5>robin-benitez-mora</h5>
            <a href="https://www.linkedin.com/in/robin-benitez-mora" target="_blank" rel="noreferrer">Ver perfil</a>
          </article>
          <article className='contact__option'>
            <BsWhatsapp className='contact__option-icon' />
            <h4>WhatsApp</h4>
            <h5>+57 300 806 0020</h5>
            <a href="https://wa.me/573008060020" target="_blank" rel="noreferrer">Enviar mensaje</a>
          </article>
        </div>
        <form ref={form} onSubmit={sendEmail}>
          <input type="text" name='name' placeholder='Tu nombre completo' required />
          <input type="email" name='email' placeholder='Tu correo electrónico' required />
          <textarea name="message" rows="10" placeholder='Tu mensaje' required></textarea>
          <button type='submit' className='btn btn-primary'>Enviar mensaje</button>
        </form>
      </div>
    </section>
  )
}

export default Contact
