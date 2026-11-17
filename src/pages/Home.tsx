import { Link } from "react-router"

import NewsManager from "../components/NewsManager.tsx"
import InterestGroups from "../components/InterestGroups.tsx"
import FacultyManager from "../components/FacultyManager.tsx"


import HeroWallpaper from "../assets/images/wallpaper1.jpg"

function Home() {
    return (
        <main className="home">
            <header className="hero">    
                <hgroup>
                    <h1>Innovación, Software y Liderazgo Tecnológico</h1>
                    <p>Subtitulo</p>
                </hgroup>
            </header>
            <div className="homeContent">
                <section>
                    <h2>Malla Curricular</h2>
                </section>
                <NewsManager />
                <FacultyManager />
                <InterestGroups />
            </div>
        </main>
    )
}

export default Home