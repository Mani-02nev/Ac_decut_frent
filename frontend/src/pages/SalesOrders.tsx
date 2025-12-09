import { Box, Typography, Card, CardContent, Button } from '@mui/material';
import { Add as AddIcon } from '@mui/icons-material';

export default function SalesOrders() {
    return (
        <Box>
            <Box display="flex" justifyContent="space-between" alignItems="center" mb={3}>
                <Typography variant="h4" fontWeight={600}>
                    Sales Orders
                </Typography>
                <Button variant="contained" startIcon={<AddIcon />}>
                    Create Sales Order
                </Button>
            </Box>
            <Card>
                <CardContent>
                    <Typography variant="body1" color="text.secondary">
                        Sales order management interface will be displayed here.
                        <br />
                        Features: List, Create, Edit sales orders from accepted quotations with PO details.
                    </Typography>
                </CardContent>
            </Card>
        </Box>
    );
}
