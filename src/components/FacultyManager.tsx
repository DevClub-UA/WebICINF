import styles from "./FacultyManager.module.css"
import DummyProfile from "../assets/images/dummy-profile.webp"


function FacultyCard() {
    return (
        <article className={styles.facultyCard}>
            <figure className={styles.facultyImage}>
                <img src={DummyProfile} alt="" />
            </figure>
            <section>
                <p className={styles.facultyCardName}>Nombre Apellidos</p>
                <p className={styles.facultyCardGrade}>Grado Academico</p>
                <p className={styles.facultyCardGrade}>Cargo Academico</p>
                <p>Link</p>
            </section>
        </article>
    )
}


function FacultyManager() {
    return (
        <section>
            <header>
                <h2>Cuerpo Docente y Directiva</h2>
            </header>
            <section className={styles.facultyCardWrapper}>
                <FacultyCard />
                <FacultyCard />
                <FacultyCard />
            </section>
        </section>
    )
}

export default FacultyManager