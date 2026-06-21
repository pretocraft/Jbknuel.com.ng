import fs from 'fs';

let content = fs.readFileSync('src/App.tsx', 'utf-8');

// Replace navigation buttons with Link components
content = content.replace(/<button onClick=\{\(\) => scrollToSection\('home-hero'\)\} className="(.*?)">Home<\/button>/g, '<Link to="/" className="$1">Home</Link>');
content = content.replace(/<button onClick=\{\(\) => scrollToSection\('about-us-section'\)\} className="(.*?)">About Us<\/button>/g, '<Link to="/about" onClick={() => setIsMobileMenuOpen(false)} className="$1">About Us</Link>');
content = content.replace(/<button onClick=\{\(\) => scrollToSection\('about-us-section'\)\} className="(.*?)">About<\/button>/g, '<Link to="/about" className="$1">About</Link>');
content = content.replace(/<button onClick=\{\(\) => scrollToSection\('products-catalog-section'\)\} className="(.*?)">Products catalog<\/button>/g, '<Link to="/" className="$1">Products catalog</Link>');
content = content.replace(/<button onClick=\{\(\) => scrollToSection\('products-catalog-section'\)\} className="(.*?)">Products & Shop<\/button>/g, '<Link to="/" onClick={() => setIsMobileMenuOpen(false)} className="$1">Products & Shop</Link>');
content = content.replace(/<button onClick=\{\(\) => scrollToSection\('products-catalog-section'\)\} className="(.*?)">Products<\/button>/g, '<Link to="/" className="$1">Products</Link>');
content = content.replace(/<button onClick=\{\(\) => scrollToSection\('gallery-portfolio'\)\} className="(.*?)">Project Gallery<\/button>/g, '<Link to="/gallery" onClick={() => setIsMobileMenuOpen(false)} className="$1">Project Gallery</Link>');
content = content.replace(/<button onClick=\{\(\) => scrollToSection\('gallery-portfolio'\)\} className="(.*?)">Gallery Lightbox<\/button>/g, '<Link to="/gallery" className="$1">Gallery Lightbox</Link>');
content = content.replace(/<button onClick=\{\(\) => scrollToSection\('gallery-portfolio'\)\} className="(.*?)">Gallery<\/button>/g, '<Link to="/gallery" className="$1">Gallery</Link>');
content = content.replace(/<button onClick=\{\(\) => scrollToSection\('why-choose-us-section'\)\} className="(.*?)">Why Partner With Us<\/button>/g, '<Link to="/why-us" onClick={() => setIsMobileMenuOpen(false)} className="$1">Why Partner With Us</Link>');
content = content.replace(/<button onClick=\{\(\) => scrollToSection\('why-choose-us-section'\)\} className="(.*?)">Why Pick JKB<\/button>/g, '<Link to="/why-us" className="$1">Why Pick JKB</Link>');
content = content.replace(/<button onClick=\{\(\) => scrollToSection\('why-choose-us-section'\)\} className="(.*?)">Why JKB<\/button>/g, '<Link to="/why-us" className="$1">Why JKB</Link>');
content = content.replace(/<button onClick=\{\(\) => scrollToSection\('testimonials-grid-section'\)\} className="(.*?)">Customer Reviews<\/button>/g, '<Link to="/testimonials" onClick={() => setIsMobileMenuOpen(false)} className="$1">Customer Reviews</Link>');
content = content.replace(/<button onClick=\{\(\) => scrollToSection\('testimonials-grid-section'\)\} className="(.*?)">Testimonials<\/button>/g, '<Link to="/testimonials" className="$1">Testimonials</Link>');
content = content.replace(/<button onClick=\{\(\) => scrollToSection\('contact-us-block'\)\} className="(.*?)">Contact Depot<\/button>/g, '<Link to="/contact" onClick={() => setIsMobileMenuOpen(false)} className="$1">Contact Depot</Link>');
content = content.replace(/<button onClick=\{\(\) => scrollToSection\('contact-us-block'\)\} className="(.*?)">Contact<\/button>/g, '<Link to="/contact" className="$1">Contact</Link>');

