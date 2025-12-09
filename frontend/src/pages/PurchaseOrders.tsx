import { Box, Typography, Card, CardContent, Button } from '@mui/material';
import { Add as AddIcon } from '@mui/icons-material';

export default function PurchaseOrders() {
    return (
        <Box>
            <Box display="flex" justifyContent="space-between" alignItems="center" mb={3}>
                <Typography variant="h4" fontWeight={600}>
                    Purchase Orders
                </Typography>
                <Button variant="contained" startIcon={<AddIcon />}>
                    Create Purchase Order
                </Button>
            </Box>
            <Card>
                <CardContent>
                    <Typography variant="body1" color="text.secondary">
                        Purchase order management interface will be displayed here.
                        <br />
                        Features: List, Create, Edit POs to suppliers with PDF generation.
                    </Typography>
                </CardContent>
            </Card>
        </Box>
    );
}
