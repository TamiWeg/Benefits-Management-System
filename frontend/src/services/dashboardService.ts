import api from './api';

export interface CardIssuanceStatistics {
  issuedCount: number;
  notIssuedCount: number;
  totalCount: number;
  issuedPercentage: number;
  notIssuedPercentage: number;
}

export interface RepresentativeProduction {
  userId: number;
  representativeName: string;
  cardsProduced: number;
}

export interface UserStatistics {
  totalUsers: number;
  activeAdmins: number;
  activeCoordinators: number;
  activeClerks: number;
}

export interface DashboardStatistics {
  cardIssuanceStats: CardIssuanceStatistics;
  representativeProduction: RepresentativeProduction[];
  userStats: UserStatistics;
}

export const dashboardService = {
  async getCardIssuanceStatistics(): Promise<CardIssuanceStatistics> {
    const response = await api.get('/dashboard/card-statistics');
    return response.data;
  },

  async getRepresentativeProduction(): Promise<RepresentativeProduction[]> {
    const response = await api.get('/dashboard/representative-production');
    return response.data;
  },

  async getUserStatistics(): Promise<UserStatistics> {
    const response = await api.get('/dashboard/user-statistics');
    return response.data;
  },

  async getDashboardStatistics(): Promise<DashboardStatistics> {
    const response = await api.get('/dashboard/statistics');
    console.log('=== DASHBOARD STATISTICS RESPONSE ===');
    console.log('Full response:', response.data);
    console.log('UserStats property:', response.data.userStats);
    console.log('UserStats type:', typeof response.data.userStats);
    console.log('UserStats keys:', response.data.userStats ? Object.keys(response.data.userStats) : 'null/undefined');
    if (response.data.userStats) {
      console.log('TotalUsers:', response.data.userStats.totalUsers);
      console.log('ActiveAdmins:', response.data.userStats.activeAdmins);
      console.log('ActiveCoordinators:', response.data.userStats.activeCoordinators);
      console.log('ActiveClerks:', response.data.userStats.activeClerks);
    }
    console.log('=== END DASHBOARD DEBUG ===');
    return response.data;
  }
};