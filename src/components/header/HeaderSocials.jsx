import React from 'react'
import {AiOutlineLinkedin} from 'react-icons/ai'
import {AiOutlineGithub} from 'react-icons/ai'
import {AiOutlineInstagram} from 'react-icons/ai'

const HeaderSocials = () => {
  return (
    <div className='header__socials'>
        <a href="linkedin.com/in/priya-darshini-5b03b3263" target="_blank"><AiOutlineLinkedin/></a>
        <a href="https://github.com/PriyadarshiniSivakumar/" target="_blank"><AiOutlineGithub/></a>
        <a href="https://www.instagram.com/kavi_darshini/" target="_blank"><AiOutlineInstagram/></a>
    </div>
  )
}

export default HeaderSocials