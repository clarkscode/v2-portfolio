import { Chip } from "../util/Chip";
import Reveal from "../util/Reveal";

const TerminalIcon = () => (
  <span className="text-accent font-mono font-bold text-sm bg-indigo-500/20 px-1.5 py-0.5 rounded">{`>`}_</span>
);

export const Stats = () => {
  return (
    <div className="relative">
      <Reveal>
        <div>
          <h3 className="font-bold text-lg mb-4 flex items-center gap-2">
            <TerminalIcon /> Use at work
          </h3>
          <div className="flex flex-wrap gap-2 mb-8">
            <Chip>HTML</Chip>
            <Chip>CSS</Chip>
            <Chip>JavaScript</Chip>
            <Chip>SvelteKit</Chip>
            <Chip>TypeScript</Chip>
            <Chip>Payload CMS</Chip>
            <Chip>PostgreSQL</Chip>
            <Chip>Tailwind CSS</Chip>
            <Chip>Docker</Chip>
            <Chip>Redis</Chip>
            <Chip>BullMQ</Chip>
            <Chip>React</Chip>
            <Chip>React Native</Chip>
            <Chip>Shopify</Chip>
            <Chip>Django</Chip>
            <Chip>Playwright</Chip>
            <Chip>n8n</Chip>
            <Chip>Claude AI</Chip>
            <Chip>Git</Chip>
            <Chip>Github</Chip>
            <Chip>React Native</Chip>
          </div>
        </div>
      </Reveal>
      <Reveal>
        <div>
          <h3 className="font-bold text-lg mb-4 flex items-center gap-2">
            <TerminalIcon /> Use for fun
          </h3>
          <div className="flex flex-wrap gap-2">
            <Chip>Three.js</Chip>
            <Chip>GSAP</Chip>
            <Chip>Rust</Chip>
            <Chip>Java</Chip>
            <Chip>Spring</Chip>
            <Chip>Planetscale</Chip>
            <Chip>GraphQL</Chip>
            <Chip>Python</Chip>
            <Chip>FastAPI</Chip>
          </div>
        </div>
      </Reveal>
    </div>
  );
};
