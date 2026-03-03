# **App Name**: Five Finger Fields

## Core Features:

- Facility Homepage: A clean, sporty homepage with a hero section (night futsal ground background, headline, 'Book Now' CTA), dynamic pricing, preview of today's available slots, gallery, and integrated Google Map.
- Real-time Slot Booking: Interactive calendar view for date selection and a time slot grid (6 AM – 10 PM) indicating available (green) or booked (red) slots. Users can select a date and time, input name and phone, and choose between Futsal or Cricksal.
- Automated Slot Management: After a booking, the selected slot automatically becomes unavailable. A confirmation message appears, and booking details are securely stored in the Firestore database.
- Secure Admin Dashboard: A hidden admin panel requiring Firebase Authentication. Admins can view all bookings, manually block slots, mark payments as received, cancel bookings, and track daily total bookings and revenue.
- Payment & Security: Option to 'Pay at Venue' with a placeholder for future eSewa/Khalti online payment integration. Implement Firestore security rules to prevent double booking and ensure customers can only create bookings, while admins have full management access.
- Mobile Responsiveness & Communication: Fully mobile-responsive design ensuring optimal user experience across devices, combined with a quick chat WhatsApp button for instant support.

## Style Guidelines:

- Background Color: A very dark, desaturated grey-blue for a premium feel (#17191E). Derived from HSL (220, 15%, 10%).
- Primary Color: A modern, vibrant electric blue for main elements and CTAs, providing a striking contrast against the dark background (#69A9FF). Derived from HSL (220, 75%, 65%).
- Accent Color: A bright, energetic green reminiscent of 'green turf accents' to highlight important statuses like 'available' or interactive elements (#56DB91). Derived from HSL (140, 70%, 60%).
- All text uses 'Inter' (sans-serif) for a modern, objective, and highly legible look, suitable for both headlines and body content in a professional booking platform.
- Utilize a consistent set of minimalist, vector-based icons that clearly represent sports-related actions, calendar events, and administrative functions, maintaining a clean UI.
- Implement a clean, spacious, and intuitive layout with clear hierarchical information. Focus on mobile-first responsiveness, ensuring a seamless experience and fast loading times on all screen sizes.
- Subtle and fluid micro-animations for interactive elements such as calendar navigation, slot selection, and booking confirmations to enhance the user experience and convey a premium feel without distractions.