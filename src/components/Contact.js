import "../css/contact.css";

import {
    FaMapMarkerAlt,
    FaPhoneAlt,
    FaEnvelope,
    FaClock
} from "react-icons/fa";

function Contact() {

    return (

        <section id="contact" className="contact">

            <div className="contact-heading">

                <h4>CONTACT US</h4>

                <h2>Let's Build Your Dream Project</h2>

                <p>
                    We'd love to hear from you. Contact us today to discuss your architectural and interior design needs.
                </p>

            </div>

            <div className="contact-container">

                {/* Contact Information */}

                <div className="contact-info">

                    <div className="info-box">

                        <FaMapMarkerAlt className="info-icon" />

                        <div>

                            <h3>Office Address</h3>

                            <p>Bengaluru, Karnataka, India</p>

                        </div>

                    </div>

                    <div className="info-box">

                        <FaPhoneAlt className="info-icon" />

                        <div>

                            <h3>Phone</h3>

                            <p>+91 9449894891</p>

                        </div>

                    </div>

                    <div className="info-box">

                        <FaEnvelope className="info-icon" />

                        <div>

                            <h3>Email</h3>

                            <p>projectsurbanaxis@gmail.com</p>

                        </div>

                    </div>

                    <div className="info-box">

                        <FaClock className="info-icon" />

                        <div>

                            <h3>Working Hours</h3>

                            <p>Mon - Sat : 9:00 AM - 6:00 PM</p>

                        </div>

                    </div>

                </div>

                {/* Contact Form */}

                <div className="contact-form">

                    <form>

                        <input
                            type="text"
                            placeholder="Your Name"
                            required
                        />

                        <input
                            type="email"
                            placeholder="Email Address"
                            required
                        />

                        <input
                            type="text"
                            placeholder="Subject"
                        />

                        <textarea
                            rows="6"
                            placeholder="Write your message..."
                            required
                        ></textarea>

                        <button type="submit">

                            Send Message

                        </button>

                    </form>

                </div>

            </div>

            {/* Google Map */}

            <div className="map-container">

                <iframe
                    title="Google Map"
                    src="https://www.google.com/maps?q=Bengaluru,Karnataka&output=embed"
                    allowFullScreen=""
                    loading="lazy"
                ></iframe>

            </div>

        </section>

    );

}

export default Contact;