import fs from 'fs';
let content = fs.readFileSync('src/App.tsx', 'utf-8');

// remove Route / Routes from imports
content = content.replace(/import \{ Routes, Route, Link, useLocation \} from 'react-router-dom';\n/, '');

// Remove ScrollToTop component
content = content.replace(/function ScrollToTop\(\) \{\n.*?\}\n\n/s, '');

// re-add scrollToSection
const scrollToSectionStr = `  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
    setIsMobileMenuOpen(false);
  };

  if (isAdminView) {`;
content = content.replace(/  if \(isAdminView\) \{/, scrollToSectionStr);

// replace <Routes> lines
content = content.replace(/<main className="flex-1 flex flex-col">\n        <Routes>\n          <Route path="\/" element=\{\n            <>/, '<main className="flex-1 flex flex-col">');

content = content.replace(/<\/>\n          \} \/>\n          \n          <Route path="\/about" element=\{\n            <>\n              \{\/\* 7/g, '\n              {/* 7');

// remove all these route closing/opening blocks
content = content.replace(/<\/>\n          \} \/>\n\n          <Route path="\/[a-z-]+" element=\{\n            <>\n/g, '');

content = content.replace(/<\/>\n          \} \/>\n        <\/Routes>\n      <\/main>/, '</main>');

// Replace Links back to buttons
content = content.replace(/<Link to="\/" className="(.*?)">Home<\/Link>/g, '<button onClick={() => scrollToSection(\'home-hero\')} className="$1">Home</button>');
content = content.replace(/<Link to="\/about" onClick=\{.*?\} className="(.*?)">About Us<\/Link>/g, '<button onClick={() => scrollToSection(\'about-us-section\')} className="$1">About Us</button>');
content = content.replace(/<Link to="\/about" className="(.*?)">About<\/Link>/g, '<button onClick={() => scrollToSection(\'about-us-section\')} className="$1">About</button>');
content = content.replace(/<Link to="\/products" onClick=\{.*?\} className="(.*?)">Products & Shop<\/Link>/g, '<button onClick={() => scrollToSection(\'products-catalog-section\')} className="$1">Products & Shop</button>');
content = content.replace(/<Link to="\/products" className="(.*?)">Products<\/Link>/g, '<button onClick={() => scrollToSection(\'products-catalog-section\')} className="$1">Products</button>');
content = content.replace(/<Link to="\/gallery" onClick=\{.*?\} className="(.*?)">Project Gallery<\/Link>/g, '<button onClick={() => scrollToSection(\'gallery-portfolio\')} className="$1">Project Gallery</button>');
content = content.replace(/<Link to="\/gallery" className="(.*?)">Gallery<\/Link>/g, '<button onClick={() => scrollToSection(\'gallery-portfolio\')} className="$1">Gallery</button>');
content = content.replace(/<Link to="\/why-us" onClick=\{.*?\} className="(.*?)">Why Partner With Us<\/Link>/g, '<button onClick={() => scrollToSection(\'why-choose-us-section\')} className="$1">Why Partner With Us</button>');
content = content.replace(/<Link to="\/why-us" className="(.*?)">Why JKB<\/Link>/g, '<button onClick={() => scrollToSection(\'why-choose-us-section\')} className="$1">Why JKB</button>');
content = content.replace(/<Link to="\/testimonials" onClick=\{.*?\} className="(.*?)">Customer Reviews<\/Link>/g, '<button onClick={() => scrollToSection(\'testimonials-grid-section\')} className="$1">Customer Reviews</button>');
content = content.replace(/<Link to="\/testimonials" className="(.*?)">Testimonials<\/Link>/g, '<button onClick={() => scrollToSection(\'testimonials-grid-section\')} className="$1">Testimonials</button>');
content = content.replace(/<Link to="\/contact" onClick=\{.*?\} className="(.*?)">Contact Depot<\/Link>/g, '<button onClick={() => scrollToSection(\'contact-us-block\')} className="$1">Contact Depot</button>');
content = content.replace(/<Link to="\/contact" className="(.*?)">Contact<\/Link>/g, '<button onClick={() => scrollToSection(\'contact-us-block\')} className="$1">Contact</button>');
content = content.replace(/<Link to="\/contact" className="text-left hover:text-white transition-colors cursor-pointer">Contact Depot<\/Link>/g, '<button onClick={() => scrollToSection(\'contact-us-block\')} className="text-left hover:text-white transition-colors cursor-pointer">Contact Depot</button>');
content = content.replace(/<Link to="\/products" className="text-left hover:text-white transition-colors cursor-pointer">Products catalog<\/Link>/g, '<button onClick={() => scrollToSection(\'products-catalog-section\')} className="text-left hover:text-white transition-colors cursor-pointer">Products catalog</button>');
content = content.replace(/<Link to="\/gallery" className="text-left hover:text-white transition-colors cursor-pointer">Gallery Lightbox<\/Link>/g, '<button onClick={() => scrollToSection(\'gallery-portfolio\')} className="text-left hover:text-white transition-colors cursor-pointer">Gallery Lightbox</button>');
content = content.replace(/<Link to="\/why-us" className="text-left hover:text-white transition-colors cursor-pointer">Why Pick JKB<\/Link>/g, '<button onClick={() => scrollToSection(\'why-choose-us-section\')} className="text-left hover:text-white transition-colors cursor-pointer">Why Pick JKB</button>');
content = content.replace(/<Link to="\/products\?([^"]*)" onClick=\{.*?\} className="(.*?)">(.*?)<\/Link>/g, '<button onClick={() => { setSelectedCategory(\'$1\'); scrollToSection(\'products-catalog-section\'); }} className="$2">$3</button>');

// Remove ScrollToTop instance
content = content.replace(/<ScrollToTop \/>\n      /, '');

// Logo linking to / instead of scrolling
// Replace <Link to="/" className="flex items-center gap-3 cursor-pointer"> back to div
content = content.replace(/<Link to="\/" className="flex items-center gap-3 cursor-pointer">/g, '<div className="flex items-center gap-3 cursor-pointer" onClick={() => scrollToSection(\'home-hero\')}>');
content = content.replace(/<\/Link>\n\n          \{\/\* Desktop Nav Items \*\/\}/g, '</div>\n\n          {/* Desktop Nav Items */}');


fs.writeFileSync('src/App.tsx', content);

let mainContent = fs.readFileSync('src/main.tsx', 'utf-8');
mainContent = mainContent.replace(/import \{ BrowserRouter \} from 'react-router-dom';\n/, '');
mainContent = mainContent.replace(/<BrowserRouter>\n      <App \/>\n    <\/BrowserRouter>/, '<App />');
fs.writeFileSync('src/main.tsx', mainContent);

console.log("Reverted routes fully to single page");
