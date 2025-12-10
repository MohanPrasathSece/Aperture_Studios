# Public Assets

This folder contains static assets for the photographer portfolio website.

## Images

- `hero_background.png` - Hero section background image
- `gallery_photo1.png` - Gallery image 1 (Portrait)
- `gallery_photo2.png` - Gallery image 2 (Landscape)  
- `gallery_photo3.png` - Gallery image 3 (Fashion)

## Usage

These images are used with the YaImage component throughout the site. The field IDs correspond to the image names:

- `hero.image` -> hero_background.png
- `gallery.image1` -> gallery_photo1.png
- `gallery.image2` -> gallery_photo2.png
- `gallery.image3` -> gallery_photo3.png

## Adding More Images

To add more gallery images, simply place them in this folder and update the gallery items array in `src/pages/gallery.tsx` with the corresponding field IDs.
