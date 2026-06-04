import { useState, useRef } from "react"

const Skills = () => {

    const skillsList = [
        {
            id: 1,
            nome: "React",
            icona: "/iconeOrbita/React.svg",
            levelRating: 4,
            descrizione: "Sviluppo con react da 1 anno, all'attivo ho circa 20 progetti. Animazioni, pagine statiche, SPA, elementi 3D"
        },
        {
            id: 2,
            nome: "JavaScript",
            icona: "/iconeOrbita/JavaScript.svg",
            levelRating: 4,
            descrizione: "Linguaggio principale di sviluppo, utilizzo ES6+ quotidianamente per logica frontend e backend."
        },
        {
            id: 3,
            nome: "HTML5",
            icona: "/iconeOrbita/HTML5.svg",
            levelRating: 5,
            descrizione: "Struttura semantica delle pagine web, markup accessibile e ottimizzato per SEO."
        },
        {
            id: 4,
            nome: "CSS3",
            icona: "/iconeOrbita/CSS3.svg",
            levelRating: 5,
            descrizione: "Styling avanzato con animazioni, flexbox, grid e variabili CSS. Buona cura del design responsivo."
        },
        {
            id: 5,
            nome: "Vue.js",
            icona: "/iconeOrbita/Vue.js.svg",
            levelRating: 3,
            descrizione: "Utilizzo di Vue 3 con Composition API per progetti di medie dimensioni e prototipi rapidi."
        },
        {
            id: 6,
            nome: "AngularJS",
            icona: "/iconeOrbita/AngularJS.svg",
            levelRating: 2,
            descrizione: "Conoscenza base del framework, esperienza su progetti legacy e introduzione ai fondamentali."
        },
        {
            id: 7,
            nome: "Node.js",
            icona: "/iconeOrbita/Node.js.svg",
            levelRating: 3,
            descrizione: "Sviluppo di server backend con gestione di API REST, middleware e autenticazione."
        },
        {
            id: 8,
            nome: "Express",
            icona: "/iconeOrbita/Express.svg",
            levelRating: 3,
            descrizione: "Creazione di API RESTful con Express, gestione delle route, CORS e connessione a database."
        },
        {
            id: 9,
            nome: "MySQL",
            icona: "/iconeOrbita/MySQL.svg",
            levelRating: 3,
            descrizione: "Progettazione e interrogazione di database relazionali, query complesse e gestione delle relazioni tra tabelle."
        },
        {
            id: 10,
            nome: "Git",
            icona: "/iconeOrbita/Git.svg",
            levelRating: 4,
            descrizione: "Versioning del codice con Git, gestione di branch, merge, rebase e collaborazione su GitHub."
        },
        {
            id: 11,
            nome: "Figma",
            icona: "/iconeOrbita/Figma.svg",
            levelRating: 3,
            descrizione: "Prototipazione di interfacce, design di componenti e collaborazione con il team su mockup e wireframe."
        },
        {
            id: 12,
            nome: "Adobe Photoshop",
            icona: "/iconeOrbita/Adobe Photoshop.svg",
            levelRating: 3,
            descrizione: "Editing di immagini, ottimizzazione di asset grafici e creazione di materiali visivi per il web."
        },
        {
            id: 13,
            nome: "Trello",
            icona: "/iconeOrbita/Trello.svg",
            levelRating: 4,
            descrizione: "Organizzazione del lavoro con metodologia Kanban, gestione di task e sprint in progetti personali e di team."
        }
    ]

    const iconeTotali = skillsList.length
    const [raggioOrbita, setRaggioOrbita] = useState("300px")
    const [orbitDuration, setOrbitDuration] = useState("80s")
    const timerRef = useRef(null)

    const handleExplosionAnimation = () => {
        clearTimeout(timerRef.current)

        setRaggioOrbita("200px")
        setOrbitDuration("0.6s")

        timerRef.current = setTimeout(() => {
            setRaggioOrbita("400px")
            setOrbitDuration("60s")
        }, 1500)
    }



    return (
        <>
            <section className="bg-vulcanized font-color-chiaro">

                <div className="titoli-container">
                    <h2 className="title">Skills</h2>
                    <h3 className="subtitle">Full-stack web developer</h3>
                </div>

                <div className="skills-container">
                    <div className="front-end-description"></div>

                    <div className="orbit-container">

                        <div
                            className="orbit"
                            style={{ "--orbit-duration": orbitDuration }}
                        >

                            {
                                skillsList.map((skill) => (
                                    <div 
                                    className="icon" 
                                    style={{ "--i": skill.id, "--radius": raggioOrbita, "--total": iconeTotali }}
                                    onClick={() => handleExplosionAnimation()}
                                    >
                                        <img className="iconaSVG" src={skill.icona} alt={skill.nome} />
                                    </div>
                                ))
                            }
                        </div>

                        <div className="inner-orbit">

                        </div>


                    </div>

                    <div className="back-end-description"></div>
                </div>

            </section>
        </>
    )
}

export default Skills