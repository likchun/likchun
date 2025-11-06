import { Link } from 'react-router-dom';

const Home = () => {
  return (
    <div className="bg-white">
      {/* Hero Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="text-center">
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-gray-900 mb-6">
            Lik Chun Chan
          </h1>
          <p className="text-xl sm:text-2xl text-gray-600 mb-4">
            Neurobiology PhD Student
          </p>
          <p className="text-lg text-gray-500 max-w-2xl mx-auto mb-8">
            Exploring the complexities of the nervous system through
            computational and experimental approaches
          </p>
          <div className="flex justify-center gap-4">
            <Link
              to="/research"
              className="px-6 py-3 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors font-medium"
            >
              View Research
            </Link>
            <Link
              to="/contact"
              className="px-6 py-3 border-2 border-primary-600 text-primary-600 rounded-lg hover:bg-primary-50 transition-colors font-medium"
            >
              Get in Touch
            </Link>
          </div>
        </div>
      </section>

      {/* Research Interests */}
      <section className="bg-gray-50 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">
            Research Interests
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-white p-6 rounded-lg shadow-sm">
              <div className="text-primary-600 mb-4">
                <svg className="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
                </svg>
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">
                Neural Circuits
              </h3>
              <p className="text-gray-600">
                Understanding how neural circuits process information and generate behavior
              </p>
            </div>

            <div className="bg-white p-6 rounded-lg shadow-sm">
              <div className="text-primary-600 mb-4">
                <svg className="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                </svg>
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">
                Computational Neuroscience
              </h3>
              <p className="text-gray-600">
                Developing computational models to understand brain function
              </p>
            </div>

            <div className="bg-white p-6 rounded-lg shadow-sm">
              <div className="text-primary-600 mb-4">
                <svg className="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z" />
                </svg>
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">
                Experimental Techniques
              </h3>
              <p className="text-gray-600">
                Employing cutting-edge techniques to study neural systems
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Quick Links */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <Link
              to="/about"
              className="group p-8 border-2 border-gray-200 rounded-lg hover:border-primary-600 hover:shadow-lg transition-all"
            >
              <h3 className="text-2xl font-semibold text-gray-900 mb-2 group-hover:text-primary-600 transition-colors">
                About Me
              </h3>
              <p className="text-gray-600">
                Learn more about my academic background, education, and research journey
              </p>
            </Link>

            <Link
              to="/recipes"
              className="group p-8 border-2 border-gray-200 rounded-lg hover:border-primary-600 hover:shadow-lg transition-all"
            >
              <h3 className="text-2xl font-semibold text-gray-900 mb-2 group-hover:text-primary-600 transition-colors">
                Personal Space
              </h3>
              <p className="text-gray-600">
                Explore my collection of favorite recipes and culinary experiments
              </p>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
