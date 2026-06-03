const About = () => {
    return (
        <>
            <section className="bg-neoTokio">
                <div className="titoli-container">
                    <h2 className="title">About</h2>
                    <h3 className="subtitle">Meet my two sides</h3>
                </div>
                <div className="about-foto-container">
                    <div className="about-developer">
                        <img src="/about/developer.png" alt="developer" />
                    </div>
                    <div className="about-boxing">
                        <img src="/about/boxing.png" alt="boxing" />
                    </div>
                </div>
            </section>
        </>
    )
}

export default About