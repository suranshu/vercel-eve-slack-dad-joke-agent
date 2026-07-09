# DadJokes

A Slack bot that tells dad jokes. Built with [Eve](https://www.npmjs.com/package/eve) and Azure OpenAI, deployed on Vercel.

Say hi, ask for a joke, or request a theme — DadJokes will make you groan.

## Stack

- **Eve** — agent runtime and channel adapters
- **Azure OpenAI** via the Vercel AI SDK
- **Vercel Connect** for Slack credentials
- **Vercel** for hosting

## Project layout

```
agent/
  agent.ts           # Agent definition (model wiring)
  instructions.md    # Persona and behavior
  channels/
    slack.ts         # Slack channel via Vercel Connect
    eve.ts           # Eve TUI / HTTP channel
```

## Getting started

Requires Node.js 24.

```bash
npm install
cp .env.local.example .env.local
# fill in your Azure OpenAI credentials and Slack Connect UID
npx eve dev
```

### Environment variables

| Variable | Purpose |
| --- | --- |
| `AZURE_OPENAI_RESOURCE_NAME` | Azure OpenAI resource name |
| `AZURE_OPENAI_API_KEY` | Azure OpenAI API key |
| `AZURE_OPENAI_DEPLOYMENT` | Deployment name (e.g. `gpt-4.1-mini`) |
| `AZURE_OPENAI_API_VERSION` | Azure OpenAI API version |
| `SLACK_CONNECT_UID` | Vercel Connect UID for your Slack client |

## Slack setup

Slack credentials are managed through [Vercel Connect](https://vercel.com/docs/connect). Create a Slack client in your Vercel project and set `SLACK_CONNECT_UID` to its UID (defaults to `slack/dad-jokes`).

## Deploy

```bash
npx vercel deploy
```

## Customizing the bot

- **Persona**: edit [agent/instructions.md](agent/instructions.md)
- **Model**: edit [agent/agent.ts](agent/agent.ts)
- **Channels**: add or modify files in [agent/channels/](agent/channels/)

## License

MIT
