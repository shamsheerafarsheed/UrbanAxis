import "../css/projects.css";

import project1 from "../assets/images/project1.avif";
import project2 from "../assets/images/project2.avif";
import project3 from "../assets/images/project3.avif";
import project4 from "../assets/images/project4.avif";
import project5 from "../assets/images/project5.avif";
import project6 from "../assets/images/project6.avif";
import project7 from "../assets/images/project7.avif";
import project8 from "../assets/images/project8.avif";
import project9 from "../assets/images/project9.avif";
import project10 from "../assets/images/project10.avif";
import project11 from "../assets/images/project11.webp";
import project12 from "../assets/images/project12.avif";
import project13 from "../assets/images/project13.avif";
import project14 from "../assets/images/project14.webp";

function Projects() {

    const projects = [

        {
            image: project1,
            title: "Corporate Office",
            category: "Commercial"
        },

        {
            image: project2,
            title: "Luxury Villa",
            category: "Residential"
        },

        {
            image: project3,
            title: "Modern Apartment",
            category: "Residential"
        },

        {
            image: project4,
            title: "Corporate Office",
            category: "Commercial"
        },

        {
            image: project5,
           title: "Modern Apartment",
            category: "Residential"
        },

        {
            image: project6,
            title: "Landscape Design",
            category: "Landscape"
        },

         {
            image: project7,
            title: "Luxury Interior",
            category: "Interior Design"
        },
         {
            image: project8,
             title: "Corporate Office",
            category: "Commercial"
        },
         {
            image: project9,
            title: "Luxury Interior",
            category: "Interior Design"
        },
         {
            image: project10,
            title: "Luxury Interior",
            category: "Interior Design"
        },
         {
            image: project11,
            title: "Luxury Interior",
            category: "Interior Design"
        },
         {
            image: project12,
            title: "Luxury Interior",
            category: "Interior Design"
        },
         {
            image: project13,
            title: "Luxury Interior",
            category: "Interior Design"
        },
         {
            image: project14,
            title: "Luxury Interior",
            category: "Interior Design"
        },

    ];

    return (

        <section id="projects" className="projects">

            <h4>OUR PORTFOLIO</h4>

            <h2>Featured Projects</h2>

            <p className="projects-text">
                Discover some of our recent architectural and interior design projects.
            </p>

            <div className="projects-grid">

                {
                    projects.map((project, index) => (

                        <div className="project-card" key={index}>

                            <img
                                src={project.image}
                                alt={project.title}
                            />

                            <div className="project-overlay">

                                <span>{project.category}</span>

                                <h3>{project.title}</h3>

                                <button>View Details</button>

                            </div>

                        </div>

                    ))
                }

            </div>

        </section>

    );

}

export default Projects;