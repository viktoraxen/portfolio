import { Metadata } from "next";
import ProjectCard from "@/app/_components/ProjectCard";
import { projects } from "@/data/projects";
import TiltedCard from "../_components/(TiltedCard)/TiltedCard";

export const metadata: Metadata = {
  title: "Viktor Axén | Projects",
  description: "",
}

const cards = projects.map((project) => (
  <ProjectCard
    key={project.name}
    name={project.name}
    description={project.description}
    link={`/projects/${project.slug}`}
  />
));

const Projects = () => (
  <div className="flex flex-col container my-8 mx-auto gap-8 font-mono">
    <div className="flex flex-col gap-8">{cards}</div>
    <TiltedCard
      imageSrc="https://i.scdn.co/image/ab67616d0000b273d9985092cd88bffd97653b58"
      altText="Kendrick Lamar - GNX Album Cover"
      captionText="Kendrick Lamar - GNX"
      containerHeight="300px"
      containerWidth="300px"
      imageHeight="300px"
      imageWidth="300px"
      rotateAmplitude={5}
      scaleOnHover={1.02}
      showTooltip={true}
      overlayContent={
        <p className="tilted-card-demo-text">
          Kendrick Lamar - GNX
        </p>
      }
    />
  </div>
)

export default Projects;
