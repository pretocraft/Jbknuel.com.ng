import fs from 'fs';

let content = fs.readFileSync('src/App.tsx', 'utf-8');

const routeStart = `<main className="flex-1 flex flex-col">
        <Routes>
          <Route path="/" element={
            <>`;

content = content.replace('{/* 5. Stunning Hero Section */}', routeStart + '\n      {/* 5. Stunning Hero Section */}');

// Close Home route and open About Us route
content = content.replace('{/* 7. Detailed About Us Segment */}', `</>
          } />
          
          <Route path="/about" element={
            <>
              {/* 7. Detailed About Us Segment */}`);

// Close About route and OPEN PRODUCTS ROUTE! Actually, Products needs to be back over to "/" ???
// The user said: "make it that only product are in the land page only why the other brake to other pages"
// The layout right now is:
// 1-4 Header
// 5. Hero
// 6. Regional Banner
// 7. About Us
// 8. Products
// 9. Why Partner
// 10. Gallery
// 11. Testimonials
// 12. Contact
// 13. Footer
// To make Hero, Banner, and Products be on the land page (`/`), we would have to reorder the components, OR we just do `<Route>` tags wrapping each component, and for `/` we render Hero + Banner + Products.

const mainReplacement = `
<Routes>
  <Route path="/" element={
    <>
      <section id="home-hero-wrap">
        {/* We keep Hero & Regional Banner in a reusable component or just duplicate it if we want. But the easiest is just let React Router handle them individually? Wait, can we just do: */}
        {/* We can just reorganize the source code sections! */}
      </section>
    </>
  } />
</Routes>
`;

console.log("We need to reorganize the JSX source.");
