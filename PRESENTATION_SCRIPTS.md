# B.Tech CSE Project Presentation & Viva Scripts
## IRIS Industries &mdash; Project APEX Global Launch & VIP RSVP System

This document contains tailored **spoken presentation scripts** and **expected viva questions** for each team member during lab evaluations.

---

# 🎙️ Script 1: Prateek Kumar (Team Leader & Frontend Architect)
*Role: Project Introduction, Core Architecture, Stark Industries Branding, and Conclusion.*

---

### Phase 1: Opening & Project Introduction (Spoken by Prateek)
> *"Good morning / afternoon, respected Professor / Examiner.*  
>  
> *I am **Prateek Kumar**, the team leader for our project. Along with my team members **Abhay Nadda** and **Satyam**, we have engineered a high-performance web application titled **'IRIS Industries: Project APEX Global Launch & VIP RSVP System'**.*  
>  
> *The objective of this project was to build a modern, production-grade corporate invitation and credentialing platform using pure, accessible web standards &mdash; semantic **HTML5**, modern **CSS3**, and beginner-friendly Vanilla **JavaScript**, with zero reliance on heavy external frameworks.*  
>  
> *The concept is inspired by Marvel's Stark Industries &mdash; IRIS Industries is an autonomous defense and AI enterprise hosting an exclusive global summit on **05 December 2026** at **03, Bharat Mandapam, New Delhi**.*  
>  
> *As the team leader, I architected the core layout, designed the vector branding, coordinated our Git version control on GitHub, and integrated our modules together."*

---

### Phase 2: Walking Through the Structure (While showing screen)
> *"Let me walk you through the core semantic HTML5 structure:*  
> - *We built a semantic document hierarchy using `<header>`, `<nav>`, `<section>`, `<article>`, and `<footer>` for maximum accessibility and SEO structure.*  
> - *Rather than using generic emojis or heavy image assets, we designed custom **1.8px hairline vector SVGs** for our Stark-style logo, calendar, summit venue pin, and credential shields.*  
> - *We created an interactive **Project Team Modal** in the navbar and footer that directly links to each of our official GitHub contributor profiles.*  
>  
> *Now, I will hand over to **Abhay Nadda**, who spearheaded the UI/UX design system and responsive CSS3 architecture."*

---

### Phase 3: Project Conclusion (Spoken by Prateek after Satyam finishes)
> *"To conclude, our team successfully demonstrated how clean, semantic HTML5, modular CSS3, and event-driven JavaScript can combine to build a responsive, robust corporate system with offline persistence and physical credential printing.*  
>  
> *We have maintained an authentic multi-author Git workflow on GitHub under repository `prateekkumar7007-cloud/iris-product-launch-rsvp`, where all three of our contributions are tracked.*  
>  
> *Thank you, sir. We are now open to any questions."*

---

### 💡 Expected Viva Questions for Prateek:
1. **Q: Why did you choose semantic HTML5 tags over plain `<div>` tags?**  
   *Answer:* Semantic tags like `<header>`, `<nav>`, `<section>`, and `<footer>` give structural meaning to the browser and assistive technologies (screen readers), improve SEO ranking, and make the codebase modular and readable.
2. **Q: What is the purpose of SVG vector icons instead of raster images (PNG/JPG)?**  
   *Answer:* SVGs are XML-based vector graphics. They scale infinitely without losing resolution, have negligible file sizes, load instantaneously, and can be styled dynamically via CSS strokes and fills.
3. **Q: How did you manage team collaboration and version control?**  
   *Answer:* We initialized a Git repository, planned module ownership across team members, and tracked our commits on GitHub with individual author attribution for clean collaborative delivery.

---

<br>

# 🎙️ Script 2: Abhay Nadda (UI/UX & Design Systems Engineer)
*Role: Forest Green & Sand Beige Palette, CSS Variables, Responsive Layouts, and Print Engine.*

---

### Phase 1: Presentation & Design Philosophy (Spoken by Abhay)
> *"Thank you, Prateek. Respected Examiner, my name is **Abhay Nadda**, and I was responsible for the UI/UX engineering, CSS3 architecture, and responsive design system of this platform.*  
>  
> *Our goal was to steer away from generic, over-used blue templates and craft an executive corporate identity. We developed an original luxury palette featuring:*  
> - *Deep **Forest Green** (`#0a140f`, `#0f1e17`) for authoritative background depth,*  
> - *Warm **Sand Beige** (`#f4ede2`, `#e5dac9`) for crisp, comfortable typography, and*  
> - *Muted **Champagne Gold** (`#d4af37`) for VIP badges, borders, and interactive accents.*  
>  
> *All colors, typography rules, and spacing scales are managed through centralized **CSS custom properties (Variables)** in `:root`, ensuring high modularity and maintenance."*

---

