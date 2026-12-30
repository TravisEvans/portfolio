import { useState, useEffect } from "react";
import { NavLink, Link, useLocation } from "react-router-dom";
import { IoIosMenu, IoIosClose } from "react-icons/io";

const links = [
    { to: "/", label: "Home" },
    { to: "/projects", label: "Projects" },
    { to: "/misc/pics", label: "Photos" },
    { to: "/about", label: "About" },
    { to: "/contact", label: "Contact" },
];

const Header = () => {
    const [open, setOpen] = useState(false);
    const { pathname } = useLocation();

    // Close the mobile menu on navigation and on Escape.
    useEffect(() => { setOpen(false); }, [pathname]);
    useEffect(() => {
        if (!open) return;
        const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") setOpen(false); };
        window.addEventListener("keydown", onKey);
        return () => window.removeEventListener("keydown", onKey);
    }, [open]);

    const navLinks = links.map(({ to, label }) => (
        <NavLink key={to} to={to} end={to === "/"}>{label}</NavLink>
    ));

    return (
        <header className={pathname === "/" ? "overHero" : undefined}>
            <div className="container headerBar">
                <div className="brand">
                    <h1><Link to="/">Travis Evans</Link></h1>
                    <p className="tagline">Portfolio of works</p>
                </div>

                <nav aria-label="Main" className="inlineNav">
                    {navLinks}
                </nav>

                <button
                    className="menuToggle"
                    aria-label={open ? "Close navigation" : "Open navigation"}
                    aria-expanded={open}
                    aria-controls="mobile-nav"
                    onClick={() => setOpen(prev => !prev)}
                >
                    {open ? <IoIosClose aria-hidden="true" /> : <IoIosMenu aria-hidden="true" />}
                </button>
            </div>

            <nav
                id="mobile-nav"
                aria-label="Main"
                className={`dropdownLinks${open ? " open" : ""}`}
                inert={!open}
            >
                <div>{navLinks}</div>
            </nav>
        </header>
    );
};

export default Header;
