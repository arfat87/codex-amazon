import { LineChart } from '@mui/x-charts/LineChart';
import { dashboardMetrics } from '../../data/mockData.js';

export default function SalesChart() {
  return (
    <LineChart
      height={260}
      dataset={dashboardMetrics.revenue}
      xAxis={[{ scaleType: 'point', dataKey: 'day' }]}
      series={[{ dataKey: 'value', label: 'Revenue', color: '#FF9900' }]}
    />
  );
}
