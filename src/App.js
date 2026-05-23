import Header from './components/Header';
import Summary from './components/Summary';
import Experience from './components/Experience';
import Projects from './components/Projects';
import Skills from './components/Skills';
import Education from './components/Education';
import Activities from './components/Activities';
import './index.css';

function App() {
  return (
    <div id="resume-content" className="w-full min-h-screen bg-white">
      <Header />
      <Summary />
      <Education />
      <Experience />
      <Projects />
      <Skills />
      
      <Activities />

      {/* Footer */}
      <footer className="border-t border-blue-100 py-10 px-4 md:px-8">
        <div className="max-w-5xl mx-auto text-center">
          <p className="text-text text-opacity-60 text-sm">
            © 2026 Maryam Sajid | Full Stack Developer | Built with React.js & Modern Web Technologies
          </p>
        </div>
      </footer>
    </div>
  );
}

export default App;