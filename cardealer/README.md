# CarRent - Premium Car Rental Website

A modern, responsive car rental website built with HTML, CSS, and JavaScript. Features include a booking form, contact form, form validation, and a beautiful user interface.

## 🚗 Features

### Core Features
- **Responsive Design**: Works perfectly on desktop, tablet, and mobile devices
- **Modern UI/UX**: Clean, professional design with smooth animations
- **Car Fleet Display**: Showcase different car types with pricing and features
- **Booking Form**: Complete car rental booking system with validation
- **Contact Form**: Customer inquiry form with validation
- **Form Validation**: Real-time validation with error messages
- **Mobile Navigation**: Hamburger menu for mobile devices
- **Smooth Scrolling**: Enhanced navigation experience

### Form Validation Features
- **Required Field Validation**: Ensures all required fields are filled
- **Email Validation**: Validates proper email format
- **Phone Number Validation**: Ensures valid phone number format
- **Name Validation**: Only allows letters and spaces in name fields
- **Date Validation**: Prevents past dates and ensures return date is after pickup
- **Real-time Validation**: Validates fields as users type
- **Error Display**: Clear error messages below each field
- **Success Messages**: Confirmation messages after successful submission

### Interactive Features
- **Hover Effects**: Car cards and buttons have smooth hover animations
- **Loading States**: Submit buttons show loading animation during form submission
- **Scroll Animations**: Elements fade in as they come into view
- **Dynamic Date Logic**: Return date automatically adjusts based on pickup date
- **Price Calculation**: Automatically calculates total price based on car type and duration

## 📁 Project Structure

```
contactform/
├── index.html          # Main HTML file
├── styles.css          # CSS styles and responsive design
├── script.js           # JavaScript functionality and validation
└── README.md           # Project documentation
```

## 🎨 Design Features

### Color Scheme
- **Primary Blue**: #2563eb (Buttons, links, highlights)
- **Dark Blue**: #1e293b (Footer, headings)
- **Light Gray**: #f8fafc (Background sections)
- **Text Colors**: Various shades of gray for readability

### Typography
- **Font Family**: Poppins (Google Fonts)
- **Weights**: 300, 400, 500, 600, 700
- **Responsive**: Font sizes adjust for different screen sizes

### Layout
- **Grid System**: CSS Grid for responsive layouts
- **Flexbox**: Used for navigation and form layouts
- **Container**: Max-width 1200px with centered content
- **Spacing**: Consistent padding and margins throughout

## 🚀 Getting Started

### Prerequisites
- A modern web browser (Chrome, Firefox, Safari, Edge)
- No additional software required

### Installation
1. Download or clone the project files
2. Open `index.html` in your web browser
3. The website is ready to use!

### Local Development
If you want to modify the website:
1. Use a local server (recommended for development)
2. Make changes to the HTML, CSS, or JavaScript files
3. Refresh your browser to see changes

## 📱 Responsive Breakpoints

- **Desktop**: 1200px and above
- **Tablet**: 768px - 1199px
- **Mobile**: Below 768px
- **Small Mobile**: Below 480px

## 🔧 Customization

### Adding New Cars
To add new car types to the fleet:

1. **HTML**: Add a new car card in the cars section
2. **CSS**: Styles will automatically apply
3. **JavaScript**: Add the car type and price to the `prices` object in the `calculateTotal` function

### Modifying Form Fields
To add or modify form fields:

1. **HTML**: Add the field with proper `name` and `id` attributes
2. **CSS**: Form styles will automatically apply
3. **JavaScript**: Add validation logic in the `validateField` method

### Changing Colors
To modify the color scheme:

1. **Primary Blue**: Replace `#2563eb` throughout the CSS
2. **Dark Blue**: Replace `#1e293b` for footer and headings
3. **Background**: Replace `#f8fafc` for light sections

## 📋 Form Fields

### Booking Form
- First Name (required)
- Last Name (required)
- Email (required, validated)
- Phone (required, validated)
- Car Type (required, dropdown)
- Pickup Date (required, future date)
- Return Date (required, after pickup)
- Pickup Location (required)
- Special Requests (optional)

### Contact Form
- Full Name (required)
- Email (required, validated)
- Subject (required)
- Message (required)

## 🎯 Browser Support

- **Chrome**: 60+
- **Firefox**: 55+
- **Safari**: 12+
- **Edge**: 79+

## 📞 Contact Information

The website includes sample contact information:
- **Phone**: +1 (555) 123-4567
- **Email**: info@carrent.com
- **Address**: 123 Car Street, Auto City, AC 12345
- **Hours**: Mon-Fri: 8AM-8PM, Sat-Sun: 9AM-6PM

## 🔒 Form Security

- **Client-side Validation**: Prevents invalid data submission
- **Input Sanitization**: Removes potentially harmful characters
- **Rate Limiting**: Simulated in the submission process
- **Error Handling**: Graceful error handling and user feedback

## 🎨 Animation Features

- **Fade-in Effects**: Elements animate in as they come into view
- **Hover Transitions**: Smooth hover effects on interactive elements
- **Loading Animations**: Spinning loader during form submission
- **Smooth Scrolling**: Enhanced navigation experience
- **Transform Effects**: Subtle animations on form fields and cards

## 📊 Performance Features

- **Optimized Images**: Using Unsplash CDN for fast loading
- **Minimal Dependencies**: Only external fonts and icons
- **Efficient CSS**: Optimized selectors and properties
- **Lazy Loading**: Images load as needed
- **Smooth Animations**: Hardware-accelerated CSS transitions

## 🤝 Contributing

To contribute to this project:

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

## 🙏 Acknowledgments

- **Fonts**: Google Fonts (Poppins)
- **Icons**: Font Awesome
- **Images**: Unsplash
- **Design Inspiration**: Modern web design principles

---

**Note**: This is a frontend-only implementation. For a production environment, you would need to:
- Add a backend server for form processing
- Implement a database for storing bookings and contacts
- Add email functionality for notifications
- Implement proper security measures
- Add payment processing integration 