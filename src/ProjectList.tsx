import { Link } from "react-router-dom";
import { visibleProjects } from "./data";

const ProjectList = () => (
    <ul className="projectList">
        {visibleProjects.map(({ tag, name, blurb, href, internal }) => {
            const inner = (
                <>
                    <span className="projectTag">{tag}</span>
                    <span className="projectName">{name}</span>
                    <span className="projectBlurb">{blurb}</span>
                    <span className="projectArrow" aria-hidden="true">{href ? "→" : ""}</span>
                </>
            );
            return (
                <li key={name}>
                    {href && internal && <Link className="projectRow" to={href}>{inner}</Link>}
                    {href && !internal && <a className="projectRow" href={href}>{inner}</a>}
                    {!href && <div className="projectRow">{inner}</div>}
                </li>
            );
        })}
    </ul>
);

export default ProjectList;
