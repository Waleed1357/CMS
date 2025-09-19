import React, { useState } from 'react';
import {
  Box,
  Typography,
  Button,
  Slider,
  Alert,
  Card,
  CardContent,
  Grid,
} from '@mui/material';
import { TrendingUp } from '@mui/icons-material';

const PackageMarginManagement: React.FC = () => {
  const [marginPercentage, setMarginPercentage] = useState(15);

  const regions = ['Asia', 'Caribbean', 'Europe', 'Middle East', 'Africa', 'Americas'];

  const calculateExamplePrice = (basePrice: number, marginPercentage: number) => {
    return basePrice * (1 + marginPercentage / 100);
  };

  const handleApplyToAllRegions = () => {
    alert(`Applied ${marginPercentage}% margin to all ${regions.length} regions:\n${regions.join(', ')}`);
  };

  return (
    <Box
      display="flex"
      flexDirection="column"
      justifyContent="center"
      alignItems="center"
      height="100vh"
      p={3}
    >
      <Box maxWidth={600} width="100%">
        <Box display="flex" justifyContent="center" alignItems="center" gap={2} mb={3}>
          <TrendingUp sx={{ fontSize: 32, color: 'primary.main' }} />
          <Typography variant="h4" textAlign="center">
            Apply Flights & Hotel Margin to All Regions
          </Typography>
        </Box>

        <Box display="flex" flexDirection="column" gap={3} mt={2}>
          {/* Margin Percentage Slider */}
          <Box>
            <Typography gutterBottom>
              Flights & Hotel Margin: {marginPercentage}%
            </Typography>
            <Slider
              value={marginPercentage}
              onChange={(_, value) => setMarginPercentage(value as number)}
              min={0}
              max={50}
              step={0.5}
              marks={[
                { value: 0, label: '0%' },
                { value: 10, label: '10%' },
                { value: 20, label: '20%' },
                { value: 30, label: '30%' },
                { value: 50, label: '50%' },
              ]}
              valueLabelDisplay="auto"
            />
          </Box>

          {/* Info */}
          <Alert severity="info">
            This will apply the margin percentage to all {regions.length} regions. Existing margins will be replaced.
          </Alert>

          {/* Price Preview */}
          <Card sx={{ bgcolor: 'grey.50' }}>
            <CardContent>
              <Typography variant="h6" gutterBottom>
                Price Preview
              </Typography>
              <Grid container spacing={2}>
                <Grid item xs={12} md={4}>
                  <Typography variant="body2" color="textSecondary">
                    Flight Base Price: £500
                  </Typography>
                  <Typography variant="h6">
                    Final Price: £{calculateExamplePrice(500, marginPercentage).toFixed(2)}
                  </Typography>
                </Grid>
                <Grid item xs={12} md={4}>
                  <Typography variant="body2" color="textSecondary">
                    Hotel Base Price: £300
                  </Typography>
                  <Typography variant="h6">
                    Final Price: £{calculateExamplePrice(300, marginPercentage).toFixed(2)}
                  </Typography>
                </Grid>
                <Grid item xs={12} md={4}>
                  <Typography variant="body2" color="textSecondary">
                    Total Package Price
                  </Typography>
                  <Typography variant="h6" color="primary">
                    £{(calculateExamplePrice(500, marginPercentage) + 
                        calculateExamplePrice(300, marginPercentage)).toFixed(2)}
                  </Typography>
                </Grid>
              </Grid>
            </CardContent>
          </Card>

          {/* Apply Button */}
          <Button
            variant="contained"
            color="primary"
            onClick={handleApplyToAllRegions}
            sx={{ width: '200px', mx: 'auto' }}
          >
            Apply to All Regions
          </Button>
        </Box>
      </Box>
    </Box>
  );
};

export default PackageMarginManagement;
