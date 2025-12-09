import { Box, Typography, Card, CardContent, Button } from '@mui/material';
import { Add as AddIcon } from '@mui/icons-material';

export default function Invoices() {
    return (
        <Box>
            <Box display="flex" justifyContent="space-between" alignItems="center" mb={3}>
                <Typography variant="h4" fontWeight={600}>
                    Invoices
                </Typography>
                <Button variant="contained" startIcon={<AddIcon />}>
                    Create Invoice
                </Button>
            </Box>
            <Card>
                <CardContent>
                    <Typography variant="body1" color="text.secondary">
                        Invoice management interface will be displayed here.
                        <br />
                        Features: List, Create invoices with VAT, PDF generation, and payment tracking.
                    </Typography>
                </CardContent>
            </Card>
        </Box>
    );
}
