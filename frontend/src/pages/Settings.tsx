import { Box, Typography, Card, CardContent } from '@mui/material';

export default function Settings() {
    return (
        <Box>
            <Typography variant="h4" fontWeight={600} gutterBottom>
                Settings
            </Typography>
            <Typography variant="body1" color="text.secondary" sx={{ mb: 4 }}>
                Configure system settings and preferences
            </Typography>

            <Card>
                <CardContent>
                    <Typography variant="body1" color="text.secondary">
                        Settings interface will be displayed here.
                        <br />
                        Features: Company profile, VAT configuration, quotation terms, and user management.
                    </Typography>
                </CardContent>
            </Card>
        </Box>
    );
}
