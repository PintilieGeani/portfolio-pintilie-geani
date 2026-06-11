import { FontAwesomeIcon } from "@fortawesome/react-fontawesome"
import { faArrowRight } from "@fortawesome/free-solid-svg-icons"

const ProjectComponent = ({titolo, sottotitolo, descrizione, reverse = false, versioneDesktop, versioneMobile, gitHubLink}) => {
  return(
    <>
    <div className={`projects-container ${reverse ? "reverse" : ""}`}>
        <div className="projects-versions-container">
            <div className="projects-desktop-version">
                <img src={versioneDesktop} alt={titolo} />
            </div>
            <div className="projects-mobile-version">
                <img src={versioneMobile} alt={titolo} />
            </div>
        </div>
        <div className="projects-text">
            <div className="projects-title-container">
                <h3>{titolo}</h3>
                <h4>{sottotitolo}</h4>
            </div>
            <div className="projects-description">
                <p>{descrizione}</p>
            </div>
            <div className="projects-button">
                <div className="btn-primary">
                    <button>Discover More <FontAwesomeIcon icon={faArrowRight} className="arrow-icon" /></button>
                </div>
            </div>
        </div>
    </div>
    </>
  )  
}

export default ProjectComponent