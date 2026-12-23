# FitZone Gym & Fitness

A responsive fitness website with local photography and fonts, program details, membership enquiries, a testimonial carousel and an enquiry server.

## Run locally

Install Node.js 18 or later, then run `npm start` in this folder. Open http://localhost:3000. Set the PORT environment variable to use another port.

## Customize

Edit `config.js` for business details, map location, social profiles, sample statistics, programs, testimonials and membership prices. Replace the temporary wordmark with the original logo by placing the image in `assets/` and setting `logoUrl` to its relative path. The original logo was not included with the brief.

Page copy and structure are in `index.html`. Styling is in `styles.css`. Interactive behavior is in `app.js`.

## Enquiries

The enquiry form opens WhatsApp with the visitor's details and message prefilled for the phone number in `config.js`. The visitor must tap Send in WhatsApp. The website does not automatically send or store these enquiries.

## Deployment notes

Use a Node.js host with persistent storage for enquiry submissions. Set up HTTPS and appropriate operational controls with your hosting provider. Verify all sample claims, prices, contact details, photos and testimonials before publishing. Google Maps requires an internet connection and uses the configured map query. Social icons become links when profile URLs are supplied.

## Assets

Photography is from Unsplash. The bundled images are in `assets/`. Bebas Neue and Poppins are distributed under the SIL Open Font License. License notices are in `fonts/`.
