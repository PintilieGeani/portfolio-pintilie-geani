const AppFooter = () =>{
    return(
        <>
        <footer>
            {/* Titolo del footer */}
            <div className="footer-title">
                <h2>Pintilie Geani</h2>
            </div>
            <div className="footer-info-container">
                {/* Immagine */}
                <div className="footer-img">
                    <img src="./footer.png" alt="Footer" />
                </div>
                {/* Sottotitolo e socials */}
                <div className="footer-subtitle-social">
                    <h3>Mode than code</h3>
                    <h4>a reflection of <span>passion</span> and <span>discipline</span>.</h4>
                </div>
                {/* Link */}
                <div className="footer-links"></div>
            </div>
        </footer>
        </>
    )
}

export default AppFooter