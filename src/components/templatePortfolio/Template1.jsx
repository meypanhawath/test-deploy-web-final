import React, { useState } from "react";
import heroImage from "../../assets/Adri.jpg";
import workspaceImage from "../../assets/myApproach.jpg";
import contactImage from "../../assets/Clients.jpg";
import { Navigate, useNavigate } from "react-router-dom";
import { Edit3, Sparkles, ArrowRight, Zap, Menu, X } from "lucide-react";

const Template1 = () => {
  const [openFaq, setOpenFaq] = useState(null);
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    message: "",
  });
  const [isHoveringEdit, setIsHoveringEdit] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
    setIsMobileMenuOpen(false);
  };

  const toggleFaq = (index) => {
    setOpenFaq(openFaq === index ? null : index);
  };

  const handleInputChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Form submitted:", formData);
    alert("Thank you! Your message has been sent.");
    setFormData({ firstName: "", lastName: "", email: "", message: "" });
  };

  const faqs = [
    {
      question: "What is your design process?",
      answer:
        "My design process involves understanding your needs, creating concepts, refining based on feedback, and delivering the final product.",
    },
    {
      question: "How long does a project take?",
      answer:
        "Project timelines vary based on scope and complexity. Typically, small projects take 2-4 weeks, while larger ones may take 6-12 weeks.",
    },
    {
      question: "What are your rates?",
      answer:
        "Rates depend on project scope and requirements. I offer custom quotes after an initial consultation to understand your needs.",
    },
    {
      question: "Do you offer revisions?",
      answer:
        "Yes! I include multiple rounds of revisions in all my projects to ensure the final result aligns perfectly with your vision.",
    },
    {
      question: "What platforms do you work with?",
      answer:
        "I work with various platforms including WordPress, Shopify, Webflow, and custom-coded solutions depending on your needs.",
    },
    {
      question: "Do you provide ongoing support?",
      answer:
        "Absolutely! I offer maintenance packages and ongoing support to keep your website running smoothly after launch.",
    },
    {
      question: "Can you help with branding too?",
      answer:
        "Yes! I offer comprehensive branding services including logo design, color palettes, typography, and brand guidelines.",
    },
  ];

  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-gray-200">
      {/* Header */}
      <header className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-4 sm:px-6 lg:px-8 py-4 bg-amber-50 shadow-sm">
        <div className="text-lg sm:text-xl font-normal">Your Site Title</div>
        
        {/* Desktop Navigation */}
        <nav className="hidden lg:flex items-center gap-6 xl:gap-8">
          {['Home', 'Approach', 'Services', 'Case Studies', 'Clients', 'FAQ'].map((item) => (
            <button
              key={item}
              onClick={() => scrollToSection(item.toLowerCase().replace(' ', '-'))}
              className="text-sm xl:text-base text-gray-800 hover:text-gray-600 transition-colors"
            >
              {item}
            </button>
          ))}
          <button
            onClick={() => scrollToSection("contact")}
            className="px-4 py-2 xl:px-6 xl:py-3 text-xs xl:text-sm text-white bg-black rounded-full hover:bg-gray-900 transition-colors"
          >
            Book Consultation
          </button>
        </nav>

        {/* Mobile Menu Button */}
        <button
          className="lg:hidden p-2"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>

        {/* Mobile Navigation */}
        {isMobileMenuOpen && (
          <div className="absolute top-full left-0 right-0 bg-amber-50 shadow-lg lg:hidden">
            <div className="flex flex-col p-4 space-y-4">
              {['Home', 'Approach', 'Services', 'Case Studies', 'Clients', 'FAQ'].map((item) => (
                <button
                  key={item}
                  onClick={() => scrollToSection(item.toLowerCase().replace(' ', '-'))}
                  className="text-base text-gray-800 hover:text-gray-600 transition-colors py-2 text-left"
                >
                  {item}
                </button>
              ))}
              <button
                onClick={() => scrollToSection("contact")}
                className="px-6 py-3 text-sm text-white bg-black rounded-full hover:bg-gray-900 transition-colors w-full text-center"
              >
                Book Consultation
              </button>
            </div>
          </div>
        )}
      </header>

      {/* Hero Section */}
      <main
        id="home"
        className="min-h-screen flex flex-col lg:flex-row items-center justify-between px-4 sm:px-6 lg:px-8 py-20 lg:py-32 max-w-7xl mx-auto mt-16 lg:mt-20"
      >
        {/* Premium Edit Template Button - Responsive */}
        <div className="fixed bottom-6 left-1/2 transform -translate-x-1/2 lg:left-auto lg:right-6 lg:bottom-6 xl:right-8 xl:bottom-8 2xl:right-12 2xl:bottom-12 z-40">
  <div 
    onClick={() => navigate('/editor')}
    onMouseEnter={() => setIsHoveringEdit(true)}
    onMouseLeave={() => setIsHoveringEdit(false)}
    className="relative group cursor-pointer"
  >
    {/* Main Button */}
    <div className="relative bg-primary text-white px-4 py-3 sm:px-6 sm:py-4 lg:px-8 lg:py-4 rounded-xl font-bold text-sm sm:text-base shadow-2xl hover:shadow-3xl transition-all duration-300 hover:scale-105 border-2 border-white/20 backdrop-blur-sm">
      <div className="flex items-center justify-center space-x-2 sm:space-x-3">
        <Edit3 className="w-4 h-4 sm:w-5 sm:h-5" />
        <span className="hidden xs:inline">Edit Template</span>
        <span className="xs:hidden">Edit</span>
        <ArrowRight className="w-3 h-3 sm:w-4 sm:h-4 transform group-hover:translate-x-1 transition-transform" />
      </div>
      
      {/* Sparkle Effects */}
      <div className="absolute -top-1 -left-1">
        <Sparkles className="w-3 h-3 sm:w-4 sm:h-4 text-yellow-300 animate-pulse" />
      </div>
      <div className="absolute -bottom-1 -right-1">
        <Sparkles className="w-2 h-2 sm:w-3 sm:h-3 text-cyan-300 animate-pulse delay-75" />
      </div>
    </div>

    {/* Rest of your effects remain the same */}
  </div>
