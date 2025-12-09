import { Box, Typography, Card, CardContent, Button } from '@mui/material';
import { Add as AddIcon } from '@mui/icons-material';

export default function Production() {
    return (
        <Box>
            <Box display="flex" justifyContent="space-between" alignItems="center" mb={3}>
                <Typography variant="h4" fontWeight={600}>
                    Production
                </Typography>
                <Button variant="contained" startIcon={<AddIcon />}>
                    Create Job Card
                </Button>
            </Box>
            <Card>
                <CardContent>
                    <Typography variant="body1" color="text.secondary">
                        Production management interface will be displayed here.
                        <br />
                        Features: List, Create, Update production jobs with status tracking.
                    </Typography>
                </CardContent>
            </Card>
        </Box>
    );
}
