import Image from "next/image";
import { FaGithub, FaYoutube, FaLinkedin } from "react-icons/fa";
import { SiGmail } from "react-icons/si";

export default function ProfileCard() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-slate-950">
      <div className="bg-slate-800 p-8 rounded-2xl shadow-2xl transition-all duration-300 hover:scale-105 hover:shadow-2xl">
        <Image src="/profile.jpg" alt="Fabian Mbatha" width={150} height={150} className="rounded-full aspect-square object-cover border-2 border-white shadow-lg mb-4" priority />
        <h1 className="text-2xl font-bold">Fabian Mbatha</h1>
        <p className="text-white italic font-semibold text-center">Software Engineer</p>
        <div className="flex justify-center gap-4 mt-4">
          <a href="mailto:fabianmbatha1204@gmail.com" className="text-gray-600 hover:text-green-500" target="_blank">
            <SiGmail size={24}/> 
          </a>
          <a href="http://github.com/codingwithfabs" className="text-gray-600 hover:text-gray-900" target="_blank">
            <FaGithub size={24} />
          </a>

          <a href="http://youtube.com/@codingwithfabs" className="text-gray-600 hover:text-red-500" target="_blank">
            <FaYoutube size={24}/>
          </a>
          
          <a href="https://linkedin.com/in/fabianmbatha" className="text-gray-600 hover:text-blue-500" target="_blank">
            <FaLinkedin size={24} />
          </a>
        </div>
      </div>
    </main>
  );
}