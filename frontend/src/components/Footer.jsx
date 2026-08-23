import React from 'react';
import { CarFront } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="container footer-content">
        <div>
          <div className="footer-brand flex items-center gap-2">
            <CarFront size={20} />
            AutoMarket
          </div>
          <p className="footer-text">Your trusted platform for buying and selling cars.</p>
        </div>
        <p className="footer-text">&copy; {new Date().getFullYear()} AutoMarket. All rights reserved.</p>
      </div>
    </footer>
  );
};

export default Footer;
