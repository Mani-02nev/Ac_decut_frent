import { useState } from 'react';
import {
    Box,
    Typography,
    Card,
    Button,
    TextField,
    InputAdornment,
    Table,
    TableBody,
    TableCell,
    TableContainer,
    TableHead,
    TableRow,
    IconButton,
    Menu,
    MenuItem,
    ListItemIcon,
    Stack,
    CircularProgress,
    Pagination,
    Tabs,
    Tab,
    LinearProgress,
} from '@mui/material';
import {
    Add as AddIcon,
    Search as SearchIcon,
    MoreVert as MoreVertIcon,
    Edit as EditIcon,
    Delete as DeleteIcon,
    Download as DownloadIcon,
} from '@mui/icons-material';
import StatusChip from '../components/StatusChip';
import { exportToCSV } from '../utils/export';

interface Material {
    id: string;
    code: string;
    name: string;
    category: string;
    stock: number;
    unit: string;
    minStock: number;
    price: number;
    supplier: string;
    lastRestock: string;
}

export default function Materials() {
    const [loading] = useState(false);
    const [tabValue, setTabValue] = useState(0);
    const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);

    // Mock data for AC Duct manufacturing materials
    const materials: Material[] = [
        {
            id: '1',
            code: 'GI-0.8',
            name: 'GI Sheet 0.8mm (4x8)',
            category: 'Raw Metal',
            stock: 450,
            unit: 'Sheets',
            minStock: 100,
            price: 125.00,
            supplier: 'Emirates Steel',
            lastRestock: '2024-03-01'
        },
        {
            id: '2',
            code: 'GI-1.0',
            name: 'GI Sheet 1.0mm (4x8)',
            category: 'Raw Metal',
            stock: 85,
            unit: 'Sheets',
            minStock: 100,
            price: 155.00,
            supplier: 'Emirates Steel',
            lastRestock: '2024-02-20'
        },
        {
            id: '3',
            code: 'FL-30',
            name: 'Duct Flange 30mm',
            category: 'Accessories',
            stock: 1200,
            unit: 'Meters',
            minStock: 500,
            price: 4.50,
            supplier: 'Jindal Saw',
            lastRestock: '2024-03-10'
        },
        {
            id: '4',
            code: 'CNR-30',
            name: 'Duct Corners 30mm',
            category: 'Accessories',
            stock: 5000,
            unit: 'Pcs',
            minStock: 1000,
            price: 0.85,
            supplier: 'Jindal Saw',
            lastRestock: '2024-03-12'
        },
        {
            id: '5',
            code: 'INS-FG-25',
            name: 'Fiberglass Insulation 25mm',
            category: 'Insulation',
            stock: 65,
            unit: 'Rolls',
            minStock: 50,
            price: 180.00,
            supplier: 'Kimmco',
            lastRestock: '2024-03-05'
        },
        {
            id: '6',
            code: 'ADH-GL',
            name: 'Duct Adhesive (Glue)',
            category: 'Consumables',
            stock: 40,
            unit: 'Drums',
            minStock: 20,
            price: 210.00,
            supplier: 'Hira Industries',
            lastRestock: '2024-02-28'
        },
        {
            id: '7',
            code: 'SLT-GR',
            name: 'Duct Sealant (Grey)',
            category: 'Consumables',
            stock: 150,
            unit: 'Cartridge',
            minStock: 100,
            price: 12.00,
            supplier: 'Hira Industries',
            lastRestock: '2024-03-14'
        }
    ];

    const handleMenuOpen = (event: React.MouseEvent<HTMLElement>) => {
        setAnchorEl(event.currentTarget);
    };

    const handleMenuClose = () => {
        setAnchorEl(null);
    };

    const handleTabChange = (_event: React.SyntheticEvent, newValue: number) => {
        setTabValue(newValue);
    };

    const handleExport = () => {
        exportToCSV(materials, 'inventory_list');
    };

    const getStockStatus = (stock: number, min: number) => {
        if (stock <= min / 2) return 'Critical';
        if (stock <= min) return 'Low';
        return 'Good';
    };

    const getStockColor = (status: string) => {
        switch (status) {
            case 'Critical': return 'error';
            case 'Low': return 'warning';
            default: return 'success';
        }
    };

    return (
        <Box>
            {/* Header */}
            <Box display="flex" justifyContent="space-between" alignItems="center" mb={4}>
                <Box>
                    <Typography variant="h4" fontWeight={700} gutterBottom>
                        Materials Inventory
                    </Typography>
                    <Typography variant="body1" color="text.secondary">
                        Manage raw materials, accessories, and consumables.
                    </Typography>
                </Box>
                <Button
                    variant="contained"
                    startIcon={<AddIcon />}
                    size="large"
                >
                    Add Item
                </Button>
            </Box>

            {/* Filters & Tabs */}
            <Card sx={{ mb: 4 }}>
                <Box sx={{ borderBottom: 1, borderColor: 'divider' }}>
                    <Tabs value={tabValue} onChange={handleTabChange}>
                        <Tab label="All Items" />
                        <Tab label="Raw Metal" />
                        <Tab label="Accessories" />
                        <Tab label="Insulation" />
                        <Tab label="Consumables" />
                    </Tabs>
                </Box>
                <Box p={2}>
                    <Stack direction="row" spacing={2} alignItems="center">
                        <TextField
                            placeholder="Search by code or name..."
                            size="small"
                            sx={{ width: 350 }}
                            InputProps={{
                                startAdornment: (
                                    <InputAdornment position="start">
                                        <SearchIcon color="action" />
                                    </InputAdornment>
                                ),
                            }}
                        />
                        <Box flexGrow={1} />
                        <Button variant="outlined" color="inherit" startIcon={<DownloadIcon />} onClick={handleExport}>
                            Export Inventory
                        </Button>
                    </Stack>
                </Box>
            </Card>

            {/* Table */}
            <Card>
                <TableContainer>
                    <Table>
                        <TableHead>
                            <TableRow>
                                <TableCell>Item Details</TableCell>
                                <TableCell>Category</TableCell>
                                <TableCell>Stock Level</TableCell>
                                <TableCell>Unit Price</TableCell>
                                <TableCell>Supplier</TableCell>
                                <TableCell>Last Restock</TableCell>
                                <TableCell align="right">Actions</TableCell>
                            </TableRow>
                        </TableHead>
                        <TableBody>
                            {loading ? (
                                <TableRow>
                                    <TableCell colSpan={7} align="center" sx={{ py: 3 }}>
                                        <CircularProgress />
                                    </TableCell>
                                </TableRow>
                            ) : (
                                materials.map((item) => {
                                    const status = getStockStatus(item.stock, item.minStock);
                                    const stockPercent = Math.min((item.stock / (item.minStock * 2)) * 100, 100);

                                    return (
                                        <TableRow key={item.id} hover>
                                            <TableCell>
                                                <Box>
                                                    <Typography variant="subtitle2" fontWeight={600}>
                                                        {item.name}
                                                    </Typography>
                                                    <Typography variant="caption" color="text.secondary" fontFamily="monospace">
                                                        {item.code}
                                                    </Typography>
                                                </Box>
                                            </TableCell>
                                            <TableCell>
                                                <Typography variant="body2">{item.category}</Typography>
                                            </TableCell>
                                            <TableCell sx={{ minWidth: 200 }}>
                                                <Box display="flex" justifyContent="space-between" mb={0.5}>
                                                    <Typography variant="body2" fontWeight={600}>
                                                        {item.stock} <Typography component="span" variant="caption" color="text.secondary">{item.unit}</Typography>
                                                    </Typography>
                                                    <StatusChip status={status} type={getStockColor(status) as any} />
                                                </Box>
                                                <LinearProgress
                                                    variant="determinate"
                                                    value={stockPercent}
                                                    color={getStockColor(status) as any}
                                                    sx={{ height: 6, borderRadius: 3, bgcolor: 'action.hover' }}
                                                />
                                            </TableCell>
                                            <TableCell>
                                                <Typography variant="body2" fontWeight={600}>
                                                    AED {item.price.toFixed(2)}
                                                </Typography>
                                            </TableCell>
                                            <TableCell>
                                                <Typography variant="body2" color="text.secondary">
                                                    {item.supplier}
                                                </Typography>
                                            </TableCell>
                                            <TableCell>
                                                <Typography variant="body2">
                                                    {item.lastRestock}
                                                </Typography>
                                            </TableCell>
                                            <TableCell align="right">
                                                <IconButton onClick={handleMenuOpen}>
                                                    <MoreVertIcon />
                                                </IconButton>
                                            </TableCell>
                                        </TableRow>
                                    );
                                })
                            )}
                        </TableBody>
                    </Table>
                </TableContainer>
                <Box p={2} display="flex" justifyContent="center">
                    <Pagination count={5} color="primary" />
                </Box>
            </Card>

            <Menu
                anchorEl={anchorEl}
                open={Boolean(anchorEl)}
                onClose={handleMenuClose}
                PaperProps={{
                    elevation: 1,
                    sx: { minWidth: 150 }
                }}
            >
                <MenuItem onClick={handleMenuClose}>
                    <ListItemIcon>
                        <EditIcon fontSize="small" />
                    </ListItemIcon>
                    Edit Item
                </MenuItem>
                <MenuItem onClick={handleMenuClose}>
                    <ListItemIcon>
                        <HistoryIcon fontSize="small" />
                    </ListItemIcon>
                    Stock History
                </MenuItem>
                <MenuItem onClick={handleMenuClose} sx={{ color: 'error.main' }}>
                    <ListItemIcon>
                        <DeleteIcon fontSize="small" color="error" />
                    </ListItemIcon>
                    Delete
                </MenuItem>
            </Menu>
        </Box>
    );
}
// Helper component for history icon to avoid import error if unused elsewhere
import { History as HistoryIcon } from '@mui/icons-material';
