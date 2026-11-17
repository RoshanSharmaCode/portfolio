# Portfolio outcomes

## 1. Identity, navigation, hero and about - complete
- Present Roshan Sharma honestly as a recent Information Science & Engineering graduate and Backend-Focused Full Stack Developer, not as a senior or experienced professional.
- Show his location as Bengaluru, Karnataka, India.
- Provide responsive top navigation with exactly Home, About, Skills, Projects and Contacts, plus the visible Download Resume action. Do not show Experience as a separate top-navigation item because Experience and Education are integrated within About. Include a simple, accessible mobile menu and a sticky header that does not consume excessive screen space. Keep the active navigation highlight aligned with the corresponding main section while scrolling.
- The hero shows “Roshan Sharma”, “Backend-Focused Full Stack Developer”, “Building web applications, with a focus on backend engineering.” and “I'm a developer interested in building reliable backend systems, designing REST APIs, working with databases, and developing complete web applications.”
- Include View Projects, Download Resume and Contact Me actions, plus GitHub and LinkedIn links using recognizable icons.
- Include the supplied About information: recent Information Science & Engineering graduate from KNS Institute of Technology, Bengaluru; interest in API design, databases, authentication/authorization and reliable application behavior; projects in recruitment workflows, restaurant reservations, financial management and authentication using MERN; frontend experience with React and understanding of frontend/backend connections. Keep it readable and avoid a long wall of text.
- Keep five main content sections: Home, About, Skills, Projects and Contact. Integrate Experience and Education within About, with no separate Experience top-navigation anchor.

## 2. Skills - complete
- Organize text labels into Languages (JavaScript, TypeScript, SQL, HTML, CSS); Backend (Node.js, Express.js, REST API Development, JWT Authentication, Authorization, Bcrypt); Databases (MongoDB, Mongoose, PostgreSQL); Frontend (React.js, React Router, Context API, Tailwind CSS, Bootstrap); Testing (Vitest, Supertest, MongoMemoryServer, API Testing); and Tools & Services (Git, GitHub, Postman, Vite, Cloudinary, Clerk, Sentry, Vercel).
- If PostgreSQL is represented as a learning skill, label it as learning rather than implying project experience. Only include technologies Roshan genuinely knows or has worked with.
- Do not use proficiency percentages, arbitrary skill ratings or progress bars.

## 3. Projects - complete
- Show projects as clean, vertically stacked cards or sections with consistent spacing; do not use a horizontal carousel or horizontally scrolling project cards. Put Expense Tracker first because it demonstrates backend APIs, authentication, authorization and automated testing.
- Each project shows its name, concise meaningful description, main features, technologies, verified GitHub repository link, verified live demo link when available, and a genuine project screenshot only when an appropriate actual screenshot is available. Do not invent GitHub URLs, demos or screenshots; omit unverifiable links or clearly mark missing information.
- Show these projects in order:
  1. Expense Tracker | Finance Management Application. Tech: React.js, Node.js, Express.js, MongoDB, Mongoose, JWT, Vitest, Supertest. Describe a full-stack financial management application for income/expense tracking and summaries. Features: income and expense transaction management; JWT authentication and protected routes; user-specific transaction authorization; dashboard and monthly summaries; Excel report exports; automated API testing using Vitest, Supertest and MongoMemoryServer.
  2. Job Portal | Full-Stack Recruitment Platform. Tech: React.js, Node.js, Express.js, MongoDB, Clerk, Cloudinary. Describe a recruitment platform connecting job seekers and recruiters through job discovery and recruitment workflows. Features: seeker and recruiter workflows; job and company management; authentication and protected routes; resume uploads and application management; Cloudinary integration.
  3. QuickDine | Multi-Restaurant Booking Platform. Tech: React.js, TypeScript, Node.js, Express.js, MongoDB, Tailwind CSS. Describe a multi-restaurant booking platform with role-based dashboards and reservation management. Features: customer, restaurant owner and admin workflows; role-based dashboards; JWT authentication and protected routes; restaurant and reservation management; Cloudinary integration.
  4. MERN Authentication System. Tech: React.js, Node.js, Express.js, MongoDB, Nodemailer. Describe an authentication system with account verification and password recovery. Features: user registration/login; JWT authentication using HTTP-only cookies; email verification; OTP-based password reset; protected routes.
