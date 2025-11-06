const About = () => {
  return (
    <div className="bg-white">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">About Me</h1>
          <p className="text-xl text-gray-600">
            Neurobiology PhD Student
          </p>
        </div>

        {/* Bio Section */}
        <section className="mb-12">
          <h2 className="text-2xl font-semibold text-gray-900 mb-4">Biography</h2>
          <div className="prose prose-lg text-gray-600 space-y-4">
            <p>
              I am a PhD student in Neurobiology, passionate about understanding the
              fundamental mechanisms underlying brain function and behavior. My research
              focuses on [your specific area of research].
            </p>
            <p>
              Through a combination of experimental and computational approaches, I aim to
              uncover how neural circuits process information and generate complex behaviors.
            </p>
          </div>
        </section>

        {/* Education */}
        <section className="mb-12">
          <h2 className="text-2xl font-semibold text-gray-900 mb-6">Education</h2>
          <div className="space-y-6">
            <div className="border-l-4 border-primary-600 pl-4">
              <h3 className="text-xl font-semibold text-gray-900">
                PhD in Neurobiology
              </h3>
              <p className="text-gray-600">[Your University]</p>
              <p className="text-sm text-gray-500">[Year - Present]</p>
            </div>

            <div className="border-l-4 border-gray-300 pl-4">
              <h3 className="text-xl font-semibold text-gray-900">
                [Previous Degree]
              </h3>
              <p className="text-gray-600">[University]</p>
              <p className="text-sm text-gray-500">[Year - Year]</p>
            </div>
          </div>
        </section>

        {/* Skills & Expertise */}
        <section className="mb-12">
          <h2 className="text-2xl font-semibold text-gray-900 mb-6">Skills & Expertise</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <h3 className="text-lg font-semibold text-gray-900 mb-3">
                Experimental Techniques
              </h3>
              <ul className="space-y-2 text-gray-600">
                <li>• Electrophysiology</li>
                <li>• Calcium imaging</li>
                <li>• Behavioral assays</li>
                <li>• Molecular biology</li>
              </ul>
            </div>

            <div>
              <h3 className="text-lg font-semibold text-gray-900 mb-3">
                Computational Skills
              </h3>
              <ul className="space-y-2 text-gray-600">
                <li>• Python (NumPy, SciPy, pandas)</li>
                <li>• MATLAB</li>
                <li>• Data analysis & visualization</li>
                <li>• Statistical modeling</li>
              </ul>
            </div>
          </div>
        </section>

        {/* CV Download */}
        <section className="text-center">
          <button className="px-6 py-3 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors font-medium">
            Download CV
          </button>
        </section>
      </div>
    </div>
  );
};

export default About;
