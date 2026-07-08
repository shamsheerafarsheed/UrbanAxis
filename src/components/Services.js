import "../css/services.css";

import {
    FaBuilding,
    FaHome,
    FaCity,
    FaTree,
    FaDraftingCompass,
    FaTools
} from "react-icons/fa";

function Services() {

    const services = [

        {
            icon: <FaBuilding />,
            title: "Architectural Design",
            description:
                "Creative and functional building designs tailored to your vision."
        },

        {
            icon: <FaHome />,
            title: "Interior Design",
            description:
                "Elegant interior spaces that combine comfort with modern aesthetics."
        },

        {
            icon: <FaCity />,
            title: "Commercial Projects",
            description:
                "Professional office, retail and commercial building solutions."
        },

        {
            icon: <FaTree />,
            title: "Landscape Design",
            description:
                "Beautiful outdoor environments that complement architecture."
        },

        {
            icon: <FaDraftingCompass />,
            title: "Urban Planning",
            description:
                "Smart planning for sustainable cities and communities."
        },

        {
            icon: <FaTools />,
            title: "Renovation",
            description:
                "Transform existing spaces into modern, functional environments."
        }

    ];

    return (

        <section id="services" className="services">

            <h4>OUR SERVICES</h4>

            <h2>What We Offer</h2>

            <p className="service-text">

                We provide complete architectural and design solutions
                for residential, commercial and industrial projects.

            </p>

            <div className="service-grid">

                {

                    services.map((service, index) => (

                        <div className="service-card" key={index}>

                            <div className="service-icon">

                                {service.icon}

                            </div>

                            <h3>

                                {service.title}

                            </h3>

                            <p>

                                {service.description}

                            </p>

                            <a href="#">

                                Read More →

                            </a>

                        </div>

                    ))

                }

            </div>

        </section>

    );

}

export default Services;