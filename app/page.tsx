import ProjectCard from "@/app/components/projectCard";


export default function Home() {
  const projects = [
    {
      title: "Learning Hub",
      shortDescription: "A website that turns any topics you wanna learn into a structured and customized course.",
      detailedDescription: "...",
      techStack: ["Next.js", "React", "FastAPI", 
            "TypeScript", "Tailwind CSS", "Python"],
      imageSrc: "/projects/learning_hub.png",
      imageAlt: "Screenshot of Learning Hub",
    },
    {
      title: "Learning Hub 2",
      shortDescription: "A website that turns any topics you wanna learn into a structured and customized course.",
      detailedDescription: "...",
      techStack: ["Next.js", "React", "FastAPI", 
            "TypeScript", "Tailwind CSS", "Python"],
      imageSrc: "/projects/learning_hub.png",
      imageAlt: "Screenshot of Learning Hub",
    },
  ]
  return (
    <div className="bg-orange-100 text-black">
      <header>
        <h1 className="text-lg p-6 font-semibold text-gray-900">
          My Portfolio
        </h1>
      </header>

      <main className="mx-auto grid max-w-6xl grid-cols-1 
      justify-items-center gap-8 px-6 py-10 sm:grid-cols-2 lg:grid-cols-3">
        {projects.map((project) => (
          <ProjectCard
            key={project.title}
            title={project.title}
            shortDescription={project.shortDescription}
            detailedDescription={project.detailedDescription}
            techStack={project.techStack}
            imageSrc={project.imageSrc}
            imageAlt={project.imageAlt}
          />
        ))}
      </main>
    </div>
    
  );
}
