import "../css/footer.css";

import {
    FaFacebookF,
    FaInstagram,
    FaLinkedinIn,
    FaYoutube,
    FaMapMarkerAlt,
    FaPhoneAlt,
    FaEnvelope
} from "react-icons/fa";

function Footer() {

    return (

        <footer className="footer">

            <div className="footer-container">

                {/* Company */}

                <div className="footer-column">

                    <h2>ARCHITECT STUDIO</h2>

                    <p>

                        We create modern architecture and interior
                        spaces that combine creativity,
                        functionality and sustainability.

                    </p>

                </div>

                {/* Quick Links */}

                <div className="footer-column">

                    <h3>Quick Links</h3>

                    <ul>

                        <li><a href="#home">Home</a></li>

                        <li><a href="#about">About</a></li>

                        <li><a href="#services">Services</a></li>

                        <li><a href="#projects">Projects</a></li>

                        <li><a href="#contact">Contact</a></li>

                    </ul>

                </div>

                {/* Services */}

                <div className="footer-column">

                    <h3>Services</h3>

                    <ul>

                        <li>Architectural Design</li>

                        <li>Interior Design</li>

                        <li>Landscape Design</li>

                        <li>Urban Planning</li>

                        <li>Renovation</li>

                    </ul>

                </div>

                {/* Contact */}

                <div className="footer-column">

                    <h3>Contact</h3>

                    <p>

                        <FaMapMarkerAlt /> Bengaluru, Karnataka

                    </p>

                    <p>

                        <FaPhoneAlt /> +91 9449894891

                    </p>

                    <p>

                        <FaEnvelope /> projectsurbanaxis@gmail.com

                    </p>

                    <div className="social-icons">

                        <a href="#"><FaFacebookF /></a>

                        <a href="#"><FaInstagram /></a>

                        <a href="#"><FaLinkedinIn /></a>

                        <a href="#"><FaYoutube /></a>

                    </div>

                </div>

            </div>

            <div className="footer-bottom">

                <p>

                    © 2026 Architect Studio. All Rights Reserved.

                </p>

            </div>

        </footer>

    );

}

export default Footer;