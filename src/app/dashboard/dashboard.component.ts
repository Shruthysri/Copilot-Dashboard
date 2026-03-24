import { Component, OnInit } from '@angular/core';
import { Breakdown, CopilotUsage, SuggestionAcceptanceEntry, CodeSuggestionType, PeakHourData, QualityMetric, PersonHourlyMetric } from '../copilot-usage.model';
import { MetricsService } from '../metrics.service';
import { Chart, ChartData, registerables } from 'chart.js';
import ChartDataLabels from 'chartjs-plugin-datalabels';

Chart.register(...registerables, ChartDataLabels);

@Component({
  selector: 'app-dashboard',
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.css'],
})
export class DashboardComponent implements OnInit {
  usageData: CopilotUsage | null = null;
  loading: boolean = true;

  totalChartData: ChartData<'pie'> | null = null;
  lineChartData: ChartData<'line'> = { labels: [], datasets: [] };
  lineChartLabels: string[] = [];
  barChartData: ChartData<'bar'> | null = null;
  activeUsersBarChartData: ChartData<'line'> | null = null;
  breakdownChartData: ChartData<'pie'> | null = null;
  suggestionTypesChartData: ChartData<'doughnut'> | null = null;
  peakHoursChartData: ChartData<'bar'> | null = null;
  qualityMetricsChartData: ChartData<'line'> | null = null;
  personHourlyMetricsChartData: ChartData<'bar'> | null = null;

  selectedItem: Breakdown | null = null;
  startDate: string = '';
  endDate: string = '';
  originalLineChartData: SuggestionAcceptanceEntry[] = [];

