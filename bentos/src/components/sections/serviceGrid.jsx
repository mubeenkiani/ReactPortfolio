import { RiGlobalFill, } from '@remixicon/react'
import React from 'react'
import SlideUp from '../../utlits/animations/slideUp'

const ServiceGrid = () => {
    return (
        <section id="services" className="services-area innerpage-single-area">
            <div className="container">
                <div className="container-inner">
                    <div className="row">
                        <div className="col-xl-12 col-lg-12">
                            <SlideUp>
                                <div className="section-title text-center">
                                    <p>Services</p>
                                    <h2>Quality Services</h2>
                                </div>
                            </SlideUp>
                        </div>
                    </div>
                    <div className="row">
                    <Card
  id={1}
  icon={<RiGlobalFill size={60} />}
  title="Website Design"
  description="Clean, modern, and responsive website designs tailored to enhance user experience and brand impact."
/>

<Card
  id={2}
  icon={<RiGlobalFill size={60} />}
  title="Front-End Developer"
  description="Expert in building interactive, fast, and user-friendly interfaces using HTML, CSS, JavaScript, and React."
/>

<Card
  id={3}
  icon={<RiGlobalFill size={60} />}
  title="Back-End Developer"
  description="Skilled in developing secure, scalable server-side logic and APIs using PHP, Node.js, and databases."
/>

<Card
  id={4}
  icon={<RiGlobalFill size={60} />}
  title="PHP Developer"
  description="Experienced in building dynamic web applications and backend systems using core PHP and MySQL."
/>

<Card
  id={5}
  icon={<RiGlobalFill size={60} />}
  title="PHP & Laravel Developer"
  description="Developing robust, maintainable applications using the Laravel framework, REST APIs, and modern PHP tools."
/>

                    </div>
                </div>
            </div>
        </section>
    )
}

export default ServiceGrid

const Card = ({ icon, title, description, id }) => {
    return (
        <div className="col-lg-4 col-md-6">
            <SlideUp delay={id}>
                <div className="service-item">
                    {icon}
                    <h4>{title}</h4>
                    <p>{description}</p>
                </div>
            </SlideUp>
        </div>
    )
}