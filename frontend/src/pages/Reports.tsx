import { Box, Typography, Card, CardContent, Grid, Button } from '@mui/material';
import { Download as DownloadIcon } from '@mui/icons-material';

export default function Reports() {
    return (
        <Box>
            <Typography variant="h4" fontWeight={600} gutterBottom>
                Reports & Analytics
            </Typography>
            <Typography variant="body1" color="text.secondary" sx={{ mb: 4 }}>
                Generate and export various business reports
            </Typography>

            <Grid container spacing={3}>
                <Grid item xs={12} md={6}>
                    <Card>
                        <CardContent>
                            <Typography variant="h6" gutterBottom fontWeight={600}>
                                Inquiry Report
                            </Typography>
                            <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
                                Daily, weekly, and monthly inquiry statistics
                            </Typography>
                            <Button variant="outlined" startIcon={<DownloadIcon />}>
                                Generate Report
                            </Button>
                        </CardContent>
                    </Card>
                </Grid>

                <Grid item xs={12} md={6}>
                    <Card>
                        <CardContent>
                            <Typography variant="h6" gutterBottom fontWeight={600}>
                                Quotation Report
                            </Typography>
                            <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
                                Quotation conversion and value analysis
                            </Typography>
                            <Button variant="outlined" startIcon={<DownloadIcon />}>
                                Generate Report
                            </Button>
                        </CardContent>
                    </Card>
                </Grid>

                <Grid item xs={12} md={6}>
                    <Card>
                        <CardContent>
                            <Typography variant="h6" gutterBottom fontWeight={600}>
                                Sales Report
                            </Typography>
                            <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
                                Sales orders and revenue analysis
                            </Typography>
                            <Button variant="outlined" startIcon={<DownloadIcon />}>
                                Generate Report
                            </Button>
                        </CardContent>
                    </Card>
                </Grid>

                <Grid item xs={12} md={6}>
                    <Card>
                        <CardContent>
                            <Typography variant="h6" gutterBottom fontWeight={600}>
                                VAT Report
                            </Typography>
                            <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
                                Monthly VAT summary for compliance
                            </Typography>
                            <Button variant="outlined" startIcon={<DownloadIcon />}>
                                Generate Report
                            </Button>
                        </CardContent>
                    </Card>
                </Grid>
            </Grid>
        </Box>
    );
}
