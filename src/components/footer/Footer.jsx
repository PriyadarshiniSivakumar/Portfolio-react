import './footer.css'
import {MdOutlineEmail} from 'react-icons/md'
import {ImInstagram} from 'react-icons/im'
import {AiOutlineLinkedin} from 'react-icons/ai'

const Footer = () => {
  return (
    <footer>
      <a href="#" className='footer__logo'>PriyaDarshini S</a>


     <ul className='permalinks'>
      <li><a href="#">Home</a></li>
      <li><a href="#about">About</a></li>
      <li><a href="#experience">Skills</a></li>
      
      <li><a href="#portfolio">Portfolio</a></li>
      <li><a href="#contact">Contact</a></li>
     </ul>

     <div className="footer__socials">
      <a href="mailto:pm185725@gmail.com"><MdOutlineEmail/></a>
      <a href="https://www.instagram.com/kavi_darshini/"><ImInstagram/></a>
      <a href="linkedin.com/in/priya-darshini-5b03b3263"><AiOutlineLinkedin/></a>
     </div>


     <div className="footer__copyright">
      <small>&copy; PRIYADARSHINI. All rights reserved</small>
     </div>

    </footer>
  )
}

export default Footer





