import Reveal from "../util/Reveal";

interface Props {
  title: string;
  company: string;
  location: string;
  date: string;
  description: string[];
  tech: string[];
}

export const ExperienceItem = ({
  title,
  company,
  location,
  date,
  description,
  tech,
}: Props) => {
  return (
    <div className="mb-8 border-b border-zinc-700 pb-8 last:border-b-0">
      <div className="flex flex-col md:flex-row md:items-center justify-between mb-4">
        <Reveal>
          <div>
            <h3 className="font-bold text-xl">{title}</h3>
            <p className="text-accent">{company}</p>
          </div>
        </Reveal>
        <Reveal>
          <div className="text-zinc-400 text-sm md:text-right">
            <p>{location}</p>
            <p>{date}</p>
          </div>
        </Reveal>
      </div>
      <Reveal>
        <ul className="list-disc list-inside space-y-2 text-zinc-300 mb-4">
          {description.map((item, index) => (
            <li key={index}>{item}</li>
          ))}
        </ul>
      </Reveal>
      <Reveal>
        <div className="flex flex-wrap gap-2">
          {tech.map((item) => (
            <span
              key={item}
              className="px-2 py-1 text-xs bg-zinc-800 text-accent rounded"
            >
              {item}
            </span>
          ))}
        </div>
      </Reveal>
    </div>
  );
};
