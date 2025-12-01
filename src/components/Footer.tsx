import { Facebook, Instagram, Twitter, Youtube } from "lucide-react";

export const Footer = () => {
  return (
    <footer className="bg-card border-t border-border py-12">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Company Info */}
          <div className="space-y-4">
            <h3 className="text-2xl font-bold text-gradient">Kingsukh Guest House</h3>
            <p className="text-muted-foreground">
              Discover a world of comfort, luxury, and adventure as you explore our curated selection of hotels, making every moment of your getaway truly extraordinary.
            </p>
            <div className="flex gap-4">
              <a href="#" className="w-10 h-10 bg-primary/10 hover:bg-primary hover:text-primary-foreground rounded-full flex items-center justify-center transition-all duration-300">
                <Facebook className="h-5 w-5" />
              </a>
              <a href="https://www.instagram.com/kingsukhguesthouse/" target="_blank" rel="noopener noreferrer" className="w-10 h-10 bg-primary/10 hover:bg-primary hover:text-primary-foreground rounded-full flex items-center justify-center transition-all duration-300">
                <Instagram className="h-5 w-5" />
              </a>
              <a href="#" className="w-10 h-10 bg-primary/10 hover:bg-primary hover:text-primary-foreground rounded-full flex items-center justify-center transition-all duration-300">
                <Youtube className="h-5 w-5" />
              </a>
              <a href="#" className="w-10 h-10 bg-primary/10 hover:bg-primary hover:text-primary-foreground rounded-full flex items-center justify-center transition-all duration-300">
                <Twitter className="h-5 w-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h4 className="text-lg font-semibold text-foreground">QUICK LINKS</h4>
            <ul className="space-y-2">
              <li><a href="#" className="text-muted-foreground hover:text-primary transition-colors">Browse Destinations</a></li>
              <li><a href="#" className="text-muted-foreground hover:text-primary transition-colors">Special Offers & Packages</a></li>
              <li><a href="#" className="text-muted-foreground hover:text-primary transition-colors">Room Types & Amenities</a></li>
              <li><a href="#" className="text-muted-foreground hover:text-primary transition-colors">Customer Reviews & Ratings</a></li>
              <li><a href="#" className="text-muted-foreground hover:text-primary transition-colors">Travel Tips & Guides</a></li>
            </ul>
          </div>

          {/* Our Services */}
          <div className="space-y-4">
            <h4 className="text-lg font-semibold text-foreground">OUR SERVICES</h4>
            <ul className="space-y-2">
              <li><a href="#" className="text-muted-foreground hover:text-primary transition-colors">Concierge Assistance</a></li>
              <li><a href="#" className="text-muted-foreground hover:text-primary transition-colors">Flexible Booking Options</a></li>
              <li><a href="#" className="text-muted-foreground hover:text-primary transition-colors">Airport Transfers</a></li>
              <li><a href="#" className="text-muted-foreground hover:text-primary transition-colors">Wellness & Recreation</a></li>
            </ul>
          </div>

          {/* Contact Info */}
          <div className="space-y-4">
            <h4 className="text-lg font-semibold text-foreground">CONTACT US</h4>
            <ul className="space-y-2 text-muted-foreground">
              <li>Address: Beside Barshal Water Tank, Manpur, Barhanti, West Bengal 723156</li>
              <li>kkghosh0099@gmail.com</li>
              <li>+91 9007062180</li>
            </ul>
            <button className="mt-4 w-full bg-primary text-primary-foreground hover:bg-primary/90 py-2 px-4 rounded-lg transition-colors">
              BOOK NOW
            </button>
          </div>
        </div>

        <div className="border-t border-border/50 mt-12 pt-8 text-center">
          <p className="text-sm text-muted-foreground">
            Copyright © {new Date().getFullYear()} Kingsukh Guest House. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};