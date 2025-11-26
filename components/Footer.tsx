import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer className="py-8 bg-dark border-t border-slate-800 text-center text-slate-500 text-sm">
      <div className="container mx-auto px-6">
        <p>&copy; {new Date().getFullYear()} Namrata Mahendra Harke. All rights reserved.</p>
        <p className="mt-2">Built with React, Tailwind CSS & Framer Motion</p>
      </div>
    </footer>
  );
};

export default Footer;
