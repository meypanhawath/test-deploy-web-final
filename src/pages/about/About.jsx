import React, { useState } from "react";
// import Endy from "../../assets/Endy.png";
import cher from "../../assets/cher.png";
import teacher from "../../assets/teacher.jpg";
// import Nut from "../../assets/Nut.png";
import Yanut from "../../assets/yanut1.jpg";
import Panhawath from "../../assets/panhawath.jpg";
import Seyha1 from "../../assets/seyha1.jpg";
// import Seyha from "../../assets/Seyha.png";
import Ratana from "../../assets/sereyratana.jpg";
import Meyneang from "../../assets/sreyneang.jpg";
import Sreynit from "../../assets/nit.jpg";
// import Navbar from "../../components/navbar/Navbar";
import Pencil from "../../assets/pencil.svg";
import { IoTimer } from "react-icons/io5";
import { FaBriefcase } from "react-icons/fa6";
import { GiPencilBrush } from "react-icons/gi";
import missionImage from "../../assets/mission.png";
import { faEnvelope } from "@fortawesome/free-solid-svg-icons";
import {
  faFacebook,
  faGithub,
  faTelegram,
} from "@fortawesome/free-brands-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import CrevoFooter from "../../components/footer/Footer";
import TeamCrevo from "../../assets/teamCover.jpg";
import GlassBG from "../../components/glass/GlassBG";

const ProfileCard = ({ person, isLarge = false }) => (
  <div
    className={`bg-white dark:bg-gray-800 rounded-2xl shadow-lg dark:shadow-gray-900/50 overflow-hidden transition-transform duration-300 hover:-translate-y-2 ${
      isLarge ? "w-64 sm:w-72" : "w-52 sm:w-56"
    }`}
  >
    <div
      className={`${
        isLarge ? "h-72 sm:h-80" : "h-60 sm:h-64"
      } aspect-square overflow-hidden`}
    >
      <img
        src={person.image}
        alt={person.name}
        className="w-full h-full object-cover object-center"
      />
    </div>
    <div className="p-4 text-center">
      <h3
        className={`font-bold text-gray-800 dark:text-white ${
          isLarge ? "text-lg sm:text-xl" : "text-base sm:text-lg"
        } mb-1 transition-colors duration-300`}
      >
        {person.name}
      </h3>
      <p className="text-gray-600 dark:text-gray-300 text-sm sm:text-base mb-3 transition-colors duration-300">
        {person.role}
      </p>
      <div className="flex justify-center space-x-3">
        {[faGithub, faTelegram, faFacebook, faEnvelope].map((icon, i) => (
          <div
            key={i}
            className="w-8 h-8 bg-purple-100 dark:bg-purple-900/50 rounded-full flex items-center justify-center cursor-pointer hover:bg-purple-200 dark:hover:bg-purple-800 transition-colors duration-300"
          >
            <FontAwesomeIcon 
              icon={icon} 
              className="text-purple-600 dark:text-purple-400 text-sm transition-colors duration-300" 
            />
          </div>
        ))}
      </div>
    </div>
  </div>
);

