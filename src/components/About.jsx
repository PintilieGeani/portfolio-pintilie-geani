const About = () => {
    return (
        <>
            <section className="bg-neoTokio" id="about">
                <div className="titoli-container">
                    <h2 className="title">About</h2>
                    <h3 className="subtitle">Meet my two sides</h3>
                </div>
                <div className="about-foto-container body-container">
                    <div className="about-developer">
                        <div className="titoli-container">
                            <h4 className="about-title">Dev</h4>
                            <h5 className="about-subtitle">By Day</h5>
                        </div>
                        <div className="about-text">
                            <p>I build immersive digital experiences where creativity meets precision. My approach to development combines clean architecture, modern design, and attention to every interaction, transforming ideas into interfaces that feel dynamic, intuitive, and alive. Constantly learning and evolving, I see every project as an opportunity to push my skills further and craft experiences that leave a lasting impact.</p>
                        </div>
                    </div>
                    <div className="about-boxing">
                        <div className="titoli-container">
                            <h4 className="about-title">Boxing Coach</h4>
                            <h5 className="about-subtitle">By Night</h5>
                        </div>
                        <div className="about-text">
                            <p>Boxing shaped my mindset long before development became part of my life. Through discipline, consistency, and resilience, I learned how to stay focused under pressure and push beyond limits. As a boxing coach, I value dedication, self-control, and constant growth — principles that continue to influence both my personal life and the way I approach every challenge.</p>
                        </div>
                    </div>
                </div>
            </section>
        </>
    )
}

export default About