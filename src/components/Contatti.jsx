import FormContatti from "./FormContatti"
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome"
import { faUser, faEnvelope, faPhone, faLocationDot } from "@fortawesome/free-solid-svg-icons"
import { faGithub, faInstagram, faLinkedin } from "@fortawesome/free-brands-svg-icons"

const Contatti = () => {
    return (
        <>
            <section className="bg-vulcanized font-color-chiaro" >
                        <div className="titoli-container">
                            <h2 className="title">Contacts</h2>
                            <h3 className="subtitle">Let's get in touch</h3>
                        </div>
                <div className="contatti-container">

                    <div className="contatti-info">

                        {/* Icone Contatti */}
                        <div className="contatti-social-icons">

                            {/* Github */}
                            <FontAwesomeIcon icon={faGithub} className="social-icon" data-social="GitHub" />
                            {/* Linkedin */}
                            <FontAwesomeIcon icon={faLinkedin} className="social-icon" data-social="Linkedin" />
                            {/* Instagram */}
                            <FontAwesomeIcon icon={faInstagram} className="social-icon" data-social="Instagram" />


                        </div>
                        {/* Fine Icone Contatti */}
                        <div className="contatti-info-info">
                            <div className="contatti-info-icon-container">
                                <FontAwesomeIcon icon={faEnvelope} className="contatti-info-icon" />
                                <a href="mailto:pintilie.geani@yahoo.it">
                                    pintilie.geani@yahoo.it
                                </a>
                            </div>

                            <div className="contatti-info-icon-container">
                                <FontAwesomeIcon icon={faPhone} className="contatti-info-icon" />
                                <a href="tel:+393921106419">
                                    +39 3921106419
                                </a>
                            </div>

                            <div className="contatti-info-icon-container">
                                <FontAwesomeIcon icon={faLocationDot} className="contatti-info-icon" />
                                <a href="https://www.google.com/maps/search/?api=1&query=Spinea+Venezia"
                                    target="_blank"
                                    rel="noopener noreferrer">
                                    30038 Spinea (VE), Italia
                                </a>
                            </div>
                        </div>
                    </div>
                    <div className="bg-neoTokio">
                        <FormContatti />
                    </div>
                </div>
            </section>
        </>
    )
}

export default Contatti