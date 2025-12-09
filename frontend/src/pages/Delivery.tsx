import { Box, Typography, Card, CardContent, Button } from '@mui/material';
import { Add as AddIcon } from '@mui/icons-material';

export default function Delivery() {
    return (
        <Box>
            <Box display="flex" justifyContent="space-between" alignItems="center" mb={3}>
                <Typography variant="h4" fontWeight={600}>
                    Delivery Challans
                </Typography>
                <Button variant="contained" startIcon={<AddIcon />}>
                    Create Delivery Challan
                </Button>
            </Box>
            <Card>
                <CardContent>
                    <Typography variant="body1" color="text.secondary">
                        Delivery challan management interface will be displayed here.
                        <br />
                        Features: List, Create delivery challans with PDF generation.
                    </Typography>
                </CardContent>
            </Card>
        </Box>
    );
}
