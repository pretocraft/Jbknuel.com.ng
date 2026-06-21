import fs from 'fs';

let content = fs.readFileSync('src/App.tsx', 'utf-8');

// Replace navigation buttons with Link components
content = content.replace(/<button onClick=\{\(\) => scrollToSection\('home-hero'\)\} className="(.*?)">Home<\/button>/g, '<Link to="/" className="$1">Home</Link>');
content = content.replace(/<button onClick=\{\(\) => scrollToSection\('about-us-section'\)\} className="(.*?)">About Us<\/button>/g, '<Link to="/about" onClick={() => setIsMobileMenuOpen(false)} className="$1">About Us</Link>');
content = content.replace(/<button onClick=\{\(\) => scrollToSection\('about-us-section'\)\} className="(.*?)">About<\/button>/g, '<Link to="/about" className="$1">About</Link>');
content = content.replace(/<button onClick=\{\(\) => scrollToSection\('products-catalog-section'\)\} className="(.*?)">Products & Shop<\/button>/g, '<Link to="/products" onClick={() => setIsMobileMenuOpen(false)} className="$1">Products & Shop</Link>');
content = content.replace(/<button onClick=\{\(\) => scrollToSection\('products-catalog-section'\)\} className="(.*?)">Products<\/button>/g, '<Link to="/products" className="$1">Products</Link>');
content = content.replace(/<button onClick=\{\(\) => scrollToSection\('gallery-portfolio'\)\} className="(.*?)">Project Gallery<\/button>/g, '<Link to="/gallery" onClick={() => setIsMobileMenuOpen(false)} className="$1">Project Gallery</Link>');
content = content.replace(/<button onClick=\{\(\) => scrollToSection\('gallery-portfolio'\)\} className="(.*?)">Gallery<\/button>/g, '<Link to="/gallery" className="$1">Gallery</Link>');
content = content.replace(/<button onClick=\{\(\) => scrollToSection\('why-choose-us-section'\)\} className="(.*?)">Why Partner With Us<\/button>/g, '<Link to="/why-us" onClick={() => setIsMobileMenuOpen(false)} className="$1">Why Partner With Us</Link>');
content = content.replace(/<button onClick=\{\(\) => scrollToSection\('why-choose-us-section'\)\} className="(.*?)">Why JKB<\/button>/g, '<Link to="/why-us" className="$1">Why JKB</Link>');
content = content.replace(/<button onClick=\{\(\) => scrollToSection\('testimonials-grid-section'\)\} className="(.*?)">Customer Reviews<\/button>/g, '<Link to="/testimonials" onClick={() => setIsMobileMenuOpen(false)} className="$1">Customer Reviews</Link>');
content = content.replace(/<button onClick=\{\(\) => scrollToSection\('testimonials-grid-section'\)\} className="(.*?)">Testimonials<\/button>/g, '<Link to="/testimonials" className="$1">Testimonials</Link>');
content = content.replace(/<button onClick=\{\(\) => scrollToSection\('contact-us-block'\)\} className="(.*?)">Contact Depot<\/button>/g, '<Link to="/contact" onClick={() => setIsMobileMenuOpen(false)} className="$1">Contact Depot</Link>');
content = content.replace(/<button onClick=\{\(\) => scrollToSection\('contact-us-block'\)\} className="(.*?)">Contact<\/button>/g, '<Link to="/contact" className="$1">Contact</Link>');


// Footer replacements
content = content.replace(/<button onClick=\{\(\) => scrollToSection\('contact-us-block'\)\} className="text-left hover:text-white transition-colors cursor-pointer">Contact Depot<\/button>/g, '<Link to="/contact" className="text-left hover:text-white transition-colors cursor-pointer">Contact Depot</Link>');
content = content.replace(/<button onClick=\{\(\) => scrollToSection\('products-catalog-section'\)\} className="text-left hover:text-white transition-colors cursor-pointer">Products catalog<\/button>/g, '<Link to="/products" className="text-left hover:text-white transition-colors cursor-pointer">Products catalog</Link>');
content = content.replace(/<button onClick=\{\(\) => scrollToSection\('gallery-portfolio'\)\} className="text-left hover:text-white transition-colors cursor-pointer">Gallery Lightbox<\/button>/g, '<Link to="/gallery" className="text-left hover:text-white transition-colors cursor-pointer">Gallery Lightbox</Link>');
content = content.replace(/<button onClick=\{\(\) => scrollToSection\('why-choose-us-section'\)\} className="text-left hover:text-white transition-colors cursor-pointer">Why Pick JKB<\/button>/g, '<Link to="/why-us" className="text-left hover:text-white transition-colors cursor-pointer">Why Pick JKB</Link>');

