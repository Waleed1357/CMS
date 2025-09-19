import React, { useState, useEffect } from 'react';
import {
  Box,
  Typography,
  Button,
  Slider,
  Alert,
  Card,
  CardContent,
  Grid,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  IconButton,
  Chip,
  Divider,
} from '@mui/material';
import { Delete as DeleteIcon } from '@mui/icons-material';
import { flightMarginService } from '../../services/adminService';
import type { FlightMargin } from '../../types/admin';

const FlightMarginManagement: React.FC = () => {
  const [marginPercentage, setMarginPercentage] = useState(15);
  const [flightMargins, setFlightMargins] = useState<FlightMargin[]>([]);
  const [loading, setLoading] = useState(false);

  const regions = ['Asia', 'Caribbean', 'Europe', 'Middle East', 'Africa', 'Americas'];

  // Load existing flight margins on component mount
  useEffect(() => {
    loadFlightMargins();
  }, []);

  const loadFlightMargins = async () => {
    try {
      setLoading(true);
      const margins = await flightMarginService.getFlightMargins();
      setFlightMargins(margins);
    } catch (error) {
      console.error('Error loading flight margins:', error);
    } finally {
      setLoading(false);
    }
  };

  const calculateExamplePrice = (basePrice: number, marginPercentage: number) => {
    return basePrice * (1 + marginPercentage / 100);
  };

  const handleApplyToAllRegions = async () => {
    const confirmMessage = `Are you sure you want to apply ${marginPercentage}% margin to all ${regions.length} regions?\n\nThis will replace any existing margins.`;
    
    if (!window.confirm(confirmMessage)) {
      return;
    }

    try {
      // First, delete all existing margins to avoid duplicates
      const existingMargins = await flightMarginService.getFlightMargins();
      for (const margin of existingMargins) {
        await flightMarginService.deleteFlightMargin(margin.id);
      }

      // Then create new margins for all regions with the same percentage
      const newMargins = regions.map(region => ({
        region,
        destination: '',
        marginPercentage,
        updatedBy: 'admin',
      }));

      for (const marginData of newMargins) {
        await flightMarginService.createFlightMargin(marginData);
      }

      alert(`Successfully applied ${marginPercentage}% margin to all ${regions.length} regions!`);
      setMarginPercentage(15);
      // Refresh the list after applying margins
      loadFlightMargins();
    } catch (error) {
      console.error('Error applying margins to all regions:', error);
      alert('Failed to apply margins. Please try again.');
    }
  };

  const handleDeleteMargin = async (marginId: string) => {
    if (window.confirm('Are you sure you want to delete this margin?')) {
      try {
        await flightMarginService.deleteFlightMargin(marginId);
        loadFlightMargins();
        alert('Margin deleted successfully!');
      } catch (error) {
        console.error('Error deleting margin:', error);
        alert('Failed to delete margin. Please try again.');
      }
    }
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-GB', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  return (
    <Box p={3}>
      <Typography variant="h4" gutterBottom>
        Flight Margin Management
      </Typography>

      <Grid container spacing={3}>
        {/* Apply Margins Form */}
        <Grid item xs={12} md={6}>
          <Card>
            <CardContent>
              <Typography variant="h5" gutterBottom>
                Apply Flight Margin to All Regions
              </Typography>

              <Box display="flex" flexDirection="column" gap={3} mt={2}>
                {/* Margin Percentage Slider */}
                <Box>
                  <Typography gutterBottom>
                    Margin Percentage: {marginPercentage}%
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
                  This will apply the same {marginPercentage}% margin to all {regions.length} regions. Existing margins will be replaced.
                </Alert>

                {/* Price Preview */}
                <Card sx={{ bgcolor: 'grey.50' }}>
                  <CardContent>
                    <Typography variant="h6" gutterBottom>
                      Price Preview
                    </Typography>
                    <Grid container spacing={2}>
                      {[500, 1000, 2000].map(basePrice => (
                        <Grid item xs={4} key={basePrice}>
                          <Typography variant="body2" color="textSecondary">
                            Base: £{basePrice}
                          </Typography>
                          <Typography variant="h6" color="success.main">
                            Final: £{calculateExamplePrice(basePrice, marginPercentage).toFixed(0)}
                          </Typography>
                        </Grid>
                      ))}
                    </Grid>
                  </CardContent>
                </Card>

                {/* Apply Button */}
                <Button
                  variant="contained"
                  color="primary"
                  size="large"
                  onClick={handleApplyToAllRegions}
                >
                  Apply to All Regions
                </Button>
              </Box>
            </CardContent>
          </Card>
        </Grid>

        {/* Existing Margins List */}
        <Grid item xs={12} md={6}>
          <Card>
            <CardContent>
              <Box display="flex" justifyContent="space-between" alignItems="center" mb={2}>
                <Typography variant="h5">
                  Current Flight Margins
                </Typography>
                <Button
                  variant="outlined"
                  size="small"
                  onClick={loadFlightMargins}
                  disabled={loading}
                >
                  Refresh
                </Button>
              </Box>

              <Divider sx={{ mb: 2 }} />

              {loading ? (
                <Typography>Loading margins...</Typography>
              ) : flightMargins.length === 0 ? (
                <Alert severity="info">
                  No flight margins have been applied yet. Use the form to apply margins to regions.
                </Alert>
              ) : (
                <TableContainer component={Paper} sx={{ maxHeight: 400 }}>
                  <Table stickyHeader>
                    <TableHead>
                      <TableRow>
                        <TableCell>Region</TableCell>
                        <TableCell>Margin</TableCell>
                        <TableCell>Updated By</TableCell>
                        <TableCell>Updated At</TableCell>
                        <TableCell align="center">Actions</TableCell>
                      </TableRow>
                    </TableHead>
                    <TableBody>
                      {flightMargins.map((margin) => (
                        <TableRow key={margin.id} hover>
                          <TableCell>
                            <Chip 
                              label={margin.region} 
                              color="primary" 
                              variant="outlined"
                              size="small"
                            />
                          </TableCell>
                          <TableCell>
                            <Typography variant="body2" fontWeight="bold">
                              {margin.marginPercentage}%
                            </Typography>
                          </TableCell>
                          <TableCell>
                            <Typography variant="body2">
                              {margin.updatedBy}
                            </Typography>
                          </TableCell>
                          <TableCell>
                            <Typography variant="body2" color="textSecondary">
                              {formatDate(margin.updatedAt)}
                            </Typography>
                          </TableCell>
                          <TableCell align="center">
                            <IconButton
                              size="small"
                              color="error"
                              onClick={() => handleDeleteMargin(margin.id)}
                              title="Delete margin"
                            >
                              <DeleteIcon fontSize="small" />
                            </IconButton>
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </TableContainer>
              )}
            </CardContent>
          </Card>
        </Grid>
      </Grid>
    </Box>
  );
};

export default FlightMarginManagement;
