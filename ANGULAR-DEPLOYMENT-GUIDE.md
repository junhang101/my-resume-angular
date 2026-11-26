
# Angular Personal Resume Website – Development and Deployment Guide

## 1. Project Information

- **Project Name:** My Resume Angular
- **Student Name:** Yap Jun Hang
- **Matric Number:** 305763
- **GitHub Repository:** https://github.com/junhang101/my-resume-angular
- **Live Website:** https://junhang101.github.io/my-resume-angular/

## 2. Project Objective

Convert the existing static HTML resume website into a Single-Page Application (SPA) using Angular. The application uses Angular components and routing to organize the website into different pages and is deployed using GitHub Pages.

## 3. Technologies and Tools Used

- **Angular:** Frontend application framework.
- **TypeScript:** Programming language used for Angular components.
- **HTML:** Website structure and content.
- **CSS:** Website styling and layout.
- **Node.js and npm:** JavaScript runtime and package management.
- **Angular CLI:** Angular project creation, development and production build.
- **Git and GitHub:** Source-code version control and repository hosting.
- **angular-cli-ghpages:** Deployment tool for publishing the Angular application to GitHub Pages.
- **IntelliJ IDEA:** Integrated Development Environment (IDE).

---

# PART A: Create a New Angular Project

### 1. Install Angular CLI

Install Angular CLI globally using npm:

```powershell
npm install -g @angular/cli
```

### 2. Create a New Angular Project

Create the project with Angular routing and CSS:

```powershell
ng new my-resume-angular --routing --style=css
```

### 3. Navigate to the Project Folder

```powershell
cd my-resume-angular
```

### 4. Run the Angular Application

```powershell
ng serve --open
```

The application can be accessed locally at:

`http://localhost:4200/`

---

# PART B: Convert Existing HTML Pages into Angular Components

The original static resume website was converted into Angular components to make the application easier to organize and maintain.

### 1. Generate Angular Components

The following commands were used to generate the website pages:

```powershell
ng g c pages/home
ng g c pages/about
ng g c pages/skills
ng g c pages/experience
ng g c pages/projects
ng g c pages/research
ng g c pages/certifications
ng g c pages/hobbies
ng g c pages/contact
ng g c pages/view-certificate
ng g c pages/view-resume
```

### 2. Transfer Existing HTML Content

The HTML content from the original static website was transferred into the corresponding Angular component templates.

Examples:

- Home → `src/app/pages/home/home.html`
- About → `src/app/pages/about/about.html`
- Skills → `src/app/pages/skills/skills.html`
- Experience → `src/app/pages/experience/experience.html`
- Projects → `src/app/pages/projects/projects.html`
- Research → `src/app/pages/research/research.html`
- Certifications → `src/app/pages/certifications/certifications.html`
- Hobbies → `src/app/pages/hobbies/hobbies.html`
- Contact → `src/app/pages/contact/contact.html`

Additional components were created for displaying certificate documents and the resume PDF.

### 3. Organize Website Assets

The images and PDF documents were placed inside the Angular `public` directory.

The asset structure is:

```text
public/
├── certificates/
│   ├── certificate-1.pdf
│   └── ...
├── images/
│   ├── profile.JPG
│   └── schools/
└── resume/
    └── Jun-Hang-Resume.pdf
```

---

# PART C: Configure Angular Routing and Navigation

Angular Router was used to navigate between different pages without reloading the entire application.

### 1. Configure Application Routes

The routes were configured inside:

`src/app/app.routes.ts`

Each route connects a URL path to its corresponding Angular component.

The application includes the following routes:

| Page | Route |
|---|---|
| Home | `/` |
| About | `/about` |
| Skills | `/skills` |
| Experience | `/experience` |
| Projects | `/projects` |
| Research | `/research` |
| Certifications | `/certifications` |
| Hobbies | `/hobbies` |
| Contact | `/contact` |
| View Certificate | `/view-certificate` |
| View Resume | `/view-resume` |

### 2. Configure the Root Component

The root component is configured in:

`src/app/app.ts`

It imports the Angular Router modules, including `RouterOutlet`, to display the selected page.

### 3. Configure the Navigation Menu