// Footer products
content = content.replace(/<button onClick=\{\(\) => \{ setSelectedCategory\('sand_granite'\); scrollToSection\('products-catalog-section'\); \}\} className="([^"]*)">([^<]*)<\/button>/g, '<Link to="/products?$1" onClick={() => setSelectedCategory(\'sand_granite\')} className="$1">$2</Link>');
content = content.replace(/<button onClick=\{\(\) => \{ setSelectedCategory\('blocks'\); scrollToSection\('products-catalog-section'\); \}\} className="([^"]*)">([^<]*)<\/button>/g, '<Link to="/products?$1" onClick={() => setSelectedCategory(\'blocks\')} className="$1">$2</Link>');
content = content.replace(/<button onClick=\{\(\) => \{ setSelectedCategory\('timber'\); scrollToSection\('products-catalog-section'\); \}\} className="([^"]*)">([^<]*)<\/button>/g, '<Link to="/products?$1" onClick={() => setSelectedCategory(\'timber\')} className="$1">$2</Link>');
content = content.replace(/<button onClick=\{\(\) => \{ setSelectedCategory\('cement'\); scrollToSection\('products-catalog-section'\); \}\} className="([^"]*)">([^<]*)<\/button>/g, '<Link to="/products?$1" onClick={() => setSelectedCategory(\'cement\')} className="$1">$2</Link>');

// Now add the Routes logic.
// We will insert <Routes> just before {/* 5. Stunning Hero Section */}

const routeStart = `<main className="flex-1 flex flex-col">
        <Routes>
          <Route path="/" element={
            <>`;

content = content.replace('{/* 5. Stunning Hero Section */}', routeStart + '\n      {/* 5. Stunning Hero Section */}');

// The tricky part: splitting sections.
content = content.replace('{/* 7. Detailed About Us Segment */}', `</>
          } />
          
          <Route path="/about" element={
            <>
              {/* 7. Detailed About Us Segment */}`);

content = content.replace('{/* 8. PRODUCTS CATALOGUE & SALES CORNER (SHOPPING CART ENGINE) */}', `</>
          } />

          <Route path="/products" element={
            <>
              {/* 8. PRODUCTS CATALOGUE & SALES CORNER (SHOPPING CART ENGINE) */}`);

content = content.replace('{/* 9. WHY PARTNER WITH US / ACCREDITATION OF QUALITY */}', `</>
          } />

          <Route path="/why-us" element={
            <>
              {/* 9. WHY PARTNER WITH US / ACCREDITATION OF QUALITY */}`);

content = content.replace('{/* 10. LUXURY PROJECT GALLERY (PORTFOLIO GRID LIGHTBOX) */}', `</>
          } />

          <Route path="/gallery" element={
            <>
              {/* 10. LUXURY PROJECT GALLERY (PORTFOLIO GRID LIGHTBOX) */}`);

content = content.replace('{/* 11. ACCENTED DYNAMIC TESTIMONIALS CORNER */}', `</>
          } />

          <Route path="/testimonials" element={
            <>
              {/* 11. ACCENTED DYNAMIC TESTIMONIALS CORNER */}`);

content = content.replace('{/* 12. DETAILED HIGH-END CONTACT BLOCK with Integrated Mock Map view */}', `</>
          } />

          <Route path="/contact" element={
            <>
              {/* 12. DETAILED HIGH-END CONTACT BLOCK with Integrated Mock Map view */}`);

content = content.replace('{/* 13. PRESTIGIOUS BRAND FOOTER */}', `</>
          } />
        </Routes>
      </main>

      {/* 13. PRESTIGIOUS BRAND FOOTER */}`);

fs.writeFileSync('src/App.tsx', content);

console.log("Transformation completed successfully!");
