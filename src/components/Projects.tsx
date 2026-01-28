import { PROJECTS } from "../utils/constants";
import Card from "./Card";

const Projects = () => {
  return (
    <div id="projects" className="">
      <h2 className="mt-20 text-center text-4xl font-semibold">Projects</h2>
      <div className="flex flex-wrap justify-center py-8">
        {PROJECTS.map((project, index) => (
          <div key={index}>
            <Card project={project} link="#" />
          </div>
        ))}
      </div>
    </div>
  );
};

export default Projects;
