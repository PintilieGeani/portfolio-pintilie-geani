import FormContatti from "./FormContatti"

const Contatti = () => {
    return (
        <>
            <section className="bg-neoTokio" >
                        <div className="titoli-container">
                            <h2 className="title">Contacts</h2>
                            <h3 className="subtitle">Let's get in touch</h3>
                        </div>
                <div className="contatti-container">
                    <div className="contatti-info">
                    </div>
                    <div className="contatti-form-container bg-vulcanized font-color-chiaro">
                        <FormContatti/>
                    </div>
                </div>
            </section>
        </>
    )
}

export default Contatti