# StockResearchAgent

A web application for exploring historical stock performance over a selected time period. Users can look up stock symbols, retrieve historical market data, and analyze price changes between two dates.

## Features

- Retrieve historical stock market data using the Twelve Data API.
- Select a stock symbol and a date range for analysis.
- Resolve prices using historical market data.
- Visualize historical stock price movements.

## Technologies

- TypeScript
- Next.js
- React
- Twelve Data API

## Getting Started

### Prerequisites

- Node.js
- npm
- A Twelve Data API key

### Installation

1. Clone the repository.
2. Install dependencies:

   ```bash
   npm install
   ```

3. Create a `.env.local` file in the project root and configure your API key:

   ```env
   TWELVE_DATA_API_KEY=your_api_key
   ```

4. Start the development server:

   ```bash
   npm run dev
   ```

5. Open [http://localhost:3000](http://localhost:3000).

## Notes

Market data availability and API request limits depend on the Twelve Data plan being used.
