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
} from '@mui/material';
import {
    Add as AddIcon,
    Search as SearchIcon,
    MoreVert as MoreVertIcon,
    Edit as EditIcon,
    Download as DownloadIcon,
    PictureAsPdf as PdfIcon,
    CheckCircle as CheckCircleIcon,
    Email as EmailIcon,
} from '@mui/icons-material';
import StatusChip from '../components/StatusChip';
import { exportToCSV } from '../utils/export';

interface Quotation {
    id: string;
    quoteNo: string;
    inquiryRef: string;
    customer: string;
    project: string;
    amount: number;
    date: string;
    status: string;
    validUntil: string;
}

export default function Quotations() {
    const [loading] = useState(false);
    const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);

    const quotations: Quotation[] = [
        {
            id: '1',
            quoteNo: 'QT-2024-001',
            inquiryRef: 'INQ-2024-001',
            customer: 'EMAAR Properties',
            project: 'Dubai Hills Mall Extension',
            amount: 450000.00,
            date: '2024-03-20',
            status: 'Sent',
            validUntil: '2024-04-20'
        },
        {
            id: '2',
            quoteNo: 'QT-2024-002',
            inquiryRef: 'INQ-2024-003',
            customer: 'DAMAC Properties',
            project: 'Damac Hills 2',
            amount: 125000.50,
            date: '2024-03-18',
            status: 'Draft',
            validUntil: '2024-04-18'
        },
        {
            id: '3',
            quoteNo: 'QT-2024-003',
            inquiryRef: 'INQ-2024-004',
            customer: 'Al Futtaim Engineering',
            project: 'Festival City Renovation',
            amount: 89000.00,
            date: '2024-03-15',
            status: 'Approved',
            validUntil: '2024-04-15'
        }
    ];

    const handleMenuOpen = (event: React.MouseEvent<HTMLElement>) => {
        setAnchorEl(event.currentTarget);
    };

    const handleMenuClose = () => {
        setAnchorEl(null);
    };

    const handleExport = () => {
        exportToCSV(quotations, 'quotations_list');
    };

    const getStatusType = (status: string) => {
        switch (status) {
            case 'Approved': return 'success';
            case 'Sent': return 'info';
            case 'Draft': return 'default';
            case 'Rejected': return 'error';
            default: return 'default';
        }
    };

    return (
        <Box>
            {/* Header */}
            <Box display="flex" justifyContent="space-between" alignItems="center" mb={4}>
                <Box>
                    <Typography variant="h4" fontWeight={700} gutterBottom>
                        Quotations
                    </Typography>
                    <Typography variant="body1" color="text.secondary">
                        Create and manage project quotations and estimates.
                    </Typography>
                </Box>
                <Button
                    variant="contained"
                    startIcon={<AddIcon />}
                    size="large"
                >
                    Create Quotation
                </Button>
            </Box>

            {/* Filters */}
            <Card sx={{ mb: 4, p: 2 }}>
                <Stack direction="row" spacing={2} alignItems="center">
                    <TextField
                        placeholder="Search quotations..."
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
                        Export List
                    </Button>
                </Stack>
            </Card>

            {/* Table */}
            <Card>
                <TableContainer>
                    <Table>
                        <TableHead>
                            <TableRow>
                                <TableCell>Quotation Info</TableCell>
                                <TableCell>Customer & Project</TableCell>
                                <TableCell>Amount (AED)</TableCell>
                                <TableCell>Date</TableCell>
                                <TableCell>Status</TableCell>
                                <TableCell align="right">Actions</TableCell>
                            </TableRow>
                        </TableHead>
                        <TableBody>
                            {loading ? (
                                <TableRow>
                                    <TableCell colSpan={6} align="center" sx={{ py: 3 }}>
                                        <CircularProgress />
                                    </TableCell>
                                </TableRow>
                            ) : (
                                quotations.map((quote) => (
                                    <TableRow key={quote.id} hover>
                                        <TableCell>
                                            <Box>
                                                <Typography variant="subtitle2" fontWeight={600} fontFamily="monospace" color="primary">
                                                    {quote.quoteNo}
                                                </Typography>
                                                <Typography variant="caption" color="text.secondary">
                                                    Ref: {quote.inquiryRef}
                                                </Typography>
                                            </Box>
                                        </TableCell>
                                        <TableCell>
                                            <Box>
                                                <Typography variant="body2" fontWeight={600}>
                                                    {quote.customer}
                                                </Typography>
                                                <Typography variant="caption" color="text.secondary">
                                                    {quote.project}
                                                </Typography>
                                            </Box>
                                        </TableCell>
                                        <TableCell>
                                            <Typography variant="subtitle2" fontWeight={700}>
                                                {quote.amount.toLocaleString(undefined, { minimumFractionDigits: 2 })}
                                            </Typography>
                                        </TableCell>
                                        <TableCell>
                                            <Typography variant="body2">
                                                {quote.date}
                                            </Typography>
                                        </TableCell>
                                        <TableCell>
                                            <StatusChip
                                                status={quote.status}
                                                type={getStatusType(quote.status)}
                                            />
                                        </TableCell>
                                        <TableCell align="right">
                                            <IconButton onClick={handleMenuOpen}>
                                                <MoreVertIcon />
                                            </IconButton>
                                        </TableCell>
                                    </TableRow>
                                ))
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
                    Edit
                </MenuItem>
                <MenuItem onClick={handleMenuClose}>
                    <ListItemIcon>
                        <PdfIcon fontSize="small" color="error" />
                    </ListItemIcon>
                    Download PDF
                </MenuItem>
                <MenuItem onClick={handleMenuClose}>
                    <ListItemIcon>
                        <EmailIcon fontSize="small" color="primary" />
                    </ListItemIcon>
                    Send to Client
                </MenuItem>
                <MenuItem onClick={handleMenuClose}>
                    <ListItemIcon>
                        <CheckCircleIcon fontSize="small" color="success" />
                    </ListItemIcon>
                    Mark Approved
                </MenuItem>
            </Menu>
        </Box>
    );
}
