const FeaturesCards = () => {
  return (
    <div className="bg-red-500 inset-0 z-10 h-40">
      <section className="bg-red-500">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-center mb-12">Features</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-white p-6 rounded-lg shadow-lg">
              <h3 className="text-xl font-semibold mb-4">Feature One</h3>
              <p className="text-gray-700">Description of feature one.</p>
            </div>
            <div className="bg-white p-6 rounded-lg shadow-lg">
              <h3 className="text-xl font-semibold mb-4">Feature Two</h3>
              <p className="text-gray-700">Description of feature two.</p>
            </div>
            <div className="bg-white p-6 rounded-lg shadow-lg">
              <h3 className="text-xl font-semibold mb-4">Feature Three</h3>
              <p className="text-gray-700">Description of feature three.</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
export default FeaturesCards;
