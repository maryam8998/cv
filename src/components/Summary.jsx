export default function Summary() {
  return (
    <section className="py-16 px-4 md:px-8">
      <div className="max-w-5xl mx-auto">
        <h2 className="section-title mb-12">Professional Summary</h2>

        <div className="glass p-8 md:p-12 rounded-2xl fade-in-up card-hover">
          <p className="text-text text-opacity-85 leading-relaxed mb-8 text-base md:text-lg">
            I'm a passionate full-stack developer specializing in <span className="text-accent font-semibold">React.js, Node.js, and MERN stack</span> technologies. With hands-on experience building production-grade applications, I excel at translating business requirements into scalable, maintainable solutions. My background combines professional development, client-facing project delivery, and dedicated mentorship of 50+ students in programming fundamentals.
          </p>

          {/* Stats Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-6">
            <div className="text-center">
              <div className="text-4xl md:text-5xl font-bold gradient-text mb-2">1+</div>
              <p className="text-text text-opacity-60 text-sm">Years Experience</p>
            </div>
            <div className="text-center">
              <div className="text-4xl md:text-5xl font-bold gradient-text mb-2">10+</div>
              <p className="text-text text-opacity-60 text-sm">Projects</p>
            </div>
            <div className="text-center">
              <div className="text-4xl md:text-5xl font-bold gradient-text mb-2">50+</div>
              <p className="text-text text-opacity-60 text-sm">Students</p>
            </div>
            <div className="text-center">
              <div className="text-4xl md:text-5xl font-bold gradient-text mb-2">15+</div>
              <p className="text-text text-opacity-60 text-sm">Clients</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}