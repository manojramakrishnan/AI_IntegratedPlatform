# AI Enterprise Control Tower POC

A small React dashboard POC for an AI-led platform with three pillars:

- Transform legacy applications and infrastructure.
- Secure by continuously identifying and remediating vulnerabilities.
- Operate by monitoring, predicting, and preparing self-healing actions.

The current POC uses mocked agent outputs so it can demo the product flow without API keys. The UI is ready for a backend agent layer such as OpenAI Agents SDK.

## Run With Docker

```bash
docker compose up --build
```

Open:

```text
http://localhost:3000
```

## Run Locally

```bash
npm install
npm run dev
```

## What The Demo Shows

- Three dashboard pillars: Transform, Secure, Operate.
- Specialist agent names and execution trace.
- Agent-generated recommendations from mock enterprise data.
- Approval center for supervised remediation and self-healing actions.
- Simulated agent run state through the `Run agents` button.
# AI_IntegratedPlatform
