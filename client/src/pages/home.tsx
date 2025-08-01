import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

export default function Home() {
  return (
    <div className="font-inter bg-slate-50 min-h-screen flex flex-col">
      {/* Header */}
      <header className="bg-white shadow-sm border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-gradient-to-r from-blue-500 to-emerald-500 rounded-lg flex items-center justify-center">
                <i className="fas fa-code text-white text-sm"></i>
              </div>
              <h1 className="text-xl font-semibold text-slate-800">Hello World App</h1>
            </div>
            <nav className="hidden md:flex space-x-6">
              <a href="#" className="text-slate-600 hover:text-blue-600 transition-colors duration-200 font-medium">Home</a>
              <a href="#" className="text-slate-600 hover:text-blue-600 transition-colors duration-200 font-medium">About</a>
              <a href="#" className="text-slate-600 hover:text-blue-600 transition-colors duration-200 font-medium">Contact</a>
            </nav>
            <button className="md:hidden p-2 rounded-md text-slate-600 hover:text-blue-600 hover:bg-slate-100 transition-colors duration-200">
              <i className="fas fa-bars text-lg"></i>
            </button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 flex items-center justify-center px-4 sm:px-6 lg:px-8 py-12">
        <div className="max-w-4xl mx-auto text-center">
          <div className="animate-fade-in">
            {/* Welcome Badge */}
            <div className="inline-flex items-center px-4 py-2 rounded-full bg-blue-50 text-blue-700 text-sm font-medium mb-8 animate-slide-up">
              <i className="fas fa-rocket mr-2"></i>
              Welcome to Modern Web Development
            </div>

            {/* Main Hello World Display */}
            <div className="relative">
              {/* Background Decoration */}
              <div className="absolute inset-0 bg-gradient-to-r from-blue-500/20 to-emerald-500/20 rounded-3xl blur-3xl transform -rotate-1"></div>
              
              {/* Main Card */}
              <Card className="relative bg-white rounded-2xl shadow-xl border border-slate-200/60 animate-slide-up">
                <CardContent className="p-8 sm:p-12 lg:p-16">
                  {/* Main Message */}
                  <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-6">
                    <span className="bg-gradient-to-r from-blue-600 to-emerald-600 bg-clip-text text-transparent animate-pulse-soft">
                      Hello World!
                    </span>
                  </h1>

                  {/* Subtitle */}
                  <p className="text-lg sm:text-xl text-slate-600 mb-8 max-w-2xl mx-auto leading-relaxed">
                    This is a modern, responsive web application demonstrating clean design principles and contemporary web technologies.
                  </p>

                  {/* Feature Icons */}
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 max-w-2xl mx-auto mb-8">
                    <div className="flex items-center justify-center space-x-2 text-slate-600">
                      <i className="fas fa-mobile-alt text-blue-500"></i>
                      <span className="text-sm font-medium">Responsive</span>
                    </div>
                    <div className="flex items-center justify-center space-x-2 text-slate-600">
                      <i className="fas fa-paint-brush text-emerald-500"></i>
                      <span className="text-sm font-medium">Modern Design</span>
                    </div>
                    <div className="flex items-center justify-center space-x-2 text-slate-600">
                      <i className="fas fa-bolt text-yellow-500"></i>
                      <span className="text-sm font-medium">Fast Loading</span>
                    </div>
                  </div>

                  {/* Action Buttons */}
                  <div className="flex flex-col sm:flex-row gap-4 justify-center">
                    <Button className="px-8 py-3 bg-blue-600 text-white rounded-lg font-medium hover:bg-blue-700 transform hover:scale-105 transition-all duration-200 shadow-lg hover:shadow-xl">
                      <i className="fas fa-play mr-2"></i>
                      Get Started
                    </Button>
                    <Button variant="outline" className="px-8 py-3 bg-white text-slate-700 border border-slate-300 rounded-lg font-medium hover:bg-slate-50 hover:border-slate-400 transition-all duration-200">
                      <i className="fas fa-info-circle mr-2"></i>
                      Learn More
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Additional Info Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-12 animate-slide-up">
              {/* Technology Stack Card */}
              <Card className="bg-white rounded-xl shadow-lg border border-slate-200/60 hover:shadow-xl transition-shadow duration-300 hover:-translate-y-0.5">
                <CardContent className="p-6">
                  <div className="flex items-center mb-4">
                    <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center mr-3">
                      <i className="fas fa-cogs text-blue-600"></i>
                    </div>
                    <h3 className="text-lg font-semibold text-slate-800">Technology Stack</h3>
                  </div>
                  <ul className="space-y-2 text-slate-600">
                    <li className="flex items-center">
                      <i className="fas fa-check text-emerald-500 mr-2 text-sm"></i>
                      React & TypeScript
                    </li>
                    <li className="flex items-center">
                      <i className="fas fa-check text-emerald-500 mr-2 text-sm"></i>
                      Tailwind CSS Framework
                    </li>
                    <li className="flex items-center">
                      <i className="fas fa-check text-emerald-500 mr-2 text-sm"></i>
                      Express.js Backend
                    </li>
                  </ul>
                </CardContent>
              </Card>

              {/* Features Card */}
              <Card className="bg-white rounded-xl shadow-lg border border-slate-200/60 hover:shadow-xl transition-shadow duration-300 hover:-translate-y-0.5">
                <CardContent className="p-6">
                  <div className="flex items-center mb-4">
                    <div className="w-10 h-10 bg-emerald-100 rounded-lg flex items-center justify-center mr-3">
                      <i className="fas fa-star text-emerald-600"></i>
                    </div>
                    <h3 className="text-lg font-semibold text-slate-800">Key Features</h3>
                  </div>
                  <ul className="space-y-2 text-slate-600">
                    <li className="flex items-center">
                      <i className="fas fa-check text-emerald-500 mr-2 text-sm"></i>
                      Cross-browser Compatibility
                    </li>
                    <li className="flex items-center">
                      <i className="fas fa-check text-emerald-500 mr-2 text-sm"></i>
                      Accessibility Optimized
                    </li>
                    <li className="flex items-center">
                      <i className="fas fa-check text-emerald-500 mr-2 text-sm"></i>
                      Performance Focused
                    </li>
                  </ul>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-white border-t border-slate-200 mt-auto">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="flex items-center space-x-2 mb-4 md:mb-0">
              <div className="w-6 h-6 bg-gradient-to-r from-blue-500 to-emerald-500 rounded"></div>
              <span className="text-slate-600 text-sm">© 2024 Hello World App. Built with modern web technologies.</span>
            </div>
            <div className="flex space-x-6">
              <a href="#" className="text-slate-400 hover:text-blue-600 transition-colors duration-200">
                <i className="fab fa-github text-lg"></i>
              </a>
              <a href="#" className="text-slate-400 hover:text-blue-600 transition-colors duration-200">
                <i className="fab fa-twitter text-lg"></i>
              </a>
              <a href="#" className="text-slate-400 hover:text-blue-600 transition-colors duration-200">
                <i className="fab fa-linkedin text-lg"></i>
              </a>
            </div>
          </div>
        </div>
      </footer>

      <style jsx>{`
        @keyframes fadeIn {
          0% { opacity: 0; }
          100% { opacity: 1; }
        }
        @keyframes slideUp {
          0% { opacity: 0; transform: translateY(20px); }
          100% { opacity: 1; transform: translateY(0); }
        }
        @keyframes pulseSoft {
          0%, 100% { opacity: 1; }
          50% { opacity: 0.8; }
        }
        .animate-fade-in {
          animation: fadeIn 0.8s ease-out;
        }
        .animate-slide-up {
          animation: slideUp 0.6s ease-out;
        }
        .animate-pulse-soft {
          animation: pulseSoft 2s ease-in-out infinite;
        }
        .font-inter {
          font-family: 'Inter', sans-serif;
        }
      `}</style>
    </div>
  );
}
