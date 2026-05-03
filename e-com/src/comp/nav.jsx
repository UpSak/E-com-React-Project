import './nav.css'
import { Link } from "react-router-dom"

function Nav() {
  return (
    <nav className="nav">
      <Link to = "/">Logo</Link>
      <Link to = "/Dc">DC</Link>
      <Link to = "/Marvel">Marvel</Link>
      <form>
      <input type='text' placeholder='Search'></input>
      <button type='submit'>submit</button>
      </form>
      <Link to = "/Log">Login</Link>
      <Link to = "/Cart">Cart</Link>
    </nav>
  );
}

export default Nav;
