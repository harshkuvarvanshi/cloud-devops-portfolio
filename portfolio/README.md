# Cloud & DevOps Engineer Portfolio

A responsive, fast static portfolio built with **Astro**, **Tailwind CSS**, and **TypeScript**, structured for future **Terraform** (AWS S3, CloudFront, ACM, Route 53) and **GitHub Actions DevSecOps** automation.

## Features

- **Responsive Across Devices**: Tailored layouts for phone (`<640px`), tablet (`640px–1023px`), laptop, and desktop (`>=1024px`) with a slide-down mobile menu.
- **Dark & Light Theme**: Defaults to the dark engineering aesthetic with a persistent Light/Dark toggle in the navbar.
- **Interactive CI/CD Pipeline Card**: Replay the `deploy-portfolio.yml` workflow directly in the hero section.
- **Interactive Skills-to-Projects Explorer**: Click any skill category or tool chip to view matching projects immediately.
- **Content-Driven Project Pages**: Markdown content collection (`src/content/projects/`) with category filtering (`All`, `AWS`, `IaC`, `CI/CD`, `Monitoring`) and architecture diagram lightbox modal.
- **DevSecOps & IaC Ready**: Includes `infra/` Terraform configs and `.github/workflows/deploy.yml` with Gitleaks, `npm audit`, Trivy, OIDC AWS auth, S3 sync, and CloudFront invalidation.

## Local Setup

```bash
npm install
npm run dev
```

Build for production (runs `astro check && astro build`):

```bash
npm run build
```

## Customization

1. Update profile details, hero stats, and bio in `src/data/experience.ts`.
2. Edit skill categories and tool chips in `src/data/skills.ts`.
3. Update social links in `src/data/socials.ts`.
4. Add or edit projects in `src/content/projects/*.md` and place diagrams in `public/images/architecture/`.
5. Replace `public/resume.pdf` with your actual resume PDF.

## Deployment (AWS + GitHub Actions)

1. Provision S3, CloudFront, ACM, and Route 53 resources using `infra/main.tf` and `infra/variables.tf`.
2. Configure `AWS_DEPLOY_ROLE_ARN` (secret) and `S3_BUCKET_NAME`, `CLOUDFRONT_DISTRIBUTION_ID`, `AWS_REGION` (variables) in GitHub repository settings.
3. Push to `main` to trigger `.github/workflows/deploy.yml`.
