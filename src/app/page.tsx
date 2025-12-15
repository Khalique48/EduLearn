import Link from "next/link";
import { BookOpen, Users, Trophy, Sparkles, ArrowRight, Play, Star, CheckCircle, GraduationCap, Lightbulb, Target, Zap } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

const features = [
  {
    icon: BookOpen,
    title: "Comprehensive Courses",
    description: "Access a wide range of courses designed by industry experts to help you master new skills.",
  },
  {
    icon: Users,
    title: "Expert Instructors",
    description: "Learn from the best with instructors who bring real-world experience to every lesson.",
  },
  {
    icon: Trophy,
    title: "Certificates",
    description: "Earn recognized certificates upon course completion to showcase your achievements.",
  },
  {
    icon: Sparkles,
    title: "Interactive Learning",
    description: "Engage with interactive content, quizzes, and hands-on projects for effective learning.",
  },
];

const stats = [
  { value: "50K+", label: "Active Students" },
  { value: "200+", label: "Expert Courses" },
  { value: "95%", label: "Success Rate" },
  { value: "24/7", label: "Support" },
];

const testimonials = [
  {
    name: "Sarah Johnson",
    role: "Software Developer",
    content: "EduLearn transformed my career. The courses are well-structured and the instructors are amazing!",
    rating: 5,
  },
  {
    name: "Michael Chen",
    role: "Data Scientist",
    content: "The best online learning platform I've used. The interactive exercises make learning enjoyable.",
    rating: 5,
  },
  {
    name: "Emily Davis",
    role: "UX Designer",
    content: "High-quality content and excellent community support. Highly recommend for anyone looking to upskill.",
    rating: 5,
  },
];

const categories = [
  { name: "Web Development", icon: Lightbulb, courses: 45 },
  { name: "Data Science", icon: Target, courses: 32 },
  { name: "Mobile Development", icon: Zap, courses: 28 },
  { name: "Design", icon: GraduationCap, courses: 35 },
];

