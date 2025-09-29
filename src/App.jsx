import "./App.css";

function App() {
  return (
    <>
      <header className="shadow bg-green-100 ">
        <nav className="flex items-center justify-between p-6 container mx-auto hover:text-black">
          <a href="#home">GreenTech🌱</a>
          <a href="#features">Features</a>
          <a href="#pricing">Pricing</a>
          <a href="#testimonials">Testimonials</a>
          <a href="#contact">Contact</a>
        </nav>
      </header>
      <section id="home" className="text-center container mx-auto p-6">
        <div>
          <h1 className="font-bold text-5xl mb-6">
            Make Your World Greener with GreenTech
          </h1>
          <h2 className="text-xl text-gray-600 mb-8 ">
            Innovative solutions for a sustainable future. Join us today and
            make an impact!
          </h2>
        </div>
        <div className="flex justify-center">
          <button className="text-white bg-green-400 px-6 py-3 rounded-2xl cursor-pointer hover:bg-green-600 transform transition-colors duration-300">
            Get Started
          </button>
          <a
            href="#features"
            className="px-6 py-3 ml-4 text-green-400 border border-green-400 rounded-2xl cursor-pointer 
              hover:!text-green-600 hover:!border-green-600 transform transition-colors transform-border duration-300"
          >
            Learn More
          </a>
        </div>
      </section>
      <section id="features" className="container mx-auto px-6 py-16">
        <h2 className="text-3xl font-bold text-center mb-12">Our Features</h2>
        <div className="grid sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          <div className="features_card bg-white shadow-md rounded-2xl p-6 text-center">
            <h3 className="font-bold text-xl text-center mb-8">
              Eco-friendly Tech
            </h3>
            <p>Sustainable technology that reduces your carbon footprint.</p>
            <p className="text-4xl mb-4">🌿</p>
          </div>
          <div className="features_card bg-white shadow-md rounded-2xl p-6 text-center">
            <h3 className="font-bold text-xl text-center mb-8">
              Smart Monitoring
            </h3>
            <p>Track energy usage and environmental impact in real-time.</p>
            <p className="text-4xl mb-4">📊</p>
          </div>
          <div className="features_card bg-white shadow-md rounded-2xl p-6 text-center">
            <h3 className="font-bold text-xl text-center mb-8">
              Community Support
            </h3>
            <p>Join a network of eco-conscious innovators and activists.</p>
            <p className="text-4xl mb-4">🤝</p>
          </div>
        </div>
      </section>
      <section className="py-16 px-6 bg-green-50" id="pricing">
        <div className="container mx-auto ">
          <h2 className="text-3xl font-bold text-center mb-12">
            Choose Your Plan
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 items-stretch">
            <div className="price_card flex flex-col justify-between h-full bg-white shadow-lg rounded-2xl p-8 text-center">
              <div className="flex-grow">
                <h3 className="font-bold text-xl mb-2">Starter</h3>
                <p className="text-md font-semibold mb-4">$9/month</p>
                <p>Basic Monitoring, Email Support</p>
              </div>
              <button className="bg-green-600 text-white px-6 py-3 rounded-lg hover:bg-green-700 self-center">
                Select
              </button>
            </div>
            <div className="price_card flex flex-col justify-between h-full bg-white shadow-lg rounded-2xl p-8 text-center">
              <div className="flex-grow">
                <h3 className="font-bold text-xl mb-2">Pro</h3>
                <p className="text-md font-semibold mb-4">$29/month</p>
                <p>Full Monitoring, Priority Support, Advanced Analytics</p>
              </div>
              <button className="bg-green-600 text-white px-6 py-3 rounded-lg hover:bg-green-700 self-center">
                Select
              </button>
            </div>
            <div className="price_card flex flex-col justify-between h-full bg-white shadow-lg rounded-2xl p-8 text-center">
              <div className="flex-grow">
                <h3 className="font-bold text-xl mb-2">Enterprise</h3>
                <p className="text-md font-semibold mb-4">$99/month</p>
                <p>Custom Solutions, Dedicated Support, Team Analytics</p>
              </div>
              <button className="bg-green-600 text-white px-6 py-3 rounded-lg hover:bg-green-700 self-center">
                Select
              </button>
            </div>
          </div>
        </div>
      </section>
      <section id="testimonials" className="container mx-auto py-16">
        <h2 className="text-3xl font-bold text-center mb-12">
          What Our Users Say”
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="customer_card bg-gray-100 rounded-xl p-6 shadow">
            <h2 className="font-semibold text-lg mb-2">Anna K.</h2>
            <p>GreenTech helped our company reduce energy costs by 30%!</p>
          </div>
          <div className="customer_card bg-gray-100 rounded-xl p-6 shadow">
            <h2 className="font-semibold text-lg mb-2">Mark L.</h2>
            <p>I love how easy it is to monitor my carbon footprint</p>
          </div>
        </div>
      </section>
      <section id="contact" className="py-20 px-6 text-center bg-green-100">
        <div className="container mx-auto">
          <h2 className="text-3xl font-bold mb-6">
            Ready to Make a Difference?
          </h2>
          <p className="text-lg text-gray-700 mb-8">
            Sign up today and join the GreenTech movement!
          </p>
          <button className="bg-green-600 text-white px-8 py-4 rounded-lg hover:bg-green-700">
            Get consultation
          </button>
        </div>
      </section>
      <footer className="bg-gray-900 text-white py-6 text-center">
        <div className="container mx-auto flex flex-col md:flex-row justify-between text-sm text-gray-400">
          <div>Email: hello@greentech.com</div>
          <div> Phone: +1 234 567 890</div>
          <div>© 2025 GreenTech. All rights reserved.</div>
        </div>
      </footer>
    </>
  );
}

export default App;
