import React, { useState } from "react";
import cher from "../../assets/cher.png";
import teacher from "../../assets/teacher.jpg";
import Yanut from "../../assets/yanut1.jpg";
import Panhawath from "../../assets/panhawath.jpg";
import Seyha1 from "../../assets/seyha1.jpg";
import Ratana from "../../assets/sereyratana.jpg";
import Meyneang from "../../assets/sreyneang.jpg";
import Sreynit from "../../assets/nit.jpg";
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

const ProfileCard = ({ person }) => (
  <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg dark:shadow-gray-900/50 overflow-hidden transition-all duration-300 hover:-translate-y-2 w-64 sm:w-72 mx-auto">
    <div className="h-64 sm:h-72 overflow-hidden">
      <img
        src={person.image}
        alt={person.name}
        className="w-full h-full object-cover object-center transition-transform duration-300 hover:scale-105"
      />
    </div>
    <div className="p-4 text-center">
      <h3 className="font-bold text-gray-800 dark:text-white text-lg sm:text-xl mb-1 transition-colors duration-300">
        {person.name}
      </h3>
      <p className="text-gray-600 dark:text-gray-300 text-sm sm:text-base mb-3 transition-colors duration-300">
        {person.role}
      </p>
      <div className="flex justify-center space-x-3">
        {person.links.map((link, i) => (
          <a
            key={i}
            href={link.url}
            target="_blank"
            rel="noopener noreferrer"
            className="w-8 h-8 bg-purple-100 dark:bg-purple-900/50 rounded-full flex items-center justify-center cursor-pointer hover:bg-purple-200 dark:hover:bg-purple-800 transition-all duration-300 hover:scale-110"
            aria-label={link.icon.iconName}
          >
            <FontAwesomeIcon
              icon={link.icon}
              className="text-purple-600 dark:text-purple-400 text-sm transition-colors duration-300"
            />
          </a>
        ))}
      </div>
    </div>
  </div>
);

