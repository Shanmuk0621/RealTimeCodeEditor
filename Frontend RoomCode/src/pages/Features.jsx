import React, { useState, useEffect } from 'react';
import { 
  Users, Code, Zap, Globe, GitBranch, Shield, 
  MessageSquare, Eye, Settings, Download, 
  Smartphone, Monitor, Wifi, Clock, 
  Search, FileText, Terminal, Palette,
  Share2, Bell, Lock, BarChart3,
  Layers, RefreshCw, Camera, PlayCircle
} from 'lucide-react';

const FeaturesSection = () => {
  const [activeFeature, setActiveFeature] = useState(0);
  const [typingDemo, setTypingDemo] = useState('');
  
  const demoCode = `function fibonacci(n) {
  if (n <= 1) return n;
  return fibonacci(n - 1) + fibonacci(n - 2);
}

// Real-time collaboration in action!
console.log(fibonacci(10));`;

  useEffect(() => {
    let index = 0;
    const interval = setInterval(() => {
      if (index <= demoCode.length) {
        setTypingDemo(demoCode.slice(0, index));
        index++;
      } else {
        setTimeout(() => {
          index = 0;
          setTypingDemo('');
        }, 2000);
      }
    }, 50);

    return () => clearInterval(interval);
  }, []);

  const heroFeatures = [
    {
      icon: Users,
      title: "Real-time Collaboration",
      description: "See live cursors, selections, and edits from your team instantly",
      demo: "Live cursors and real-time sync",
      color: "blue"
    },
    {
      icon: Zap,
      title: "Lightning Performance", 
      description: "Sub-100ms response times with intelligent caching",
      demo: "Zero lag editing experience",
      color: "yellow"
    },
    {
      icon: Code,
      title: "Smart Code Intelligence",
      description: "Advanced syntax highlighting and auto-completion for 50+ languages",
      demo: "IntelliSense for all languages",
      color: "green"
    }
  ];

  const coreFeatures = [
    {
      category: "Collaboration",
      icon: Users,
      color: "blue",
      features: [
        {
          icon: MessageSquare,
          title: "Live Chat & Comments",
          description: "Discuss code with inline comments and integrated chat"
        },
        {
          icon: Eye,
          title: "Follow Mode",
          description: "Follow teammates' cursors and see what they're working on"
        },
        {
          icon: Share2,
          title: "Instant Sharing",
          description: "Share workspaces with a simple link, no signup required"
        },
        {
          icon: Bell,
          title: "Smart Notifications",
          description: "Get notified about important changes and mentions"
        }
      ]
    },
    {
      category: "Development Tools",
      icon: Code,
      color: "green",
      features: [
        {
          icon: Terminal,
          title: "Integrated Terminal",
          description: "Run commands and scripts directly in your browser"
        },
        {
          icon: Search,
          title: "Advanced Search",
          description: "Search across files with regex support and replace functions"
        },
        {
          icon: GitBranch,
          title: "Git Integration",
          description: "Built-in version control with visual diff and merge tools"
        },
        {
          icon: RefreshCw,
          title: "Auto-Save & Sync",
          description: "Never lose work with automatic saving and cloud sync"
        }
      ]
    },
    {
      category: "Customization",
      icon: Settings,
      color: "purple",
      features: [
        {
          icon: Palette,
          title: "Custom Themes",
          description: "Choose from 20+ themes or create your own color scheme"
        },
        {
          icon: Layers,
          title: "Layout Control",
          description: "Customize panels, split views, and workspace organization"
        },
        {
          icon: Settings,
          title: "Editor Settings",
          description: "Fine-tune everything from font size to key bindings"
        },
        {
          icon: FileText,
          title: "Code Snippets",
          description: "Create and share reusable code snippets with your team"
        }
      ]
    },
    {
      category: "Security & Performance",
      icon: Shield,
      color: "red",
      features: [
        {
          icon: Lock,
          title: "End-to-End Encryption",
          description: "Your code is encrypted in transit and at rest"
        },
        {
          icon: Globe,
          title: "Global CDN",
          description: "Lightning-fast performance worldwide with edge servers"
        },
        {
          icon: BarChart3,
          title: "Usage Analytics",
          description: "Track team productivity and collaboration metrics"
        },
        {
          icon: Download,
          title: "Offline Support",
          description: "Continue working even when internet connection is lost"
        }
      ]
    }
  ];

  const advancedFeatures = [
    {
      title: "Multi-Language Support",
      description: "Full support for 50+ programming languages with syntax highlighting, auto-completion, and error detection.",
      languages: ["JavaScript", "Python", "Java", "C++", "Go", "Rust", "TypeScript", "PHP"],
      icon: Code
    },
    {
      title: "Cross-Platform Access",
      description: "Work from anywhere on any device. Native apps for desktop, mobile web support, and browser extensions.",
      platforms: ["Windows", "macOS", "Linux", "iOS", "Android", "Web"],
      icon: Monitor
    },
    {
      title: "Enterprise Integration",
      description: "Seamlessly integrate with your existing development workflow and enterprise tools.",
      integrations: ["GitHub", "GitLab", "Slack", "Discord", "Jira", "VS Code", "Docker", "AWS"],
      icon: Globe
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-blue-900 to-gray-900 text-white">
      {/* Grid background */}
      <div className="absolute inset-0 opacity-20">
        <div className="absolute inset-0" style={{
          backgroundImage: `
            linear-gradient(rgba(59, 130, 246, 0.1) 1px, transparent 1px),
            linear-gradient(90deg, rgba(59, 130, 246, 0.1) 1px, transparent 1px)
          `,
          backgroundSize: '50px 50px'
        }}></div>
      </div>

      {/* Hero Section */}
      <div className="relative z-10 px-6 py-20">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-20">
            <div className="inline-flex items-center space-x-2 bg-blue-500/20 rounded-full px-4 py-2 mb-6">
              <Zap className="w-4 h-4 text-yellow-400" />
              <span className="text-sm">Powered by cutting-edge technology</span>
            </div>
            
            <h1 className="text-5xl lg:text-7xl font-bold mb-8">
              <span className="bg-gradient-to-r from-blue-400 via-purple-400 to-cyan-400 bg-clip-text text-transparent">
                Powerful Features
              </span>
            </h1>
            
            <p className="text-xl text-gray-400 max-w-4xl mx-auto mb-12">
              Everything you need for seamless collaborative coding. Built by developers, 
              for developers, with modern teams in mind.
            </p>
          </div>

          {/* Hero Feature Demo */}
          <div className="grid lg:grid-cols-2 gap-12 items-center mb-20">
            <div className="space-y-8">
              {heroFeatures.map((feature, index) => (
                <div 
                  key={index}
                  className={`p-6 rounded-xl border transition-all duration-300 cursor-pointer ${
                    activeFeature === index 
                      ? `border-${feature.color}-500/50 bg-${feature.color}-500/10` 
                      : 'border-white/10 bg-white/5 hover:border-white/20'
                  }`}
                  onClick={() => setActiveFeature(index)}
                >
                  <div className="flex items-start space-x-4">
                    <div className={`w-12 h-12 bg-${feature.color}-500/20 rounded-lg flex items-center justify-center flex-shrink-0`}>
                      <feature.icon className={`w-6 h-6 text-${feature.color}-400`} />
                    </div>
                    <div>
                      <h3 className="text-xl font-semibold mb-2">{feature.title}</h3>
                      <p className="text-gray-400 mb-2">{feature.description}</p>
                      <span className={`text-sm text-${feature.color}-400 font-medium`}>{feature.demo}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Live Demo */}
            <div className="relative">
              <div className="bg-slate-800/50 backdrop-blur-sm rounded-2xl border border-white/10 shadow-2xl overflow-hidden">
                <div className="flex items-center justify-between p-4 bg-slate-800/80 border-b border-white/10">
                  <div className="flex items-center space-x-3">
                    <div className="flex space-x-2">
                      <div className="w-3 h-3 bg-red-500 rounded-full"></div>
                      <div className="w-3 h-3 bg-yellow-500 rounded-full"></div>
                      <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                    </div>
                    <span className="text-gray-400 text-sm">collaborative-demo.js</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <div className="w-8 h-8 bg-blue-500 rounded-full flex items-center justify-center text-xs font-semibold">A</div>
                    <div className="w-8 h-8 bg-green-500 rounded-full flex items-center justify-center text-xs font-semibold">S</div>
                    <div className="w-8 h-8 bg-purple-500 rounded-full flex items-center justify-center text-xs font-semibold">M</div>
                  </div>
                </div>

                <div className="p-6 bg-slate-900/50 font-mono text-sm" style={{ height: '300px' }}>
                  <pre className="text-gray-300">
                    <code>
                      {typingDemo}
                      <span className="animate-pulse bg-blue-500 w-0.5 h-5 inline-block ml-1"></span>
                    </code>
                  </pre>
                </div>
              </div>

              {/* Floating indicators */}
              <div className="absolute -right-4 top-1/4 bg-green-500/20 backdrop-blur-sm rounded-lg p-3 border border-green-500/30">
                <div className="flex items-center space-x-2">
                  <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
                  <span className="text-xs text-green-400">Live sync active</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Core Features Grid */}
      <div className="relative z-10 px-6 py-20">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-6">Complete Development Environment</h2>
            <p className="text-xl text-gray-400">All the tools you need, integrated seamlessly</p>
          </div>

          <div className="space-y-20">
            {coreFeatures.map((category, categoryIndex) => (
              <div key={categoryIndex} className="space-y-8">
                <div className="flex items-center space-x-4 mb-8">
                  <div className={`w-16 h-16 bg-${category.color}-500/20 rounded-2xl flex items-center justify-center`}>
                    <category.icon className={`w-8 h-8 text-${category.color}-400`} />
                  </div>
                  <div>
                    <h3 className="text-3xl font-bold">{category.category}</h3>
                    <div className={`w-20 h-1 bg-gradient-to-r from-${category.color}-500 to-${category.color}-300 rounded-full mt-2`}></div>
                  </div>
                </div>

                <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
                  {category.features.map((feature, featureIndex) => (
                    <div key={featureIndex} className="group bg-white/5 backdrop-blur-sm rounded-xl p-6 border border-white/10 hover:bg-white/10 hover:border-white/20 transition-all duration-300 hover:transform hover:-translate-y-2">
                      <div className={`w-12 h-12 bg-${category.color}-500/20 rounded-lg flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}>
                        <feature.icon className={`w-6 h-6 text-${category.color}-400`} />
                      </div>
                      <h4 className="text-lg font-semibold mb-3">{feature.title}</h4>
                      <p className="text-gray-400 text-sm leading-relaxed">{feature.description}</p>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Advanced Features */}
      <div className="relative z-10 px-6 py-20">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-6">Advanced Capabilities</h2>
            <p className="text-xl text-gray-400">Enterprise-grade features for professional teams</p>
          </div>

          <div className="space-y-12">
            {advancedFeatures.map((feature, index) => (
              <div key={index} className="bg-white/5 backdrop-blur-sm rounded-2xl p-8 border border-white/10">
                <div className="grid lg:grid-cols-2 gap-8 items-center">
                  <div>
                    <div className="flex items-center space-x-4 mb-6">
                      <div className="w-16 h-16 bg-gradient-to-r from-blue-500/20 to-purple-500/20 rounded-2xl flex items-center justify-center">
                        <feature.icon className="w-8 h-8 text-blue-400" />
                      </div>
                      <div>
                        <h3 className="text-2xl font-bold">{feature.title}</h3>
                      </div>
                    </div>
                    <p className="text-gray-400 text-lg leading-relaxed">{feature.description}</p>
                  </div>
                  
                  <div className="grid grid-cols-2 gap-3">
                    {(feature.languages || feature.platforms || feature.integrations).map((item, itemIndex) => (
                      <div key={itemIndex} className="bg-white/5 border border-white/10 rounded-lg p-3 text-center text-sm font-medium hover:bg-white/10 transition-colors">
                        {item}
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Performance Stats */}
      <div className="relative z-10 px-6 py-20">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-6">Built for Performance</h2>
            <p className="text-xl text-gray-400">Numbers that matter to developers</p>
          </div>

          <div className="grid md:grid-cols-4 gap-8">
            {[
              { number: "<100ms", label: "Response Time", icon: Zap },
              { number: "99.9%", label: "Uptime SLA", icon: Shield },
              { number: "50+", label: "Languages", icon: Code },
              { number: "∞", label: "Collaborators", icon: Users }
            ].map((stat, index) => (
              <div key={index} className="text-center bg-white/5 backdrop-blur-sm rounded-2xl p-8 border border-white/10">
                <div className="w-16 h-16 bg-gradient-to-r from-blue-500/20 to-purple-500/20 rounded-2xl flex items-center justify-center mx-auto mb-4">
                  <stat.icon className="w-8 h-8 text-blue-400" />
                </div>
                <div className="text-4xl font-bold mb-2 bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">
                  {stat.number}
                </div>
                <div className="text-gray-400 font-medium">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* CTA Section */}
      <div className="relative z-10 px-6 py-20">
        <div className="max-w-4xl mx-auto text-center">
          <div className="bg-gradient-to-r from-blue-500/20 to-purple-500/20 backdrop-blur-sm rounded-2xl p-12 border border-white/10">
            <h2 className="text-3xl font-bold mb-4">Experience the Future of Coding</h2>
            <p className="text-gray-400 mb-8 text-lg">
              Ready to revolutionize how your team collaborates? Start your free trial today.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button className="px-8 py-4 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-xl font-semibold text-lg hover:shadow-xl hover:shadow-blue-500/25 transform hover:-translate-y-1 transition-all duration-300 flex items-center justify-center space-x-2">
                <PlayCircle className="w-5 h-5" />
                <span>Try Free for 14 Days</span>
              </button>
              <button className="px-8 py-4 border border-white/20 rounded-xl font-semibold text-lg hover:bg-white/5 transition-colors flex items-center justify-center space-x-2">
                <Camera className="w-5 h-5" />
                <span>Watch Demo</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default FeaturesSection;