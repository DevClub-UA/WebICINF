import { Link } from "react-router"
import { ArrowRight } from "lucide-react"
import styles from "./NewsManager.module.css"

import { MainCard, SecondaryCard } from "./NewsCard"
import { ActivityCard } from "./ActivityCard"

function NewsManager() {
    return (
        <section>
            <header className="contentHeader">
                <h2>Noticias y Actividades Recientes</h2>
                <Link to="#" className="secondaryLink">Todas las Noticias <ArrowRight /></Link>
            </header>
            <article className={styles.newsContent}>
                <section className={styles.mainContent}>
                    <MainCard />
                    <SecondaryCard />
                </section>
                <section className={styles.secondaryContent}>

                </section>
                <section className={styles.activityContent}>
                    <ActivityCard />
                    <ActivityCard />
                    <ActivityCard />
                    <ActivityCard />
                </section>
            </article>
        </section>
    )
}

export default NewsManager