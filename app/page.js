"use client";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Stethoscope, Activity , Shield, Smartphone, CalendarCheck } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import Pricing from "@/components/pricing";
import { creditBenefits, features, testimonials } from "@/lib/data";

export default function Home() {
  return (
    <div className="bg-background">
      {/* Animated Hero Section */}
      <section className="relative overflow-hidden py-24 md:py-32">
        {/* Floating medical icons */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          {[...Array(8)].map((_, i) => (
            <div 
              key={i}
              className="absolute opacity-10 text-emerald-400"
              style={{
                top: `${Math.random() * 100}%`,
                left: `${Math.random() * 100}%`,
                fontSize: `${Math.random() * 20 + 10}px`,
                animation: `float ${Math.random() * 10 + 10}s linear infinite`,
                animationDelay: `${Math.random() * 5}s`
              }}
            >
              {[<Stethoscope />, <Activity  />, <Shield />][i % 3]}
            </div>
          ))}
        </div>

        <div className="container mx-auto px-4 px-15">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-8 relative z-10">
              <div className="flex items-center gap-3">
                <Badge
                  variant="outline"
                  className="bg-emerald-900/30 border-emerald-700/30 px-4 py-2 text-emerald-400 text-sm font-medium animate-pulse"
                >
                  Healthcare made simple
                </Badge>
                <div className="h-1 w-8 bg-emerald-500/50 rounded-full"></div>
              </div>
              
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white leading-tight">
                <span className="inline-block mb-2">Your Health,</span> <br />
                <span className="gradient-title relative">
                  Our Priority
                  <span className="absolute -bottom-2 left-0 h-1 w-24 bg-emerald-500 rounded-full"></span>
                </span>
              </h1>
              
              <p className="text-muted-foreground text-lg md:text-xl max-w-md">
                Book appointments, consult via video, and manage your healthcare
                journey all in one secure platform.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4">
                <Button
                  asChild
                  size="lg"
                  className="bg-emerald-600 text-white hover:bg-emerald-700 transition-all hover:scale-105 shadow-lg shadow-emerald-900/30"
                >
                  <Link href="/onboarding">
                    Get Started <ArrowRight className="ml-2 h-4 w-4" />
                  </Link>
                </Button>
                <Button
                  asChild
                  variant="outline"
                  size="lg"
                  className="border-emerald-700/30 hover:bg-muted/80 hover:border-emerald-500 transition-all"
                >
                  <Link href="/doctors" className="flex items-center">
                    <span>Find Doctors</span>
                    <svg className="ml-2 w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"></path>
                    </svg>
                  </Link>
                </Button>
              </div>
              
              <div className="flex flex-wrap gap-4 pt-4">
                <div className="flex items-center">
                  <div className="flex -space-x-2">
                    {['/u1.jpg', '/u2.jpg', '/u3.jpg'].map((src, i) => (
                      <div key={i} className="w-8 h-8 rounded-full border-2 border-emerald-900/50 overflow-hidden">
                        <Image src={src} alt="User" width={32} height={32} />
                      </div>
                    ))}
                  </div>
                  <span className="ml-3 text-sm text-muted-foreground">5000+ happy patients</span>
                </div>
              </div>
            </div>

            <div className="relative h-[400px] lg:h-[500px] rounded-2xl overflow-hidden border-2 border-emerald-800/30 shadow-2xl shadow-emerald-900/20">
              <Image
                src="/banner2.png"
                alt="Doctor consultation"
                fill
                priority
                className="object-cover md:pt-14 rounded-xl hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute bottom-4 left-4 right-4 bg-gradient-to-t from-black/80 to-transparent p-4 rounded-b-xl">
                <div className="flex items-center gap-2">
                  <CalendarCheck className="h-5 w-5 text-emerald-400" />
                  <span className="text-white font-medium">Available 24/7</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Interactive Features Section */}
      <section className="py-20 relative">
        <div className="absolute inset-0 bg-[url('/grid-pattern.svg')] bg-repeat opacity-[0.02] -z-10"></div>
        
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4 relative inline-block">
              How It Works
              <span className="absolute -bottom-2 left-1/2 transform -translate-x-1/2 h-1 w-16 bg-emerald-500 rounded-full"></span>
            </h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              Our platform makes healthcare accessible with just a few clicks
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <div 
                key={index}
                className="group relative overflow-hidden rounded-xl border border-emerald-900/20 hover:border-emerald-800/40 transition-all duration-300 hover:shadow-lg hover:shadow-emerald-900/10"
              >
                <div className="absolute inset-0 bg-emerald-900/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                <Card className="bg-card border-0 h-full">
                  <CardHeader className="pb-2">
                    <div className="bg-emerald-900/20 p-3 rounded-lg w-fit mb-4 group-hover:bg-emerald-800/30 transition-colors">
                      {feature.icon}
                    </div>
                    <CardTitle className="text-xl font-semibold text-white">
                      {feature.title}
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-muted-foreground">{feature.description}</p>
                  </CardContent>
                </Card>
                <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-emerald-500/0 via-emerald-500 to-emerald-500/0 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing Section with interactive elements */}
      <section id="pricing" className="py-20 relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('/dot-pattern.svg')] bg-repeat opacity-[0.03] -z-10"></div>
        
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-2 mb-4">
              <Badge
                variant="outline"
                className="bg-emerald-900/30 border-emerald-700/30 px-4 py-1 text-emerald-400 text-sm font-medium"
              >
                Affordable Healthcare
              </Badge>
              <Smartphone className="h-5 w-5 text-emerald-400" />
            </div>
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
              Consultation Packages
            </h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              Choose the perfect consultation package that fits your healthcare
              needs
            </p>
          </div>

          <div className="mx-auto">
            {/* Clerk Pricing Table */}
            <Pricing />

            {/* Interactive FAQ */}
            <Card className="mt-12 bg-muted/20 border-emerald-900/30 hover:border-emerald-800/50 transition-colors">
              <CardHeader>
                <CardTitle className="text-xl font-semibold text-white flex items-center">
                  <Stethoscope className="h-5 w-5 mr-2 text-emerald-400" />
                  How Our Credit System Works
                </CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-3">
                  {creditBenefits.map((benefit, index) => (
                    <li 
                      key={index} 
                      className="flex items-start group hover:bg-emerald-900/10 rounded-lg p-2 -mx-2 transition-colors"
                    >
                      <div className="mr-3 mt-1 bg-emerald-900/20 p-1 rounded-full group-hover:bg-emerald-800/30 transition-colors">
                        <svg
                          className="h-4 w-4 text-emerald-400 group-hover:scale-110 transition-transform"
                          fill="none"
                          stroke="currentColor"
                          viewBox="0 0 24 24"
                          xmlns="http://www.w3.org/2000/svg"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth="2"
                            d="M5 13l4 4L19 7"
                          ></path>
                        </svg>
                      </div>
                      <p
                        className="text-muted-foreground group-hover:text-white transition-colors"
                        dangerouslySetInnerHTML={{ __html: benefit }}
                      />
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Testimonials Carousel Section */}
      <section className="py-20 bg-muted/30 relative">
        <div className="absolute -top-20 left-0 w-full h-20 bg-gradient-to-b from-background to-transparent z-10"></div>
        <div className="absolute -bottom-20 left-0 w-full h-20 bg-gradient-to-t from-background to-transparent z-10"></div>
        
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-2 mb-4">
              <Badge
                variant="outline"
                className="bg-emerald-900/30 border-emerald-700/30 px-4 py-1 text-emerald-400 text-sm font-medium"
              >
                Success Stories
              </Badge>
              <div className="h-1 w-8 bg-emerald-500/50 rounded-full"></div>
            </div>
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
              What Our Users Say
            </h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              Hear from patients and doctors who use our platform
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 relative">
            {testimonials.map((testimonial, index) => (
              <div 
                key={index}
                className="group relative overflow-hidden rounded-xl"
              >
                <div className="absolute inset-0 bg-gradient-to-br from-emerald-900/10 to-emerald-950/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                <Card className="border-emerald-900/20 hover:border-emerald-800/40 transition-all h-full">
                  <CardContent className="pt-6">
                    <div className="flex items-center mb-4">
                      <div className="w-12 h-12 rounded-full bg-emerald-900/20 flex items-center justify-center mr-4 group-hover:bg-emerald-800/30 transition-colors">
                        <span className="text-emerald-400 font-bold group-hover:scale-110 transition-transform">
                          {testimonial.initials}
                        </span>
                      </div>
                      <div>
                        <h4 className="font-semibold text-white group-hover:text-emerald-300 transition-colors">
                          {testimonial.name}
                        </h4>
                        <p className="text-sm text-muted-foreground group-hover:text-emerald-200 transition-colors">
                          {testimonial.role}
                        </p>
                      </div>
                    </div>
                    <p className="text-muted-foreground group-hover:text-white transition-colors">
                      &quot;{testimonial.quote}&quot;
                    </p>
                    <div className="mt-4 flex gap-1">
                      {[...Array(5)].map((_, i) => (
                        <svg
                          key={i}
                          className="w-4 h-4 text-emerald-400"
                          fill="currentColor"
                          viewBox="0 0 20 20"
                        >
                          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                        </svg>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Interactive CTA Section */}
      <section className="py-20 relative">
        <div className="absolute inset-0 bg-[url('/wave-pattern.svg')] bg-repeat opacity-[0.03] -z-10"></div>
        
        <div className="container mx-auto px-4">
          <Card className="bg-gradient-to-r from-emerald-900/30 to-emerald-950/20 border-emerald-800/20 hover:border-emerald-700/50 transition-colors group">
            <CardContent className="p-8 md:p-12 lg:p-16 relative overflow-hidden">
              <div className="max-w-2xl relative z-10">
                <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
                  Ready to take control of your healthcare?
                </h2>
                <p className="text-lg text-muted-foreground mb-8 group-hover:text-white/80 transition-colors">
                  Join thousands of users who have simplified their healthcare
                  journey with our platform. Get started today and experience
                  healthcare the way it should be.
                </p>
                <div className="flex flex-col sm:flex-row gap-4">
                  <Button
                    asChild
                    size="lg"
                    className="bg-emerald-600 text-white hover:bg-emerald-700 transition-all hover:scale-105 shadow-lg shadow-emerald-900/30"
                  >
                    <Link href="/sign-up">Sign Up Now</Link>
                  </Button>
                  <Button
                    asChild
                    variant="outline"
                    size="lg"
                    className="border-emerald-700/30 hover:bg-muted/80 hover:border-emerald-500 transition-all"
                  >
                    <Link href="#pricing">View Pricing</Link>
                  </Button>
                </div>
              </div>

              {/* Animated decorative elements */}
              <div className="absolute right-0 top-0 w-[300px] h-[300px] bg-emerald-800/10 rounded-full blur-3xl -mr-20 -mt-20 group-hover:opacity-80 transition-opacity"></div>
              <div className="absolute left-0 bottom-0 w-[200px] h-[200px] bg-emerald-700/10 rounded-full blur-3xl -ml-10 -mb-10 group-hover:opacity-80 transition-opacity"></div>
              
              {/* Floating plus icons */}
              {[...Array(5)].map((_, i) => (
                <div 
                  key={i}
                  className="absolute text-emerald-400/30 text-2xl"
                  style={{
                    top: `${Math.random() * 80 + 10}%`,
                    left: `${Math.random() * 80 + 10}%`,
                    animation: `pulse ${Math.random() * 5 + 3}s infinite alternate`
                  }}
                >
                  +
                </div>
              ))}
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Global styles for animations */}
      <style jsx global>{`
        @keyframes float {
          0% { transform: translateY(0) rotate(0deg); }
          50% { transform: translateY(-20px) rotate(5deg); }
          100% { transform: translateY(0) rotate(0deg); }
        }
        
        @keyframes pulse {
          0% { opacity: 0.3; transform: scale(1); }
          100% { opacity: 0.6; transform: scale(1.2); }
        }
        
        .gradient-title {
          background: linear-gradient(90deg, #10b981, #34d399);
          -webkit-background-clip: text;
          background-clip: text;
          color: transparent;
          display: inline-block;
        }
      `}</style>
    </div>
  );
}