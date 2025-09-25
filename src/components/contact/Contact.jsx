import './contact.css'
import {MdOutlineEmail} from 'react-icons/md'
import {ImInstagram} from 'react-icons/im'
import {AiOutlineLinkedin} from 'react-icons/ai'
import emailjs from 'emailjs-com'
import  {useRef} from 'react';


const Contact = () => {
  const form = useRef();

  const sendEmail = (e) => {

    e.preventDefault();

    emailjs.sendForm('service_kw3a5zm', 'template_k0gkp97' , form.current,'NOlSOvMj8a9HB2X97')
    e.target.reset()

  };
  return (
    <section id="contact">
      <h5>Get in Touch</h5>
      <h2>Contact Me</h2>
      
      <div className="container contact__container">
        <div className="contact__options">
          <article className="contact__option">
            <MdOutlineEmail className='contact__option-icon'/>
            <h4>Email</h4>
            <h5>pm185725@gmail.com</h5>
            <a href="mailto:pm185725@gmail.com" target="_blank">Send a Message</a>
          </article>
          <article className="contact__option">
            < ImInstagram className='contact__option-icon'/>
            <h4>Github</h4>
            <h5>My Page</h5>
            <a href="https://github.com/PriyadarshiniSivakumar/">Look at my work </a>
          </article>
          <article className="contact__option">
            <AiOutlineLinkedin className='contact__option-icon'/>
            <h4>Linkedin</h4>
            <h5>PRIYADARSHINI</h5>
            <a href="linkedin.com/in/priya-darshini-5b03b3263">Connect with me</a>
          </article>
        </div>
        <form ref={form} onSubmit={sendEmail}>  
          <input type="text" name='name' placeholder='Your Full Name' required/>
          <input type="email" name='email' placeholder='Your Email' required/>
          <textarea name="message" rows="7" placeholder='Your Message' required></textarea>
          <button type='submit' className='btn btn-primary'>Send Message</button>
        </form>
      </div>
      
          </section>
  )
}

export default Contact