</div>

        {/* Left Content */}
        <div className="flex-1 lg:pr-8 xl:pr-12 order-2 lg:order-1 text-center lg:text-left">
          <h1 className="text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-bold text-gray-900 mb-6 lg:mb-8">
            Hey, I'm Adri.
          </h1>
          <p className="text-lg sm:text-xl lg:text-2xl text-gray-700 mb-8 lg:mb-12 leading-relaxed">
            I help small businesses and entrepreneurs
            <br className="hidden sm:block" />
            build meaningful digital experiences.
          </p>
          <button
            onClick={() => scrollToSection("contact")}
            className="px-8 py-3 sm:px-10 sm:py-4 lg:px-12 lg:py-4 text-base sm:text-lg text-gray-800 bg-amber-50 rounded-full hover:bg-amber-50 transition-colors border-2 border-black"
          >
            Work with Me
          </button>
        </div>

        {/* Right Content - Image */}
        <div className="flex-1 flex justify-center lg:justify-end order-1 lg:order-2 mb-8 lg:mb-0">
          <div className="relative w-full max-w-sm sm:max-w-md lg:max-w-lg">
            <div className="absolute inset-0 rounded-2xl lg:rounded-3xl transform -rotate-2"></div>
            <img
              src={heroImage}
              alt="Adri"
              className="relative rounded-2xl lg:rounded-3xl w-full h-auto object-cover shadow-lg"
            />
          </div>
        </div>
      </main>

      {/* My Approach Section */}
      <section id="approach" className="px-4 sm:px-6 lg:px-8 py-16 lg:py-24 bg-amber-50">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-16 items-center">
            <div className="order-2 lg:order-1">
              <img
                src={workspaceImage}
                alt="Workspace"
                className="rounded-2xl lg:rounded-3xl w-full h-auto object-cover shadow-lg"
              />
            </div>
            <div className="order-1 lg:order-2">
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mb-8 lg:mb-12 text-center lg:text-left">
                My Approach
              </h2>

              <div className="mb-8 lg:mb-10">
                <h3 className="text-xl sm:text-2xl font-semibold text-gray-900 mb-4 text-center lg:text-left">
                  Collaborative
                </h3>
                <p className="text-base sm:text-lg text-gray-700 leading-relaxed text-center lg:text-left">
                  I believe in the power of collaboration to create exceptional
                  websites. As an extension of your team, I immerse myself in
                  your vision and goals. I work closely with you to develop a
                  website that not only reflects your brand but exceeds your
                  expectations.
                </p>
              </div>

              <div>
                <h3 className="text-xl sm:text-2xl font-semibold text-gray-900 mb-4 text-center lg:text-left">
                  Iterative
                </h3>
                <p className="text-base sm:text-lg text-gray-700 leading-relaxed text-center lg:text-left">
                  I take an iterative approach in my work to ensure the final
                  result aligns with your creative vision and reflects your
                  unique brand identity. We'll work together to refine and
                  fine-tune your site's design, leaving no detail overlooked.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section
        id="services"
        className="max-h-screen flex items-center px-4 sm:px-6 lg:px-8 py-16 lg:py-24 bg-gray-800"
      >
        <div className="max-w-7xl mx-auto w-full">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 lg:gap-16">
            <div className="text-center">
              <div className="w-24 h-24 sm:w-28 sm:h-28 lg:w-32 lg:h-32 border-4 border-white rounded-full mx-auto mb-6 lg:mb-8 flex items-center justify-center">
                <svg
                  className="w-12 h-12 sm:w-14 sm:h-14 lg:w-16 lg:h-16 text-white"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M15 15l-2 5L9 9l11 4-5 2zm0 0l5 5M7.188 2.239l.777 2.897M5.136 7.965l-2.898-.777M13.95 4.05l-2.122 2.122m-5.657 5.656l-2.12 2.122"
                  />
                </svg>
              </div>
              <h3 className="text-xl sm:text-2xl font-bold text-white mb-4">
                Over 5 Websites Made
              </h3>
              <p className="text-gray-300 text-base sm:text-lg">For 4 happy clients</p>
            </div>
            <div className="text-center">
              <div className="w-24 h-24 sm:w-28 sm:h-28 lg:w-32 lg:h-32 border-4 border-white rounded-full mx-auto mb-6 lg:mb-8 flex items-center justify-center">
                <svg
                  className="w-12 h-12 sm:w-14 sm:h-14 lg:w-16 lg:h-16 text-white"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"
                  />
                </svg>
              </div>
              <h3 className="text-xl sm:text-2xl font-bold text-white mb-4">
                3+ Years of Design Experience
              </h3>
              <p className="text-gray-300 text-base sm:text-lg">
                Across web, mobile, and print
              </p>
            </div>
            <div className="text-center">
              <div className="w-24 h-24 sm:w-28 sm:h-28 lg:w-32 lg:h-32 border-4 border-white rounded-full mx-auto mb-6 lg:mb-8 flex items-center justify-center">
                <svg
                  className="w-12 h-12 sm:w-14 sm:h-14 lg:w-16 lg:h-16 text-white"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z"
                  />
                </svg>
              </div>
              <h3 className="text-xl sm:text-2xl font-bold text-white mb-4">
                Community Advocate
              </h3>
              <p className="text-gray-300 text-base sm:text-lg">
                For a more inclusive world
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Case Studies Section */}
      <section
        id="case-studies"
        className="min-h-screen flex items-center px-4 sm:px-6 lg:px-8 py-16 lg:py-24 bg-amber-50"
      >
        <div className="max-w-7xl mx-auto w-full">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl xl:text-6xl font-bold text-gray-900 mb-12 lg:mb-20 text-center">
            Case Studies
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6 lg:gap-8">
            {[
              {
                title: "Collette Noll",
                subtitle: "Interior Design",
                description: "Concept and creation of interior designer Collette Noll's website, with focus on her variety of client-forward services and recent successful collaborations"
              },
              {
                title: "Sofia Pazari",
                subtitle: "Home Goods",
                description: "Website and packaging design for independent maker Sofia Pazari's marketplace of original beauty, lifestyle, and home goods"
              },
              {
                title: "Sauce & Slice",
                subtitle: "Pizzeria",
                description: "Brand identity development and website redesign for family-owned and longstanding Brooklyn-based pizzeria Sauce & Slice"
              }
            ].map((project, index) => (
              <div
                key={index}
                className="rounded-2xl lg:rounded-3xl p-6 lg:p-8 xl:p-10 flex flex-col justify-between"
                style={{ minHeight: "300px", backgroundColor: "#b8ad7a" }}
              >
                <div>
                  <h3 className="text-2xl lg:text-3xl font-bold text-gray-900 mb-3">
                    {project.title}
                  </h3>
                  <p className="text-xl lg:text-2xl text-gray-900 mb-8 lg:mb-16">{project.subtitle}</p>
                </div>
                <div>
                  <p className="text-gray-800 text-sm lg:text-base mb-6 leading-relaxed">
                    {project.description}
                  </p>
                  <button className="text-gray-900 text-sm lg:text-base underline font-medium">
                    View Project
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Clients Section */}
      <section id="clients" className="min-h-screen flex flex-col">
        {/* Testimonials Part */}
        <div className="flex-1 flex items-center px-4 sm:px-6 lg:px-8 py-12 lg:py-16 bg-gray-200">
          <div className="max-w-7xl mx-auto w-full">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mb-8 lg:mb-12 text-center lg:text-left">
              What Clients are Saying
            </h2>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
              <div>
                <p className="text-lg sm:text-xl text-gray-900 mb-6 leading-relaxed">
                  "Adri is so patient and thoughtful. She helped me highlight my
                  work in a way that makes me so proud of my unique approach to
                  design."
                </p>
                <p className="text-base text-gray-900">
                  Collette Noll,{" "}
                  <span className="italic">Collete Noll Interior Design</span>
                </p>
              </div>
              <div>
                <p className="text-lg sm:text-xl text-gray-900 mb-6 leading-relaxed">
                  "Being an e-commerce entrepreneur isn't easy, and Adri gave my
                  products the design direction they needed to become
                  bestsellers."
                </p>
                <p className="text-base text-gray-900">
                  Sofia Pazari,{" "}
                  <span className="italic">Sofia Pazari Home Goods</span>
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Get in Touch Part */}
        <div className="flex-1 flex items-center px-4 sm:px-6 lg:px-8 py-12 lg:py-16 bg-gray-50">
          <div className="max-w-7xl mx-auto w-full">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center">
              <div className="text-center lg:text-left">
                <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mb-6">
                  Get in Touch!
                </h2>
                <p className="text-base sm:text-lg text-gray-900 mb-8 leading-relaxed">
                  Schedule a free 1:1 introductory session with me to discuss
                  your web design needs.
                </p>
                <button
                  onClick={() => scrollToSection("contact")}
                  className="px-8 py-3 sm:px-10 sm:py-4 lg:px-12 lg:py-4 text-base sm:text-lg text-gray-900 bg-white rounded-full hover:bg-gray-100 transition-colors border-2 border-gray-900"
                >
                  Book Consultation
                </button>
              </div>
              <div className="flex justify-center lg:justify-end">
                <img
                  src={contactImage}
                  alt="Contact"
                  className="rounded-2xl lg:rounded-3xl w-full max-w-sm lg:max-w-md h-64 lg:h-80 object-cover shadow-lg"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section id="faq" className="min-h-screen px-4 sm:px-6 lg:px-8 py-16 lg:py-24 bg-gray-100">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mb-8 lg:mb-12 text-center">
            FAQ
          </h2>
          <div className="space-y-4">
            {faqs.map((faq, index) => (
              <div key={index} className="bg-white rounded-xl lg:rounded-2xl overflow-hidden">
                <button
                  onClick={() => toggleFaq(index)}
                  className="w-full flex items-center justify-between p-4 lg:p-6 text-left hover:bg-gray-50 transition-colors"
                >
                  <span className="text-lg sm:text-xl font-semibold text-gray-900 pr-4">
                    {faq.question}
                  </span>
                  <span className="text-xl lg:text-2xl text-gray-600 flex-shrink-0">
                    {openFaq === index ? "−" : "+"}
                  </span>
                </button>
                {openFaq === index && (
                  <div className="px-4 lg:px-6 pb-4 lg:pb-6">
                    <p className="text-gray-700">{faq.answer}</p>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Form Section */}
      <section
        id="contact"
        className="min-h-screen flex items-center px-4 sm:px-6 lg:px-8 py-12 lg:py-16 bg-gray-100"
      >
        <div className="max-w-7xl mx-auto w-full">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mb-8 lg:mb-12 text-center">
            Subscribe for Exclusive Updates
          </h2>
          <div
            className="rounded-2xl lg:rounded-3xl px-6 py-8 sm:px-8 sm:py-12 lg:px-16 lg:py-16 xl:px-32 xl:py-16"
            style={{ backgroundColor: "#b8ad7a" }}
          >
            <div className="mb-6">
              <label className="block text-gray-900 text-xl sm:text-2xl font-semibold mb-4">
                Name
              </label>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
                <div>
                  <label className="block text-gray-800 text-sm sm:text-base mb-2">
                    First Name
                  </label>
                  <input
                    type="text"
                    name="firstName"
                    value={formData.firstName}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 sm:px-6 sm:py-4 lg:px-8 lg:py-4 rounded-full bg-gray-100 text-gray-900 placeholder-gray-500 text-base sm:text-lg"
                    placeholder="First Name"
                  />
                </div>
                <div>
                  <label className="block text-gray-800 text-sm sm:text-base mb-2">
                    Last Name
                  </label>
                  <input
                    type="text"
                    name="lastName"
                    value={formData.lastName}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 sm:px-6 sm:py-4 lg:px-8 lg:py-4 rounded-full bg-gray-100 text-gray-900 placeholder-gray-500 text-base sm:text-lg"
                    placeholder="Last Name"
                  />
                </div>
              </div>
            </div>
            <div className="mb-8">
              <label className="block text-gray-900 text-xl sm:text-2xl font-semibold mb-2">
                Email <span className="text-sm sm:text-base font-normal">(required)</span>
              </label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleInputChange}
                className="w-full px-4 py-3 sm:px-6 sm:py-4 lg:px-8 lg:py-4 rounded-full bg-gray-100 text-gray-900 placeholder-gray-500 text-base sm:text-lg"
                placeholder="your@email.com"
              />
            </div>
            <button
              onClick={handleSubmit}
              className="w-full px-6 py-4 sm:px-6 sm:py-5 text-lg sm:text-xl text-white bg-black rounded-full hover:bg-gray-800 transition-colors font-medium"
            >
              Submit
            </button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="px-4 sm:px-6 lg:px-8 py-8 lg:py-12 bg-gray-300">
        <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-3 gap-6 lg:gap-8 items-center justify-between text-center sm:text-left">
          <div>
            <h3 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-gray-900">Adri</h3>
          </div>
          <div className="sm:text-center">
            <p className="text-gray-900 text-sm sm:text-base mb-1">
              123 Demo Street, New York
            </p>
            <p className="text-gray-900 text-sm sm:text-base mb-1">(555) 555-5555</p>
            <p className="text-gray-900 text-sm sm:text-base">email@example.com</p>
          </div>
          <div className="sm:text-right">
            <p className="text-gray-900 text-sm sm:text-base font-semibold mb-1">Adri</p>
            <p className="text-gray-800 text-xs sm:text-sm">
              Powered by <span className="underline">Squarespace Circle</span>
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Template1;