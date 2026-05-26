import React, { useState, useEffect } from 'react';
// import { Menu, X, Phone, MapPin, Clock, ChevronRight } from 'lucide-react';

export default function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setActiveSection(sectionId);
      setIsMenuOpen(false);
    }
  };

  const menuItems = [
    {
      category: 'Drinks & Milkshakes',
      icon: '🥤',
      items: [
        { name: 'Chocolate Milkshake', img:"/images/chocolate_milkshake.avif" },
        { name: 'Kitkat Milkshake', img:"/images/kitkat.jpg" },
      ]
    },
    {
      category: 'Burgers & Snacks',
      icon: '🍔',
      items: [
        { name: 'Chicken Burger', img:"/images/chicken_burger.avif"},
        { name: 'Loaded Fries', img:"/images/loaded.jpg" },
      ]
    },
    {
      category: 'Pizza',
      icon: '🍕',
      items: [
        { name: 'Cheese Delight', img:"/images/chesse.jpg"},
        { name: 'Chicken Pizza', img:"/images/chicken_pizza.jpg" },
      ]
    },
    {
      category: 'Desserts & Specials',
      icon: '🍰',
      items: [
        { name: 'Fruit Salad with Ice Cream', img:"/images/fruit_salad.jpg" },
        { name: 'Cold Coffee', img:"/images/cold_coffee.jpg"},
      ]
    },
  ];

  const galleryImages = [
    { id: 1, title: 'Fire & Flavor', image: '/images/fire.jpg' },
    { id: 2, title: 'Fresh Fruits', image: '/images/fresh.jpg' },
    { id: 3, title: 'Beverage Mix', image: '/images/beverage.jpg' },
    { id: 4, title: 'Neon Vibes', image: '/images/neon.jpg' },
  ];

  return (
    <div className="bg-white">
      {/* Navbar */}
      <nav
        id="navbar"
        className={`fixed top-0 w-full z-50 transition-all duration-300 ${
          isScrolled ? 'bg-white shadow-lg' : 'bg-white/95 backdrop-blur-sm'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-20">
            <div className="flex items-center space-x-2">
              <img
              src="/images/logo2.png"
              alt="Lambuz Logo"
              className="w-10 h-10 object-cover rounded-full"/>
              <span className="text-xl font-bold text-gray-900">Lambuz Juice Cafe</span>
            </div>

            {/* Desktop Menu */}
            <div className="hidden md:flex items-center space-x-6">
              {['Home', 'About', 'Menu', 'Gallery', 'Contact'].map((item) => (
                <button
                  key={item}
                  onClick={() => scrollToSection(item.toLowerCase())}
                  className={`text-sm font-medium transition-colors ${
                  activeSection === item.toLowerCase()
                  ? 'text-orange-500'
                  : 'text-gray-700 hover:text-orange-500'
                }`}>
              {item}
              </button>
            ))}
            <button onClick={() => window.location.href = 'tel:+919003447600'} className="bg-orange-500 hover:bg-orange-600 text-white px-6 py-2 rounded-full font-semibold transition-colors ml-4">
              Call Now
            </button>
          </div>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="md:hidden text-gray-900"
            >
              {isMenuOpen ? "✕" : "☰"}
            </button>
          </div>

          {/* Mobile Menu */}
          {isMenuOpen && (
            <div className="md:hidden pb-4 space-y-2">
              {['Home', 'About', 'Menu', 'Gallery', 'Contact'].map((item) => (
                <button
                  key={item}
                  onClick={() => scrollToSection(item.toLowerCase())}
                  className="block w-full text-left px-4 py-2 text-gray-700 hover:bg-orange-50 rounded"
                >
                  {item}
                </button>
              ))}
              <button onClick={() => window.location.href = 'tel:+919003447600'} className="w-full bg-orange-500 text-white px-4 py-2 rounded font-semibold hover:bg-orange-600">
                Call Now
              </button>
            </div>
          )}
        </div>
      </nav>

      {/* Hero Section */}
      <section
  id="home"
  className="h-screen flex items-center relative bg-cover bg-center"
  style={{ backgroundImage: "url('/images/bg.png')" }}
>
  {/* LEFT WHITE FADE */}
  <div className="absolute inset-0 bg-gradient-to-r from-white via-white/80 to-transparent"></div>

  <div className="px-6 md:px-16 lg:px-24 pt-24 relative z-10">
    
    <div className="max-w-2xl space-y-6 text-left">
      <span className="bg-yellow-400 px-4 py-2 rounded-full text-sm font-bold">
        Fresh & Delicious
      </span>

      <h1 className="text-5xl md:text-6xl font-bold text-gray-900">
        Lambuz Juice Cafe
      </h1>

      <p className="text-xl text-gray-700 font-medium">
        Milkshakes, Burgers, Pizzas & Desserts
      </p>

      <p className="text-gray-700">
        Looking for a place to relax, eat, and enjoy? Lambuz brings you refreshing drinks,
        tasty fast food, and chill vibes.
      </p>

      <div className="flex gap-4">
        <button onClick={() => scrollToSection('menu')} className="bg-orange-500 text-white px-8 py-3 rounded-full font-bold hover:bg-orange-600">
          View Menu →
        </button>

        <button
          onClick={() => window.location.href = 'tel:+919003447600'}
          className="border-2 border-gray-900 px-8 py-3 rounded-full font-bold"
        >
          Call Now
        </button>
      </div>
    </div>

  </div>
</section>

      {/* About Section */}
      <section id="about" className="py-20 bg-gray-50">
  <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
    
    <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
      
      {/* LEFT IMAGE */}
      <div className="relative">
        <img
          src="/images/hook3.jpg"
          alt="About"
          className="rounded-3xl shadow-2xl w-full h-[450px] object-cover transform rotate-[-2deg]"
        />

        {/* Floating Badge */}
        <div className="absolute bottom-[-30px] left-6 bg-lime-400 px-6 py-4 rounded-2xl shadow-xl">
          <p className="font-bold text-gray-900 text-lg">100%</p>
          <p className="text-sm text-gray-800 tracking-wide">
            NATURAL FRESHNESS
          </p>
        </div>
      </div>

      {/* RIGHT CONTENT */}
      <div className="space-y-6">
        
        <h2 className="text-4xl md:text-5xl font-bold text-gray-900 leading-tight">
          Good Food, Good Vibes.
        </h2>

        <p className="text-gray-600 leading-relaxed text-lg">
          Lambuz Juice Cafe is more than just a juice spot—it's a lifestyle.
          We believe in quality, taste, and creating an unforgettable experience
          every single time. Our team crafts each drink and dish with passion,
          using only the finest ingredients.
        </p>

        <p className="text-gray-600 leading-relaxed">
          Whether you're grabbing a quick refreshment or enjoying a leisurely
          meal, Lambuz guarantees nothing but deliciousness and good vibes.
        </p>

        {/* FEATURE BOXES */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 pt-6">

          <div className="bg-white rounded-2xl shadow-md p-6 text-center hover:shadow-xl transition duration-300">
            <div className="text-2xl mb-2">⚡</div>
            <p className="font-semibold text-gray-900">Freshly Made</p>
            <p className="text-sm text-gray-600">Daily Prepared</p>
          </div>

          <div className="bg-white rounded-2xl shadow-md p-6 text-center hover:shadow-xl transition duration-300">
            <div className="text-2xl mb-2">✨</div>
            <p className="font-semibold text-gray-900">Carefully Sourced</p>
            <p className="text-sm text-gray-600">Quality Materials</p>
          </div>

          <div className="bg-white rounded-2xl shadow-md p-6 text-center hover:shadow-xl transition duration-300">
            <div className="text-2xl mb-2">⏱️</div>
            <p className="font-semibold text-gray-900">Quick & Easy</p>
            <p className="text-sm text-gray-600">Without Delays</p>
          </div>

        </div>

      </div>

    </div>
  </div>
</section>

      {/* Menu Section */}
      <section id="menu" className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              Our Menu
            </h2>
            <p className="text-gray-600 text-lg">
              Something for every craving
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {menuItems.map((category, idx) => (
              <div key={idx}>
                <h3 className="text-2xl font-bold text-gray-900 mb-6 flex items-center gap-3">
                  <span className="text-3xl">{category.icon}</span>
                  {category.category}
                </h3>

                <div className="grid grid-cols-2 gap-4">
                  {[1, 2].map((item) => (
                    <div
                      key={item}
                      className="rounded-2xl overflow-hidden group cursor-pointer transform hover:scale-105 transition-transform duration-300"
                    >
                      <div className="aspect-square bg-gray-300 relative overflow-hidden">
                        <img
                        src={category.items[item - 1].img}
                        alt={category.items[item - 1].name}
                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"/>
                        <div className="absolute inset-0 bg-black/20 group-hover:bg-black/40 transition-all duration-300"></div>
                      </div>
                      <div className="bg-white p-4">
                        <p className="font-bold text-gray-900">{category.items[item - 1].name}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>

          
        </div>
      </section>

      {/* Gallery Section */}
      <section id="gallery" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              Cafe Moments
            </h2>
            <p className="text-gray-600 text-lg">
              A glimpse of our finest drinks and cozy space
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {galleryImages.map((image) => (
              <div
                key={image.id}
                className="rounded-2xl overflow-hidden group cursor-pointer transform hover:scale-105 transition-all duration-300 aspect-square"
              >
                <div className="relative w-full h-full">
                  <img
                    src={image.image}
                    alt={image.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                  />
                  <div className="absolute inset-0 bg-black/20 group-hover:bg-black/40 transition-all duration-300 flex items-end p-6">
                    <p className="text-white font-bold text-lg">{image.title}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
<section className="py-20 bg-gray-50">
  <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

    {/* Heading */}
    <div className="text-center mb-16">
      <h2 className="text-4xl md:text-5xl font-bold text-gray-900">
        What Our Customers Say
      </h2>
      <p className="text-gray-600 text-lg mt-4">
        Trusted by 50+ happy customers ⭐ (4.4 Rating)
      </p>
    </div>

    {/* Cards */}
    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">

      {/* Review 1 */}
      <div className="bg-white p-6 rounded-2xl shadow-md hover:shadow-xl transition">
        <div className="text-yellow-400 mb-2">★★★★★</div>
        <p className="text-gray-600 mb-4">
          "The place is so nice — not big, but the ambience is cute. 
          Milkshake was really good, with great quality and quantity. 
          Service was also very good!"
        </p>
        <h4 className="font-bold text-gray-900">— Aravindh S</h4>
      </div>

      {/* Review 2 */}
      <div className="bg-white p-6 rounded-2xl shadow-md hover:shadow-xl transition">
        <div className="text-yellow-400 mb-2">★★★★☆</div>
        <p className="text-gray-600 mb-4">
          "Taste is good and the place is nice. 
          Variety of dishes available. Slightly pricey but worth trying."
        </p>
        <h4 className="font-bold text-gray-900">— Kuhan</h4>
      </div>

      {/* Review 3 */}
      <div className="bg-white p-6 rounded-2xl shadow-md hover:shadow-xl transition">
        <div className="text-yellow-400 mb-2">★★★★★</div>
        <p className="text-gray-600 mb-4">
          "Good service, tasty food, and nice ambience. 
          A great chill spot to hang out with friends!"
        </p>
        <h4 className="font-bold text-gray-900">— Customer Review</h4>
      </div>

    </div>

  </div>
</section>

      {/* Contact Section */}
      <section id="contact" className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            {/* Left Contact Info */}
            <div className="space-y-8">
              <h2 className="text-4xl md:text-5xl font-bold text-gray-900">
                Find Us
              </h2>

              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <span className="text-orange-500 text-xl">📍</span>
                  <div>
                    <p className="font-bold text-gray-900">Address</p>
                    <p className="text-gray-600">5, Andavar St, Sampath Nagar, Edayankattuvalasu,<br />Erode, Tamil Nadu 638011</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <span className="text-orange-500 text-xl">📞</span>
                  <div>
                    <p className="font-bold text-gray-900">Phone</p>
                    <p className="text-gray-600">+91 9003447600</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <span className="text-orange-500 text-xl">⏰</span>
                  <div>
                    <p className="font-bold text-gray-900">Timing</p>
                    <p className="text-gray-600">11:00 AM - 11:00 PM<br />Open 7 days</p>
                  </div>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row gap-3 pt-4">
                <button onClick={() => window.location.href = 'tel:+919003447600'} className="bg-orange-500 hover:bg-orange-600 text-white px-8 py-3 rounded-full font-bold transition-all transform hover:scale-105 flex items-center justify-center gap-2">
                  Call Now
                </button>
                <button onClick={() =>window.open("https://www.google.com/maps/place/Lambuz+Juice+Cafe/@11.3438766,77.6923154,15z/data=!3m1!4b1!4m6!3m5!1s0x3ba96fd46104916d:0x3b29f4b24e780cfa!8m2!3d11.3438561!4d77.7107695!16s%2Fg%2F11k261htyc?entry=ttu&g_ep=EgoyMDI2MDUyMC4wIKXMDSoASAFQAw%3D%3D","_blank")}className="border-2 border-gray-900 text-gray-900 hover:bg-gray-100 px-8 py-3 rounded-full font-bold transition-all">
                  Get Directions
                </button>
              </div>
            </div>

            {/* Right Map */}
            <div className="relative">
              <div className="rounded-3xl overflow-hidden shadow-2xl bg-gray-200 aspect-square flex items-center justify-center">
                <iframe
                src="https://www.google.com/maps?q=5,Andavar St,Erode&output=embed"
                className="w-full h-full border-0"
                loading="lazy"></iframe>
                <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 bg-orange-500 text-white p-3 rounded-full shadow-lg">
                  📍
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-orange-500 to-orange-600 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Craving something tasty?
          </h2>
          <p className="text-lg mb-8 opacity-90 max-w-2xl mx-auto">
            Don't wait! Visit Lambuz Juice Cafe today and experience the perfect blend of taste and quality. Whether you're in for a quick snack or a full meal, we've got something delicious waiting for you.
          </p>
          <button onClick={() => scrollToSection('contact')} className="bg-white text-orange-500 hover:bg-gray-100 px-10 py-4 rounded-full font-bold text-lg transition-all transform hover:scale-105 shadow-lg">
            Visit Today
          </button>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-8">
            <div>
              <h3 className="text-2xl font-bold mb-4">Lambuz Juice Cafe</h3>
              <p className="text-gray-400">
                Your one-stop destination for fresh juices, delicious food, and unforgettable moments.
              </p>
            </div>

            <div>
              <h4 className="text-lg font-bold mb-4">QUICK LINKS</h4>
              <ul className="space-y-2 text-gray-400">
                <li><a href="#home" className="hover:text-orange-500 transition-colors">Home</a></li>
                <li><a href="#menu" className="hover:text-orange-500 transition-colors">Menu</a></li>
                <li><a href="#gallery" className="hover:text-orange-500 transition-colors">Gallery</a></li>
                <li><a href="#contact" className="hover:text-orange-500 transition-colors">Contact</a></li>
              </ul>
            </div>

            <div>
              <h4 className="text-lg font-bold mb-4">CONTACT DETAILS</h4>
              <ul className="space-y-2 text-gray-400">
                <li>Phone: +91 9003447600</li>
                {/* <li>Email: hello@lambuz.com</li> */}
                <li>Hours: 11 AM - 11 PM</li>
                <li>Location: Erode, TN</li>
              </ul>
            </div>
          </div>

          <div className="border-t border-gray-800 pt-8">
            <div className="flex flex-col md:flex-row justify-between items-center">
              <p className="text-gray-400 text-sm">
                © 2026 Lambuz Juice Cafe. All rights reserved.
              </p>
              {/* <div className="flex gap-6 mt-4 md:mt-0">
                <a href="#" className="text-gray-400 hover:text-orange-500 transition-colors">Facebook</a>
                <a href="#" className="text-gray-400 hover:text-orange-500 transition-colors">Instagram</a>
                <a href="#" className="text-gray-400 hover:text-orange-500 transition-colors">Twitter</a>
              </div> */}
            </div>
          </div>
        </div>
      </footer>

      {/* Mobile Bottom Call Button */}
      <button
        onClick={() => window.location.href = 'tel:+919003447600'}
        className="fixed bottom-6 right-6 md:hidden bg-orange-500 hover:bg-orange-600 text-white p-4 rounded-full shadow-2xl transform hover:scale-110 transition-all z-40"
        title="Call Now"
      >
        <span className="text-2xl">📞</span>
      </button>

      {/* Smooth Scrolling Styles */}
      <style>{`
        html {
          scroll-behavior: smooth;
        }

        @keyframes blob {
          0%, 100% { transform: translate(0, 0) scale(1); }
          33% { transform: translate(30px, -50px) scale(1.1); }
          66% { transform: translate(-20px, 20px) scale(0.9); }
        }

        .animate-blob {
          animation: blob 7s infinite;
        }

        .animate-blob:nth-child(2) {
          animation: blob 7s infinite 2s;
        }

        @media (max-width: 768px) {
          html {
            scroll-padding-top: 80px;
          }
        }
      `}</style>
    </div>
  );
}
