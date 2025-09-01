import React, { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import Marquee from "react-fast-marquee"
import {
    RiFacebookCircleFill,
    RiTwitterXLine,
    RiLinkedinFill,
    RiInstagramLine,
    RiCircleFill,
    RiDownloadLine
} from '@remixicon/react'
import profile from "../../assets/images/about/profile.jpg"
import lar from "../../assets/images/client-logos/lar.png"
import php from "../../assets/images/client-logos/php.png"
import react from "../../assets/images/client-logos/react.png"
import sql from "../../assets/images/client-logos/sql.png"
import bs from "../../assets/images/client-logos/bs.png"
import html from "../../assets/images/client-logos/html.png"

import tat from "../../assets/images/client-logos/tat.png"
import SlideUp from '../../utlits/animations/slideUp'

const Hero = () => {
    const [showInput, setShowInput] = useState(false)
    const [email, setEmail] = useState("")
    const [followers, setFollowers] = useState([])  // This will now be fetched from the database
    const [error, setError] = useState("")

    // Fetch follower count from the backend (API)
    useEffect(() => {
        fetch("http://localhost:5000/followers")
            .then(res => res.json())
            .then(data => setFollowers(Array(data.total).fill(null)))
            .catch(() => setFollowers([]))
    }, [])

    // Handle Follow Button Click
    const handleFollowClick = () => {
        setShowInput(true)
        setError("")
    }

    // Confirm follow and update backend
    const confirmFollow = () => {
        if (!email) {
            setError("Please enter your email.")
            return
        }

        fetch("http://localhost:5000/followers", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ email }),
        })
            .then(res => res.json())
            .then(data => {
                if (data.error) {
                    setError(data.error)
                } else {
                    setFollowers(prev => [...prev, null])  // Add new follower to the list
                    setEmail("")
                    setShowInput(false)
                    setError("")
                }
            })
            .catch(() => setError("Something went wrong. Please try again."))
    }

    return (
        <section id="about" className="about-area">
            <div className="container">
                <div className="row">
                    <div className="col-lg-4">
                        <SlideUp>
                            <div className="about-image-part">
                                <img src={profile} alt="About Me" />
                                <h2>Mubeen Kiani</h2>

                                <div style={{ textAlign: 'center', fontWeight: 'bold', margin: '5px 0', fontSize: '16px' }}>
                                    Follower: {followers.length}
                                </div>

                                <div
                                    className="about-buttons"
                                    style={{
                                        display: 'flex',
                                        gap: '10px',
                                        justifyContent: 'center',
                                        margin: '10px 0',
                                        flexWrap: 'wrap',
                                        alignItems: 'center'
                                    }}
                                >
                                    {/* <button
                                        onClick={handleFollowClick}
                                        style={{
                                            backgroundColor: '#eb5d3a',
                                            color: '#fff',
                                            border: 'none',
                                            padding: '4px 15px',
                                            borderRadius: '5px',
                                            cursor: 'pointer'
                                        }}
                                    >
                                        Follow
                                    </button> */}

                                    <a
                                        href="https://wa.me/923013106126"
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        style={{
                                            backgroundColor: '#000',
                                            color: '#fff',
                                            border: '1px solid #fff',
                                            padding: '4px 15px',
                                            borderRadius: '5px',
                                            cursor: 'pointer',
                                            textDecoration: 'none',
                                            transition: 'all 0.3s ease'
                                        }}
                                        onMouseEnter={e => {
                                            e.target.style.backgroundColor = '#eb5d3a'
                                            e.target.style.borderColor = '#eb5d3a'
                                        }}
                                        onMouseLeave={e => {
                                            e.target.style.backgroundColor = '#000'
                                            e.target.style.borderColor = '#fff'
                                        }}
                                    >
                                        Get In Touch
                                    </a>
                                </div>

                                {showInput && (
                                    <div style={{ textAlign: 'center', marginBottom: '10px' }}>
                                        <input
                                            type="email"
                                            value={email}
                                            onChange={e => setEmail(e.target.value)}
                                            placeholder="Enter your email"
                                            style={{
                                                padding: '4px 10px',
                                                borderRadius: '5px',
                                                border: '1px solid #ccc',
                                                marginBottom: '5px',
                                                color: '#000',
                                                width: '80%'
                                            }}
                                        />
                                        <br />
                                        <button
                                            onClick={confirmFollow}
                                            style={{
                                                backgroundColor: '#eb5d3a',
                                                color: '#fff',
                                                border: 'none',
                                                padding: '4px 15px',
                                                borderRadius: '5px',
                                                cursor: 'pointer',
                                                marginTop: '5px'
                                            }}
                                        >
                                            Confirm
                                        </button>
                                        {error && <div style={{ color: 'red', marginTop: '5px' }}>{error}</div>}
                                    </div>
                                )}

                                <p>A Front-End Developer and Back-End Developer specializing in Laravel PHP.</p>
                                <div className="about-social text-center">
                                    <ul>
                                        <li><Link to="https://www.facebook.com/profile.php?id=100082672683742&mibextid=ZbWKwL"><RiFacebookCircleFill size={20} /></Link></li>
                                        <li><Link to="https://x.com/Mubeenkiani1?t=9T00Pg6x49suOBpBVL_W4w&s=09"><RiTwitterXLine size={20} /></Link></li>
                                        <li><Link to="https://www.linkedin.com/in/mubeen-kiani-2664b9299"><RiLinkedinFill size={20} /></Link></li>
                                        <li><Link to="https://www.instagram.com/mubeen_kiani01"><RiInstagramLine size={20} /></Link></li>
                                    </ul>
                                </div>
                            </div>
                        </SlideUp>
                    </div>

                    <div className="col-lg-8">
                        <SlideUp>
                            <div className="about-content-part">
                                <p>Hello There!</p>
                                <h2>
                                    I'm Mubeen Kiani, a backend developer specializing in PHP Laravel with strong frontend skills.
                                </h2>
                                <div className="adress-field">
                                    <ul>
                                        <li className='d-flex align-items-center'><i><RiCircleFill size={14} /></i> Available for Your Work</li>
                                    </ul>
                                </div>
                                <div className="hero-btns">
                                    <Link to="/contact" className="theme-btn">Download CV <i><RiDownloadLine size={16} /></i></Link>
                                </div>
                            </div>
                        </SlideUp>

                        <SlideUp>
                            <div className="about-content-part-bottom">
                                <h2>Skill That I Have :</h2>
                                <div className="company-list">
                                    <div className="scroller">
                                        <div className="scroller__inner">
                                            <Marquee>
                                                <img src={lar} alt="" width={140} />
                                                <img src={php} alt="" width={120} />
                                                <img src={react} alt="" width={120} />
                                                <img src={sql} alt="" width={180} />
                                                <img src={bs} alt="" width={130} />
                                                <img src={html} alt="" width={130} />
                                            </Marquee>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </SlideUp>
                    </div>
                </div>
            </div>
        </section>
    )
}

export default Hero;