// Footer products links
content = content.replace(/<button onClick=\{\(\) => \{ setSelectedCategory\('sand_granite'\); scrollToSection\('products-catalog-section'\); \}\} className="([^"]*)">([^<]*)<\/button>/g, '<Link to="/?category=sand_granite" onClick={() => setSelectedCategory(\'sand_granite\')} className="$1">$2</Link>');
content = content.replace(/<button onClick=\{\(\) => \{ setSelectedCategory\('blocks'\); scrollToSection\('products-catalog-section'\); \}\} className="([^"]*)">([^<]*)<\/button>/g, '<Link to="/?category=blocks" onClick={() => setSelectedCategory(\'blocks\')} className="$1">$2</Link>');
content = content.replace(/<button onClick=\{\(\) => \{ setSelectedCategory\('timber'\); scrollToSection\('products-catalog-section'\); \}\} className="([^"]*)">([^<]*)<\/button>/g, '<Link to="/?category=timber" onClick={() => setSelectedCategory(\'timber\')} className="$1">$2</Link>');
content = content.replace(/<button onClick=\{\(\) => \{ setSelectedCategory\('cement'\); scrollToSection\('products-catalog-section'\); \}\} className="([^"]*)">([^<]*)<\/button>/g, '<Link to="/?category=cement" onClick={() => setSelectedCategory(\'cement\')} className="$1">$2</Link>');

// Replace the Logo Div with a Link
content = content.replace(/<div className="flex items-center gap-3 cursor-pointer" onClick=\{\(\) => scrollToSection\('home-hero'\)\}>/g, '<Link to="/" className="flex items-center gap-3 cursor-pointer">');
content = content.replace(/<\/span>\n            <\/div>\n          <\/div>\n\n          \{\/\* Desktop Nav Items \*\/\}/g, '</span>\n            </div>\n          </Link>\n\n          {/* Desktop Nav Items */}');

// Now, split logic
const markers = [
  '{/* 5. Stunning Hero Section */}',
  '{/* 6. High-end Regional Presence Informational Banner */}',
  '{/* 7. Detailed About Us Segment */}',
  '{/* 8. PRODUCTS CATALOGUE & SALES CORNER (SHOPPING CART ENGINE) */}',
  '{/* 9. WHY PARTNER WITH US / ACCREDITATION OF QUALITY */}',
  '{/* 10. LUXURY PROJECT GALLERY (PORTFOLIO GRID LIGHTBOX) */}',
  '{/* 11. ACCENTED DYNAMIC TESTIMONIALS CORNER */}',
  '{/* 12. DETAILED HIGH-END CONTACT BLOCK with Integrated Mock Map view */}',
  '{/* 13. PRESTIGIOUS BRAND FOOTER */}'
];

const splitByMarker = (str, marker) => {
    const parts = str.split(marker);
    if (parts.length < 2) return [str, ''];
    return [parts[0], marker + parts.slice(1).join(marker)];
};

let before5, after5;
[before5, after5] = splitByMarker(content, markers[0]);

let s5, after6;
[s5, after6] = splitByMarker(after5, markers[1]);

let s6, after7;
[s6, after7] = splitByMarker(after6, markers[2]);

let s7, after8;
[s7, after8] = splitByMarker(after7, markers[3]);

let s8, after9;
[s8, after9] = splitByMarker(after8, markers[4]);

let s9, after10;
[s9, after10] = splitByMarker(after9, markers[5]);

let s10, after11;
[s10, after11] = splitByMarker(after10, markers[6]);

let s11, after12;
[s11, after12] = splitByMarker(after11, markers[7]);

let s12, after13;
[s12, after13] = splitByMarker(after12, markers[8]);

const reconstructed = before5 + 
        '<Routes>\n' +
        '  <Route path="/" element={<>\n' +
        s5 + s6 + s8 +
        '  </>} />\n' +
        '  <Route path="/about" element={<>\n' +
        s7 +
        '  </>} />\n' +
        '  <Route path="/why-us" element={<>\n' +
        s9 +
        '  </>} />\n' +
        '  <Route path="/gallery" element={<>\n' +
        s10 +
        '  </>} />\n' +
        '  <Route path="/testimonials" element={<>\n' +
        s11 +
        '  </>} />\n' +
        '  <Route path="/contact" element={<>\n' +
        s12 +
        '  </>} />\n' +
        '</Routes>\n\n' + 
        markers[8] + after13;

fs.writeFileSync('src/App.tsx', reconstructed);
console.log("Rearranged successfully");
