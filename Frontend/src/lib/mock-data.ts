export const portfolioData = {
  totalValue: 84521.34,
  change24h: 3.42,
  tokens: [
    { symbol: "ETH", name: "Ethereum", balance: 12.5, value: 41250.0, percentage: 48.8, color: "#627EEA" },
    { symbol: "USDC", name: "USD Coin", balance: 25000, value: 25000.0, percentage: 29.6, color: "#2775CA" },
    { symbol: "WBTC", name: "Wrapped Bitcoin", balance: 0.28, value: 12271.34, percentage: 14.5, color: "#F7931A" },
    { symbol: "AAVE", name: "Aave", balance: 45, value: 6000.0, percentage: 7.1, color: "#B6509E" },
  ],
};

export const performanceData = [
  { date: "Mar 1", value: 72000 },
  { date: "Mar 5", value: 74500 },
  { date: "Mar 10", value: 71200 },
  { date: "Mar 15", value: 76800 },
  { date: "Mar 20", value: 78200 },
  { date: "Mar 25", value: 80100 },
  { date: "Mar 30", value: 79500 },
  { date: "Apr 3", value: 82300 },
  { date: "Apr 7", value: 81700 },
  { date: "Apr 12", value: 84521 },
];

export const aiStrategy = {
  allocations: [
    { name: "USDC Lending (Aave)", percentage: 50, type: "Stable" as const, apy: 4.2 },
    { name: "ETH Lending (Compound)", percentage: 30, type: "Lending" as const, apy: 3.8 },
    { name: "ETH/USDC LP (Uniswap)", percentage: 20, type: "LP Pool" as const, apy: 12.5 },
  ],
  reasoning: {
    volatility: "Current market volatility is moderate (VIX equivalent: 28). Conservative allocation recommended.",
    yield: "Weighted average APY: 5.7% — optimized for risk-adjusted returns.",
    risk: "Portfolio Sharpe ratio: 1.42. Drawdown protection active with 50% stablecoin allocation.",
  },
  estimatedYield: 5.7,
  estimatedGas: 0.0045,
};

export const activityLog = [
  { id: 1, type: "deposit" as const, description: "Deposited 5.0 ETH", timestamp: "2026-04-12 14:32", status: "success" as const },
  { id: 2, type: "strategy" as const, description: "Strategy rebalanced to Medium Risk", timestamp: "2026-04-11 09:15", status: "success" as const },
  { id: 3, type: "rebalance" as const, description: "Auto-rebalance: +2% USDC, -2% ETH", timestamp: "2026-04-10 18:44", status: "success" as const },
  { id: 4, type: "strategy" as const, description: "Executed AI Strategy v2.1", timestamp: "2026-04-09 11:20", status: "success" as const },
  { id: 5, type: "deposit" as const, description: "Deposited 10,000 USDC", timestamp: "2026-04-08 16:05", status: "pending" as const },
];

export type RiskLevel = "low" | "medium" | "high";

export const riskProfiles = {
  low: {
    label: "Low Risk",
    description: "Stable yields with minimal exposure to volatile assets. Ideal for capital preservation.",
    color: "risk-low",
    expectedApy: "3-5%",
  },
  medium: {
    label: "Medium Risk",
    description: "Balanced approach with diversified lending and moderate LP exposure.",
    color: "risk-medium",
    expectedApy: "5-10%",
  },
  high: {
    label: "High Risk",
    description: "Aggressive yield farming with higher LP concentration and leveraged positions.",
    color: "risk-high",
    expectedApy: "10-25%",
  },
};
