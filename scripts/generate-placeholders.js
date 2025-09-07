const fs = require('fs');
const path = require('path');

// Create placeholder images directory structure
const directories = [
  'public/hero-bg.jpg',
  'public/og-image.jpg',
  'public/venues/indoor-banquet.jpg',
  'public/venues/outdoor-lawn.jpg',
  'public/venues/poolside.jpg',
  'public/venues/destination.jpg',
  'public/venues/banquet-hall.jpg',
  'public/venues/garden-wedding.jpg',
  'public/venues/gazebo.jpg',
  'public/venues/poolside-luxury.jpg',
  'public/venues/reception-hall.jpg',
  'public/venues/tropical-garden.jpg',
  'public/venues/placeholder.jpg',
  'public/features/garden-wedding.jpg',
  'public/features/poolside-wedding.jpg',
  'public/features/open-bar.jpg',
  'public/features/placeholder.jpg',
  'public/testimonials/couple1.jpg',
  'public/testimonials/couple2.jpg',
  'public/testimonials/couple3.jpg',
  'public/testimonials/couple4.jpg',
  'public/testimonials/background.jpg',
  'public/rooms/luxury-suite.jpg',
  'public/rooms/deluxe-room.jpg',
  'public/rooms/family-room.jpg',
  'public/rooms/placeholder.jpg',
  'public/resort/exterior.jpg',
  'public/gallery/living-room.jpg',
  'public/gallery/resort-night.jpg',
  'public/gallery/cozy-lounge.jpg',
  'public/gallery/luxury-bedroom.jpg',
  'public/gallery/wedding-event.jpg',
  'public/gallery/garden-wedding.jpg',
  'public/gallery/poolside-event.jpg',
  'public/gallery/banquet-hall.jpg',
  'public/gallery/outdoor-lawn.jpg',
  'public/gallery/placeholder.jpg',
  'public/blog/destination-wedding-tips.jpg',
  'public/blog/outdoor-wedding-decor.jpg',
  'public/blog/poolside-wedding.jpg',
  'public/blog/wedding-photography.jpg',
  'public/blog/placeholder.jpg',
  'public/blog/pattern.svg'
];

// Create directories and placeholder files
directories.forEach(dir => {
  const fullPath = path.join(__dirname, '..', dir);
  const dirPath = path.dirname(fullPath);
  
  // Create directory if it doesn't exist
  if (!fs.existsSync(dirPath)) {
    fs.mkdirSync(dirPath, { recursive: true });
  }
  
  // Create placeholder file
  if (!fs.existsSync(fullPath)) {
    if (dir.endsWith('.svg')) {
      // Create SVG placeholder
      const svgContent = `<svg width="400" height="300" xmlns="http://www.w3.org/2000/svg">
        <rect width="100%" height="100%" fill="#f3f4f6"/>
        <text x="50%" y="50%" text-anchor="middle" dy=".3em" font-family="Arial, sans-serif" font-size="16" fill="#6b7280">
          Placeholder Image
        </text>
      </svg>`;
      fs.writeFileSync(fullPath, svgContent);
    } else {
      // Create text placeholder for images
      const placeholderContent = `# Placeholder Image: ${path.basename(dir)}
This is a placeholder for the actual image file.
Replace this with the actual image file.`;
      fs.writeFileSync(fullPath, placeholderContent);
    }
  }
});

console.log('Placeholder images created successfully!');
