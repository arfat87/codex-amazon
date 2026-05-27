import { Box, Button, Grid, Link, Typography } from '@mui/material';
import { amazonColors } from '../../theme/amazonTheme.js';

const groups = [
  { title: 'Get to Know Us', links: ['About Amazon', 'Careers', 'Press Releases', 'Amazon Science'] },
  { title: 'Connect with Us', links: ['Facebook', 'Twitter', 'Instagram'] },
  { title: 'Make Money with Us', links: ['Sell on Amazon', 'Protect and Build Your Brand', 'Amazon Global Selling'] },
  { title: 'Let Us Help You', links: ['Your Account', 'Returns Centre', '100% Purchase Protection', 'Help'] }
];

export default function Footer() {
  return (
    <Box component="footer" sx={{ mt: 4 }}>
      <Button fullWidth onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} sx={{ bgcolor: '#37475A', color: 'white', borderRadius: 0, py: 1.4, '&:hover': { bgcolor: '#485769' } }}>
        Back to top
      </Button>
      <Box sx={{ bgcolor: amazonColors.secondaryNav, color: 'white', py: 4 }}>
        <Grid container spacing={3} className="amazon-page" sx={{ px: 2 }}>
          {groups.map((group) => (
            <Grid item xs={12} sm={6} md={3} key={group.title}>
              <Typography sx={{ fontWeight: 700, mb: 1 }}>{group.title}</Typography>
              {group.links.map((link) => (
                <Link key={link} display="block" underline="hover" sx={{ color: '#DDD', fontSize: 13, mb: 0.8 }}>
                  {link}
                </Link>
              ))}
            </Grid>
          ))}
        </Grid>
      </Box>
      <Box sx={{ bgcolor: amazonColors.darkNav, color: '#DDD', textAlign: 'center', py: 2 }}>
        <Typography sx={{ fontSize: 24, fontWeight: 800, color: 'white' }}>
          amazon<span style={{ color: amazonColors.primaryOrange }}>.</span>
        </Typography>
        <Typography variant="body2">Built as a full-stack ecommerce clone for development and testing.</Typography>
      </Box>
    </Box>
  );
}
