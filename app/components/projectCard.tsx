import Image from "next/image";

type ProjectCardProps = {
  title: string;
  shortDescription: string;
  detailedDescription: string;
  techStack: string[];
  imageSrc: string;
  imageAlt: string;
};

export default function ProjectCard({
  title,
  shortDescription,
  detailedDescription,
  techStack,
  imageSrc,
  imageAlt,
}: ProjectCardProps) {
  return (
    <article
      className="
        group relative z-0 w-full max-w-sm
        rounded-2xl bg-white shadow-sm
        transition duration-300
        hover:z-50 hover:shadow-2xl hover:scale-101
      "
    >
      <div
        className="
          overflow-hidden rounded-2xl border border-gray-200 bg-white
          transition duration-300
          group-hover:rounded-r-none
        "
      >
        <div className="relative aspect-video overflow-hidden rounded-t-2xl">
          <Image
            src={imageSrc}
            alt={imageAlt}
            fill
            className="
              object-cover transition duration-300
                group-hover:brightness-50
            "
          />
        </div>

        <div className="flex flex-col gap-3 p-4">
          <h2 className="text-lg font-semibold text-gray-900">
            {title}
          </h2>

          <p className="text-sm text-gray-700">
            {shortDescription}
          </p>

          <div className="flex flex-wrap gap-2">
            {techStack.map((tech) => (
              <span
                key={tech}
                className="
                  rounded-3xl bg-gray-300 px-3 py-1
                  text-xs font-medium text-gray-600
                "
              >
                {tech}
              </span>
            ))}
          </div>
        </div>
      </div>

      <div
        className="
          pointer-events-none absolute left-full top-0 hidden h-full w-64
          rounded-r-2xl border border-l-0 border-gray-200 bg-neutral-300 p-4
          text-sm text-gray-700 shadow-xl
          opacity-0 transition duration-300
          group-hover:block group-hover:opacity-100
        "
      >
        <h3 
            className="
                mb-2 text-sm font-semibold text-gray-900
            "
        >
          Detailed Description
        </h3>

        <p>
          {detailedDescription}
        </p>
      </div>
    </article>
  );
}