from fpdf import FPDF

# Create PDF instance
pdf = FPDF()
pdf.add_page()

# Set font
pdf.set_font("Arial", size=12)

# Title
pdf.set_font("Arial", 'B', 16)
pdf.cell(0, 10, "Auxonium Portfolio", ln=True, align='C')
pdf.ln(10)

# Content
content = [
    "Project Overview",
    "Auxonium is a B2B services provider in the UAE offering comprehensive solutions across four key service areas:",
    "- IT Services (Cloud, Cybersecurity, Infrastructure)",
    "- Air Conditioning Services (Installation & Maintenance)",
    "- Electrical Services (Commercial & Residential)",
    "- Fitout Services (Office Interiors & Construction)",
    "",
    "Key Features Implemented",
    "1. Responsive Web Design",
    "- Mobile-first approach with optimized layouts for all devices",
    "- Performance improvements with image optimization and lazy loading",
    "- Cross-browser compatibility testing",
    "",
    "2. Service Showcase",
    "- Dedicated pages for each service category with detailed offerings",
    "- Interactive elements showing service features and benefits",
    "- Before/after project galleries",
    "",
    "3. Lead Generation Tools",
    "- WhatsApp integration with pre-filled messages",
    "- Chatbot system for instant customer engagement",
    "- Contact forms with FormSubmit integration",
    "",
    "4. Technical Implementation",
    "- Vanilla HTML/CSS/JavaScript (no frameworks)",
    "- Custom CSS with modern features (CSS Grid, Flexbox, clamp())",
    "- Optimized for performance and SEO",
    "",
    "Services Portfolio",
    "",
    "IT Services",
    "- Cloud Solutions (AWS, Azure, Microsoft 365)",
    "- Cybersecurity and SOC Monitoring",
    "- Infrastructure Setup and Virtualization",
    "- Workflow Automation with n8n",
    "- Support Models (AMC and Remote Support)",
    "",
    "AC Services",
    "- Installation of Split Units, VRV/VRF Systems",
    "- Maintenance and Repair Services",
    "- Energy Audits and Efficiency Consulting",
    "",
    "Electrical Services",
    "- Commercial and Residential Wiring",
    "- Panel Upgrades and Maintenance",
    "- Lighting Design and Installation",
    "- Smart Home Automation",
    "",
    "Fitout Services",
    "- Office Interior Design and Construction",
    "- Gypsum Works and False Ceilings",
    "- Glass Partitions and Aluminum Works",
    "- MEP Coordination",
    "",
    "Technical Highlights",
    "",
    "Frontend Technologies",
    "- HTML5 Semantic Markup",
    "- CSS3 with modern layout techniques",
    "- Vanilla JavaScript for interactivity",
    "- Responsive design using CSS Grid and Flexbox",
    "",
    "Performance Optimizations",
    "- Image optimization with srcset attributes",
    "- Lazy loading for improved initial load times",
    "- Critical CSS inlining",
    "- Mobile-specific fixes and enhancements",
    "",
    "User Experience Features",
    "- Interactive chatbot for lead qualification",
    "- Service comparison tools",
    "- Detailed service descriptions with expandable sections",
    "- Clear call-to-action buttons throughout",
    "",
    "Results Achieved",
    "",
    "Business Impact",
    "- Improved lead generation through multiple channels",
    "- Enhanced mobile user experience reducing bounce rates",
    "- Professional presentation of services increasing conversion rates",
    "- Streamlined customer communication via WhatsApp and chatbot",
    "",
    "Technical Metrics",
    "- Mobile responsiveness across all device sizes",
    "- Improved page load speeds",
    "- Cross-browser compatibility",
    "- Accessible design following best practices",
    "",
    "Project Files",
    "The project consists of multiple HTML pages, CSS files, and JavaScript enhancements:",
    "- Main Pages: index.html, it-services.html, ac-services.html, electrical-services.html, fitout-services.html",
    "- CSS Framework: styles-improved.css, mobile-fixes.css, attractive-enhancements.css",
    "- JavaScript Components: advanced-features.js, booking-system.js, language-support.js",
    "- Special Features: portfolio-gallery.html, video-testimonials.html",
    "",
    "Portfolio created for Auxonium General Contracting LLC - S.P.C",
    "All services delivered across UAE including Dubai, Abu Dhabi, Sharjah, and Ajman"
]

# Add content to PDF
pdf.set_font("Arial", size=12)
for line in content:
    pdf.cell(0, 8, line, ln=True)

# Output PDF
pdf.output("Auxonium-Portfolio.pdf")
print("Portfolio PDF created successfully!")