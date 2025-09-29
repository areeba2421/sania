export default function TravelBlog() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-50 to-white text-gray-800">
      {/* Header */}
      <header className="bg-white shadow">
        <div className="max-w-6xl mx-auto flex justify-between items-center p-4">
          <h1 className="text-2xl font-bold text-blue-600">Wanderlust</h1>
          <nav className="space-x-4 text-sm font-medium">
            <a href="#" className="hover:text-blue-500">Home</a>
            <a href="#" className="hover:text-blue-500">Destinations</a>
            <a href="#" className="hover:text-blue-500">Stories</a>
          </nav>
        </div>
      </header>

      {/* Banner (1 pic only) */}
      <section className="relative">
        <img
          src="pic.jpg"
          alt="Travel Banner"
          className="w-full h-64 object-cover"
        />
        <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
          <h2 className="text-4xl font-extrabold text-white drop-shadow">
            Explore the World with Us
          </h2>
        </div>
      </section>

      {/* Main Content */}
      <main className="max-w-4xl mx-auto p-6 text-center">
        <h3 className="text-2xl font-bold mb-4">Latest Travel Story</h3>
        <p className="text-gray-600 leading-relaxed">
          Discover breathtaking landscapes, hidden cultures, and unforgettable 
          adventures. From the mountains of Nepal to the beaches of Bali, 
          our travel guides and stories will inspire your next journey.
        </p>
        <div className="mt-6 flex justify-center gap-4">
          <button className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-500">
            Read Stories
          </button>
          <button className="px-4 py-2 bg-gray-200 rounded hover:bg-gray-300">
            Learn More
          </button>
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-white border-t border-gray-200 mt-12">
        <div className="max-w-6xl mx-auto p-4 text-center text-sm text-gray-500">
          © 2025 Wanderlust Travel Blog. All rights reserved.
        </div>
      </footer>
    </div>
  );
}
