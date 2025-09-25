import './portfolio.css'
import Img1 from '../../assets/infoimg.jpg'
import Img2 from '../../assets/chennaihouseimg.jpg'
import Img3 from '../../assets/todolistimg.jpg'
import Img4 from '../../assets/diceimg.jpg'
import Img5 from '../../assets/drumsimg.jpg'
import Img6 from '../../assets/tingdogimg.jpg'
import Img7 from '../../assets/api.png'
import Img8 from '../../assets/ejsimg.jpg'
import Img9 from '../../assets/keepimg.jpg'
import Img10 from '../../assets/basicwebimg.jpg'


const data =[
  {
    id: 1,
    image: Img1,
    title: 'Personal Information System',
    github: 'https://github.com/PriyadarshiniSivakumar/personal_information_system',
    
  },
  {
    id: 2,
    image: Img2,
    title: 'Chennai House Price Prediction',
    github: 'https://github.com/PriyadarshiniSivakumar/Chennai_house_price_predictor',
    
  },
  {
    id:3 ,
    image: Img3,
    title: 'Todolist',
    github: 'https://github.com/PriyadarshiniSivakumar/todolist-v1',
    
  },
  {
    id: 4,
    image: Img4,
    title: 'Dice game ',
    github: 'https://github.com/PriyadarshiniSivakumar/Dice-game',
    
  },
  {
    id: 5,
    image: Img5,
    title: 'Drums beat',
    github: 'https://github.com/PriyadarshiniSivakumar/drum-beat-web',
    
  },
  {
    id: 6,
    image: Img6,
    title: 'Ting dog website using Bootstrap',
    github: 'https://github.com/PriyadarshiniSivakumar/Tin-Dog-Webpage',
    
  },
   {
    id: 7,
    image: Img7,
    title: 'Newsletter-Signup using API Key ',
    github: 'https://github.com/PriyadarshiniSivakumar/Newsletter-Signup',
    
  },
   {
    id: 8,
    image: Img8,
    title: 'Ejs-blog Website',
    github: 'https://github.com/PriyadarshiniSivakumar/Ejs-blog-website',
    
  },
   {
    id: 9,
    image: Img9,
    title: 'Keeper App',
    github: 'https://github.com/PriyadarshiniSivakumar/KeeperApp',
    
  },
   {
    id: 10,
    image: Img10,
    title: 'Simple Basic personal Webpage',
    github: 'https://github.com/PriyadarshiniSivakumar/Basic-Own-website',
    
  },
   
]


const portfolio = () => {
  return (
     <section id="portfolio">
      <h5>My Recent Work</h5>
      <h2>Portfolio</h2>

      <div className="container portfolio__container">
      {
        data.map(({id, image,title,github, demo}) => {
            return(
              <article key={id} className='portfolio__item'>
                <div className="portfolio__item-image">
                  <img src={image} alt={title} />
                </div>
                <h3>{title}</h3>
                <div className="portfolio__item-cta">
                  <a href={github} className= 'btn' target='_blank'>Github</a>
                </div>
              </article>
            )
        })
      }
          
      </div>
     </section>
  )
}

export default portfolio



