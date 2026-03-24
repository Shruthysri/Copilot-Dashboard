export interface SuggestionAcceptanceEntry {
  date: string;
  suggestions: number;
  acceptances: number;
  activeusers: number;
  acceptanceRate?: number;
  productivity?: number;
}

export interface Breakdown {
  language: string;
  editor: string;
  suggestionsCount: number;
  acceptancesCount: number;
  linesSuggested: number;
  linesAccepted: number;
  activeUsers: number;
  acceptanceRate?: number;
}

export interface TeamMember {
  name: string;
  accepted: number;
  suggestions: number;
  linesAccepted: number;
  acceptanceRate: number;
  productivity: number;
}

export interface CodeSuggestionType {
  type: string;
  count: number;
  percentage: number;
}

export interface PeakHourData {
  hour: string;
  suggestions: number;
  acceptances: number;
}

export interface QualityMetric {
  date: string;
  qualityScore: number;
  compilableRatio: number;
}

export interface PersonHourlyMetric {
  personName: string;
  hoursWorked: number;
  linesOfCodeSuggested: number;
  linesOfCodeAccepted: number;
  suggestionsCount: number;
  acceptanceCount: number;
  efficiency: number;
}

export interface CopilotUsage {
  day: string;
  totalSuggestionsCount?: number;
  totalAcceptancesCount?: number;
  totalLinesSuggested?: number;
  totalLinesAccepted?: number;
  totalActiveUsers?: number;
  totalChatAcceptances?: number;
  totalChatTurns?: number;
  totalActiveChatUsers?: number;
  acceptanceRatePercent?: number;
  productivityScore?: number;
  breakdown: Breakdown[];
  suggestionAcceptanceOverTime?: SuggestionAcceptanceEntry[];
  teamMembers?: TeamMember[];
  suggestionTypes?: CodeSuggestionType[];
  peakHours?: PeakHourData[];
  qualityMetrics?: QualityMetric[];
  personHourlyMetrics?: PersonHourlyMetric[];
}
