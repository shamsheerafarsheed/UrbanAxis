import "../css/whyChooseUs.css";

import {
    FaAward,
    FaLeaf,
    FaUsers,
    FaHardHat
} from "react-icons/fa";

function WhyChooseUs() {

    const features = [
        {
            icon: <FaHardHat />,
            title: "15+ Years Experience",
            description: "Delivering innovative architectural solutions with years of industry expertise."
        },
        {
            icon: <FaAward />,
            title: "Quality Assurance",
            description: "Every project is executed with precision and attention to detail."
        },
        {
            icon: <FaLeaf />,
            title: "Sustainable Design",
            description: "We create eco-friendly and energy-efficient spaces for the future."
        },
        {
            icon: <FaUsers />,
            title: "Client Satisfaction",
            description: "Your vision is our priority from planning to project completion."
        }
    ];

    return (
       
            <section id="whychooseus" className="why-choose">
            <h4>WHY CHOOSE US</h4>

            <h2>Building Excellence with Innovation</h2>

            <p className="why-text">
                We combine creativity, technology, and experience to deliver
                exceptional architectural solutions.
            </p>

            <div className="why-grid">

                {features.map((feature, index) => (

                    <div className="why-card" key={index}>

                        <div className="why-icon">
                            {feature.icon}
                        </div>

                        <h3>{feature.title}</h3>

                        <p>{feature.description}</p>

                    </div>

                ))}

            </div>

        </section>
    );
}

export default WhyChooseUs;