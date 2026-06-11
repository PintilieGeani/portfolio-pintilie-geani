import ProjectComponent from "./ProjectComponent"

const Projects = () => {
    return (
        <>
        <section className="bg-neoTokio ">
            <div className="titoli-container">
                <h2 className="title">Projects</h2>
                <h3 className="subtitle">Between code & design</h3>
            </div>
            <ProjectComponent titolo={"QH Apartments"} sottotitolo={"Apartments management system"} descrizione={"Lorem ipsum dolor, sit amet consectetur adipisicing elit. Quis est blanditiis in amet praesentium aspernatur enim incidunt id dolor et, ut temporibus quo sapiente dignissimos provident perferendis magnam ipsum veniam. Ab ad magnam neque dolorum. In eligendi, eos, asperiores fuga praesentium inventore cum perferendis excepturi provident dolore qui voluptatem deserunt reiciendis illo saepe placeat sed ducimus numquam tempore quisquam dolores? Inventore perferendis autem fuga optio vitae a provident. Molestiae, aliquid voluptatem! Incidunt, reiciendis deserunt tempore eveniet, nisi obcaecati ipsam, voluptates quia quae doloribus ad quo rem iure nam adipisci accusamus. A ducimus quos distinctio maxime in, blanditiis accusantium inventore perspiciatis illo nam consectetur, laborum consequatur vel vero quaerat. Soluta sint atque voluptatem earum adipisci dignissimos consequuntur nisi tempore nesciunt! Provident."} versioneDesktop={"/progetti/QH-da-desktop.png"} versioneMobile={"/progetti/QH-da-mobile.png"}/>

             <ProjectComponent titolo={"Whispering Grimoire"} sottotitolo={"Apartments management system"} descrizione={"Lorem ipsum dolor, sit amet consectetur adipisicing elit. Quis est blanditiis in amet praesentium aspernatur enim incidunt id dolor et, ut temporibus quo sapiente dignissimos provident perferendis magnam ipsum veniam. Ab ad magnam neque dolorum. In eligendi, eos, asperiores fuga praesentium inventore cum perferendis excepturi provident dolore qui voluptatem deserunt reiciendis illo saepe placeat sed ducimus numquam tempore quisquam dolores? Inventore perferendis autem fuga optio vitae a provident. Molestiae, aliquid voluptatem! Incidunt, reiciendis deserunt tempore eveniet, nisi obcaecati ipsam, voluptates quia quae doloribus ad quo rem iure nam adipisci accusamus. A ducimus quos distinctio maxime in, blanditiis accusantium inventore perspiciatis illo nam consectetur, laborum consequatur vel vero quaerat. Soluta sint atque voluptatem earum adipisci dignissimos consequuntur nisi tempore nesciunt! Provident."} versioneDesktop={"/progetti/QH-da-desktop.png"} versioneMobile={"/progetti/QH-da-mobile.png"} reverse={true}/>
        </section>
        </>
    )
}

export default Projects