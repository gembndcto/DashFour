import { useState } from 'react';
import './styles.css';

function Header() {
  return (
    <header>
      <nav>
        <h1>History of Programming</h1>
      </nav>
    </header>
  )
}

function Timeline() {
  const [selectedEra, setSelectedEra] = useState("1940s")
  const [isAnimating, setIsAnimating] = useState(false)

  const eras = {
    "1940s": {
      title: "The Beginning (1940s)",
      description:
        "The first computers were programmed using machine code and assembly language. ENIAC, one of the first electronic computers, was programmed by physically rewiring its circuits.",
      highlight: "First stored-program computer: Manchester Baby (1948)",
      icon: "🔧",
      color: "from-gray-600 to-gray-800",
      languages: ["Machine Code", "Assembly"],
    },
    "1950s": {
      title: "High-Level Languages (1950s)",
      description:
        "FORTRAN (1957) became the first widely used high-level programming language, making programming more accessible. LISP (1958) introduced revolutionary concepts in functional programming.",
      highlight: "FORTRAN and LISP revolutionized programming",
      icon: "📝",
      color: "from-amber-600 to-orange-600",
      languages: ["FORTRAN", "LISP", "ALGOL"],
    },
    "1960s": {
      title: "Structured Programming (1960s)",
      description:
        "COBOL became dominant in business applications. BASIC was created to teach programming. The concept of structured programming emerged, emphasizing clear program structure.",
      highlight: "BASIC made programming accessible to students",
      icon: "📚",
      color: "from-green-600 to-teal-600",
      languages: ["COBOL", "BASIC", "PL/I"],
    },
    "1970s": {
      title: "Unix & C Era (1970s)",
      description:
        "C language (1972) was developed at Bell Labs and became one of the most influential languages. Unix operating system was rewritten in C, proving high-level languages could be efficient.",
      highlight: "C language changed everything",
      icon: "⚡",
      color: "from-blue-600 to-cyan-600",
      languages: ["C", "Pascal", "Smalltalk"],
    },
    "1980s": {
      title: "Object-Oriented Programming (1980s)",
      description:
        "C++ (1983) brought object-oriented programming to the mainstream. Personal computers became common, and languages like Turbo Pascal made programming accessible to hobbyists.",
      highlight: "OOP became the dominant paradigm",
      icon: "💻",
      color: "from-purple-600 to-pink-600",
      languages: ["C++", "Objective-C", "Perl"],
    },
    "1990s": {
      title: "Internet Age (1990s)",
      description:
        'Java (1995) promised "write once, run anywhere." JavaScript (1995) brought interactivity to web pages. Python gained popularity for its simplicity and readability.',
      highlight: "The web changed programming forever",
      icon: "🌐",
      color: "from-red-600 to-rose-600",
      languages: ["Java", "JavaScript", "Python", "PHP"],
    },
    "2000s": {
      title: "Modern Era (2000s)",
      description:
        "Open source flourished. Ruby on Rails (2005) revolutionized web development. Mobile programming emerged with iOS and Android. Git (2005) transformed version control.",
      highlight: "Mobile and web development exploded",
      icon: "📱",
      color: "from-indigo-600 to-blue-600",
      languages: ["C#", "Ruby", "Swift", "Go"],
    },
    "2010s": {
      title: "Cloud & AI (2010s-Present)",
      description:
        "Cloud computing became standard. JavaScript frameworks like React transformed frontend development. Machine learning and AI became accessible to developers. Go and Rust emerged for systems programming.",
      highlight: "AI and cloud computing dominate",
      icon: "🚀",
      color: "from-violet-600 to-fuchsia-600",
      languages: ["Rust", "Kotlin", "TypeScript", "Dart"],
    },
  }

  function handleEraClick(era) {
    setIsAnimating(true)
    setSelectedEra(era)
    setTimeout(() => setIsAnimating(false), 300)
  }

  return (
    <div className="timeline-container">
      <h2 className="timeline-title">Select an Era to Explore</h2>

      <div className="era-grid">
        {Object.keys(eras).map((era) => (
          <button
            key={era}
            onClick={() => handleEraClick(era)}
            className={`era-button ${selectedEra === era ? 'active' : ''}`}
          >
            <div className="era-icon">{eras[era].icon}</div>
            {era}
          </button>
        ))}
      </div>

      <div className={`era-content ${isAnimating ? 'fade' : ''}`}>
        <div className="era-header">
          <div className="era-header-icon">{eras[selectedEra].icon}</div>
          <h2 className="era-header-title">{eras[selectedEra].title}</h2>
        </div>

        <p className="era-description">{eras[selectedEra].description}</p>

        <div className="highlight-box">
          <strong className="highlight-title">Key Highlight:</strong>
          <p>{eras[selectedEra].highlight}</p>
        </div>

        <div className="languages-box">
          <strong className="languages-title">Popular Languages:</strong>
          <div className="languages-grid">
            {eras[selectedEra].languages.map((lang, index) => (
              <span key={index} className="language-tag">
                {lang}
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

function Footer() {
  return (
    <footer>
    </footer>
  )
}

export default function Page() {
  return (
    <div className="min-h-screen">
      <Header />
      <main>
        <Timeline />
      </main>
      <Footer />
    </div>
  )
}