The navigation menu uses Angular `routerLink` to navigate between pages.

Example:

```html
<a routerLink="/">Home</a>
<a routerLink="/about">About</a>
<a routerLink="/skills">Skills</a>
```

The `router-outlet` displays the component associated with the current route.

### 4. Test Navigation

Run the application:

```powershell
ng serve --open
```

Click the navigation links to verify that the correct pages are displayed.

---

# PART D: Apply CSS Styling

### 1. Global Stylesheet

Common website styles are maintained in:

`src/styles.css`

This stylesheet contains styling rules shared across the application.

### 2. Component Stylesheets

Angular components can also have their own CSS files for page-specific styling.

### 3. Reuse Existing CSS

The original static website's CSS rules were transferred into the Angular global stylesheet and component stylesheets where appropriate.

The existing website design, layout, colours, animations and responsive styling were maintained during the conversion.

---

# PART E: Upload the Angular Project to GitHub

### 1. Create a GitHub Repository

Create a new repository named:

`my-resume-angular`

Repository URL:

https://github.com/junhang101/my-resume-angular

### 2. Initialize Git and Upload the Project

Run the following commands inside the project folder:

```powershell
git init
git add .
git commit -m "Initial Angular resume site"
git branch -M main
git remote add origin https://github.com/junhang101/my-resume-angular.git
git push -u origin main
```

### 3. Verify the Upload

Open the GitHub repository and verify that the Angular project files have been uploaded successfully.

The `main` branch stores the Angular source code.

---

# PART F: Build and Deploy to GitHub Pages

The project uses `angular-cli-ghpages` to publish the production build to GitHub Pages.

### Step 1: Build the Angular Application

Run the following command:

```powershell
ng build --configuration=production --base-href "/my-resume-angular/"
```

The `--base-href` option configures the application to use the correct repository path when hosted on GitHub Pages.

The production build is generated inside:

```text
dist/my-resume-angular/browser/
```

**Important:** This project uses the `browser` directory as its deployment folder because of the Angular application builder output structure.

### Step 2: Install angular-cli-ghpages

Install the deployment tool globally:

```powershell
npm install -g angular-cli-ghpages
```

### Step 3: Deploy the Production Build

Run:

```powershell
npx angular-cli-ghpages --dir=dist/my-resume-angular/browser
```

The command publishes the generated production files to the `gh-pages` branch.

A successful deployment displays a message similar to:

```text
404.html file created
.nojekyll file created
Uploading via git, please wait...
Successfully published via angular-cli-ghpages!
```

### Step 4: Configure GitHub Pages

1. Open the GitHub repository.
2. Navigate to **Settings → Pages**.
3. Under **Build and deployment**, select `Deploy from a branch`.
4. Select the following settings:
  - Branch: `gh-pages`
  - Folder: `/ (root)`
5. Click **Save**.

After GitHub Pages finishes publishing, the website is available at:

https://junhang101.github.io/my-resume-angular/

---

# PART G: Update and Redeploy the Website

Whenever changes are made to the Angular source code, follow these steps to update the live website.

### Step 1: Build the Updated Application

```powershell
ng build --configuration=production --base-href "/my-resume-angular/"
```

### Step 2: Deploy the Updated Application

```powershell
npx angular-cli-ghpages --dir=dist/my-resume-angular/browser
```

### Step 3: Save Source-Code Changes to GitHub

```powershell
git add .
git commit -m "Update portfolio"
git push origin main
```

### Important Notes

- The `main` branch stores the Angular source code.
- The `gh-pages` branch stores the production files used by GitHub Pages.
- Building the application generates the latest production files.
- Deploying publishes the generated files to GitHub Pages.
- Pushing to `main` saves the latest source-code changes to GitHub.
- After making website changes, rebuild and redeploy the application to update the live website.

---

# 4. Final Project Links

**GitHub Repository:**

https://github.com/junhang101/my-resume-angular

**Live Angular Resume Website:**

https://junhang101.github.io/my-resume-angular/

**Certificate Documents:**

Stored inside the `public/certificates/` directory.

**Resume Document:**

Stored inside the `public/resume/` directory.
