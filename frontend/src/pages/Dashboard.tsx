import {
    Box,
    Grid,
    Card,
    Typography,
    Stack,
    IconButton,
    Chip,
    Avatar,
    LinearProgress,
} from '@mui/material';
import {
    ShoppingCart as OrderIcon,
    MoreVert as MoreVertIcon,
    AttachMoney as AttachMoneyIcon,
    Description as DescriptionIcon,
    Inventory as InventoryIcon,
} from '@mui/icons-material';
import { useTheme } from '@mui/material/styles';

export default function Dashboard() {
    const theme = useTheme();

    const cards = [
        {
            title: 'Total Revenue',
            value: 'AED 1.2M',
            icon: <AttachMoneyIcon />,
            color: theme.palette.primary.main,
            trend: '+12%',
            trendColor: 'success.main',
        },
        {
            title: 'Active Projects',
            value: '24',
            icon: <OrderIcon />,
            color: theme.palette.info.main,
            trend: '+4',
            trendColor: 'info.main',
        },
        {
            title: 'Pending Quotes',
            value: '18',
            icon: <DescriptionIcon />,
            color: theme.palette.warning.main,
            trend: '5 Urgent',
            trendColor: 'warning.main',
        },
        {
            title: 'Low Stock Items',
            value: '3',
            icon: <InventoryIcon />,
            color: theme.palette.error.main,
            trend: 'Restock',
            trendColor: 'error.main',
        },
    ];

    return (
        <Box>
            <Box mb={4}>
                <Typography variant="h4" fontWeight={700} gutterBottom>
                    Dashboard
                </Typography>
                <Typography variant="body1" color="text.secondary">
                    Overview of your manufacturing and sales performance.
                </Typography>
            </Box>

            <Grid container spacing={3} mb={4}>
                {cards.map((card, index) => (
                    <Grid item xs={12} sm={6} md={3} key={index}>
                        <Card
                            sx={{
                                p: 3,
                                height: '100%',
                                display: 'flex',
                                flexDirection: 'column',
                                justifyContent: 'space-between',
                                position: 'relative',
                                overflow: 'hidden',
                            }}
                        >
                            <Box
                                sx={{
                                    position: 'absolute',
                                    top: -20,
                                    right: -20,
                                    width: 100,
                                    height: 100,
                                    borderRadius: '50%',
                                    bgcolor: card.color,
                                    opacity: 0.1,
                                }}
                            />
                            <Box display="flex" justifyContent="space-between" alignItems="flex-start">
                                <Avatar
                                    variant="rounded"
                                    sx={{
                                        bgcolor: card.color,
                                        boxShadow: `0 4px 12px ${card.color} 40`,
                                    }}
                                >
                                    {card.icon}
                                </Avatar>
                                <IconButton size="small">
                                    <MoreVertIcon fontSize="small" />
                                </IconButton>
                            </Box>
                            <Box mt={3}>
                                <Typography variant="h4" fontWeight={700}>
                                    {card.value}
                                </Typography>
                                <Typography variant="body2" color="text.secondary" fontWeight={500}>
                                    {card.title}
                                </Typography>
                            </Box>
                            <Box mt={2} display="flex" alignItems="center" gap={1}>
                                <Chip
                                    label={card.trend}
                                    size="small"
                                    sx={{
                                        bgcolor: index === 3 ? 'error.lighter' : 'success.lighter',
                                        color: card.trendColor,
                                        fontWeight: 700,
                                        height: 24,
                                    }}
                                />
                                {index !== 3 && (
                                    <Typography variant="caption" color="text.secondary">
                                        vs last month
                                    </Typography>
                                )}
                            </Box>
                        </Card>
                    </Grid>
                ))}
            </Grid>

            <Grid container spacing={3}>
                <Grid item xs={12} md={8}>
                    <Card sx={{ p: 3, height: '100%' }}>
                        <Box display="flex" justifyContent="space-between" alignItems="center" mb={3}>
                            <Typography variant="h6" fontWeight={700}>
                                Recent Quotations
                            </Typography>
                            <Typography variant="body2" color="primary" sx={{ cursor: 'pointer' }}>
                                View All
                            </Typography>
                        </Box>
                        <Stack spacing={3}>
                            {[
                                {
                                    client: 'EMAAR Properties',
                                    project: 'Dubai Hills Mall Ext.',
                                    amount: 'AED 450,000',
                                    status: 'Sent',
                                    color: 'info.main'
                                },
                                {
                                    client: 'DAMAC Properties',
                                    project: 'Damac Hills 2',
                                    amount: 'AED 125,000',
                                    status: 'Draft',
                                    color: 'text.secondary'
                                },
                                {
                                    client: 'Al Futtaim Eng.',
                                    project: 'Festival City Reno.',
                                    amount: 'AED 89,000',
                                    status: 'Approved',
                                    color: 'success.main'
                                },
                            ].map((item, i) => (
                                <Box key={i} display="flex" alignItems="center" justifyContent="space-between">
                                    <Box display="flex" alignItems="center" gap={2}>
                                        <Avatar sx={{ bgcolor: 'background.neutral', color: 'text.primary' }}>
                                            {item.client[0]}
                                        </Avatar>
                                        <Box>
                                            <Typography variant="subtitle2" fontWeight={600}>
                                                {item.project}
                                            </Typography>
                                            <Typography variant="caption" color="text.secondary">
                                                {item.client}
                                            </Typography>
                                        </Box>
                                    </Box>
                                    <Box textAlign="right">
                                        <Typography variant="subtitle2" fontWeight={700}>
                                            {item.amount}
                                        </Typography>
                                        <Typography variant="caption" color={item.color} fontWeight={600}>
                                            {item.status}
                                        </Typography>
                                    </Box>
                                </Box>
                            ))}
                        </Stack>
                    </Card>
                </Grid>
                <Grid item xs={12} md={4}>
                    <Card sx={{ p: 3, height: '100%' }}>
                        <Box display="flex" justifyContent="space-between" alignItems="center" mb={3}>
                            <Typography variant="h6" fontWeight={700}>
                                Inventory Status
                            </Typography>
                            <IconButton size="small">
                                <MoreVertIcon />
                            </IconButton>
                        </Box>
                        <Stack spacing={4}>
                            {[
                                { label: 'GI Sheets 0.8mm', value: 85, color: 'success' },
                                { label: 'Duct Flanges', value: 65, color: 'info' },
                                { label: 'Insulation', value: 30, color: 'warning' },
                                { label: 'Sealant', value: 90, color: 'success' },
                                { label: 'Adhesive 20L', value: 15, color: 'error' },
                            ].map((item, i) => (
                                <Box key={i}>
                                    <Box display="flex" justifyContent="space-between" mb={1}>
                                        <Typography variant="body2" fontWeight={600}>
                                            {item.label}
                                        </Typography>
                                        <Typography variant="caption" color="text.secondary">
                                            {item.value}%
                                        </Typography>
                                    </Box>
                                    <LinearProgress
                                        variant="determinate"
                                        value={item.value}
                                        color={item.color as any}
                                        sx={{ height: 6, borderRadius: 3 }}
                                    />
                                </Box>
                            ))}
                        </Stack>
                    </Card>
                </Grid>
            </Grid>
        </Box>
    );
}