export default function Home() {
  return (
    <div className="min-h-screen">
      <nav className="fixed top-0 left-0 right-0 z-50 bg-white/80 backdrop-blur-lg border-b border-slate-200/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <Link href="/" className="flex items-center space-x-2">
              <div className="w-10 h-10 bg-gradient-to-br from-violet-600 to-indigo-600 rounded-xl flex items-center justify-center shadow-lg shadow-violet-500/25">
                <GraduationCap className="w-6 h-6 text-white" />
              </div>
              <span className="text-xl font-bold gradient-text">EduLearn</span>
            </Link>
            <div className="hidden md:flex items-center space-x-8">
              <Link href="#features" className="text-slate-600 hover:text-violet-600 transition-colors font-medium">Features</Link>
              <Link href="#categories" className="text-slate-600 hover:text-violet-600 transition-colors font-medium">Categories</Link>
              <Link href="#testimonials" className="text-slate-600 hover:text-violet-600 transition-colors font-medium">Testimonials</Link>
              <Link href="/courses">
                <Button variant="outline" size="sm">Browse Courses</Button>
              </Link>
              <Link href="/courses/manage">
                <Button size="sm">Manage Courses</Button>
              </Link>
            </div>
          </div>
        </div>
      </nav>

      <section className="hero-gradient pt-32 pb-20 overflow-hidden relative">
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute top-20 left-10 w-72 h-72 bg-violet-300/30 rounded-full blur-3xl animate-float"></div>
          <div className="absolute bottom-20 right-10 w-96 h-96 bg-indigo-300/30 rounded-full blur-3xl animate-float-delayed"></div>
          <div className="absolute top-1/2 left-1/2 w-64 h-64 bg-cyan-300/20 rounded-full blur-3xl"></div>
        </div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-8">
              <div className="inline-flex items-center space-x-2 bg-white/80 backdrop-blur-sm rounded-full px-4 py-2 shadow-lg">
                <Sparkles className="w-4 h-4 text-violet-600" />
                <span className="text-sm font-medium text-slate-700">Welcome to the future of learning</span>
              </div>
              
              <h1 className="text-5xl lg:text-7xl font-bold leading-tight">
                Transform Your
                <span className="block gradient-text">Learning Journey</span>
              </h1>
              
              <p className="text-xl text-slate-600 max-w-lg leading-relaxed">
                Discover world-class courses designed to help you achieve your goals. 
                Learn at your own pace with expert instructors and interactive content.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4">
                <Link href="/courses">
                  <Button size="lg" className="w-full sm:w-auto group">
                    Explore Courses
                    <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
                  </Button>
                </Link>
                <Button size="lg" variant="outline" className="w-full sm:w-auto">
                  <Play className="w-5 h-5 mr-2" />
                  Watch Demo
                </Button>
              </div>
              
              <div className="flex items-center space-x-4 pt-4">
                <div className="flex -space-x-3">
                  {[1, 2, 3, 4].map((i) => (
                    <div key={i} className="w-10 h-10 rounded-full bg-gradient-to-br from-violet-400 to-indigo-500 border-2 border-white flex items-center justify-center text-white text-xs font-bold">
                      {String.fromCharCode(64 + i)}
                    </div>
                  ))}
                </div>
                <div>
                  <div className="flex items-center">
                    {[1, 2, 3, 4, 5].map((i) => (
                      <Star key={i} className="w-4 h-4 text-yellow-400 fill-yellow-400" />
                    ))}
                  </div>
                  <p className="text-sm text-slate-600">Trusted by 50,000+ students</p>
                </div>
              </div>
            </div>
            
            <div className="relative hidden lg:block">
              <div className="absolute inset-0 bg-gradient-to-r from-violet-600/20 to-indigo-600/20 rounded-3xl blur-2xl"></div>
              <div className="relative glass-card rounded-3xl p-8 shadow-2xl animate-pulse-glow">
                <div className="space-y-6">
                  <div className="flex items-center space-x-4">
                    <div className="w-16 h-16 bg-gradient-to-br from-violet-600 to-indigo-600 rounded-2xl flex items-center justify-center">
                      <BookOpen className="w-8 h-8 text-white" />
                    </div>
                    <div>
                      <h3 className="font-bold text-slate-900">Featured Course</h3>
                      <p className="text-slate-500">Full Stack Development</p>
                    </div>
                  </div>
                  <div className="space-y-3">
                    {["React & Next.js Mastery", "Node.js Backend Development", "MongoDB Database Design"].map((item, i) => (
                      <div key={i} className="flex items-center space-x-3 bg-white/50 rounded-lg p-3">
                        <CheckCircle className="w-5 h-5 text-green-500" />
                        <span className="text-slate-700">{item}</span>
                      </div>
                    ))}
                  </div>
                  <div className="flex items-center justify-between pt-4 border-t border-slate-200">
                    <div>
                      <span className="text-2xl font-bold text-slate-900">$99</span>
                      <span className="text-slate-500 line-through ml-2">$199</span>
                    </div>
                    <Button size="sm">Enroll Now</Button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 bg-white border-y border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div key={index} className="text-center">
                <div className="text-4xl font-bold gradient-text">{stat.value}</div>
                <div className="text-slate-600 mt-1">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="features" className="py-24 bg-gradient-to-b from-white to-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-slate-900 mb-4">Why Choose EduLearn?</h2>
            <p className="text-xl text-slate-600 max-w-2xl mx-auto">
              We provide everything you need to succeed in your learning journey
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <Card key={index} className="group hover:-translate-y-2 transition-all duration-300 border-0">
                <CardContent className="p-8 text-center">
                  <div className="w-16 h-16 mx-auto mb-6 bg-gradient-to-br from-violet-100 to-indigo-100 rounded-2xl flex items-center justify-center group-hover:from-violet-600 group-hover:to-indigo-600 transition-all duration-300">
                    <feature.icon className="w-8 h-8 text-violet-600 group-hover:text-white transition-colors" />
                  </div>
                  <h3 className="text-xl font-bold text-slate-900 mb-3">{feature.title}</h3>
                  <p className="text-slate-600">{feature.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section id="categories" className="py-24 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-slate-900 mb-4">Popular Categories</h2>
            <p className="text-xl text-slate-600 max-w-2xl mx-auto">
              Explore courses across various domains and find your perfect match
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {categories.map((category, index) => (
              <Link key={index} href="/courses" className="group">
                <Card className="hover:-translate-y-2 transition-all duration-300 border-0 overflow-hidden">
                  <CardContent className="p-6">
                    <div className="flex items-center space-x-4">
                      <div className="w-14 h-14 bg-gradient-to-br from-violet-600 to-indigo-600 rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform">
                        <category.icon className="w-7 h-7 text-white" />
                      </div>
                      <div>
                        <h3 className="font-bold text-slate-900">{category.name}</h3>
                        <p className="text-sm text-slate-500">{category.courses} courses</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section id="testimonials" className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-slate-900 mb-4">What Our Students Say</h2>
            <p className="text-xl text-slate-600 max-w-2xl mx-auto">
              Hear from our community of learners who have transformed their careers
            </p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <Card key={index} className="border-0 hover:-translate-y-2 transition-all duration-300">
                <CardContent className="p-8">
                  <div className="flex mb-4">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star key={i} className="w-5 h-5 text-yellow-400 fill-yellow-400" />
                    ))}
                  </div>
                  <p className="text-slate-700 mb-6 leading-relaxed">&ldquo;{testimonial.content}&rdquo;</p>
                  <div className="flex items-center space-x-4">
                    <div className="w-12 h-12 bg-gradient-to-br from-violet-600 to-indigo-600 rounded-full flex items-center justify-center text-white font-bold">
                      {testimonial.name.charAt(0)}
                    </div>
                    <div>
                      <h4 className="font-bold text-slate-900">{testimonial.name}</h4>
                      <p className="text-sm text-slate-500">{testimonial.role}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section className="py-24 hero-gradient relative overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute top-0 right-0 w-96 h-96 bg-violet-400/20 rounded-full blur-3xl"></div>
          <div className="absolute bottom-0 left-0 w-96 h-96 bg-indigo-400/20 rounded-full blur-3xl"></div>
        </div>
        
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative">
          <h2 className="text-4xl lg:text-5xl font-bold text-slate-900 mb-6">
            Ready to Start Your Learning Journey?
          </h2>
          <p className="text-xl text-slate-600 mb-10 max-w-2xl mx-auto">
            Join thousands of students who are already learning and growing with EduLearn. 
            Start your free trial today.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/courses">
              <Button size="lg" className="w-full sm:w-auto">
                Get Started Free
                <ArrowRight className="w-5 h-5 ml-2" />
              </Button>
            </Link>
            <Link href="/courses/manage">
              <Button size="lg" variant="outline" className="w-full sm:w-auto">
                Create a Course
              </Button>
            </Link>
          </div>
        </div>
      </section>

      <footer className="bg-slate-900 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-4 gap-12">
            <div className="space-y-4">
              <div className="flex items-center space-x-2">
                <div className="w-10 h-10 bg-gradient-to-br from-violet-600 to-indigo-600 rounded-xl flex items-center justify-center">
                  <GraduationCap className="w-6 h-6 text-white" />
                </div>
                <span className="text-xl font-bold">EduLearn</span>
              </div>
              <p className="text-slate-400">
                Empowering learners worldwide with quality education and transformative courses.
              </p>
            </div>
            
            <div>
              <h3 className="font-bold text-lg mb-4">Quick Links</h3>
              <ul className="space-y-2">
                <li><Link href="/courses" className="text-slate-400 hover:text-white transition-colors">Browse Courses</Link></li>
                <li><Link href="/courses/manage" className="text-slate-400 hover:text-white transition-colors">Manage Courses</Link></li>
                <li><Link href="#features" className="text-slate-400 hover:text-white transition-colors">Features</Link></li>
                <li><Link href="#testimonials" className="text-slate-400 hover:text-white transition-colors">Testimonials</Link></li>
              </ul>
            </div>
            
            <div>
              <h3 className="font-bold text-lg mb-4">Support</h3>
              <ul className="space-y-2">
                <li><span className="text-slate-400">Help Center</span></li>
                <li><span className="text-slate-400">Contact Us</span></li>
                <li><span className="text-slate-400">Privacy Policy</span></li>
                <li><span className="text-slate-400">Terms of Service</span></li>
              </ul>
            </div>
            
            <div>
              <h3 className="font-bold text-lg mb-4">Connect With Me</h3>
              <ul className="space-y-2">
                <li>
                  <a href="https://github.com/yourusername" target="_blank" rel="noopener noreferrer" className="text-slate-400 hover:text-white transition-colors flex items-center space-x-2">
                    <span>GitHub Profile</span>
                  </a>
                </li>
                <li>
                  <a href="https://linkedin.com/in/yourprofile" target="_blank" rel="noopener noreferrer" className="text-slate-400 hover:text-white transition-colors flex items-center space-x-2">
                    <span>LinkedIn Profile</span>
                  </a>
                </li>
              </ul>
            </div>
          </div>
          
          <div className="border-t border-slate-800 mt-12 pt-8 flex flex-col md:flex-row justify-between items-center">
            <p className="text-slate-400 text-sm">
              &copy; {new Date().getFullYear()} EduLearn. All rights reserved.
            </p>
            <p className="text-slate-400 text-sm mt-4 md:mt-0">
              Built with Next.js, TypeScript, and MongoDB | House of Edtech Assignment
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
