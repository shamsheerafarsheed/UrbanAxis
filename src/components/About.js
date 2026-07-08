import "../css/about.css";
import aboutImage from "../assets/images/about.jpeg";

function About() {

    return (
        <section id="about" className="about">
      

            <div className="about-container">

                <div className="about-image">

                    <img
                        src={aboutImage}
                        alt="Architect Office"
                    />

                </div>

                <div className="about-content">

                    <h4>ABOUT OUR STUDIO</h4>

                    <h2>
                        We Design Spaces That Inspire
                    </h2>

                    <p>

                        We are a team of passionate architects and
                        interior designers committed to creating
                        beautiful, functional and sustainable spaces.

                        From residential homes to commercial
                        developments, we transform ideas into reality.

                    </p>

                    <ul>

                        <li>✔ Innovative Architectural Design</li>

                        <li>✔ Sustainable Construction Solutions</li>

                        <li>✔ Experienced Design Team</li>

                        <li>✔ Client-Focused Planning</li>

                    </ul>

                    <button>

                        Learn More

                    </button>

                </div>

            </div>

            <div className="about-stats">

                <div className="stat">

                    <h2>12+</h2>

                    <p>Years Experience</p>

                </div>

                <div className="stat">

                    <h2>350+</h2>

                    <p>Projects</p>

                </div>

                <div className="stat">

                    <h2>250+</h2>

                    <p>Happy Clients</p>

                </div>

                <div className="stat">

                    <h2>35+</h2>

                    <p>Awards</p>

                </div>

            </div>

        </section>

    );

}

export default About;