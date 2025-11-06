const Recipes = () => {
  return (
    <div className="bg-white">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">My Recipes</h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            A collection of my favorite recipes and culinary experiments.
            Because great science requires great food!
          </p>
        </div>

        {/* Recipe Categories */}
        <div className="mb-12">
          <div className="flex flex-wrap justify-center gap-4">
            <button className="px-4 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors">
              All Recipes
            </button>
            <button className="px-4 py-2 border-2 border-gray-300 text-gray-700 rounded-lg hover:border-primary-600 hover:text-primary-600 transition-colors">
              Breakfast
            </button>
            <button className="px-4 py-2 border-2 border-gray-300 text-gray-700 rounded-lg hover:border-primary-600 hover:text-primary-600 transition-colors">
              Lunch & Dinner
            </button>
            <button className="px-4 py-2 border-2 border-gray-300 text-gray-700 rounded-lg hover:border-primary-600 hover:text-primary-600 transition-colors">
              Desserts
            </button>
            <button className="px-4 py-2 border-2 border-gray-300 text-gray-700 rounded-lg hover:border-primary-600 hover:text-primary-600 transition-colors">
              Snacks
            </button>
          </div>
        </div>

        {/* Recipe Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {/* Sample Recipe Card 1 */}
          <div className="bg-white border-2 border-gray-200 rounded-lg overflow-hidden hover:shadow-lg transition-shadow">
            <div className="bg-gradient-to-br from-primary-100 to-primary-200 h-48 flex items-center justify-center">
              <svg className="w-20 h-20 text-primary-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
              </svg>
            </div>
            <div className="p-6">
              <h3 className="text-xl font-semibold text-gray-900 mb-2">
                [Recipe Name]
              </h3>
              <p className="text-gray-600 mb-4">
                A brief description of this delicious recipe and what makes it special.
              </p>
              <div className="flex items-center text-sm text-gray-500 mb-4">
                <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                <span>30 mins</span>
              </div>
              <button className="text-primary-600 hover:text-primary-700 font-medium">
                View Recipe →
              </button>
            </div>
          </div>

          {/* Sample Recipe Card 2 */}
          <div className="bg-white border-2 border-gray-200 rounded-lg overflow-hidden hover:shadow-lg transition-shadow">
            <div className="bg-gradient-to-br from-green-100 to-green-200 h-48 flex items-center justify-center">
              <svg className="w-20 h-20 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
              </svg>
            </div>
            <div className="p-6">
              <h3 className="text-xl font-semibold text-gray-900 mb-2">
                [Another Recipe]
              </h3>
              <p className="text-gray-600 mb-4">
                Another favorite dish that's perfect for any occasion.
              </p>
              <div className="flex items-center text-sm text-gray-500 mb-4">
                <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                <span>45 mins</span>
              </div>
              <button className="text-primary-600 hover:text-primary-700 font-medium">
                View Recipe →
              </button>
            </div>
          </div>

          {/* Sample Recipe Card 3 */}
          <div className="bg-white border-2 border-gray-200 rounded-lg overflow-hidden hover:shadow-lg transition-shadow">
            <div className="bg-gradient-to-br from-orange-100 to-orange-200 h-48 flex items-center justify-center">
              <svg className="w-20 h-20 text-orange-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
              </svg>
            </div>
            <div className="p-6">
              <h3 className="text-xl font-semibold text-gray-900 mb-2">
                [Dessert Recipe]
              </h3>
              <p className="text-gray-600 mb-4">
                A sweet treat that's perfect for celebrations or just because.
              </p>
              <div className="flex items-center text-sm text-gray-500 mb-4">
                <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                <span>60 mins</span>
              </div>
              <button className="text-primary-600 hover:text-primary-700 font-medium">
                View Recipe →
              </button>
            </div>
          </div>
        </div>

        {/* Coming Soon */}
        <div className="mt-16 text-center">
          <p className="text-gray-600">
            More recipes coming soon! Check back regularly for new additions.
          </p>
        </div>
      </div>
    </div>
  );
};

export default Recipes;
