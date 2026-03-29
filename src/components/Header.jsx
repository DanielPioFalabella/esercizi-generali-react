import { Link } from "react-router-dom"

const Header = () => {

    return(
        <div>
            <nav className="header-container">
                <Link className="link-header" to={"/task"}>Task</Link>
                <br />
                <Link className="link-header" to={"/notes"}>Note</Link>
                <br />
                <Link className="link-header" to={"/esercizi"}>Pagina esercizi</Link>
            </nav>
        </div>
    )
}

export default Header