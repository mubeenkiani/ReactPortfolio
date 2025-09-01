import React from 'react'
import profile from "../../assets/images/about/profile.jpg"
import { RiMailSendLine } from '@remixicon/react'
import SlideUp from '../../utlits/animations/slideUp'
const Summery = () => {
    return (
        <section id="about" className="about-single-area innerpage-single-area">
            <div className="container">
                <div className="row">
                    {/* <!-- START ABOUT IMAGE DESIGN AREA --> */}
                    <div className="col-lg-4">
                        <SlideUp>
                            <div className="about-image-part">
                                <img src={profile} alt="About Me" />
                            </div>
                        </SlideUp>
                    </div>
                    {/* <!-- / END ABOUT IMAGE DESIGN AREA -->
                    <!-- START ABOUT TEXT DESIGN AREA --> */}
                    <div className="col-lg-8">
                        <SlideUp>
                        <div className="about-content-part">
    <h2>
        I’m Mubeen Kiani, a PHP Laravel Developer.
    </h2>
    <p>
        I am a passionate web developer with 2 years of professional experience specializing in PHP and Laravel. I focus on building robust backend systems, developing dynamic web applications, and delivering clean, maintainable code.
    </p>
    <p>
        Over the past few years, I’ve worked on multiple full-stack projects involving RESTful APIs, user authentication systems, admin dashboards, and AJAX-powered interfaces. I enjoy solving complex problems and continuously strive to improve my development workflow using modern tools and best practices.
    </p>
    <div className="hero-btns">
       <a href="/contact" className="theme-btn">
    Get In Touch <i><RiMailSendLine size={16} /></i>
</a>

    </div>
</div>

                        </SlideUp>
                    </div>
                    {/* <!-- / END ABOUT TEXT DESIGN AREA --> */}
                </div>
            </div>
        </section>
    )
}

export default Summery