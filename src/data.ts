// Shared content for the home page, projects page and gallery.

export interface Project {
    tag: string;
    name: string;
    blurb: string;
    href?: string;
    // Router link inside the site rather than an external URL.
    internal?: boolean;
    // Hidden until there's a demo, screenshot or link to show. Flip to bring back.
    hidden?: boolean;
}

export const projects: Project[] = [
    {
        tag: "Web app",
        name: "Rivals",
        hidden: true,
        blurb: "Exercise tracker for groups and solo training, built to keep people consistent. Invite-only: get in touch for a demo login.",
        href: "https://rivals.travisevans.org",
    },
    {
        tag: "Web app",
        name: "Universal chat",
        hidden: true,
        blurb: "Realtime public chat on Node.js, built to test realtime database integration. I also thought it'd be funny.",
        href: "https://chat.travisevans.org",
    },
    {
        tag: "Game",
        name: "PSX-style game",
        hidden: true,
        blurb: "Low-poly 3D game in Godot 4, with models in Blender and textures in Aseprite. In progress.",
    },
    {
        tag: "Hardware",
        name: "Wireless Corne",
        hidden: true,
        blurb: "Self-built 42-key wireless split keyboard: custom PCB, ZMK firmware.",
    },
    {
        tag: "Web",
        name: "This site",
        blurb: "React, TypeScript and Vite on Firebase Hosting. Source on GitHub.",
        href: "https://github.com/TravisEvans/portfolio",
    },
    {
        tag: "Photography",
        name: "Photo gallery",
        blurb: "Some favourite images of mine.",
        href: "/misc/pics",
        internal: true,
    },
];

export const visibleProjects = projects.filter(p => !p.hidden);

// The home page shows its work section once there are at least two external projects to show.
export const showHomeWork = visibleProjects.filter(p => !p.internal).length >= 2;

export interface Photo {
    src: string;
    alt: string;
    position?: string;
    portrait?: boolean;
}

// Alt text is descriptive; edit to taste.
export const photos: Photo[] = [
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
    { src: "/images/jpGuy.webp", alt: "Person in a red coat on a Japanese street at night", portrait: true },
    { src: "/images/jpGuy2.webp", alt: "Person outside a shopfront with Japanese signage", portrait: true },
];

// A few for the home page strip.
export const featuredPhotos = [0, 10, 9, 5, 8].map(i => photos[i]);
