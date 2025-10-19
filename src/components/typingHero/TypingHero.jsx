import { useState, useEffect } from 'react';

const TypingHero = () => {
  const problems = [
    "endless coding?",
    "complicated designers?",
    "clunky website builders?",
    "soaring costs?"
  ];

  const [currentProblem, setCurrentProblem] = useState(0);
  const [currentText, setCurrentText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);
  const [showSolution, setShowSolution] = useState(false);

  useEffect(() => {
    const timeout = setTimeout(() => {
      const fullText = problems[currentProblem];
      
      if (!isDeleting) {
        // Typing forward
        if (currentText.length < fullText.length) {
          setCurrentText(fullText.slice(0, currentText.length + 1));
        } else {
          // Finished typing - wait then start deleting
          setTimeout(() => setIsDeleting(true), 1500);
        }
      } else {
        // Deleting
        if (currentText.length > 0) {
          setCurrentText(currentText.slice(0, -1));
        } else {
          // Finished deleting - move to next problem
          setIsDeleting(false);
          setCurrentProblem((prev) => (prev + 1) % problems.length);
          setShowSolution(false);
        }
      }
    }, isDeleting ? 50 : 100);

    return () => clearTimeout(timeout);
  }, [currentText, isDeleting, currentProblem, problems]);

  // Show solution when we start typing the first problem
  useEffect(() => {
    if (currentProblem === 0 && currentText.length > 5 && !showSolution) {
      setShowSolution(true);
    }
  }, [currentText, currentProblem, showSolution]);

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 to-indigo-100 px-4">
      <div className="text-center max-w-4xl">
        <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-gray-900 mb-6">
          <span className="block">Frustrated by</span>
          <span className="text-blue-600 min-h-[1.2em] inline-block">
            {currentText}
            <span className="ml-1 animate-pulse">|</span>
          </span>
        </h1>
        
        <div className={`transition-all duration-500 transform ${showSolution ? 'translate-y-0 opacity-100' : 'translate-y-4 opacity-0'}`}>
          <h2 className="text-3xl md:text-5xl font-bold text-green-600 mb-8">
            Crevo makes it simple.
          </h2>
          <button className="bg-blue-600 hover:bg-blue-700 text-white font-semibold py-4 px-8 rounded-xl text-lg md:text-xl transition-all duration-300 transform hover:scale-105 shadow-lg">
            Start Building Free
          </button>
        </div>

        {/* Subtitle that appears with solution */}
        <p className={`mt-8 text-gray-600 text-lg md:text-xl transition-all duration-700 delay-300 ${showSolution ? 'opacity-100' : 'opacity-0'}`}>
          Drag, drop, and launch your perfect website in minutes. No code required.
        </p>
      </div>
    </div>
  );
};

export default TypingHero;