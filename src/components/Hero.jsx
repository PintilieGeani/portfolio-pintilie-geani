import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faArrowRight } from '@fortawesome/free-solid-svg-icons'

const Hero = () => {
    return (
        <div className="hero-container">
            <div className="hero-text-overlay">
                <div className="hero-text">
                    <h4>Pintilie Geani</h4>
                    <h1>Web Developer</h1>
                    <div className="inovation">
                        <p>Innovation</p>
                    </div>

                    <div className="design">
                        <p>Design</p>
                    </div>

                </div>


            </div>
            <div className="hero-footer">
                <div className="btn-primary">
                    <button>Discover More <FontAwesomeIcon icon={faArrowRight} className="arrow-icon" /></button>
                </div>

                <div className="hero-description">
                    <p>Built from <span>passion</span>, sharpened through <span>discipline</span>, refined with <span>endless dedication</span>.</p>
                </div>
            </div>
            <img className="hero-soggetto" src="/isolato.png" alt="Isolato" />
        </div>
    )
}

export default Hero