### Phase 2: Layouts & Print Engine Demonstration (While showing screen)
> *"To ensure optimal performance across devices:*  
> 1. *We utilized **CSS Flexbox** for one-dimensional components like our navbar, meta bar, countdown timer, and button clusters.*  
> 2. *We utilized **CSS Grid** for two-dimensional content structures, including our 3-column Innovation cards, VIP Perks grid, and the responsive two-column RSVP briefing layout.*  
> 3. *We normalized all typography using **Plus Jakarta Sans** with `-0.02em` tracking, eliminating awkward letter stretching for a balanced, premium look.*  
> 4. *Most importantly, I engineered a dedicated **`@media print` stylesheet**. When the user clicks 'Print Credential', our CSS hides all webpage clutter &mdash; the navbar, hero banner, schedule, and footer &mdash; and renders **only** the high-contrast physical VIP delegate badge with its QR code for paper printing.*  
>  
> *Now, I hand over to **Satyam**, who engineered our JavaScript client-side logic and state management."*

---

### 💡 Expected Viva Questions for Abhay:
1. **Q: When should you use CSS Flexbox versus CSS Grid?**  
   *Answer:* Flexbox is designed for one-dimensional flow (either along a row or column &mdash; e.g., navbars, button groups). Grid is designed for two-dimensional layouts where alignment is needed across rows and columns simultaneously (e.g., card grids, form layouts).
2. **Q: How does the print media query work?**  
   *Answer:* We use `@media print { ... }`. We set `body * { visibility: hidden; }` and target `#printableTicket, #printableTicket * { visibility: visible; }`, allowing the browser print dialog to isolate and print only the ticket badge.
3. **Q: Why use CSS Variables (`var(--name)`)?**  
   *Answer:* CSS variables prevent hardcoded values, promote DRY (Don't Repeat Yourself) design principles, and allow instant site-wide theme updates by changing a single variable in `:root`.

---

<br>

# 🎙️ Script 3: Satyam (Systems Logic & State Engineer)
*Role: Live Countdown Timer, VIP Code Verification, Dynamic DOM Badge Generator, and LocalStorage.*

---

### Phase 1: Presentation & Logic Overview (Spoken by Satyam)
> *"Thank you, Abhay. Respected Examiner, I am **Satyam**, and I developed the client-side JavaScript architecture for our platform.*  
>  
> *My primary focus was building smooth, responsive user interactivity without relying on heavy external libraries like jQuery or React &mdash; keeping our code clean, native, and fast."*

---

### Phase 2: Live Feature Walkthrough (Demonstrating on screen)
> *"Here are the core functional engines I developed:*  
>  
> 1. ***The Summit Countdown Engine:**  
>    Using JavaScript's `Date` object and `setInterval()`, I created a live timer synchronized to **05 December 2026 at 09:30 AM IST**. Every second, it calculates remaining days, hours, minutes, and seconds using modulo and integer arithmetic, dynamically updating the DOM.*  
>  
> 2. ***VIP Clearance Authentication:**  
>    In the RSVP section, when an executive enters the secret passcode **`IRISVIP2026`**, the system authenticates the code, visually confirms Clearance A1, and upgrades their pass to the **VIP Front Pavilion** with exclusive founder lounge privileges. Without the code, standard Delegate passes are issued.*  
>  
> 3. ***Dynamic Digital Pass & Token Generator:**  
>    Upon form submission, I intercepted the default reload with `event.preventDefault()`, validated input integrity (such as email regex format), and generated a unique Pass ID like `IRIS-VIP-4821` and a random cryptographic hex security token. The digital credential and vector QR matrix are rendered instantly in the DOM.*  
>  
> 4. ***Offline Data Persistence with LocalStorage:**  
>    To ensure delegate records are not lost on refresh, all submissions are serialized into JSON and saved to browser `localStorage`. I built the **Accredited Attendee Roster modal**, where administrators can view all registered delegates, check clearance tiers, or delete records in real time.*  
>  
> *I now hand back to Prateek for our closing remarks."*

---

### 💡 Expected Viva Questions for Satyam:
1. **Q: Why do you need `event.preventDefault()` on form submit?**  
   *Answer:* By default, standard HTML forms send an HTTP request and reload the page. `event.preventDefault()` stops this reload so our JavaScript can validate inputs, save data locally, and dynamically update the DOM on the same screen.
2. **Q: How does `localStorage` work in your project?**  
   *Answer:* `localStorage` provides persistent key-value client-side storage up to 5MB. We convert our attendee array of objects into a JSON string using `JSON.stringify()` to store it, and parse it back into a JavaScript array using `JSON.parse()`.
3. **Q: How is the countdown math calculated?**  
   *Answer:* We compute `timeDifference = targetDate.getTime() - now.getTime()` in milliseconds. Days are `Math.floor(timeDifference / (1000 * 60 * 60 * 24))`, and hours/minutes/seconds are derived using the remainder operator (`%`) and time division.

---

### 🎯 Pro-Tips for Full Marks:
- **Prateek:** Speak with confidence as the lead. Keep your laptop ready with the website already open in Chrome and GitHub open in another tab.
- **Abhay:** Click on the form, show the responsive inspect element (press `F12` and toggle mobile view), then click *"Print Credential"* to show the clean print preview!
- **Satyam:** Type `IRISVIP2026` into the VIP code field, fill in a demo name, submit the form, and then open the **"Guest Directory"** modal to show the attendee saved in the table!
