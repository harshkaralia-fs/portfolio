import { FaReact, FaNodeJs, FaGithub, FaPython, FaFigma } from "react-icons/fa";
import { SiMongodb, SiExpress } from "react-icons/si";
import { RiTailwindCssFill } from "react-icons/ri";

const Skills = () => {
  return (
    <section className="px-5 py-10">
      <h2 className="jetbrains text-xl font-bold mb-3">My Skills</h2>
      <div className="flex flex-wrap gap-x-2 gap-y-2">
        <div className="flex items-center justify-between h-16 bg-[#3a3a3a] w-fit p-4 gap-2 rounded-md">
          <FaReact className="w-full size-8" />
          <span className="font-medium">ReactJs</span>
        </div>
        <div className="flex items-center justify-between h-16 bg-[#3a3a3a] w-fit p-4 gap-2 rounded-md">
          <FaNodeJs className="w-full size-8" />
          <span className="font-medium">NodeJs</span>
        </div>
        <div className="flex items-center justify-between h-16 bg-[#3a3a3a] w-fit p-4 gap-2 rounded-md">
          <SiExpress className="w-full size-8" />
          <span className="font-medium">ExpressJs</span>
        </div>
        <div className="flex items-center justify-between h-16 bg-[#3a3a3a] w-fit p-4 gap-2 rounded-md">
          <SiMongodb className="w-full size-8" />
          <span className="font-medium">MongoDb</span>
        </div>
        <div className="flex items-center justify-between h-16 bg-[#3a3a3a] w-fit p-4 gap-2 rounded-md">
          <RiTailwindCssFill className="w-full size-8" />
          <span className="font-medium">TailwindCss</span>
        </div>
        <div className="flex items-center justify-between h-16 bg-[#3a3a3a] w-fit p-4 gap-2 rounded-md">
          <FaGithub className="w-full size-8" />
          <span className="font-medium">Github</span>
        </div>
        <div className="flex items-center justify-between h-16 bg-[#3a3a3a] w-fit p-4 gap-2 rounded-md">
          <FaPython className="w-full size-8" />
          <span className="font-medium">Python</span>
        </div>
        <div className="flex items-center justify-between h-16 bg-[#3a3a3a] w-fit p-4 gap-2 rounded-md">
          <FaFigma className="w-full size-8" />
          <span className="font-medium">Figma</span>
        </div>
      </div>
    </section>
  );
};

export default Skills;