  chartOptions: any = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        display: true,
        position: 'top',
        labels: {
          boxWidth: 12,
          padding: 15,
          font: {
            size: 12,
            weight: 'bold',
          },
          color: '#333',
          usePointStyle: true,
        },
      },
      datalabels: {
        anchor: 'end',
        align: 'end',
        color: '#fff',
        font: {
          weight: 'bold',
          size: 11,
        },
        display: true,
        formatter: (value: any) => {
          if (typeof value === 'number') {
            return value.toLocaleString();
          }
          return value;
        },
      },
    },
    scales: {
      y: {
        beginAtZero: true,
        ticks: {
          callback: function (value: any) {
            return value.toLocaleString();
          },
        },
      },
    },
  };

  constructor(private metricsService: MetricsService) {}

  ngOnInit(): void {
    console.log('Dashboard initialized');
    this.getCopilotUsage();
  }

  getCopilotUsage(): void {
    console.log('Fetching copilot usage data...');
    this.metricsService.getCopilotUsage().subscribe(
      (data: CopilotUsage) => {
        console.log('Data received:', data);
        this.usageData = data;
        this.initializeCharts();
        this.loading = false;
      },
      (error: any) => {
        console.error('Error fetching data, loading mock data:', error);
        this.loadMockData();
        this.loading = false;
      }
    );
  }

  loadMockData(): void {
    console.log('Loading mock data...');
    this.usageData = {
      day: 'daily',
      totalSuggestionsCount: 15000,
      totalAcceptancesCount: 12000,
      totalLinesSuggested: 125000,
      totalLinesAccepted: 95000,
      totalActiveUsers: 450,
      totalChatAcceptances: 8000,
      totalChatTurns: 6500,
      totalActiveChatUsers: 320,
      breakdown: [
        {
          language: 'JavaScript',
          editor: 'VS Code',
          suggestionsCount: 4500,
          acceptancesCount: 3600,
          linesSuggested: 35000,
          linesAccepted: 28000,
          activeUsers: 120,
        },
        {
          language: 'Python',
          editor: 'VS Code',
          suggestionsCount: 3800,
          acceptancesCount: 3040,
          linesSuggested: 28000,
          linesAccepted: 22400,
          activeUsers: 95,
        },
        {
          language: 'TypeScript',
          editor: 'VS Code',
          suggestionsCount: 3200,
          acceptancesCount: 2560,
          linesSuggested: 25000,
          linesAccepted: 20000,
          activeUsers: 85,
        },
        {
          language: 'Java',
          editor: 'IntelliJ',
          suggestionsCount: 2100,
          acceptancesCount: 1680,
          linesSuggested: 18000,
          linesAccepted: 14400,
          activeUsers: 75,
        },
        {
          language: 'C++',
          editor: 'Visual Studio',
          suggestionsCount: 1400,
          acceptancesCount: 1120,
          linesSuggested: 12000,
          linesAccepted: 9600,
          activeUsers: 50,
        },
      ],
      suggestionAcceptanceOverTime: [
        { date: '2024-01-01', suggestions: 500, acceptances: 400, activeusers: 120 },
        { date: '2024-01-02', suggestions: 520, acceptances: 416, activeusers: 125 },
        { date: '2024-01-03', suggestions: 480, acceptances: 384, activeusers: 118 },
        { date: '2024-01-04', suggestions: 550, acceptances: 440, activeusers: 135 },
        { date: '2024-01-05', suggestions: 600, acceptances: 480, activeusers: 145 },
        { date: '2024-01-06', suggestions: 580, acceptances: 464, activeusers: 140 },
        { date: '2024-01-07', suggestions: 620, acceptances: 496, activeusers: 150 },
      ],
      suggestionTypes: [
        { type: 'Function Completion', count: 4200, percentage: 28 },
        { type: 'Variable/Property', count: 3600, percentage: 24 },
        { type: 'Class/Interface', count: 2400, percentage: 16 },
        { type: 'Code Block', count: 2800, percentage: 18.7 },
        { type: 'Comment Generation', count: 1600, percentage: 10.7 },
        { type: 'Other', count: 400, percentage: 2.6 },
      ],
      peakHours: [
        { hour: '08:00', suggestions: 320, acceptances: 256 },
        { hour: '09:00', suggestions: 420, acceptances: 336 },
        { hour: '10:00', suggestions: 580, acceptances: 464 },
        { hour: '11:00', suggestions: 650, acceptances: 520 },
        { hour: '12:00', suggestions: 480, acceptances: 384 },
        { hour: '13:00', suggestions: 350, acceptances: 280 },
        { hour: '14:00', suggestions: 520, acceptances: 416 },
        { hour: '15:00', suggestions: 620, acceptances: 496 },
        { hour: '16:00', suggestions: 680, acceptances: 544 },
        { hour: '17:00', suggestions: 520, acceptances: 416 },
        { hour: '18:00', suggestions: 280, acceptances: 224 },
      ],
      qualityMetrics: [
        { date: '2024-01-01', qualityScore: 82.5, compilableRatio: 0.92 },
        { date: '2024-01-02', qualityScore: 84.2, compilableRatio: 0.94 },
        { date: '2024-01-03', qualityScore: 80.8, compilableRatio: 0.88 },
        { date: '2024-01-04', qualityScore: 85.6, compilableRatio: 0.96 },
        { date: '2024-01-05', qualityScore: 87.3, compilableRatio: 0.97 },
        { date: '2024-01-06', qualityScore: 86.9, compilableRatio: 0.95 },
        { date: '2024-01-07', qualityScore: 88.1, compilableRatio: 0.98 },
      ],
      personHourlyMetrics: [
        { personName: 'Shruthy', hoursWorked: 8, linesOfCodeSuggested: 450, linesOfCodeAccepted: 380, suggestionsCount: 95, acceptanceCount: 76, efficiency: 84.2 },
        { personName: 'Raj', hoursWorked: 8, linesOfCodeSuggested: 520, linesOfCodeAccepted: 420, suggestionsCount: 110, acceptanceCount: 92, efficiency: 83.6 },
        { personName: 'Priya', hoursWorked: 7.5, linesOfCodeSuggested: 380, linesOfCodeAccepted: 340, suggestionsCount: 85, acceptanceCount: 72, efficiency: 89.4 },
        { personName: 'Arun', hoursWorked: 8, linesOfCodeSuggested: 580, linesOfCodeAccepted: 510, suggestionsCount: 125, acceptanceCount: 108, efficiency: 87.9 },
        { personName: 'Divya', hoursWorked: 7, linesOfCodeSuggested: 420, linesOfCodeAccepted: 380, suggestionsCount: 90, acceptanceCount: 80, efficiency: 90.5 },
        { personName: 'Karan', hoursWorked: 8.5, linesOfCodeSuggested: 610, linesOfCodeAccepted: 520, suggestionsCount: 135, acceptanceCount: 110, efficiency: 85.2 },
      ],
    };
    this.initializeCharts();
  }

  initializeCharts(): void {
    this.setTotalChartData();
    this.setLineChartData();
    this.setBarChartData();
    this.setActiveUsersBarChartData();
    this.setSuggestionTypesChartData();
    this.setPeakHoursChartData();
    this.setQualityMetricsChartData();
    this.setPersonHourlyMetricsChartData();
  }
 
  setTotalChartData(): void {
    if (this.usageData) {
      this.totalChartData = {
        labels: ['Suggestions', 'Acceptances', 'Lines Suggested', 'Lines Accepted'],
        datasets: [
          {
            label: 'Copilot Usage Totals',
            data: [
              this.usageData.totalSuggestionsCount || 0,
              this.usageData.totalAcceptancesCount || 0,
              this.usageData.totalLinesSuggested || 0,
              this.usageData.totalLinesAccepted || 0,
            ],
            backgroundColor: ['#AA336A', '#7F00FF', '#90EE90', '#808080'],
            borderColor: ['#AA336A', '#7F00FF', '#90EE90', '#808080'],
            borderWidth: 2,
          },
        ],
      };
    }
  }

  setLineChartData(): void {
    if (this.usageData?.suggestionAcceptanceOverTime) {
      this.lineChartLabels = this.usageData.suggestionAcceptanceOverTime.map(
        (entry: SuggestionAcceptanceEntry) => entry.date
      );

      this.lineChartData = {
        labels: this.lineChartLabels,
        datasets: [
          {
            data: this.usageData.suggestionAcceptanceOverTime.map(
              (entry: SuggestionAcceptanceEntry) => entry.suggestions
            ),
            label: 'Suggestions',
            fill: false,
            borderColor: '#42A5F5',
            borderWidth: 2,
            tension: 0.4,
            pointRadius: 4,
            pointBackgroundColor: '#42A5F5',
          },
          {
            data: this.usageData.suggestionAcceptanceOverTime.map(
              (entry: SuggestionAcceptanceEntry) => entry.acceptances
            ),
            label: 'Acceptances',
            fill: false,
            borderColor: '#66BB6A',
            borderWidth: 2,
            tension: 0.4,
            pointRadius: 4,
            pointBackgroundColor: '#66BB6A',
          },
        ],
      };
    }
  }

  filterActiveUsersChartData(): void {
    if (this.startDate && this.endDate && this.usageData?.suggestionAcceptanceOverTime) {
      const start = new Date(this.startDate);
      const end = new Date(this.endDate);

      const filteredData = this.usageData.suggestionAcceptanceOverTime.filter(
        (entry: SuggestionAcceptanceEntry) => {
          const entryDate = new Date(entry.date);
          return entryDate >= start && entryDate <= end;
        }
      );

      if (filteredData && filteredData.length > 0) {
        this.activeUsersBarChartData = {
          labels: filteredData.map((entry: SuggestionAcceptanceEntry) => entry.date),
          datasets: [
            {
              label: 'Active Users',
              data: filteredData.map((entry: SuggestionAcceptanceEntry) => entry.activeusers),
              backgroundColor: '#007bff',
              borderColor: '#0056b3',
              borderWidth: 1,
            },
          ],
        };
      }
    } else {
      this.setActiveUsersBarChartData();
    }
  }

  filterLineChartData(): void {
    if (this.startDate && this.endDate && this.usageData?.suggestionAcceptanceOverTime) {
      const start = new Date(this.startDate);
      const end = new Date(this.endDate);

      const filteredData = this.usageData.suggestionAcceptanceOverTime.filter(
        (entry: SuggestionAcceptanceEntry) => {
          const entryDate = new Date(entry.date);
          return entryDate >= start && entryDate <= end;
        }
      );

      if (filteredData && filteredData.length > 0) {
        this.lineChartData = {
          labels: filteredData.map((entry: SuggestionAcceptanceEntry) => entry.date),
          datasets: [
            {
              data: filteredData.map((entry: SuggestionAcceptanceEntry) => entry.suggestions),
              label: 'Suggestions',
              fill: false,
              borderColor: '#42A5F5',
              borderWidth: 2,
              tension: 0.4,
              pointRadius: 4,
              pointBackgroundColor: '#42A5F5',
            },
            {
              data: filteredData.map((entry: SuggestionAcceptanceEntry) => entry.acceptances),
              label: 'Acceptances',
              fill: false,
              borderColor: '#66BB6A',
              borderWidth: 2,
              tension: 0.4,
              pointRadius: 4,
              pointBackgroundColor: '#66BB6A',
            },
          ],
        };
      }
    } else {
      this.setLineChartData();
    }
  }

  setBarChartData(): void {
    if (this.usageData && this.usageData.breakdown) {
      this.barChartData = {
        labels: this.usageData.breakdown.map((item: Breakdown) => item.language),
        datasets: [
          {
            label: 'Active Users',
            data: this.usageData.breakdown.map((item: Breakdown) => item.activeUsers),
            backgroundColor: '#007bff',
            borderColor: '#0056b3',
            borderWidth: 1,
          },
        ],
      };
    }
  }

  setActiveUsersBarChartData(): void {
    if (this.usageData?.suggestionAcceptanceOverTime) {
      console.log('Setting active users bar chart data');
      const activeUserDates = this.usageData.suggestionAcceptanceOverTime.map(
        (entry: SuggestionAcceptanceEntry) => entry.date
      );

      this.activeUsersBarChartData = {
        labels: activeUserDates,
        datasets: [
          {
            label: 'Active Users Over Time',
            data: this.usageData.suggestionAcceptanceOverTime.map(
              (entry: SuggestionAcceptanceEntry) => entry.activeusers
            ),
            backgroundColor: '#007bff',
            borderColor: '#0056b3',
            borderWidth: 1,
          },
        ],
      };
      console.log('Active Users Chart Data:', this.activeUsersBarChartData);
    } else {
      console.error('No suggestion acceptance over time data available');
    }
  }

  setBreakdownChartData(item: Breakdown): void {
    this.selectedItem = item;
    this.breakdownChartData = {
      labels: ['Suggestions', 'Acceptances'],
      datasets: [
        {
          label: `Breakdown for ${item.language}`,
          data: [item.suggestionsCount || 0, item.acceptancesCount || 0],
          backgroundColor: ['#800080', '#FFA500'],
          borderColor: ['#800080', '#FFA500'],
          borderWidth: 2,
        },
      ],
    };
  }

  setSuggestionTypesChartData(): void {
    if (this.usageData?.suggestionTypes) {
      this.suggestionTypesChartData = {
        labels: this.usageData.suggestionTypes.map((item: CodeSuggestionType) => item.type),
        datasets: [
          {
            label: 'Suggestion Types Distribution',
            data: this.usageData.suggestionTypes.map((item: CodeSuggestionType) => item.count),
            backgroundColor: [
              '#FF6B6B',
              '#4ECDC4',
              '#45B7D1',
              '#FFA07A',
              '#98D8C8',
              '#F7DC6F',
            ],
            borderColor: [
              '#FF5252',
              '#00BCD4',
              '#0097A7',
              '#FF7043',
              '#00897B',
              '#F57F17',
            ],
            borderWidth: 2,
          },
        ],
      };
    }
  }

  setPeakHoursChartData(): void {
    if (this.usageData?.peakHours) {
      this.peakHoursChartData = {
        labels: this.usageData.peakHours.map((item: PeakHourData) => item.hour),
        datasets: [
          {
            label: 'Suggestions by Hour',
            data: this.usageData.peakHours.map((item: PeakHourData) => item.suggestions),
            backgroundColor: '#7C3AED',
            borderColor: '#6D28D9',
            borderWidth: 1,
          },
          {
            label: 'Acceptances by Hour',
            data: this.usageData.peakHours.map((item: PeakHourData) => item.acceptances),
            backgroundColor: '#EC4899',
            borderColor: '#BE185D',
            borderWidth: 1,
          },
        ],
      };
    }
  }

  setQualityMetricsChartData(): void {
    if (this.usageData?.qualityMetrics) {
      this.qualityMetricsChartData = {
        labels: this.usageData.qualityMetrics.map((item: QualityMetric) => item.date),
        datasets: [
          {
            label: 'Code Quality Score',
            data: this.usageData.qualityMetrics.map((item: QualityMetric) => item.qualityScore),
            fill: false,
            borderColor: '#10B981',
            backgroundColor: 'rgba(16, 185, 129, 0.1)',
            borderWidth: 3,
            tension: 0.4,
            pointRadius: 5,
            pointBackgroundColor: '#10B981',
            pointBorderColor: '#fff',
            pointBorderWidth: 2,
          },
          {
            label: 'Compilable Code Ratio (%)',
            data: this.usageData.qualityMetrics.map((item: QualityMetric) => item.compilableRatio * 100),
            fill: false,
            borderColor: '#3B82F6',
            backgroundColor: 'rgba(59, 130, 246, 0.1)',
            borderWidth: 3,
            tension: 0.4,
            pointRadius: 5,
            pointBackgroundColor: '#3B82F6',
            pointBorderColor: '#fff',
            pointBorderWidth: 2,
          },
        ],
      };
    }
  }

  setPersonHourlyMetricsChartData(): void {
    if (this.usageData?.personHourlyMetrics) {
      this.personHourlyMetricsChartData = {
        labels: this.usageData.personHourlyMetrics.map((item: PersonHourlyMetric) => item.personName),
        datasets: [
          {
            label: 'Lines of Code Suggested',
            data: this.usageData.personHourlyMetrics.map((item: PersonHourlyMetric) => item.linesOfCodeSuggested),
            backgroundColor: '#FF6B6B',
            borderColor: '#FF5252',
            borderWidth: 1,
          },
          {
            label: 'Lines of Code Accepted',
            data: this.usageData.personHourlyMetrics.map((item: PersonHourlyMetric) => item.linesOfCodeAccepted),
            backgroundColor: '#4ECDC4',
            borderColor: '#00BCD4',
            borderWidth: 1,
          },
        ],
      };
    }
  }
}
