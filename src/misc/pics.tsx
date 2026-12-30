import PageMeta from "../PageMeta.tsx";

// Alt text is descriptive; edit to taste.
const photos = [
    { src: "/images/car.webp", alt: "Burnt-out ute abandoned in a wetland" },
    { src: "/images/field.webp", alt: "Roadside paddock and gum trees under a grey sky" },
    { src: "/images/lake.webp", alt: "Ducks on a still lake below cloud-covered mountains" },
    { src: "/images/mountain.webp", alt: "Snow-capped mountain range above dark foothills", position: "top center" },
    { src: "/images/don.webp", alt: "Man walking along a grassy ridge against the sky" },
    { src: "/images/bright.webp", alt: "Performer on stage with a microphone under coloured lights", position: "top center" },
    { src: "/images/jpTree.webp", alt: "Bare cherry trees in a Japanese park" },
    { src: "/images/jpTree2.webp", alt: "Park pond with trees and city towers behind", position: "top center" },
    { src: "/images/jpSnow.webp", alt: "Snow falling past trees at night" },
    { src: "/images/jpGate.webp", alt: "Torii gate and stone lanterns in snow", position: "top center" },
    { src: "/images/jpGuy.webp", alt: "Person in a red coat on a Japanese street at night" },
    { src: "/images/jpGuy2.webp", alt: "Person outside a shopfront with Japanese signage" },
];

const Pics = () => (
    <>
        <PageMeta title="Photography" />
        <section className="hero textOnly">
            <div className="textHero container">
                <h2>Some favourite images of mine.</h2>
            </div>
        </section>

        <section className="gallery" aria-label="Photo gallery">
            {photos.map(({ src, alt, position }) => (
                <img
                    key={src}
                    src={src}
                    alt={alt}
                    loading="lazy"
                    decoding="async"
                    style={position ? { objectPosition: position } : undefined}
                />
            ))}
        </section>
    </>
);

export default Pics;
