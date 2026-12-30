import { Link } from "react-router-dom";
import PageMeta from "../PageMeta.tsx";

const NotFound = () => (
    <>
        <PageMeta title="Page not found" noindex />
        <section className="hero">
            <div className="textHero container">
                <h2>Nothing here.</h2>
                <h3>That page doesn't exist. <Link to="/">Head home</Link> or <Link to="/projects">see my works.</Link></h3>
            </div>
            <div
                className="picHero"
                role="img"
                aria-label="Burnt-out ute abandoned in a wetland"
                style={{ backgroundImage: 'url(/images/car.webp)' }}
            />
        </section>
    </>
);

export default NotFound;
