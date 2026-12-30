import PageMeta from "../PageMeta.tsx";
import { photos } from "../data";

const Pics = () => (
    <>
        <PageMeta title="Photography" />
        <section className="pageHead">
            <div className="container">
                <h2>Photography.</h2>
                <p>Some favourite images of mine.</p>
            </div>
        </section>

        <section className="gallery" aria-label="Photo gallery">
            {photos.map(({ src, alt, position, portrait }) => (
                <img
                    key={src}
                    src={src}
                    alt={alt}
                    loading="lazy"
                    decoding="async"
                    className={portrait ? "portrait" : undefined}
                    style={position ? { objectPosition: position } : undefined}
                />
            ))}
        </section>
    </>
);

export default Pics;
