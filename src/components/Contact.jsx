import { CiMail } from "react-icons/ci";

const Contact = () => {
  return (
    <section className="bg-[#3a3a3a] rounded-sm">
      <div className="p-5">
        <h2 className="text-xl jetbrains font-bold mb-3">Contact Me</h2>
        <p className="text-gray-400 mb-3">Email me at the address given below for work quieries.</p>
        <div className="flex items-center w-fit gap-2">
          <CiMail className="w-full size-6" />
          <p className="text-lg ">
            hk201@proton.me
          </p>
        </div>
      </div>
    </section>
  );
};

export default Contact;
