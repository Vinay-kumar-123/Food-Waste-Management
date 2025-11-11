export default function Footer() {
  return (
    <footer className="bg-gray-900 text-white py-10 mt-20">
      <div className="max-w-6xl mx-auto px-6 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8">
        
        <div>
          <h2 className="text-2xl font-bold text-green-400">WasteNot+</h2>
          <p className="text-gray-400 mt-2 text-sm">
            Reducing food waste, connecting hostels with NGOs,
            and creating a smarter, sustainable future.
          </p>
        </div>

        
        <div>
          <h3 className="font-semibold mb-2">Quick Links</h3>
          <ul className="space-y-1 text-gray-300 text-sm">
            <li><a href="/" className="hover:text-green-400">Home</a></li>
            <li><a href="/About" className="hover:text-green-400">About</a></li>
            <li><a href="/Contact" className="hover:text-green-400">Contact</a></li>
          </ul>
        </div>

       
        <div>
          <h3 className="font-semibold mb-2">Contact</h3>
          <ul className="text-gray-300 text-sm space-y-1">
            <li>Email: vinay.k.dev4@gmail.com</li>
            <li>Phone: +91 8830603531</li>
          </ul>
        </div>

        
        <div>
          <h3 className="font-semibold mb-2">Follow Us</h3>
          <div className="flex space-x-4 text-gray-400">
            <a href="#" className="hover:text-green-400">🌐</a>
            <a href="#" className="hover:text-green-400">📘</a>
            <a href="#" className="hover:text-green-400">🐦</a>
          </div>
        </div>
      </div>

      <div className="text-center text-gray-500 text-sm mt-8 border-t border-gray-800 pt-4">
        © {new Date().getFullYear()} WasteNot+. All Rights Reserved.
      </div>
    </footer>
  );
}
