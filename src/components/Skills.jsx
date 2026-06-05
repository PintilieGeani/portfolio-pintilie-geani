import { useState, useRef } from "react"
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faStar } from '@fortawesome/free-solid-svg-icons'
import { div } from "motion/react-client"
import { motion, AnimatePresence } from "motion/react"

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
    const [raggioOrbita, setRaggioOrbita] = useState("250px")
    const [orbitDuration, setOrbitDuration] = useState("80s")
    const [selectedSkill, setSelectedSkill] = useState({})
    const [cardVisible, setCardVisible] = useState(false)
    const timersRef = useRef([])

    const handleExplosionAnimation = () => {
        timersRef.current.forEach(clearTimeout)
        timersRef.current = []

        const schedule = (delay, fn) => {
            timersRef.current.push(setTimeout(fn, delay))
        }

        setCardVisible(false)
        setRaggioOrbita("200px")
        setOrbitDuration("2s")

        schedule(150, () => setOrbitDuration("1.8s"))
        schedule(300, () => setOrbitDuration("1.4s"))
        schedule(450, () => setOrbitDuration("1s"))
        schedule(600, () => setOrbitDuration("0.7s"))
        schedule(750, () => setOrbitDuration("0.45s"))
        schedule(850, () => setOrbitDuration("0.25s"))

        schedule(900, () => {
            setRaggioOrbita("300px")
            setOrbitDuration("80s")
        })

        schedule(900, () => {
            setCardVisible(true)
        })
    }

    const closeExplosion = () => {
        setRaggioOrbita("250px")
        setOrbitDuration("80s")
        setCardVisible(false)
    }


    const createRatingStars = (rating) => {
        return Array.from(
            { length: 5 },
            (_, i) => i < rating ? "Skill" : "notSkill"
        )
    }




    return (
        <>
            <section className="bg-vulcanized font-color-chiaro" id="skills" onClick={() => closeExplosion()}>

                <div className="titoli-container">
                    <h2 className="title">Skills</h2>
                    <h3 className="subtitle">Full-stack web developer</h3>
                </div>

                <div className="skills-container">
                    <div className="front-end-description">
                        <h3>Front-end</h3>
                        <p>Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book</p>
                    </div>
                    <div className="orbit-container">

                        <div
                            className="orbit"
                            style={{ "--orbit-duration": orbitDuration }}
                        >

                            {
                                skillsList.map((skill) => (
                                    <div
                                        key={skill.id}
                                        className="icon"
                                        style={{ "--i": skill.id, "--radius": raggioOrbita, "--total": iconeTotali }}
                                        onClick={(e) => {
                                            e.stopPropagation()
                                            handleExplosionAnimation()
                                            setSelectedSkill(skill)
                                        }}
                                    >
                                        <img className="iconaSVG" src={skill.icona} alt={skill.nome} />
                                    </div>
                                ))
                            }
                        </div>

                        <div className="inner-orbit">


                            <AnimatePresence>
                                {cardVisible && (
                                    <motion.div
                                        className="orbit-card"
                                        initial={{
                                            scale: 0,
                                            opacity: 0,
                                        }}
                                        animate={{
                                            scale: 1,
                                            opacity: 1,
                                        }}
                                        exit={{
                                            scale: 0,
                                            opacity: 0,
                                        }}
                                        transition={{
                                            type: "spring",
                                            stiffness: 100,
                                            damping: 15,
                                            mass: 0.9,
                                        }}
                                    >
                                        <div className="orbit-card-header">
                                            <img src={selectedSkill.icona} alt={selectedSkill.name} />
                                            <p>{selectedSkill.nome}</p>
                                        </div>
                                        <div className="orbit-card-rating">
                                            {createRatingStars(selectedSkill.levelRating).map((rating) => (
                                                <div>
                                                    {rating === "Skill"
                                                        ? <FontAwesomeIcon icon={faStar} className="skilled-star" />
                                                        : <FontAwesomeIcon icon={faStar} className="not-skilled-star" />}
                                                </div>
                                            ))}
                                        </div>
                                        <div className="orbit-card-text">
                                            <p>{selectedSkill.descrizione}</p>
                                        </div>
                                    </motion.div>
                                )}
                            </AnimatePresence>


                        </div>


                    </div>

                    <div className="back-end-description">
                        <h3>Back-end</h3>
                        <p>
                           Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book. 
                        </p>
                    </div>
                </div>

            </section >
        </>
    )
}

export default Skills