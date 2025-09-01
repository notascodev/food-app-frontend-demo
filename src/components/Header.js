import { Link } from "react-router-dom"

const Header = () => {
    return (
        <header>
            <div>
                <img src="https://img.freepik.com/premium-vector/online-shopping-logo-design-vector-template_712837-74.jpg"/>
            </div>
            <ul>
                <li><Link to={'/'} >Home</Link></li>
                <li><Link to={'/men'} >Men</Link></li>
                <li><Link to={'/women'}>Women</Link></li>
                <li><Link to={'/kid'}>Kid</Link></li>
            </ul>
        </header>
    )
}

export default Header