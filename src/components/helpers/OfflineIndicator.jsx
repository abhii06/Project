import { useState, useEffect } from 'react';
import { 
  Box, 
  Typography, 
  Button, 
  keyframes, 
  useTheme 
} from '@mui/material';
import RefreshIcon from '@mui/icons-material/Refresh';

const pulse = keyframes`
  0% {
    opacity: 0.6;
  }
  50% {
    opacity: 1;
  }
  100% {
    opacity: 0.6;
  }
`;

const orbit = keyframes`
  from {
    transform: rotate(0deg) translateX(100px) rotate(0deg);
  }
  to {
    transform: rotate(360deg) translateX(100px) rotate(-360deg);
  }
`;

export default function OfflineIndicator() {
  const [isOnline, setIsOnline] = useState(navigator.onLine);
  const theme = useTheme();
  
  useEffect(() => {
    const handleOnline = () => setIsOnline(true);
    const handleOffline = () => setIsOnline(false);
    
    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);
    
    return () => {
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
    };
  }, []);
  
  // If online, don't show anything
  if (isOnline) {
    return null;
  }
  
  // Generate random stars
  const generateStars = (count) => {
    const stars = [];
    for (let i = 0; i < count; i++) {
      stars.push(
        <Box
          key={i}
          sx={{
            position: 'absolute',
            width: `${Math.random() * 3 + 1}px`,
            height: `${Math.random() * 3 + 1}px`,
            backgroundColor: 'white',
            borderRadius: '50%',
            top: `${Math.random() * 100}%`,
            left: `${Math.random() * 100}%`,
            animation: `${pulse} ${Math.random() * 3 + 1}s infinite`,
          }}
        />
      );
    }
    return stars;
  };

  return (
    <Box
      sx={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        // background: `linear-gradient(to bottom, ${theme.palette.primary.dark}, #1a237e)`,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        zIndex: 99999,
      }}
    >
      {/* Animation container */}
      <Box
        sx={{
          position: 'relative',
          width: 256,
          height: 256,
          mb: 4,
        }}
      >
        {/* Orbiting planet */}
        <Box
          sx={{
            position: 'absolute',
            width: 32,
            height: 32,
            borderRadius: '50%',
            backgroundColor: theme.palette.info.light,
            boxShadow: theme.shadows[4],
            animation: `${orbit} 6s linear infinite`,
            transformOrigin: 'center center',
            left: 'calc(50% - 16px)',
            top: 'calc(50% - 60px)',
          }}
        />
        
        {/* Main planet */}
        <Box
          sx={{
            position: 'absolute',
            top: '50%',
            left: '50%',
            width: 128,
            height: 128,
            borderRadius: '50%',
            background: `linear-gradient(to bottom right, ${theme.palette.primary.light}, ${theme.palette.secondary.main})`,
            transform: 'translate(-50%, -50%)',
            boxShadow: theme.shadows[10],
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          <Box
            sx={{
              width: 96,
              height: 96,
              borderRadius: '50%',
              background: `linear-gradient(to bottom right, ${theme.palette.primary.dark}, ${theme.palette.primary.main})`,
              opacity: 0.4,
            }}
          />
        </Box>
        
        {/* Rings */}
        <Box
          sx={{
            position: 'absolute',
            top: '50%',
            left: '50%',
            width: 192,
            height: 80,
            border: `2px solid ${theme.palette.secondary.light}`,
            borderRadius: '50%',
            transform: 'translate(-50%, -50%) rotate(45deg)',
            opacity: 0.3,
          }}
        />
        <Box
          sx={{
            position: 'absolute',
            top: '50%',
            left: '50%',
            width: 224,
            height: 96,
            border: `2px solid ${theme.palette.primary.light}`,
            borderRadius: '50%',
            transform: 'translate(-50%, -50%) rotate(45deg)',
            opacity: 0.2,
          }}
        />
        
        {/* Stars */}
        {generateStars(20)}
      </Box>
      
      {/* Message */}
      <Typography variant="h4" component="h2" sx={{ color: 'white', fontWeight: 'bold', mb: 2 }}>
        No Internet Connection
      </Typography>
      <Typography variant="body1" sx={{ color: theme.palette.grey[200], textAlign: 'center', maxWidth: 400, px: 3 }}>
        We've lost connection to the internet. Please check your network and try again.
      </Typography>
      
      {/* Try again button */}
      <Button
        variant="contained"
        color="secondary"
        startIcon={<RefreshIcon />}
        onClick={() => window.location.reload()}
        sx={{
          mt: 4,
          px: 3,
          py: 1.5,
          borderRadius: 28,
          fontWeight: 500,
          transition: 'transform 0.3s',
          '&:hover': {
            transform: 'scale(1.05)',
          },
        }}
      >
        Try Again
      </Button>
    </Box>
  );
}