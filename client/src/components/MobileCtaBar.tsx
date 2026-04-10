import { Phone } from 'lucide-react';
import { Button } from '@/components/ui/button';

const PHONE = '(209) 216-8966';

export default function MobileCtaBar() {
  return (
    <div className="fixed bottom-0 left-0 right-0 md:hidden bg-white border-t border-border shadow-lg z-40">
      <div className="container py-3 flex gap-2">
        <a href={`tel:${PHONE}`} className="flex-1">
          <Button variant="default" size="sm" className="w-full gap-2">
            <Phone className="h-4 w-4" />
            Call Now
          </Button>
        </a>
        <a href="#contact" className="flex-1">
          <Button variant="outline" size="sm" className="w-full">
            Get Quote
          </Button>
        </a>
      </div>
    </div>
  );
}
