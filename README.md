# AINU X

This repository demonstrates how to build an AI-powered agent that operates the official X (Twitter) account for AINU Labs, sharing updates, engaging with the community, and providing accurate information about AINU Labs and its ecosystem.

![AINU Banner](/public/ainubanner.png)

The agent is built using [`@ainulabs/ainu`](https://github.com/AINU-Labs/ainu)

## Getting Started

1. **Clone the repository:**

   ```bash
   git clone https://github.com/AINU-Labs/ainu-x.git
   cd ainu-x
   ```

2. **Install dependencies:**

   ```bash
   npm install
   ```

3. **Configure environment variables:**

   - Copy `.env.example` to `.env`:
     ```bash
     cp .env.example .env
     ```
   - Fill in your API keys in `.env`:
   - `ANTHROPIC_API_KEY`: Your Anthropic API key for the AI agent.
   - `X_CONSUMER_KEY`: Your X (Twitter) consumer key.
   - `X_CONSUMER_SECRET`: Your X (Twitter) consumer secret.
   - `TWEET_INTERVAL_MAX`: Maximum time delay between tweets.
   - `TWEET_INTERVAL_MIN`: Minimum time delay between tweets.

4. **Run the agent:**
   ```bash
   npm start
   ```

## X App Configuration

- You **MUST** enable "User authentication settings" in your X App for the post method to work.

## Overview

This project is organized as follows:

- **src/agent/agent.ts**: Sets up the X agent, including its system prompt, brand voice, and response formatting.
- **src/agent/prompts.ts**: Contains the system prompt template and guidelines for the agent's behavior on X.
- **src/agent/events.ts**: Handles X events such as mentions, replies, and direct messages.
- **src/services/x.ts**: Provides functions for interacting with the X (Twitter) API, including posting and reading tweets.
- **src/util/constants.ts**: Stores shared constants used throughout the project.
- **src/util/system.ts**: Utility functions for agent system operations.
- **src/index.ts**: Initializes the X agent, mounts event handlers, and connects the agent logic to X API functions.

## Demos

### Agent's Brand Voice / Traits

![Agent Personality Demo](/public/ainubanner.png)

### Agent Tool Use

_Demo screenshots coming soon_