const About = () => {
  const [activeIndex, setActiveIndex] = useState(1);

  const missions = [
    {
      icon: <IoTimer className="w-8 h-8" />,
      title: "Save Time",
      description:
        "Provide ready-to-use, customizable templates that let users launch their portfolio quickly, so they can focus on opportunities instead of design struggles.",
      color: "bg-gray-700 dark:bg-gray-600",
    },
    {
      icon: <GiPencilBrush className="w-8 h-8" />,
      title: "Empower Creativity",
      description:
        "Make it easy for anyone—creatives, professionals, or freelancers—to showcase their work beautifully without needing design or coding skills.",
      color: "bg-purple-500 dark:bg-purple-600",
    },
    {
      icon: <FaBriefcase className="w-8 h-8" />,
      title: "Build Connections",
      description:
        "Enable users to showcase their work professionally and connect with potential clients, collaborators, and opportunities in their field.",
      color: "bg-blue-600 dark:bg-blue-700",
    },
  ];

  const mentors = [
    { name: "Eung Lyzhia", role: "Mentor", image: teacher },
    { name: "Sreng Chipor", role: "Mentor", image: cher },
  ];

  const teamMembers = [
    { name: "Mey Panhawath", role: "Frontend, UX/UI", image: Panhawath },
    { name: "Theoun Seyha", role: "Frontend, UX/UI", image: Seyha1 },
    { name: "Svay Sereyratana", role: "Frontend, UX/UI", image: Ratana },
    { name: "Moung Meyneang", role: "Frontend, UX/UI", image: Meyneang },
    { name: "Hiem Sreynit", role: "Frontend, UX/UI", image: Sreynit },
    { name: "Seong Yanut", role: "Frontend, UX/UI", image: Yanut },
  ];

  return (
    <>
      <section
        className="relative h-screen flex items-center justify-center bg-cover bg-center bg-fixed overflow-hidden"
        style={{
          backgroundImage: `url(${TeamCrevo})`,
        }}
      >
        <GlassBG />
        {/* Subtle overlay for readability */}
        <div className="absolute inset-0 bg-black/30 dark:bg-black/50 transition-colors duration-300"></div>
        {/* Content */}
        <div className="relative z-10 text-center px-6 max-w-2xl">
          <img
            src={Pencil}
            alt="Pencil"
            className="w-20 sm:w-24 mx-auto mb-4 drop-shadow-lg filter dark:brightness-125 transition-all duration-300"
          />
          <h1 className="text-3xl sm:text-4xl font-bold mb-3 text-white drop-shadow-lg transition-colors duration-300">
            Who Are <span className="text-purple-400">We?</span>
          </h1>
          <h2 className="text-2xl sm:text-3xl font-semibold mb-5 text-white drop-shadow-lg transition-colors duration-300">
            Modern Portfolio
          </h2>
          <p className="text-lg sm:text-xl md:text-2xl leading-relaxed mb-6 text-white drop-shadow-lg transition-colors duration-300">
            A brand new way to learn, read, play and discover the world. Our
            approach helps students learn 5x faster through creativity and
            collaboration.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <button className="bg-purple-600 hover:bg-purple-700 dark:bg-purple-700 dark:hover:bg-purple-600 text-white px-6 py-3 rounded-lg shadow transition-all duration-300">
              Meet Our Team
            </button>
            <button className="border-2 border-white text-white px-6 py-3 rounded-lg shadow hover:bg-white/10 dark:hover:bg-white/20 transition-all duration-300">
              Video Demo
            </button>
          </div>
        </div>
      </section>

      {/* Our Mission Section */}
      <section className="py-16 px-4 sm:px-6 md:px-8 bg-white dark:bg-gray-900 transition-colors duration-300">
        <div className="max-w-6xl mx-auto text-center">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-12 transition-colors duration-300">
            Our Mission
          </h2>
          <div className="grid lg:grid-cols-2 gap-10 items-center">
            {/* Circle Visual */}
            <div className="relative w-full max-w-xs sm:max-w-sm md:max-w-md mx-auto aspect-square flex items-center justify-center">
              <div className="relative w-60 sm:w-72 md:w-80 h-60 sm:h-72 md:h-80 rounded-full overflow-hidden border-8 border-white dark:border-gray-800 shadow-xl transition-colors duration-300">
                <img
                  src={missionImage}
                  alt="Mission visual"
                  className="w-full h-full object-cover filter dark:brightness-90 transition-all duration-300"
                />
              </div>
              {missions.map((mission, index) => {
                const positions = [
                  "top-8 right-8",
                  "top-1/2 right-0 -translate-y-1/2",
                  "bottom-8 right-8",
                ];
                const pos = positions[(index - activeIndex + 3) % 3];
                return (
                  <button
                    key={index}
                    onClick={() => setActiveIndex(index)}
                    className={`absolute ${pos} transition-all duration-700 ${
                      index === activeIndex ? "scale-110" : "scale-95"
                    }`}
                  >
                    <div
                      className={`${mission.color} w-24 h-24 sm:w-28 sm:h-28 rounded-full flex items-center justify-center text-white border-4 border-white dark:border-gray-800 shadow-lg transition-colors duration-300`}
                    >
                      {mission.icon}
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Mission Info */}
            <div className="text-left mt-10 lg:mt-0 px-2 sm:px-6">
              <h3 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-6 text-gray-900 dark:text-white transition-colors duration-300">
                {missions[activeIndex].title}
              </h3>
              <p className="text-gray-600 dark:text-gray-300 text-base sm:text-lg leading-relaxed max-w-lg transition-colors duration-300">
                {missions[activeIndex].description}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Mentors + Team Section */}
      <section className="bg-gradient-to-b from-gray-50 to-white dark:from-gray-900 dark:to-gray-800 py-20 px-4 sm:px-6 md:px-8 transition-colors duration-300">
        <div className="max-w-7xl mx-auto text-center">
          {/* Mentors */}
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-gray-900 dark:text-white mb-12 transition-colors duration-300">
            Our{" "}
            <span className="bg-gradient-to-r from-purple-600 to-blue-600 dark:from-purple-400 dark:to-blue-400 bg-clip-text text-transparent">
              Mentors
            </span>
          </h2>
          <div className="flex flex-wrap justify-center gap-6 sm:gap-10 mb-24">
            {mentors.map((mentor, i) => (
              <ProfileCard key={i} person={mentor} isLarge />
            ))}
          </div>

          {/* Team */}
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-gray-900 dark:text-white mb-12 transition-colors duration-300">
            Team{" "}
            <span className="bg-gradient-to-r from-purple-600 to-blue-600 dark:from-purple-400 dark:to-blue-400 bg-clip-text text-transparent">
              Crevo
            </span>
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10 justify-items-center">
            {teamMembers.map((member, i) => (
              <ProfileCard key={i} person={member} />
            ))}
          </div>
        </div>
      </section>

      <CrevoFooter />
    </>
  );
};

export default About;