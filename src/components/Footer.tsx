
import React from 'react';
import { Phone, Mail, MapPin, Facebook, Instagram } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-white pt-16 pb-8">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-12 px-4">
        <div>
          <h3 className="text-xl font-bold mb-4">Rancher Services</h3>
          <p className="text-gray-400 text-sm">Professional pressure washing and property care services in Houston, TX. Residential & commercial.</p>
        </div>
        <div>
          <h4 className="font-semibold mb-4">Quick Links</h4>
          <ul className="space-y-2 text-gray-300 text-sm">
            <li><a href="#services" className="hover:text-white">Services</a></li>
            <li><a href="#about" className="hover:text-white">About</a></li>
            <li><a href="#testimonials" className="hover:text-white">Testimonials</a></li>
            <li><a href="#contact" className="hover:text-white">Contact</a></li>
          </ul>
        </div>
        <div>
          <h4 className="font-semibold mb-4">Contact</h4>
          <ul className="space-y-2 text-gray-300 text-sm">
            <li className="flex items-center space-x-2"><Phone size={16}/> <span>(346) 401-0323</span></li>
            <li className="flex items-center space-x-2"><Mail size={16}/> <span>peterbusiness55@gmail.com</span></li>
            <li className="flex items-center space-x-2"><MapPin size={16}/> <span>Houston, TX</span></li>
          </ul>
        </div>
      </div>
      <div className="mt-12 border-t border-gray-800 pt-6 text-center text-gray-500 text-sm">
        © {new Date().getFullYear()} Rancher Services. All rights reserved.
      </div>
    </footer>
  );
};

export default Footer;
