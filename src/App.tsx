import { useEffect, useState } from "react";
import { BrowserRouter as Router, Routes, Route, Link, useLocation } from "react-router-dom";

import Header from "./Header.tsx";
import PageMeta from "./PageMeta.tsx";
import ProjectList from "./ProjectList.tsx";
import Artists from "./misc/Artists.tsx";
import NotFound from "./misc/404.tsx";
import Pics from "./misc/pics";
import { featuredPhotos } from "./data";
import "./App.css";

// Reset scroll on navigation so new pages open at the top.
const ScrollToTop = () => {
	const { pathname } = useLocation();
	useEffect(() => { window.scrollTo(0, 0); }, [pathname]);
	return null;
};

// Home page photo strip: a continuous loop. The track holds the photos twice and
// slides by half its width, so the seam never shows. Hover, focus or the button
// pauses it; with reduced motion it stays still and can be swiped instead.
const PhotoMarquee = () => {
	const [paused, setPaused] = useState(false);

	return (
		<section className="section photoStrip" aria-label="Photography">
			<div className="container sectionHead">
				<h2>Photography.</h2>
				<div className="stripActions">
					<button type="button" className="stripToggle" aria-pressed={paused} onClick={() => setPaused(p => !p)}>
						{paused ? "Play" : "Pause"}
					</button>
					<Link to="/misc/pics">View the gallery →</Link>
				</div>
			</div>
			<div className={`marquee${paused ? " paused" : ""}`}>
				<div className="marqueeTrack">
					{[0, 1].map(copy => featuredPhotos.map(({ src, alt, portrait }) => (
						<img
							key={`${copy}-${src}`}
							src={src}
							alt={copy === 0 ? alt : ""}
							aria-hidden={copy === 1 ? true : undefined}
							decoding="async"
							className={portrait ? "portrait" : undefined}
						/>
					)))}
				</div>
			</div>
		</section>
	);
};

const ContactCard = () => (
	<div className="card contactCard">
		<h3>Get in touch.</h3>
		<p>Questions about my work, collaborations or hackathons: send a message and I'll respond.</p>
		<a className="btn" href="mailto:business@travisevans.org">business@travisevans.org</a>
		<p><a href="https://github.com/TravisEvans">github.com/TravisEvans</a></p>
	</div>
);

// ____________ pages ____________

const Home = () => (
	<>
		<PageMeta title="Travis Evans" />
		<section className="homeHero">
			<img
				src="/images/mountain.webp"
				alt="Snow-capped mountain range above dark foothills"
				fetchPriority="high"
			/>
			<div className="homeHeroText container">
				<p className="eyebrow">Developer · Photographer · Designer</p>
				<h2>Design &amp; development portfolio.</h2>
				<p className="lede">I like design, I like logic, and I've built a career combining both. Every photo on this site is mine.</p>
			</div>
		</section>

		<section className="section light">
			<div className="container">
				<div className="sectionHead">
					<h2>Selected work.</h2>
					<Link to="/projects">All projects →</Link>
				</div>
				<ProjectList />
			</div>
		</section>

		<PhotoMarquee />

		<section className="section">
			<div className="container split">
				<div>
					<h2>About.</h2>
					<p>I'm a full-stack developer, currently building fleet management software, and finishing an IT degree at Charles Sturt University.</p>
					<p>Design is a big part of what led me to code, and why this site looks the way it does. <Link to="/about">More about me →</Link></p>
				</div>
				<ContactCard />
			</div>
		</section>
	</>
);

const Projects = () => (
	<>
		<PageMeta title="Projects" />
		<section className="pageHead">
			<div className="container">
				<h2>Projects.</h2>
				<p>Things I've built, shipped or am building.</p>
			</div>
		</section>

		<section className="section light">
			<div className="container">
				<ProjectList />
				<p className="afterList">Also: a <Link to="/misc/pics">photography portfolio</Link> of some of my favourite images.</p>
			</div>
		</section>
	</>
);

const About = () => (
	<>
		<PageMeta title="About" />
		<section className="hero">
			<div className="picHero forcePicHeroLeft" style={{ backgroundImage: "url(/images/lake.webp)" }} />
			<div className="textHero container">
				<h2>Who I am.<br />What I do.</h2>
				<h3>At least partially.</h3>
			</div>
		</section>

		<section id="about" className="section light">
			<div className="container narrow">
				<h3>Formally, Mr Travis Evans.</h3>
				<p>I'm a developer with a few extra skills: graphic design, marketing, SEO, and photography among them. Yes, the photos here are mine. I think they're nice.</p>
				<p>I work as a developer, currently on fleet management software, and I'm finishing an IT degree at Charles Sturt University. Outside of work and study, I've always cared about design. It's a big part of what led me here.</p>
				<p>Combining design and logic is a passion that has shaped my career, and most of my time tends to revolve around it.</p>
				<p>Feel free to browse <Link to="/projects">my works</Link>. Or if you feel similarly about design, you might enjoy <Link to="/misc/artists">these artists</Link>.</p>
			</div>
		</section>
	</>
);

const Contact = () => (
	<>
		<PageMeta title="Contact" />
		<section className="pageHead">
			<div className="container">
				<h2>Contact.</h2>
				<p>Or just go <Link to="/projects">look at my works.</Link></p>
			</div>
		</section>

		<section className="section light">
			<div className="container narrow">
				<ContactCard />
			</div>
		</section>
	</>
);

const Footer = () => (
	<footer>
		<div className="container footerRow">
			<p>&copy; {new Date().getFullYear()} Travis Evans</p>
			<p><a href="mailto:business@travisevans.org">Email</a> · <a href="https://github.com/TravisEvans">GitHub</a></p>
		</div>
	</footer>
);

const App = () => (
	<Router>
		<ScrollToTop />
		<div id="app-shell">
			<a className="skip-link" href="#app-main">Skip to content</a>
			<Header />
			<main id="app-main" tabIndex={-1}>
				<Routes>
					<Route path="/" element={<Home />} />
					<Route path="/projects" element={<Projects />} />
					<Route path="/contact" element={<Contact />} />
					<Route path="/about" element={<About />} />
					<Route path="/misc/artists" element={<Artists />} />
					<Route path="/misc/pics" element={<Pics />} />
					<Route path="*" element={<NotFound />} />
				</Routes>
			</main>
			<Footer />
		</div>
	</Router>
);

export default App;
