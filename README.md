# ProdigySuite - Intelligent Product Management Platform

[![CI/CD](https://github.com/prodigysuite/webapp/actions/workflows/ci-cd.yml/badge.svg)](https://github.com/prodigysuite/webapp/actions/workflows/ci-cd.yml)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)
[![TypeScript](https://img.shields.io/badge/TypeScript-007ACC?logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Next.js](https://img.shields.io/badge/Next.js-000000?logo=next.js&logoColor=white)](https://nextjs.org/)

## 🚀 Overview

ProdigySuite is a comprehensive SaaS platform that combines intelligent product management with advanced team collaboration features. Built for modern product teams who need data-driven insights, seamless collaboration, and AI-powered decision making.

### ✨ Key Features

- **🔐 Secure Authentication**: Multi-factor authentication with role-based access control
- **📊 Advanced Analytics**: Interactive dashboards with KPIs and user engagement metrics
- **🤖 AI-Powered Roadmap**: Intelligent feature prioritization using machine learning
- **📋 Kanban Boards**: Visual task management with real-time collaboration
- **💬 Real-time Chat**: In-app messaging and notifications
- **🔗 Integrations**: Slack, Google Calendar, GitHub connectivity
- **📚 Documentation**: Version-controlled wiki and changelogs
- **🌙 Dark Mode**: Beautiful UI with accessibility support
- **📱 Responsive Design**: Mobile-first approach

## 🏗️ Architecture

```
ProdigySuite/
├── apps/
│   ├── web/                 # Next.js frontend application
│   └── api/                 # Express.js backend API
├── packages/
│   ├── database/            # Database schema and migrations
│   ├── shared/              # Shared utilities and types
│   └── ui/                  # Reusable UI components
├── docs/                    # Documentation and guides
├── scripts/                 # Deployment and utility scripts
└── tests/                   # End-to-end tests
```

## 🛠️ Tech Stack

### Frontend
- **Next.js 14** - React framework with App Router
- **TypeScript** - Type-safe development
- **Tailwind CSS** - Utility-first CSS framework
- **Framer Motion** - Animation library
- **React Query** - Data fetching and caching
- **Socket.io Client** - Real-time communication

### Backend
- **Node.js** - JavaScript runtime
- **Express.js** - Web framework
- **TypeScript** - Type-safe development
- **Prisma** - Database ORM
- **PostgreSQL** - Primary database
- **Redis** - Caching and sessions
- **Socket.io** - Real-time features

### DevOps & Tools
- **Docker** - Containerization
- **GitHub Actions** - CI/CD pipeline
- **Jest** - Unit testing
- **Cypress** - E2E testing
- **Playwright** - Browser testing
- **ESLint & Prettier** - Code quality

## 🚀 Quick Start

### Prerequisites
- Node.js 18+ 
- PostgreSQL 14+
- Redis 6+
- Docker (optional)

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/prodigysuite/webapp.git
   cd prodigysuite-webapp
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment variables**
   ```bash
   cp .env.example .env.local
   # Edit .env.local with your configuration
   ```

4. **Set up the database**
   ```bash
   npm run db:setup
   npm run db:migrate
   npm run db:seed
   ```

5. **Start development servers**
   ```bash
   npm run dev
   ```

6. **Open your browser**
   - Frontend: http://localhost:3000
   - API: http://localhost:4000
   - Admin: http://localhost:3000/admin

## 📚 Documentation

- [User Guide](./docs/user-guide.md)
- [API Documentation](./docs/api.md)
- [Deployment Guide](./docs/deployment.md)
- [Contributing Guidelines](./docs/contributing.md)
- [Security Policy](./docs/security.md)

## 🧪 Testing

```bash
# Run all tests
npm test

# Run unit tests
npm run test:unit

# Run integration tests
npm run test:integration

# Run E2E tests
npm run test:e2e

# Run tests with coverage
npm run test:coverage
```

## 🚀 Deployment

### Production Deployment

1. **Build the application**
   ```bash
   npm run build
   ```

2. **Deploy using Docker**
   ```bash
   docker-compose up -d
   ```

3. **Or deploy to Vercel**
   ```bash
   npm run deploy:vercel
   ```

### Environment Variables

Required environment variables for production:

```env
# Database
DATABASE_URL=postgresql://user:password@localhost:5432/prodigysuite

# Authentication
NEXTAUTH_SECRET=your-secret-key
NEXTAUTH_URL=https://your-domain.com

# AI Services
OPENAI_API_KEY=your-openai-key

# Integrations
SLACK_CLIENT_ID=your-slack-client-id
SLACK_CLIENT_SECRET=your-slack-client-secret
GITHUB_CLIENT_ID=your-github-client-id
GITHUB_CLIENT_SECRET=your-github-client-secret

# Email
SMTP_HOST=your-smtp-host
SMTP_PORT=587
SMTP_USER=your-smtp-user
SMTP_PASS=your-smtp-password
```

## 🤝 Contributing

We welcome contributions! Please see our [Contributing Guidelines](./docs/contributing.md) for details.

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🆘 Support

- 📧 Email: support@prodigysuite.com
- 💬 Discord: [Join our community](https://discord.gg/prodigysuite)
- 📖 Documentation: [docs.prodigysuite.com](https://docs.prodigysuite.com)
- 🐛 Issues: [GitHub Issues](https://github.com/prodigysuite/webapp/issues)

## 🙏 Acknowledgments

- Built with ❤️ by the ProdigySuite team
- Powered by Next.js, TypeScript, and modern web technologies
- Special thanks to our open source contributors

---

**ProdigySuite** - Empowering product teams with intelligent collaboration and data-driven insights.
