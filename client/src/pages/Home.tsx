import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Phone, CheckCircle, MapPin, Award } from 'lucide-react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import MobileCtaBar from '@/components/MobileCtaBar';

const PHONE = '(209) 216-8966';
const HERO_IMAGE = 'https://d2xsxph8kpxj0f.cloudfront.net/310519663426961606/oMk9YBjNr5nH9MAWEYoznz/hero_51bb4967.jpg';
const SERVICE_LAWN = 'https://d2xsxph8kpxj0f.cloudfront.net/310519663426961606/oMk9YBjNr5nH9MAWEYoznz/service_lawn_29662304.jpg';
const SERVICE_CLEANUP = 'https://d2xsxph8kpxj0f.cloudfront.net/310519663426961606/oMk9YBjNr5nH9MAWEYoznz/service_cleanup_d5316172.jpg';
const SERVICE_PROJECTS = 'https://d2xsxph8kpxj0f.cloudfront.net/310519663426961606/oMk9YBjNr5nH9MAWEYoznz/service_projects_58184dd2.jpg';

const services = [
  {
    title: 'Lawn Care',
    description: 'Professional mowing, edging, and trimming to keep your lawn looking pristine.',
    image: SERVICE_LAWN,
    details: ['Mowing', 'Edging', 'Trimming'],
  },
  {
    title: 'Yard Cleanup',
    description: 'Complete yard cleanup services, from leaf removal to debris cleanup.',
    image: SERVICE_CLEANUP,
    details: ['Leaf Removal', 'Debris Cleanup', 'Overgrown Restoration'],
  },
  {
    title: 'Landscaping Projects',
    description: 'Transform your yard with professional landscaping design and installation.',
    image: SERVICE_PROJECTS,
    details: ['Yard Transformations', 'Design Improvements', 'Planting'],
  },
];

const trustSignals = [
  {
    icon: CheckCircle,
    title: 'Professional Results',
    description: 'Quality workmanship on every project, big or small.',
  },
  {
    icon: MapPin,
    title: 'Local Service',
    description: 'Based in Turlock, CA. We know our community.',
  },
  {
    icon: Award,
    title: 'Competitive Pricing',
    description: 'Affordable rates without compromising on quality.',
  },
];

