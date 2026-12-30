import { projects } from "./data";

const ProjectList = () => (
    <ul className="projectList">
        {projects.map(({ tag, name, blurb, href }) => {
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
                    {href ? <a className="projectRow" href={href}>{inner}</a> : <div className="projectRow">{inner}</div>}
                </li>
            );
        })}
    </ul>
);

export default ProjectList;
