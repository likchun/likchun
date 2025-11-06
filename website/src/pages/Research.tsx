const Research = () => {
  return (
    <div className="bg-white">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">Research</h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Exploring the complexities of neural systems through innovative
            experimental and computational approaches
          </p>
        </div>

        {/* Current Research */}
        <section className="mb-16">
          <h2 className="text-3xl font-semibold text-gray-900 mb-6">
            Current Research
          </h2>
          <div className="bg-gray-50 p-8 rounded-lg">
            <h3 className="text-2xl font-semibold text-gray-900 mb-4">
              [Your Research Project Title]
            </h3>
            <p className="text-gray-600 mb-4">
              Brief description of your current research project. Explain the main
              questions you're investigating, the methods you're using, and the
              potential impact of your work.
            </p>
            <div className="flex flex-wrap gap-2">
              <span className="px-3 py-1 bg-primary-100 text-primary-700 rounded-full text-sm">
                Neural Circuits
              </span>
              <span className="px-3 py-1 bg-primary-100 text-primary-700 rounded-full text-sm">
                Behavior
              </span>
              <span className="px-3 py-1 bg-primary-100 text-primary-700 rounded-full text-sm">
                Computational Modeling
              </span>
            </div>
          </div>
        </section>

        {/* Publications */}
        <section className="mb-16">
          <h2 className="text-3xl font-semibold text-gray-900 mb-6">
            Publications
          </h2>
          <div className="space-y-6">
            {/* Sample publication - replace with your actual publications */}
            <div className="border-l-4 border-primary-600 pl-6 py-2">
              <h3 className="text-lg font-semibold text-gray-900 mb-2">
                [Publication Title]
              </h3>
              <p className="text-gray-600 mb-2">
                <span className="font-medium">Authors:</span> [Author list]
              </p>
              <p className="text-gray-600 mb-2">
                <span className="font-medium">Journal:</span> [Journal Name], [Year]
              </p>
              <a
                href="#"
                className="text-primary-600 hover:text-primary-700 font-medium"
              >
                View Publication →
              </a>
            </div>

            {/* Add more publications as needed */}
            <div className="border-l-4 border-gray-300 pl-6 py-2">
              <h3 className="text-lg font-semibold text-gray-900 mb-2">
                [Another Publication Title]
              </h3>
              <p className="text-gray-600 mb-2">
                <span className="font-medium">Authors:</span> [Author list]
              </p>
              <p className="text-gray-600 mb-2">
                <span className="font-medium">Journal:</span> [Journal Name], [Year]
              </p>
              <a
                href="#"
                className="text-primary-600 hover:text-primary-700 font-medium"
              >
                View Publication →
              </a>
            </div>
          </div>
        </section>

        {/* Presentations & Conferences */}
        <section className="mb-16">
          <h2 className="text-3xl font-semibold text-gray-900 mb-6">
            Presentations & Conferences
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-white border-2 border-gray-200 p-6 rounded-lg">
              <h3 className="text-xl font-semibold text-gray-900 mb-2">
                [Conference Name]
              </h3>
              <p className="text-gray-600 mb-2">[Talk/Poster Title]</p>
              <p className="text-sm text-gray-500">[Location], [Year]</p>
            </div>

            <div className="bg-white border-2 border-gray-200 p-6 rounded-lg">
              <h3 className="text-xl font-semibold text-gray-900 mb-2">
                [Conference Name]
              </h3>
              <p className="text-gray-600 mb-2">[Talk/Poster Title]</p>
              <p className="text-sm text-gray-500">[Location], [Year]</p>
            </div>
          </div>
        </section>

        {/* Collaborations */}
        <section>
          <h2 className="text-3xl font-semibold text-gray-900 mb-6">
            Collaborations
          </h2>
          <p className="text-gray-600 mb-6">
            I am always interested in collaborative research opportunities. If you
            are working on related topics or have ideas for collaboration, please
            feel free to reach out.
          </p>
          <a
            href="/contact"
            className="inline-block px-6 py-3 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors font-medium"
          >
            Get in Touch
          </a>
        </section>
      </div>
    </div>
  );
};

export default Research;
