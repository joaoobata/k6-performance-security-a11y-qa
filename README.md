# Modern Quality Engineering — Grafana k6, OWASP API Security & WCAG Accessibility

Repositório focado em **qualidade não-funcional** (pilares avançados de **Quality Engineering**): testes de performance modernos em código com **Grafana k6**, verificações automatizadas de **Segurança de API (OWASP API Top 10)** e auditoria de **Acessibilidade WCAG 2.1 A/AA** com **Playwright + axe-core**.

[![LinkedIn](https://img.shields.io/badge/LinkedIn-João%20Obata-0A66C2?style=flat&logo=linkedin)](https://www.linkedin.com/in/joao-obata/)
[![Portfólio Principal](https://img.shields.io/badge/Portfólio-QA%20Hub-181717?style=flat&logo=github)](https://github.com/joaoobata/qa-portfolio)

---

## Estrutura do Projeto

```text
k6-performance-security-a11y-qa/
├── k6/
│   ├── smoke-test.js                         # 5 VUs · 20s · Threshold p(95)<1200ms e erro <1%
│   ├── load-test.js                          # Stages (ramp-up / sustentação / ramp-down) + groups + think time
│   └── stress-test.js                        # Estresse progressivo até 120 VUs monitorando erros 5xx
├── tests/
│   ├── security/owasp-api-security.spec.ts   # Auth bypass, SQL/NoSQL injection, input validation e headers
│   └── a11y/accessibility-wcag.spec.ts       # Auditoria WCAG 2.1 A/AA com @axe-core/playwright
├── playwright.config.ts
└── package.json
```

---

## Como Executar

```bash
# Instalar dependências dos testes de Segurança e Acessibilidade
npm install
npx playwright install chromium

# Rodar auditoria de segurança OWASP API
npm run test:security

# Rodar auditoria de acessibilidade WCAG (axe-core)
npm run test:a11y

# Rodar testes de performance com Grafana k6 (requer k6 instalado)
npm run k6:smoke
npm run k6:load
npm run k6:stress
```
