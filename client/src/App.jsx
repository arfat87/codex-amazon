import { Box } from '@mui/material';
import { useRoutes } from 'react-router-dom';
import Navbar from './components/layout/Navbar.jsx';
import Footer from './components/layout/Footer.jsx';
import { routes } from './routes.jsx';

export default function App() {
  const element = useRoutes(routes);
  return (
    <Box sx={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      <Navbar />
      <Box component="main" sx={{ flex: 1 }}>
        {element}
      </Box>
      <Footer />
    </Box>
  );
}
