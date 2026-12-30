import { useEffect } from "react";
import { BrowserRouter as Router, Routes, Route, Link, useLocation } from "react-router-dom";

import Header from "./Header.tsx";
import PageMeta from "./PageMeta.tsx";
import Artists from "./misc/Artists.tsx";
import NotFound from "./misc/404.tsx";
import Pics from "./misc/pics";
import "./App.css";

// Reset scroll on navigation so new pages open at the top.
const ScrollToTop = () => {
	const { pathname } = useLocation();
	useEffect(() => { window.scrollTo(0, 0); }, [pathname]);
	return null;
};

// ____________ pages ____________

const Home = () => (
	<>
		<PageMeta title="Travis Evans" />
		<section className="hero">
			<div className="textHero container">
				<h2>Design & development portfolio.</h2>
				<h3><Link to="/projects">See my works.</Link></h3>
			</div>
			<div className="picHero" style={{ backgroundImage: "url(/images/lake.webp)" }} />
		</section>

		<section id="overview" className="section light">
			<div className="container">
				<h3>Overview.</h3>
				<p>
					This site is a display of my professional development. <br />
					I'm a full-stack developer, currently building fleet management software, and finishing an IT degree at Charles Sturt University.
				</p>
				<p>A brief overview of what I do:</p>
				<ul>
					<li>
						<h4>Development</h4>
						<p>
							Full-stack development work. I like design, I like logic, and I've developed a career in combining both.
						</p>
					</li>
					<li>
						<h4>Photography</h4>
						<p>
							Everyone can take a photo. I take them well, and have displayed my own images across this site.
						</p>
					</li>
					<li>
						<h4>Graphic design</h4>
						<p>
							Closely related to the above, though developed separately. It's an accommodation for my love for design.
						</p>
					</li>
				</ul>
			</div>
		</section>

		<section id="brief" className="section">
			<div className="container narrow">
				<h3>Notable works</h3>
				<ul className="noteableList">
					<li><a href="https://chat.travisevans.org">Universal public chat app</a></li>
					<li><a href="https://rivals.travisevans.org">Rivals exercise tracker</a></li>
				</ul>
			</div>
		</section>
	</>
);

const Projects = () => (
	<>
		<PageMeta title="Projects" />
		<section className="hero textOnly">
			<div className="textHero container">
				<h2>Projects.</h2>
				<h3>Browse, enjoy.</h3>
			</div>
		</section>

		{/* Portfolio */}
		<section className="section light">
			<div className="container narrow">
				<h3 className="projectHeading"><a href="https://github.com/TravisEvans/portfolio">The website you're on.</a></h3>
				<span className="projectLink">github.com/TravisEvans/portfolio</span>
				<p>I realised I had no portfolio of works to easily show anyone. <br />With this realisation, I began to develop a portfolio.<br />Welcome to the portfolio.</p>
			</div>
		</section>

		{/* Chat App */}
		<section className="section dark">
			<div className="container narrow">
				<h3 className="projectHeading"><a href="https://chat.travisevans.org">Universal general chat.</a></h3>
				<span className="projectLink">chat.travisevans.org</span>
				<p>I thought to make something to test realtime database integration with Node.js. <br />I also thought it'd be funny.</p>
			</div>
		</section>

		{/* Rivals */}
		<section className="section">
			<div className="container narrow">
				<h3 className="projectHeading"><a href="https://rivals.travisevans.org">Rivals minimal exercise tracker.</a></h3>
				<span className="projectLink">rivals.travisevans.org</span>
				<p>A scalable project for group or individual exercise tracking, designed to increase exercise consistency. <br />Invite-only for now: <Link to="/contact">get in touch</Link> for a demo login.</p>
			</div>
		</section>

		{/* Photography */}
		<section className="section light">
			<div className="container narrow">
				<h3 className="projectHeading"><Link to="/misc/pics">Photography portfolio.</Link></h3>
				<span className="projectLink">travisevans.org/misc/pics</span>
				<p>A portfolio of some of my favourite images.</p>
			</div>
		</section>
	</>
);

const About = () => (
	<>
		<PageMeta title="About" />
		<section className="hero">
			<div className="picHero forcePicHeroLeft" style={{ backgroundImage: "url(/images/mountain.webp)", backgroundPosition: "top center" }} />
			<div className="textHero container">
				<h2>Who I am.<br />What I do.</h2>
				<h3>At least partially.</h3>
			</div>
		</section>

		<section id="about" className="section light">
			<div className="container">
				<h3>Formally, Mr Travis Evans.</h3>
				<p>I'm a developer with a few extra skills: graphic design, marketing, SEO, and photography among them.<br />
					Yes, the photos here are mine. I think they're nice.</p>
				<p>I work as a developer, currently on fleet management software, and I'm finishing an IT degree at Charles Sturt University.<br />
					Outside of work and study, I've always cared about design. It's a big part of what led me here, and why this site looks the way it does.</p>
				<p>Combining design and logic is a passion that has shaped my career.<br />
					Most of my time tends to revolve around this passion.</p>
				<p>Feel free to browse <Link to="/projects">my works</Link>. Or if you feel similarly about design, you might enjoy <Link to="/misc/artists">these artists</Link>.</p>
			</div>
		</section>
	</>
);

const Contact = () => (
	<>
		<PageMeta title="Contact" />
		<section className="hero">
			<div className="picHero forcePicHeroLeft" style={{ backgroundImage: "url(/images/field.webp)" }} />
			<div className="textHero container">
				<h2>Get in touch.</h2>
				<h3>Or just go <Link to="/projects">look at my works.</Link></h3>
			</div>
		</section>

		<section id="contact" className="section light">
			<div className="container narrow">
				<h3>Contacting me.</h3>
				<p>I'm open to freelance work, hackathons, or other enquiries.</p>
				<p>Feel free to send a message, and I will respond.</p>
				<p>Email me: <a href="mailto:business@travisevans.org">business@travisevans.org</a></p>
				<p>GitHub: <a href="https://github.com/TravisEvans">github.com/TravisEvans</a></p>
			</div>
		</section>
	</>
);

const Footer = () => (
	<footer>
		<div className="container narrow">
			<p>&copy; {new Date().getFullYear()} Travis Evans</p>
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
