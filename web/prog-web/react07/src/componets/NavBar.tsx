import AppBar from '@mui/material/AppBar';
import Box from '@mui/material/Box';
import Toolbar from '@mui/material/Toolbar';
import Typography from '@mui/material/Typography';
import Button from '@mui/material/Button';
import { Home, Task } from '@mui/icons-material';
import { Link } from 'react-router';

export default function NavButton() {
  return (
    <Box sx={{ flexGrow: 1 }}>
      <AppBar position="static">
        <Toolbar>
        <Typography variant="h6" component="div" sx={{ flexGrow: 1 }}>
            My Application
          </Typography>
           <Button color='inherit' component={Link} to={'/'} startIcon={<Home color='inherit'></Home>}>Home</Button>
        <Button color='inherit' component={Link} to={'/posts'} startIcon={<Home color='inherit'></Home>}>Posts</Button>
        <Button color='inherit' component={Link} to={'/todos'} startIcon={<Task color='inherit'></Task>}>Todos</Button>

        </Toolbar>
      </AppBar>
    </Box>
    
  );
}
