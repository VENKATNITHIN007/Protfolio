# Venkat Nithin
**Full Stack Developer**  
India | 7090245208 | [venkatnithinprof@gmail.com](mailto:venkatnithinprof@gmail.com) | [venkatnithin.space](https://venkatnithin.space) | [linkedin.com/in/venkat-nithin-085b4b200](https://linkedin.com/in/venkat-nithin-085b4b200) | [github.com/VENKATNITHIN007](https://github.com/VENKATNITHIN007)

---

## SUMMARY
Full-Stack Developer building web applications with TypeScript, React 19, Next.js 15, Node.js, and PostgreSQL/MongoDB. Built and shipped dueclock.vercel.app (a compliance tracking SaaS for CA firms) and aomi.space (a photographer portfolio and talent discovery platform).

---

## SKILLS
* **Languages**: TypeScript, JavaScript, HTML, CSS
* **Frontend**: React 19, Next.js 15, Tailwind CSS, shadcn/ui
* **Backend**: Node.js, Express.js, REST APIs
* **Databases**: PostgreSQL, MongoDB, Prisma
* **DevOps & Testing**: Docker, Playwright E2E, Git, Linux
* **Tools & Libraries**: Zod, TanStack Query, Zustand, Cloudinary, Resend

---

## PROJECTS

### **DueClock – SaaS Compliance Tracker** | Oct 2025 – Jan 2026
*Technologies: Next.js (App Router), TypeScript, MongoDB, NextAuth, TanStack Query, Zod* | [Live](https://dueclock.vercel.app) | [GitHub](https://github.com/VENKATNITHIN007/cahelp) | [Blog](/projects/dueclock)
* Developed and deployed a multi-tenant compliance dashboard for CA firms to track recurring client filing deadlines (GST, Income Tax, ROC) and prevent missed dates across multiple clients.
* Designed MongoDB schema with firm-level data isolation, scoping all queries and mutations by firmId so staff can only access clients and tax deadlines belonging to their firm.
* Implemented strict Zod schema validation at the API boundary, blocking malformed inputs and validating bulk CSV client onboarding before executing database writes.
* Built a real-time audit activity feed tracking filing status updates, deadlines, and staff actions, enabling partners to monitor firm-wide compliance without manual check-ins.

### **AOMI Editorial – Photographer Portfolio Platform** | Feb 2026 – May 2026
*Technologies: React 19, Next.js 15, TypeScript, Node.js, Express.js, MongoDB, Cloudinary, Playwright* | [Live](https://aomi.space) | [GitHub](https://github.com/venkatnithin007/Photophile) | [Blog](/projects/aomi-editorial)
* Built and deployed a full-stack portfolio platform where photographers create customizable photo galleries to share with existing clients, while enabling new clients to discover photographers by specialty and location.
* Structured the frontend with Feature-Sliced Design (FSD) and headless component composition to ensure high code readability, maintainability, and modular UI reusability as the codebase grows.
* Optimized media pipeline with Cloudinary WebP/AVIF transformations to achieve 95+ Mobile Lighthouse performance, with automated cleanup to delete orphaned cloud storage files when photos are replaced.
* Engineered a secure authentication system using raw JWT token rotation, automatic refresh token cycles with bcrypt hashing in MongoDB, HttpOnly cookie delivery, and CSRF protection middleware.
* Built a talent discovery feed with multi-criteria filtering using URL search parameters as the single source of truth for shareable links, paired with TanStack Query caching and React Suspense fallback UIs for smooth page loads.

---

## EDUCATION
**Govt. Sri Krishnarajendra Silver Jubilee Technological Institute, Bengaluru**  
*Bachelor of Engineering in Computer Science* | **GPA: 8.0/10** | *2021 – 2025*

---

## TECHNICAL WRITING | [Blog](/blog)
Publish engineering articles covering web development, authentication, database design, performance optimization, and lessons learned while building production applications.
