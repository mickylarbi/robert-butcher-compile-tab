import type { PROJECTS } from "../utils/constants";

const Card = ({
  project,
  link,
}: {
  project: (typeof PROJECTS)[0];
  link: string;
}) => {
  return (
    <a href={link} className="m-4 block max-w-sm overflow-hidden rounded-lg">
      <div className="relative">
        <img src={project.image} alt={project.title} className="w-full" />
        <div className="flex flex-col justify-between p-4 text-white">
          <h2 className="mb-2 text-2xl font-bold">{project.title}</h2>
          <p className="mb-4 text-sm font-medium">{project.subtitle}</p>
        </div>
      </div>
    </a>
  );
};

export default Card;
