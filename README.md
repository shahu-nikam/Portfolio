# Shahu Nikam — Editorial Portfolio

Personal portfolio website for **Shahu Nikam** (**Data Analytics & Python / AI Developer**), built with a clean editorial layout in warm paper (`#F3EFEA`), charcoal ink (`#161514`), and terracotta (`#C46542`) accents.

## Features

- **Editorial Hero & Masthead**: Full-width `PORTFOLIO` display header with vertical discipline rails, transparent portrait cutout (`hero_portrait.png`), rotating `OPEN FOR NEW PROJECTS` badge, handwritten signature, and quick social links.
- **Quick-Access Resume (View + Download)**: Clicking **Download CV / Download Resume / Full Resume PDF** opens `assests/CV/shahu_nikam_resume.pdf` in a new browser tab for instant viewing while simultaneously downloading `Shahu_Nikam_Resume.pdf`.
- **Selected Projects (`2 + 3` Grid + Case Study Modals)**:
  1. **ANI-zOO AI** — Smart Animal Image Classifier (`Flask`, `TensorFlow / Keras MobileNetV2`, `SQLite`)
  2. **DeltaDetect** — AI Content & Plagiarism Detection (`Python`, `NLP`, `SQLite` · IJIRT Vol. 13, Issue 5, Oct 2026, Paper ID: `209569`)
  3. **DEPLIB** — Automated Application Deployment Platform (`Flask`, `SQLite`, `scikit-learn`)
  4. **Space Shooter** — 2D Arcade Game (`Python`, `Pygame`)
  5. **Sales Analytics BI** — Executive Sales KPI Dashboard (`Power BI`, `Python`, `SQL` · R3 Systems Internship)
- **Skills, Coursework & Education**: Animated skill bars, capability pillars, core CS coursework, Python/Java certifications, and academic track (Diploma in IT at Rajarshi Shahu Maharaj Polytechnic, Nashik — FY `80.00%`, SY `92.67%`; SSC `90.00%`).
- **Experience & Milestones**: R3 Systems India Pvt. Ltd. (*Data Analytics Intern*, May 2026 – July 2026), IJIRT Research Co-Author, Smart India Hackathon 2025 Finalist (*Team MediSight*), National Entrepreneurship Challenge 2025 Finalist (*E-Cell, IIT Bombay*, Rank 57 / 4,000+ teams), and campus leadership roles.
- **Contact & Scannable GitHub QR**: Async Web3Forms contact form (`#contactForm`) paired with a scannable GitHub QR code (`qr-github.png`) and direct contact links.
- **Responsive Design**: Adapts across wide desktop, tablet, and mobile viewports with a dropdown navigation drawer (`<= 960px`) and scroll-progress indicator.

## Tech Stack

- **Core**: HTML5, CSS3 (Grid, Flexbox, CSS Custom Properties), Vanilla JavaScript (`ES6+`)
- **Typography & Icons**: Google Fonts (`Anton`, `Cormorant Garamond`, `Plus Jakarta Sans`, `Sacramento`) & Font Awesome `6.5.1`
- **Forms**: [Web3Forms](https://web3forms.com/) async `fetch` integration

## Project Structure

```text
PORTFOLIO/
├── index.html                        # Main single-page editorial portfolio
├── style.css                         # Warm paper editorial theme & responsive breakpoints
├── script.js                         # Scroll bar, mobile drawer, CV quick-access, modals & form
├── README.md                         # Project documentation
└── assests/
    ├── CV/
    │   └── shahu_nikam_resume.pdf    # Single-page downloadable resume PDF
    ├── images/
    │   ├── hero_portrait.png         # Hero portrait cutout
    │   └── qr-github.png             # Scannable GitHub QR code
    └── projects/
        ├── ani_zoo_ai.png            # ANI-zOO AI interface preview
        ├── deltadetect.png           # DeltaDetect workspace preview
        ├── deplib.png                # DEPLIB deployment console preview
        ├── po.png                    # Space Shooter game menu screenshot
        └── sales_kpi_bi.png          # Power BI Sales KPI dashboard preview
```

## Running Locally

Serve the folder with any static HTTP server (for example, Python):

```bash
python -m http.server 8000
```

Then open [http://localhost:8000](http://localhost:8000) in your browser.

## Contact & Profiles

- **Email**: [shahunikam2008@gmail.com](mailto:shahunikam2008@gmail.com)
- **Phone / WhatsApp**: `+91 9834390783`
- **GitHub**: [github.com/shahu-nikam](https://github.com/shahu-nikam)
- **LinkedIn**: [linkedin.com/in/shahu-nikam](https://www.linkedin.com/in/shahu-nikam)
- **HackerRank**: `@shahunikam2008`