const About = () => {
  const [activeIndex, setActiveIndex] = useState(0);

  const scrollToTeam = () => {
    const teamSection = document.getElementById("team-section");
    if (teamSection) {
      teamSection.scrollIntoView({ behavior: "smooth" });
    }
  };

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
    { 
      name: "Eung Lyzhia", 
      role: "Mentor", 
      image: teacher,
      links: [
        { icon: faEnvelope, url: "mailto:lyzhia@example.com" },
      ]
    },
    { 
      name: "Sreng Chipor", 
      role: "Mentor", 
      image: cher,
      links: [
        { icon: faEnvelope, url: "mailto:sreng@example.com" },
      ]
    },
  ];

  const teamMembers = [
    {
      name: "Mey Panhawath",
      role: "Frontend, UX/UI",
      image: Panhawath,
      links: [
        { icon: faGithub, url: "https://github.com/meypanhawath" },
        { icon: faTelegram, url: "https://t.me/meypanhawath" },
        { icon: faFacebook, url: "https://facebook.com/meypanhawath" },
        { icon: faEnvelope, url: "mailto:panhawath@example.com" },
      ],
    },
    {
      name: "Theoun Seyha",
      role: "Frontend, UX/UI",
      image: Seyha1,
      links: [
        { icon: faGithub, url: "https://github.com/TheounSeyha" },
        { icon: faTelegram, url: "https://t.me/seyha" },
        { icon: faFacebook, url: "https://web.facebook.com/HaKdamKachJerng" },
        { icon: faEnvelope, url: "mailto:theounseyha199@gmail.com" },
      ],
    },
    {
      name: "Svay Sereyratana",
      role: "Frontend, UX/UI",
      image: Ratana,
      links: [
        { icon: faGithub, url: "https://github.com/SvaySereyratana" },
        { icon: faTelegram, url: "https://t.me/ratana" },
        { icon: faFacebook, url: "https://www.facebook.com/svay.sereyratana.1" },
        { icon: faEnvelope, url: "mailto:ratana@example.com" },
      ],
    },
    {
      name: "Moung Meyneang",
      role: "Frontend, UX/UI",
      image: Meyneang,
      links: [
        { icon: faGithub, url: "https://github.com/meyneang" },
        { icon: faTelegram, url: "https://t.me/meyneang" },
        { icon: faFacebook, url: "https://facebook.com/meyneang" },
        { icon: faEnvelope, url: "mailto:meyneang@example.com" },
      ],
    },
    {
      name: "Hiem Sreynit",
      role: "Frontend, UX/UI",
      image: Sreynit,
      links: [
        { icon: faGithub, url: "https://github.com/sreynit" },
        { icon: faTelegram, url: "https://t.me/sreynit" },
        { icon: faFacebook, url: "https://facebook.com/sreynit" },
        { icon: faEnvelope, url: "mailto:sreynit@example.com" },
      ],
    },
    {
      name: "Seong Yanut",
      role: "Frontend, UX/UI",
      image: Yanut,
      links: [
        { icon: faGithub, url: "https://github.com/yanut" },
        { icon: faTelegram, url: "https://t.me/yanut" },
        { icon: faFacebook, url: "https://www.facebook.com/share/1GaaeqqMCa/" },
        { icon: faEnvelope, url: "mailto:yanut@example.com" },
      ],
    },
  ];

  return (
    <>
      {/* Hero Section */}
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
            <button
              onClick={scrollToTeam}
              className="bg-purple-600 hover:bg-purple-700 dark:bg-purple-700 dark:hover:bg-purple-600 text-white px-6 py-3 rounded-lg shadow-lg transition-all duration-300 hover:scale-105 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:ring-opacity-50"
            >
              Meet Our Team
            </button>
            <button className="border-2 border-white text-white px-6 py-3 rounded-lg shadow-lg hover:bg-white/10 dark:hover:bg-white/20 transition-all duration-300 hover:scale-105 focus:outline-none focus:ring-2 focus:ring-white focus:ring-opacity-50">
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
              <div className="relative w-60 sm:w-72 md:w-80 h-60 sm:h-72 md:h-80 rounded-full overflow-hidden border-8 border-white dark:border-gray-800 shadow-2xl transition-colors duration-300">
                <img
                  src={missionImage}
                  alt="Mission visual"
                  className="w-full h-full object-cover filter dark:brightness-90 transition-all duration-300"
                />
              </div>
              {missions.map((mission, index) => {
                const positions = [
                  "top-8 left-8",
                  "top-1/2 right-0 -translate-y-1/2",
                  "bottom-8 left-8",
                ];
                const pos = positions[index];
                return (
                  <button
                    key={index}
                    onClick={() => setActiveIndex(index)}
                    className={`absolute ${pos} transition-all duration-500 ${
                      index === activeIndex ? "scale-110 z-10" : "scale-95"
                    } hover:scale-105 focus:outline-none focus:ring-2 focus:ring-white focus:ring-opacity-50 rounded-full`}
                  >
                    <div
                      className={`${mission.color} w-20 h-20 sm:w-24 sm:h-24 rounded-full flex items-center justify-center text-white border-4 border-white dark:border-gray-800 shadow-lg transition-all duration-300 ${
                        index === activeIndex ? "ring-2 ring-purple-400" : ""
                      }`}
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
              <div className="flex space-x-2 mt-6">
                {missions.map((_, index) => (
                  <button
                    key={index}
                    onClick={() => setActiveIndex(index)}
                    className={`w-3 h-3 rounded-full transition-all duration-300 ${
                      index === activeIndex
                        ? "bg-purple-600 dark:bg-purple-400"
                        : "bg-gray-300 dark:bg-gray-600"
                    }`}
                    aria-label={`Go to mission ${index + 1}`}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

{/* Mentors + Team Section */}
<section
  id="team-section"
  className="bg-gradient-to-b from-gray-50 to-white dark:from-gray-900 dark:to-gray-800 py-16 px-4 sm:px-6 md:px-8 transition-colors duration-300"
>
  <div className="max-w-7xl mx-auto text-center">
    {/* Mentors */}
    <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-gray-900 dark:text-white mb-8 transition-colors duration-300">
      Our{" "}
      <span className="bg-gradient-to-r from-purple-600 to-blue-600 dark:from-purple-400 dark:to-blue-400 bg-clip-text text-transparent">
        Mentors
      </span>
    </h2>
    <div className="flex flex-wrap justify-center gap-4 sm:gap-6 mb-16">
      {mentors.map((mentor, i) => (
        <ProfileCard key={i} person={mentor} />
      ))}
    </div>

    {/* Team */}
    <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-gray-900 dark:text-white mb-8 transition-colors duration-300">
      Team{" "}
      <span className="bg-gradient-to-r from-purple-600 to-blue-600 dark:from-purple-400 dark:to-blue-400 bg-clip-text text-transparent">
        Crevo
      </span>
    </h2>
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 justify-items-center">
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