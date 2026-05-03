import hero from "../assets/hero.jpg";
import { Link } from "react-router-dom";
import './home.css'
import Marvel from "../assets/Marvel1.jpg"
import DC from "../assets/DC1.jpg"
import { useState } from "react";

function Home() {

  const [bg, setbg] = useState(hero);
  return (
    <>
    <div className="banner">
      <img className = "banner-img" src={bg} alt="hero"/>
      <Link to="/Marvel" onMouseEnter={() => setbg(Marvel)} onMouseLeave={() => setbg(hero)} className="Marvelbtn"><span className="marvel">MARVEL</span></Link>
      <Link to ="/Dc" onMouseEnter={() => setbg(DC)} onMouseLeave={() => setbg(hero)} className="DCbtn">DC</Link>
    </div>
    <div>Monthly recommendation</div>
    <div>DC Comics</div>
    <div>Marvel Comics</div>
    <footer>Project</footer>
    </>
  );
}

export default Home;