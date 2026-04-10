import { Phone, MapPin, Mail } from 'lucide-react';
import { Button } from '@/components/ui/button';

const PHONE = '(209) 216-8966';
const LOCATION = 'Turlock, CA';

export default function Footer() {
  return (
    <footer className="bg-primary text-primary-foreground">
      <div className="container py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
          {/* Company Info */}
          <div>
            <h3 className="text-lg font-bold mb-4">JD Landscaping</h3>
            <p className="text-sm opacity-90 mb-4">
              Professional landscaping services in Turlock, CA. Affordable yard work, clean results, and service you can count on.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-sm font-semibold mb-4">Services</h4>
            <ul className="space-y-2 text-sm opacity-90">
              <li><a href="#services" className="hover:opacity-100 transition-opacity">Lawn Care</a></li>
              <li><a href="#services" className="hover:opacity-100 transition-opacity">Yard Cleanup</a></li>
              <li><a href="#services" className="hover:opacity-100 transition-opacity">Landscaping Projects</a></li>
              <li><a href="#services" className="hover:opacity-100 transition-opacity">Maintenance</a></li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-sm font-semibold mb-4">Contact</h4>
            <div className="space-y-3 text-sm">
              <a href={`tel:${PHONE}`} className="flex items-center gap-2 hover:opacity-100 transition-opacity opacity-90">
                <Phone className="h-4 w-4" />
                {PHONE}
              </a>
              <div className="flex items-center gap-2 opacity-90">
                <MapPin className="h-4 w-4" />
                {LOCATION}
              </div>
            </div>
          </div>
        </div>

        {/* CTA Section */}
        <div className="border-t border-primary-foreground/20 pt-8 text-center">
          <p className="text-sm mb-4 opacity-90">Ready to transform your yard?</p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <a href={`tel:${PHONE}`}>
              <Button variant="secondary" size="sm">
                Call Now
              </Button>
            </a>
            <a href="#contact">
              <Button variant="outline" size="sm" className="border-primary-foreground text-primary-foreground hover:bg-primary-foreground/10">
                Request a Quote
              </Button>
            </a>
          </div>
        </div>

        {/* Copyright */}
        <div className="border-t border-primary-foreground/20 mt-8 pt-6 text-center text-xs opacity-75">
          <p>&copy; {new Date().getFullYear()} JD Landscaping. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
