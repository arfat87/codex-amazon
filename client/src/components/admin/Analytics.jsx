import { BarChart } from '@mui/x-charts/BarChart';
import { dashboardMetrics } from '../../data/mockData.js';

export default function Analytics() {
  return (
    <BarChart
      height={300}
      xAxis={[{ scaleType: 'band', data: dashboardMetrics.categories.map((item) => item.name) }]}
      series={[{ data: dashboardMetrics.categories.map((item) => item.value), label: 'Category sales', color: '#FF9900' }]}
    />
  );
}
