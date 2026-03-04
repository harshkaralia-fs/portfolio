import { Link } from "react-router-dom";

const Hero = () => {
  return (
    <section className="px-5 py-10">
      <div className="flex flex-col gap-2">
        <h2 className="font-extrabold text-4xl sm:text-5xl md:text-6xl jetbrains">
          Full-Stack Web Developer
        </h2>
        <p className="flex items-center gap-1 text-gray-300 font-medium sm:text-lg md:text-xl">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
            strokeWidth={1.5}
            stroke="currentColor"
            className="size-6"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M15 10.5a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z"
            />
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1 1 15 0Z"
            />
          </svg>
          Located at Haryana, India
        </p>
        <p className="text-gray-400 md:text-lg">
          I work with M.E.R.N stack and can build reliable and fast api's along
          with an optimized frontend ui/ux experience. I am also proficient in
          Python.
        </p>
        <Link
          to="/"
          className="mt-3 py-2 px-8 font-medium bg-[#e5e5e5] text-[#1c1c1c] w-fit rounded-full flex items-center gap-2"
        >
          Projects
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
            strokeWidth={1.5}
            stroke="currentColor"
            className="size-4"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="m8.25 4.5 7.5 7.5-7.5 7.5"
            />
          </svg>
        </Link>
      </div>
    </section>
  );
};

export default Hero;
