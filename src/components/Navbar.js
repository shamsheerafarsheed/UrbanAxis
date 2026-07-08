import "../css/navbar.css";

function Navbar() {
    return (
        <nav className="navbar">

            <div className="logo">
                URBAN AXIS
            </div>

            <ul className="nav-links">

    <li>
        <a href="#home">Home</a>
    </li>

    <li>
        <a href="#about">About</a>
    </li>

    <li>
        <a href="#services">Services</a>
    </li>

    <li>
        <a href="#projects">Projects</a>
    </li>

    <li>
        <a href="#contact">Contact</a>
    </li>
    <li>
       <a href="#whychooseus">Why Choose Us</a>
    </li>

</ul>

        </nav>
    );
}

export default Navbar;