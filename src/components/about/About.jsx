import React from 'react'
import './about.css'
import ME from '../../assets/priya1.jpg'
import {FaAward} from 'react-icons/fa'
import {FiUsers} from 'react-icons/fi'
import {VscFolderLibrary} from 'react-icons/vsc'

const About = () => {
  return (
    <section id='about'>
       <h5>Get To Know</h5> 
       <h2>About Me</h2>

       <div className='container about__container'>
        <div className='about__me'>
            <div className='about__me-image'>
                <img src={ME} alt="my pic" /> 
            </div>
        </div>

        <div className='about__content'>
            <div className='about__cards'>
               <article className='about__card'>
                <FaAward className='about__icon'/>
                <h5>Academic CGPA</h5>
                <small> 9.2 </small>
               </article>

               <article className='about__card'>
                <FiUsers className='about__icon'/>
                <h5>Skills</h5>
                <small>Team Player,  </small>
                
                <small> Active Learning</small>
                
               </article>

               <article className='about__card'>
                <VscFolderLibrary className='about__icon'/>
                <h5>Projects</h5>
                <small>10+ Completed Projects</small>
               </article>
            </div>

            <p>
               Welcome to my portfolio! My Education in academic record, I scored 86% in 10th Standard and 71% in 12th Standard. Currently I am pursuing
                my Bachelor's degree in B.E Computer Science,Final year as maintaining a remarkable 9.2 CGPA. Also being the second-rank 
                holder in the Third semester of my course.  I have also honed my skills by completing a FULL STACK DEVELOPER 
                Course on Udemy. Moreover, I expanded my knowledge by successfully completing a course in Organizational Behavior  
                through NPTEL.  Additionally, I have attended workshops on Ruby on Rails at SRMIST and had the privilege to participate 
                in the IEEE conference on "The AI Cybersecurity Nexus: The Good and Evil".  and also I work with projects that 
                demonstrate my commitment to continuous learning and Improvement. 
            </p>

            <a href='#contact' className='btn btn-primary'> Let's Talk </a>
        </div>
       </div>
    </section>
  )
}

export default About