- Include genuine public-demo screenshots for Expense Tracker and MERN Auth in `public/project-shots/`; use the screenshots supplied by Roshan for the Job Portal and QuickDine “Live demo capture” image slots, unchanged. Back the images with Webdev project storage and portable local fallbacks. Do not independently restate numerical or logo claims from the screenshots in portfolio text.

## 4. Experience and education - complete
- Show Software Developer Intern - MindMatrix.io, Bengaluru, Karnataka, India; project Namma-Shaale, a React-based school asset management application.
- Responsibilities: implemented asset registration, health checks, issue tracking and sharing workflows; built reusable React components and CRUD functionality; worked with client-side routing and application state management; identified and resolved UI/state-management bugs through systematic testing.
- Keep experience honest and do not describe this internship as backend development experience.
- Show Bachelor of Engineering (B.E.), Information Science & Engineering, KNS Institute of Technology, Bengaluru, 2022–2026.

## 5. Contact and footer - complete
- Contact copy: “Have an opportunity or project in mind? Feel free to get in touch.” Include email roshansharma9379@gmail.com, LinkedIn https://www.linkedin.com/in/roshansharma9379/, GitHub https://github.com/RoshanSharmaCode and location Bengaluru, Karnataka, India. Add a clear email button. Do not create a fake contact form that does not send messages.
- Keep the footer minimal and include Roshan Sharma, Backend-Focused Full Stack Developer, GitHub, LinkedIn, email and the dynamically generated current year.

## 6. Resume and real media - complete
- Make Download Resume prominent in the navbar and hero. Use the actual resume PDF in public assets and a proper download link with a professional filename such as `Roshan_Sharma_Resume.pdf`. The download must work on desktop and mobile.
- Roshan supplied the actual one-page PDF. Store that exact file as `public/Roshan_Sharma_Resume.pdf`, do not edit or replace its contents, and enable the direct download only when the file is served as a PDF.
- Use real screenshots of the projects if available. Do not invent screenshots or use decorative illustrations as substitutes. Screenshots are included where they do not endorse unverified numbers or logos.

## 7. Design, accessibility and responsive behavior - complete
- Build a simple, clean, professional, modern developer portfolio with a dark charcoal/blue-black base, readable light text, layered dark surfaces, accessible blue accents, clean typography, consistent spacing and content as the main focus. Keep dark mode as the default across the entire site. Avoid generic AI-generated styling, excessive gradients, glassmorphism, glowing borders, floating blobs, unnecessary animations and oversized headings.
- Do not add fake statistics, testimonials, client logos or invented achievements. Do not add decorative terminal windows or code snippets just to look technical.
- Make the site responsive for desktop, tablet and mobile; provide semantic, accessible HTML; keyboard-friendly navigation; clear focus states; sufficient contrast; smooth section scrolling; subtle usability-focused transitions; and respect reduced-motion preferences.

## 8. Implementation and delivery - build and route checks passed
- Use React.js, TypeScript, Vite and Tailwind CSS, reusable components and a clean folder structure. Use React Router only if routing is genuinely needed. Keep dependencies minimal; no backend is needed.
- Use working GitHub, LinkedIn, email and verified project links; a simple initials/personal-mark favicon; SEO-friendly title and meta description; Open Graph metadata; optimized/lazy-loaded real images if used; and a fast-loading implementation.
- Make the project build successfully, remove unused dependencies/unnecessary code, and make it ready for Vercel. Include clear local run and deployment instructions. Check the responsive layout, navigation and buttons; ensure no build errors or obvious broken links.
- Prioritize simplicity, readability, authenticity and usability over visual complexity. Recruiters should understand Roshan’s identity, work and technologies within a few seconds.