export default function Home() {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    address: '',
    service: '',
    message: '',
  });

  const [visibleSections, setVisibleSections] = useState<Set<string>>(new Set());

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setVisibleSections((prev) => new Set(prev).add(entry.target.id));
          }
        });
      },
      { threshold: 0.1 }
    );

    const sections = document.querySelectorAll('[data-animate]');
    sections.forEach((section) => observer.observe(section));

    return () => observer.disconnect();
  }, []);

  const handleFormChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Form submitted:', formData);
    alert('Thank you for your interest! We will contact you soon.');
    setFormData({ name: '', phone: '', address: '', service: '', message: '' });
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Header />

      {/* Hero Section */}
      <section className="relative bg-gradient-to-b from-secondary to-white overflow-hidden">
        <div className="container py-12 md:py-20">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12 items-center">
            {/* Left: Content */}
            <div className="flex flex-col justify-center">
              <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-4 leading-tight animate-in fade-in slide-in-from-left-8 duration-700">
                Reliable Landscaping in Turlock, CA
              </h1>
              <p className="text-lg text-muted-foreground mb-8 leading-relaxed animate-in fade-in slide-in-from-left-8 duration-700 delay-100">
                Affordable yard work, clean results, and professional service you can count on. From routine maintenance to complete yard transformations.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 animate-in fade-in slide-in-from-left-8 duration-700 delay-200">
                <a href={`tel:${PHONE}`}>
                  <Button size="lg" className="gap-2 w-full sm:w-auto hover:shadow-lg transition-all">
                    <Phone className="h-5 w-5" />
                    Call Now
                  </Button>
                </a>
                <a href="#contact">
                  <Button size="lg" variant="outline" className="w-full sm:w-auto hover:shadow-lg transition-all">
                    Get a Free Quote
                  </Button>
                </a>
              </div>
            </div>

            {/* Right: Image */}
            <div className="relative h-80 md:h-96 rounded-lg overflow-hidden shadow-lg animate-in fade-in slide-in-from-right-8 duration-700">
              <img
                src={HERO_IMAGE}
                alt="Beautiful landscaped yard"
                className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent" />
            </div>
          </div>
        </div>
      </section>

      {/* Trust Signals Section */}
      <section 
        id="trust-signals"
        data-animate
        className={`py-12 md:py-16 bg-white transition-all duration-700 ${
          visibleSections.has('trust-signals') ? 'opacity-100' : 'opacity-0'
        }`}
      >
        <div className="container">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {trustSignals.map((signal, idx) => {
              const Icon = signal.icon;
              return (
                <div 
                  key={idx} 
                  className="flex flex-col items-center text-center transform transition-all duration-500 hover:scale-105"
                >
                  <div className="mb-4 p-3 bg-primary/10 rounded-lg">
                    <Icon className="h-6 w-6 text-primary" />
                  </div>
                  <h3 className="text-lg font-semibold text-foreground mb-2">
                    {signal.title}
                  </h3>
                  <p className="text-sm text-muted-foreground">
                    {signal.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section 
        id="services" 
        data-animate
        className={`py-16 md:py-20 bg-secondary transition-all duration-700 ${
          visibleSections.has('services') ? 'opacity-100' : 'opacity-0'
        }`}
      >
        <div className="container">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              Our Services
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              We handle everything from routine maintenance to complete yard transformations.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {services.map((service, idx) => (
              <Card 
                key={idx} 
                className="overflow-hidden hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2"
              >
                <div className="relative h-48 overflow-hidden bg-muted">
                  <img
                    src={service.image}
                    alt={service.title}
                    className="w-full h-full object-cover hover:scale-110 transition-transform duration-500"
                  />
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-bold text-foreground mb-2">
                    {service.title}
                  </h3>
                  <p className="text-sm text-muted-foreground mb-4">
                    {service.description}
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {service.details.map((detail, i) => (
                      <span 
                        key={i} 
                        className="text-xs bg-primary/10 text-primary px-3 py-1 rounded-full hover:bg-primary/20 transition-colors"
                      >
                        {detail}
                      </span>
                    ))}
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Before/After Section */}
      <section 
        id="gallery"
        data-animate
        className={`py-16 md:py-20 bg-white transition-all duration-700 ${
          visibleSections.has('gallery') ? 'opacity-100' : 'opacity-0'
        }`}
      >
        <div className="container">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              Transformation Gallery
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              See the difference professional landscaping can make.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="relative rounded-lg overflow-hidden shadow-lg h-80 hover:shadow-xl transition-shadow duration-300">
              <img
                src={SERVICE_CLEANUP}
                alt="Before and after yard transformation"
                className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
              />
            </div>
            <div className="flex flex-col justify-center">
              <h3 className="text-2xl font-bold text-foreground mb-4">
                Complete Yard Transformation
              </h3>
              <p className="text-muted-foreground mb-6 leading-relaxed">
                This overgrown yard was transformed into a beautiful, well-maintained outdoor space. We handled debris cleanup, yard restoration, and landscaping improvements to create a space the homeowner can enjoy.
              </p>
              <ul className="space-y-3 mb-6">
                <li className="flex items-center gap-3">
                  <CheckCircle className="h-5 w-5 text-primary flex-shrink-0" />
                  <span className="text-sm text-foreground">Complete yard cleanup</span>
                </li>
                <li className="flex items-center gap-3">
                  <CheckCircle className="h-5 w-5 text-primary flex-shrink-0" />
                  <span className="text-sm text-foreground">Professional landscaping design</span>
                </li>
                <li className="flex items-center gap-3">
                  <CheckCircle className="h-5 w-5 text-primary flex-shrink-0" />
                  <span className="text-sm text-foreground">Quality materials and installation</span>
                </li>
              </ul>
              <a href="#contact">
                <Button className="w-full sm:w-auto hover:shadow-lg transition-all">
                  Start Your Transformation
                </Button>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section 
        id="about" 
        data-animate
        className={`py-16 md:py-20 bg-secondary transition-all duration-700 ${
          visibleSections.has('about') ? 'opacity-100' : 'opacity-0'
        }`}
      >
        <div className="container">
          <div className="max-w-3xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-6">
              About JD Landscaping
            </h2>
            <p className="text-lg text-muted-foreground mb-6 leading-relaxed">
              JD Landscaping is a local landscaping service based in Turlock, California, providing affordable and professional outdoor maintenance and yard improvement services.
            </p>
            <p className="text-lg text-muted-foreground mb-6 leading-relaxed">
              We work with homeowners who need reliable help with everything from routine maintenance to larger yard projects. Our goal is simple: deliver clean, quality work at a fair price.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 my-8">
              <div className="bg-white p-6 rounded-lg shadow-sm hover:shadow-md transition-shadow">
                <h3 className="font-semibold text-foreground mb-2">Our Commitment</h3>
                <p className="text-sm text-muted-foreground">
                  We focus on work quality, keep our tone honest and straightforward, and never overpromise. Your satisfaction is our priority.
                </p>
              </div>
              <div className="bg-white p-6 rounded-lg shadow-sm hover:shadow-md transition-shadow">
                <h3 className="font-semibold text-foreground mb-2">Local Expertise</h3>
                <p className="text-sm text-muted-foreground">
                  Based right here in Turlock, we understand the local landscape and what works best for our community.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section 
        id="contact" 
        data-animate
        className={`py-16 md:py-20 bg-white transition-all duration-700 ${
          visibleSections.has('contact') ? 'opacity-100' : 'opacity-0'
        }`}
      >
        <div className="container">
          <div className="max-w-3xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
                Get in Touch
              </h2>
              <p className="text-lg text-muted-foreground">
                Ready to get started? Contact us for a free quote.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
              {/* Contact Info */}
              <div>
                <h3 className="text-xl font-semibold text-foreground mb-6">
                  Contact Information
                </h3>
                <div className="space-y-6">
                  <div>
                    <h4 className="font-semibold text-foreground mb-2 flex items-center gap-2">
                      <Phone className="h-5 w-5 text-primary" />
                      Phone
                    </h4>
                    <a href={`tel:${PHONE}`} className="text-primary hover:underline font-medium">
                      {PHONE}
                    </a>
                  </div>
                  <div>
                    <h4 className="font-semibold text-foreground mb-2 flex items-center gap-2">
                      <MapPin className="h-5 w-5 text-primary" />
                      Location
                    </h4>
                    <p className="text-muted-foreground">Turlock, CA</p>
                  </div>
                </div>
              </div>

              {/* Contact Form */}
              <form onSubmit={handleFormSubmit} className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">
                    Name
                  </label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleFormChange}
                    required
                    className="w-full px-4 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all"
                    placeholder="Your name"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">
                    Phone
                  </label>
                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleFormChange}
                    required
                    className="w-full px-4 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all"
                    placeholder="Your phone number"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">
                    Address
                  </label>
                  <input
                    type="text"
                    name="address"
                    value={formData.address}
                    onChange={handleFormChange}
                    required
                    className="w-full px-4 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all"
                    placeholder="Your address"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">
                    Service Needed
                  </label>
                  <select
                    name="service"
                    value={formData.service}
                    onChange={handleFormChange}
                    required
                    className="w-full px-4 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all"
                  >
                    <option value="">Select a service</option>
                    <option value="lawn-care">Lawn Care</option>
                    <option value="yard-cleanup">Yard Cleanup</option>
                    <option value="landscaping">Landscaping Projects</option>
                    <option value="maintenance">Ongoing Maintenance</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">
                    Message
                  </label>
                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleFormChange}
                    rows={4}
                    className="w-full px-4 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all resize-none"
                    placeholder="Tell us about your project"
                  />
                </div>
                <Button type="submit" size="lg" className="w-full hover:shadow-lg transition-all">
                  Request a Quote
                </Button>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-primary text-primary-foreground">
        <div className="container text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            Need yard work done right?
          </h2>
          <p className="text-lg mb-8 opacity-90 max-w-2xl mx-auto">
            Get a free quote today. We're ready to help transform your outdoor space.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a href={`tel:${PHONE}`}>
              <Button size="lg" variant="secondary" className="gap-2 hover:shadow-lg transition-all">
                <Phone className="h-5 w-5" />
                Call Now
              </Button>
            </a>
            <a href="#contact">
              <Button size="lg" variant="outline" className="border-primary-foreground text-primary-foreground hover:bg-primary-foreground/10">
                Request a Quote
              </Button>
            </a>
          </div>
        </div>
      </section>

      <Footer />
      <MobileCtaBar />
    </div>
  );
}
