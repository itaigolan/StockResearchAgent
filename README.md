# StockResearchAgent

A web application for analyzing the historical performance of a stock over a selected time period and comparing its performance with the S&P 500 (SPY).

The application retrieves historical market data and uses an AI model to summarize the performance results.

## Features

- Analyze a stock over a selected purchase and sale period.
- Retrieve historical stock prices using the Twelve Data API.
- Compare stock performance against SPY over the same period.
- Generate a short, fact-based performance summary using an AI model.

## Technologies

- TypeScript
- Next.js
- React
- Twelve Data API
- OpenRouter API

## Getting Started

### Prerequisites

- Node.js
- npm
- A Twelve Data API key
- An OpenRouter API key

### Installation

1. Clone the repository.
2. Install dependencies:

   ```bash
   npm install
   ```

3. Create a `.env.local` file in the project root:

   ```env
   TWELVE_DATA_API_KEY=your_api_key
   OPENROUTER_API_KEY=your_api_key
   ```

4. Start the development server:

   ```bash
   npm run dev
   ```

5. Open `http://localhost:3000` in your browser.

## Notes

- Market data availability and API request limits depend on your Twelve Data plan.
- AI-generated summaries are intended to describe retrieved performance data, not provide investment advice.
