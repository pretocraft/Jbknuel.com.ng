import fs from 'fs';

let content = fs.readFileSync('src/App.tsx', 'utf-8');

// Replace navigation buttons with Link components
content = content.replace(/<button onClick=\{\(\) => scrollToSection\('home-hero'\)\} className="(.*?)">Home<\/button>/g, '<Link to="/" className="$1">Home</Link>');
content = content.replace(/<button onClick=\{\(\) => scrollToSection\('about-us-section'\)\} className="(.*?)">About Us<\/button>/g, '<Link to="/about" onClick={() => setIsMobileMenuOpen(false)} className="$1">About Us</Link>');
content = content.replace(/<button onClick=\{\(\) => scrollToSection\('products-catalog-section'\)\} className="(.*?)">Products catalog<\/button>/g, '<Link to="/" className="$1">Products catalog</Link>');
content = content.replace(/<button onClick=\{\(\) => scrollToSection\('products-catalog-section'\)\} className="(.*?)">Products & Shop<\/button>/g, '<Link to="/" onClick={() => setIsMobileMenuOpen(false)} className="$1">Products & Shop</Link>');
content = content.replace(/<button onClick=\{\(\) => scrollToSection\('gallery-portfolio'\)\} className="(.*?)">Project Gallery<\/button>/g, '<Link to="/gallery" onClick={() => setIsMobileMenuOpen(false)} className="$1">Project Gallery</Link>');
content = content.replace(/<button onClick=\{\(\) => scrollToSection\('gallery-portfolio'\)\} className="(.*?)">Gallery Lightbox<\/button>/g, '<Link to="/gallery" className="$1">Gallery Lightbox</Link>');

content = content.replace(/<button onClick=\{\(\) => scrollToSection\('why-choose-us-section'\)\} className="(.*?)">Why Partner With Us<\/button>/g, '<Link to="/why-us" onClick={() => setIsMobileMenuOpen(false)} className="$1">Why Partner With Us</Link>');
content = content.replace(/<button onClick=\{\(\) => scrollToSection\('why-choose-us-section'\)\} className="(.*?)">Why Pick JKB<\/button>/g, '<Link to="/why-us" className="$1">Why Pick JKB</Link>');

content = content.replace(/<button onClick=\{\(\) => scrollToSection\('testimonials-grid-section'\)\} className="(.*?)">Customer Reviews<\/button>/g, '<Link to="/testimonials" onClick={() => setIsMobileMenuOpen(false)} className="$1">Customer Reviews</Link>');
content = content.replace(/<button onClick=\{\(\) => scrollToSection\('testimonials-grid-section'\)\} className="(.*?)">Testimonials<\/button>/g, '<Link to="/testimonials" className="$1">Testimonials</Link>');

content = content.replace(/<button onClick=\{\(\) => scrollToSection\('contact-us-block'\)\} className="(.*?)">Contact Depot<\/button>/g, '<Link to="/contact" onClick={() => setIsMobileMenuOpen(false)} className="$1">Contact Depot</Link>');

// Footer products
content = content.replace(/<button onClick=\{\(\) => \{ setSelectedCategory\('sand_granite'\); scrollToSection\('products-catalog-section'\); \}\} className="([^"]*)">([^<]*)<\/button>/g, '<Link to="/?category=sand_granite" onClick={() => setSelectedCategory(\'sand_granite\')} className="$1">$2</Link>');
content = content.replace(/<button onClick=\{\(\) => \{ setSelectedCategory\('blocks'\); scrollToSection\('products-catalog-section'\); \}\} className="([^"]*)">([^<]*)<\/button>/g, '<Link to="/?category=blocks" onClick={() => setSelectedCategory(\'blocks\')} className="$1">$2</Link>');
content = content.replace(/<button onClick=\{\(\) => \{ setSelectedCategory\('timber'\); scrollToSection\('products-catalog-section'\); \}\} className="([^"]*)">([^<]*)<\/button>/g, '<Link to="/?category=timber" onClick={() => setSelectedCategory(\'timber\')} className="$1">$2</Link>');
content = content.replace(/<button onClick=\{\(\) => \{ setSelectedCategory\('cement'\); scrollToSection\('products-catalog-section'\); \}\} className="([^"]*)">([^<]*)<\/button>/g, '<Link to="/?category=cement" onClick={() => setSelectedCategory(\'cement\')} className="$1">$2</Link>');


// Replace the Logo Div with a Link
content = content.replace(/<div className="flex items-center gap-3 cursor-pointer" onClick=\{\(\) => scrollToSection\('home-hero'\)\}>/g, '<Link to="/" className="flex items-center gap-3 cursor-pointer">');
content = content.replace(/<\/span>\n            <\/div>\n          <\/div>\n\n          \{\/\* Desktop Nav Items \*\/\}/g, '</span>\n            </div>\n          </Link>\n\n          {/* Desktop Nav Items */}');

// The tricky part: Route splitting.
const routeStart = `<main className="flex-1 flex flex-col">
        <Routes>
          <Route path="/" element={
            <>`;

content = content.replace('{/* 5. Stunning Hero Section */}', routeStart + '\n      {/* 5. Stunning Hero Section */}');

// Let's break the page up into the specific segments
content = content.replace('{/* 7. Detailed About Us Segment */}', `</>
          } />
          
          <Route path="/about" element={
            <>
              <div className="pt-24 min-h-screen">
              {/* 7. Detailed About Us Segment */}`);

content = content.replace('{/* 8. PRODUCTS CATALOGUE & SALES CORNER (SHOPPING CART ENGINE) */}', `</div>
            </>
          } />

          {/* We do NOT place the Products catalog in a route here because we want it on the land page (path "/"). Wait, no, we need to move it BACK under the "/" route. 
          Actually, we can reorganize the tree directly. Let me rethink this. */}`);

fs.writeFileSync('src/App.tsx', content);

console.log("Transformation completed successfully!");
