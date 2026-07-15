
import { useEffect, useState } from 'react'

const AppHeader = () => {

    const [scrolled, setScrolled] = useState(false)


    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 0) // esempio: true se scrolli oltre 50px
        }

        window.addEventListener("scroll", handleScroll)

        return () => window.removeEventListener("scroll", handleScroll)

    }, [])

    return (
        <>
            <header>
                <nav className={scrolled ? "scrolled" : ""}>
                    <a href="#about">About</a>
                    <a href="#skills">Skills</a>
                    <a href="">Projects</a>
                    <a href="">Contacts</a>
                </nav>
            </header>
        </>
    )
}

export default AppHeader