import { Box, Typography, Card, CardContent, Button } from '@mui/material';
import { Add as AddIcon } from '@mui/icons-material';

export default function Users() {
    return (
        <Box>
            <Box display="flex" justifyContent="space-between" alignItems="center" mb={3}>
                <Typography variant="h4" fontWeight={600}>
                    User Management
                </Typography>
                <Button variant="contained" startIcon={<AddIcon />}>
                    Add User
                </Button>
            </Box>
            <Card>
                <CardContent>
                    <Typography variant="body1" color="text.secondary">
                        User management interface will be displayed here.
                        <br />
                        Features: List, Create, Edit, Delete users with role-based access control.
                    </Typography>
                </CardContent>
            </Card>
        </Box>
    );
}
