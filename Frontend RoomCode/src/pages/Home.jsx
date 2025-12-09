import React, { useState, useEffect } from 'react';
import { Code, Users, Zap, Globe, ChevronRight, Play, Star, ArrowRight } from 'lucide-react';
import PricingSection from './Pricing';
import { Link } from 'react-router-dom';

const CodeCollab = () => {
  const [cursorPositions, setCursorPositions] = useState([]);
  const [typingText, setTypingText] = useState('');
  
  const codeExample = `function fibonacci(n) {
  if (n <= 1) return n;
  return fibonacci(n - 1) + fibonacci(n - 2);
}`;

  useEffect(() => {
    // Animated cursors simulation
    const interval = setInterval(() => {
      setCursorPositions([
        { x: Math.random() * 300 + 50, y: Math.random() * 100 + 50, color: '#3b82f6', name: 'Alex' },
        { x: Math.random() * 300 + 50, y: Math.random() * 100 + 150, color: '#ef4444', name: 'Sarah' },
        { x: Math.random() * 300 + 50, y: Math.random() * 100 + 250, color: '#10b981', name: 'Mike' },
      ]);
    }, 2000);

    // Typing animation
    let index = 0;
    const typeInterval = setInterval(() => {
      if (index <= codeExample.length) {
        setTypingText(codeExample.slice(0, index));
        index++;
      } else {
        index = 0;
      }
    }, 100);

    return () => {
      clearInterval(interval);
      clearInterval(typeInterval);
    };
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-blue-900 to-gray-900 text-white overflow-hidden relative">
      {/* Grid pattern background */}
      <div className="absolute inset-0 opacity-20">
        <div className="absolute inset-0" style={{
          backgroundImage: `
            linear-gradient(rgba(59, 130, 246, 0.1) 1px, transparent 1px),
            linear-gradient(90deg, rgba(59, 130, 246, 0.1) 1px, transparent 1px)
          `,
          backgroundSize: '50px 50px'
        }}></div>
      </div>
      
      {/* Floating geometric shapes */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-20 left-20 w-32 h-32 border border-blue-400/30 rounded-lg rotate-12 animate-pulse"></div>
        <div className="absolute top-40 right-32 w-24 h-24 border border-green-400/30 rounded-full animate-bounce" style={{ animationDuration: '3s' }}></div>
        <div className="absolute bottom-32 left-40 w-28 h-28 border border-purple-400/30 rotate-45 animate-pulse" style={{ animationDelay: '1s' }}></div>
        <div className="absolute top-60 right-60 w-20 h-20 bg-gradient-to-r from-blue-500/20 to-purple-500/20 rounded-lg rotate-45 animate-pulse" style={{ animationDelay: '2s' }}></div>
        <div className="absolute bottom-40 right-20 w-36 h-36 border border-cyan-400/20 rounded-full animate-pulse" style={{ animationDelay: '3s' }}></div>
        <div className="absolute top-32 left-1/2 w-16 h-16 bg-gradient-to-r from-green-500/30 to-blue-500/30 rotate-12 animate-bounce" style={{ animationDuration: '4s' }}></div>
      </div>
      
      {/* Subtle light rays */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-0 left-1/4 w-px h-full bg-gradient-to-b from-blue-400/40 via-transparent to-transparent"></div>
        <div className="absolute top-0 right-1/3 w-px h-full bg-gradient-to-b from-purple-400/40 via-transparent to-transparent"></div>
        <div className="absolute top-0 left-2/3 w-px h-full bg-gradient-to-b from-cyan-400/30 via-transparent to-transparent"></div>
      </div>

      {/* Header */}
      <header className="relative z-10 px-6 py-6">
        <nav className="max-w-7xl mx-auto flex justify-between items-center">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-gradient-to-r from-purple-500 to-cyan-500 rounded-lg flex items-center justify-center">
              <Code className="w-6 h-6 text-white" />
            </div>
            <span className="text-2xl font-bold bg-gradient-to-r from-purple-400 to-cyan-400 bg-clip-text text-transparent">
              CodeCollab
            </span>
          </div>
          <div className="hidden md:flex items-center space-x-8">
            {/* <a href="#features" className="hover:text-purple-400 transition-colors">Features</a> */}
            <Link to="/features" className="hover:text-purple-400 transition-colors"> Features  </Link>
            {/* <a href="#pricing" className="hover:text-purple-400 transition-colors">   Pricing</a> */}
            <Link to="/pricing" className="hover:text-purple-400 transition-colors"> Pricing  </Link>
            <a href="#docs" className="hover:text-purple-400 transition-colors">Docs</a>
            <Link to="/room" className="bg-gradient-to-r from-purple-500 to-cyan-500 px-6 py-2 rounded-lg font-semibold hover:shadow-lg hover:scale-105 transform transition-all duration-200">
              Get Started
            </Link>
          </div>
        </nav>
      </header>

      {/* Main Content */}
      <main className="relative z-10 px-6 py-12">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            
            {/* Left Side - Hero Content */}
            <div className="space-y-8">
              <div className="space-y-6">
                <div className="inline-flex items-center space-x-2 bg-white/10 backdrop-blur-sm rounded-full px-4 py-2 text-sm">
                  <Star className="w-4 h-4 text-yellow-400" />
                  <span>Trusted by 10,000+ developers</span>
                </div>
                
                <h1 className="text-5xl lg:text-7xl font-bold leading-tight">
                  <span className="bg-gradient-to-r from-white via-purple-200 to-cyan-200 bg-clip-text text-transparent">
                    CodeCollab
                  </span>
                </h1>
                
                <p className="text-xl lg:text-2xl text-gray-300 font-medium">
                  **Real-time coding made collaborative.**
                </p>
                
                <p className="text-lg text-gray-400 leading-relaxed max-w-xl">
                  Experience the future of collaborative development. Write, edit, and debug code together in real-time with your team, anywhere in the world.
                </p>
              </div>

              <div className="flex flex-col sm:flex-row gap-4">
                <button className="group bg-gradient-to-r from-purple-500 to-cyan-500 px-8 py-4 rounded-xl font-semibold text-lg hover:shadow-xl hover:shadow-purple-500/25 transform hover:-translate-y-1 transition-all duration-300 flex items-center justify-center space-x-2">
                  <Play className="w-5 h-5" />
                  <span> <Link to="/room"> Start Coding Now </Link> </span>
                  <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </button>
                
                <button className="px-8 py-4 rounded-xl font-semibold text-lg border border-white/20 hover:bg-white/5 transition-colors flex items-center justify-center space-x-2">
                  <span> <Link to="/room">  Watch Demo </Link> </span>
                  <ChevronRight className="w-5 h-5" />
                </button>
              </div>

              {/* Feature highlights */}
              <div className="grid grid-cols-3 gap-6 pt-8">
                <div className="text-center space-y-2">
                  <div className="w-12 h-12 bg-purple-500/20 rounded-lg flex items-center justify-center mx-auto">
                    <Users className="w-6 h-6 text-purple-400" />
                  </div>
                  <h3 className="font-semibold">Real-time Sync</h3>
                  <p className="text-sm text-gray-400">Instant collaboration</p>
                </div>
                
                <div className="text-center space-y-2">
                  <div className="w-12 h-12 bg-cyan-500/20 rounded-lg flex items-center justify-center mx-auto">
                    <Zap className="w-6 h-6 text-cyan-400" />
                  </div>
                  <h3 className="font-semibold">Lightning Fast</h3>
                  <p className="text-sm text-gray-400">Zero lag editing</p>
                </div>
                
                <div className="text-center space-y-2">
                  <div className="w-12 h-12 bg-pink-500/20 rounded-lg flex items-center justify-center mx-auto">
                    <Globe className="w-6 h-6 text-pink-400" />
                  </div>
                  <h3 className="font-semibold">Anywhere</h3>
                  <p className="text-sm text-gray-400">Cloud-based</p>
                </div>
              </div>
            </div>

            {/* Right Side - Code Editor Mockup */}
            <div className="relative">
              <div className="bg-slate-800/50 backdrop-blur-sm rounded-2xl border border-white/10 shadow-2xl overflow-hidden">
                {/* Editor Header */}
                <div className="flex items-center justify-between p-4 bg-slate-800/80 border-b border-white/10">
                  <div className="flex items-center space-x-3">
                    <div className="flex space-x-2">
                      <div className="w-3 h-3 bg-red-500 rounded-full"></div>
                      <div className="w-3 h-3 bg-yellow-500 rounded-full"></div>
                      <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                    </div>
                    <span className="text-gray-400 text-sm">fibonacci.js</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    {['Alex', 'Sarah', 'Mike'].map((name, i) => (
                      <div key={name} className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-semibold ${
                        i === 0 ? 'bg-blue-500' : i === 1 ? 'bg-red-500' : 'bg-green-500'
                      }`}>
                        {name[0]}
                      </div>
                    ))}
                  </div>
                </div>

                {/* Code Content */}
                <div className="relative p-6 bg-slate-900/50 font-mono text-sm overflow-hidden" style={{ height: '300px' }}>
                  <pre className="text-gray-300">
                    <code>
                      {typingText}
                      <span className="animate-pulse bg-purple-500 w-0.5 h-5 inline-block ml-1"></span>
                    </code>
                  </pre>
                  
                  {/* Animated cursors */}
                  {cursorPositions.map((cursor, i) => (
                    <div
                      key={i}
                      className="absolute pointer-events-none transition-all duration-2000 ease-in-out"
                      style={{
                        left: cursor.x,
                        top: cursor.y,
                        transform: 'translate(-50%, -50%)'
                      }}
                    >
                      <div className="flex items-center space-x-2">
                        <div 
                          className="w-0.5 h-5 animate-pulse"
                          style={{ backgroundColor: cursor.color }}
                        ></div>
                        <div 
                          className="px-2 py-1 rounded text-xs text-white font-medium"
                          style={{ backgroundColor: cursor.color }}
                        >
                          {cursor.name}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Floating collaboration indicators */}
              <div className="absolute -right-4 top-1/4 bg-white/10 backdrop-blur-sm rounded-lg p-3 border border-white/20">
                <div className="flex items-center space-x-2">
                  <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
                  <span className="text-xs text-gray-300">3 users online</span>
                </div>
              </div>

              <div className="absolute -left-4 bottom-1/4 bg-white/10 backdrop-blur-sm rounded-lg p-3 border border-white/20">
                <div className="flex items-center space-x-2">
                  <div className="w-2 h-2 bg-blue-500 rounded-full animate-pulse"></div>
                  <span className="text-xs text-gray-300">Auto-saved</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>

      {/* Bottom CTA Section */}
      <section className="relative z-10 px-6 py-12 mt-20">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl lg:text-4xl font-bold mb-6">
            Ready to revolutionize your coding workflow?
          </h2>
          <p className="text-lg text-gray-400 mb-8">
            Join thousands of developers who've already made the switch to collaborative coding.
          </p>
          <button className="bg-gradient-to-r from-purple-500 to-cyan-500 px-10 py-4 rounded-xl font-semibold text-lg hover:shadow-xl hover:shadow-purple-500/25 transform hover:-translate-y-1 transition-all duration-300">
            <Link to="/room"> Get Started for Free </Link> 
          </button>
        </div>
      </section>
    </div>
  );
};

export default CodeCollab;