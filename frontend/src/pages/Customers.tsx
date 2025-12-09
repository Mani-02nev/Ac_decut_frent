import { useState, useEffect } from 'react';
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
    Avatar,
    Stack,
    CircularProgress,
    Pagination,
    Dialog,
    DialogTitle,
    DialogContent,
    DialogActions,
    Grid,
} from '@mui/material';
import {
    Add as AddIcon,
    Search as SearchIcon,
    MoreVert as MoreVertIcon,
    Edit as EditIcon,
    Delete as DeleteIcon,
    Email as EmailIcon,
    Phone as PhoneIcon,
    Download as DownloadIcon,
} from '@mui/icons-material';
import StatusChip from '../components/StatusChip';
import { exportToCSV } from '../utils/export';
import { MockDB, Customer } from '../lib/mockDb';

export default function Customers() {
    const [customers, setCustomers] = useState<Customer[]>([]);
    const [loading, setLoading] = useState(true);
    const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);
    const [selectedId, setSelectedId] = useState<string | null>(null);

    // Dialog State
    const [openDialog, setOpenDialog] = useState(false);
    const [editingCustomer, setEditingCustomer] = useState<Partial<Customer>>({});

    useEffect(() => {
        loadData();
    }, []);

    const loadData = () => {
        setCustomers(MockDB.getCustomers());
        setLoading(false);
    };

    const handleMenuOpen = (event: React.MouseEvent<HTMLElement>, id: string) => {
        setAnchorEl(event.currentTarget);
        setSelectedId(id);
    };

    const handleMenuClose = () => {
        setAnchorEl(null);
        setSelectedId(null);
    };

    const handleExport = () => {
        exportToCSV(customers, 'customers_list');
    };

    // CRUD Handlers
    const handleAddClick = () => {
        setEditingCustomer({ status: 'Active', projectsCount: 0 }); // Default values
        setOpenDialog(true);
    };

    const handleEditClick = () => {
        const customer = customers.find(c => c.id === selectedId);
        if (customer) {
            setEditingCustomer(customer);
            setOpenDialog(true);
        }
        handleMenuClose();
    };

    const handleDeleteClick = () => {
        if (selectedId && window.confirm('Are you sure you want to delete this customer?')) {
            MockDB.deleteCustomer(selectedId);
            loadData();
        }
        handleMenuClose();
    };

    const handleSave = () => {
        if (!editingCustomer.name || !editingCustomer.email) {
            alert('Name and Email are required.'); // Simple validation
            return;
        }

        if (editingCustomer.id) {
            // Update
            MockDB.updateCustomer(editingCustomer.id, editingCustomer);
        } else {
            // Create
            MockDB.addCustomer({
                name: editingCustomer.name!,
                email: editingCustomer.email!,
                contact: editingCustomer.contact || '',
                address: editingCustomer.address || '',
                trn: editingCustomer.trn || '',
                status: editingCustomer.status || 'Active',
                projectsCount: 0
            });
        }
        setOpenDialog(false);
        loadData();
    };

    return (
        <Box>
            {/* Header */}
            <Box display="flex" justifyContent="space-between" alignItems="center" mb={4}>
                <Box>
                    <Typography variant="h4" fontWeight={700} gutterBottom>
                        Customers
                    </Typography>
                    <Typography variant="body1" color="text.secondary">
                        Manage your client database and project relationships.
                    </Typography>
                </Box>
                <Button
                    variant="contained"
                    startIcon={<AddIcon />}
                    size="large"
                    onClick={handleAddClick}
                >
                    Add Customer
                </Button>
            </Box>

            {/* Filters */}
            <Card sx={{ mb: 4, p: 2 }}>
                <Stack direction="row" spacing={2}>
                    <TextField
                        placeholder="Search customers..."
                        size="small"
                        sx={{ width: 300 }}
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
                        Export
                    </Button>
                </Stack>
            </Card>

            {/* Table */}
            <Card>
                <TableContainer>
                    <Table>
                        <TableHead>
                            <TableRow>
                                <TableCell>Customer Name</TableCell>
                                <TableCell>Contact Info</TableCell>
                                <TableCell>TRN</TableCell>
                                <TableCell>Status</TableCell>
                                <TableCell align="center">Projects</TableCell>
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
                                customers.map((customer) => (
                                    <TableRow key={customer.id} hover>
                                        <TableCell>
                                            <Stack direction="row" spacing={2} alignItems="center">
                                                <Avatar
                                                    sx={{
                                                        bgcolor: 'primary.light',
                                                        color: 'primary.contrastText',
                                                        fontWeight: 600
                                                    }}
                                                >
                                                    {customer.name.charAt(0)}
                                                </Avatar>
                                                <Box>
                                                    <Typography variant="subtitle2" fontWeight={600}>
                                                        {customer.name}
                                                    </Typography>
                                                    <Typography variant="caption" color="text.secondary">
                                                        {customer.address}
                                                    </Typography>
                                                </Box>
                                            </Stack>
                                        </TableCell>
                                        <TableCell>
                                            <Stack spacing={0.5}>
                                                <Box display="flex" alignItems="center" gap={1}>
                                                    <EmailIcon sx={{ fontSize: 16, color: 'text.secondary' }} />
                                                    <Typography variant="body2">{customer.email}</Typography>
                                                </Box>
                                                <Box display="flex" alignItems="center" gap={1}>
                                                    <PhoneIcon sx={{ fontSize: 16, color: 'text.secondary' }} />
                                                    <Typography variant="body2">{customer.contact}</Typography>
                                                </Box>
                                            </Stack>
                                        </TableCell>
                                        <TableCell>
                                            <Typography variant="body2" sx={{ fontFamily: 'monospace' }}>
                                                {customer.trn}
                                            </Typography>
                                        </TableCell>
                                        <TableCell>
                                            <StatusChip
                                                status={customer.status}
                                                type={customer.status === 'Active' ? 'success' : 'warning'}
                                            />
                                        </TableCell>
                                        <TableCell align="center">
                                            <Typography variant="body2" fontWeight={600}>
                                                {customer.projectsCount}
                                            </Typography>
                                        </TableCell>
                                        <TableCell align="right">
                                            <IconButton onClick={(e) => handleMenuOpen(e, customer.id)}>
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
                    <Pagination count={Math.ceil(customers.length / 10)} color="primary" />
                </Box>
            </Card>

            <Menu
                anchorEl={anchorEl}
                open={Boolean(anchorEl)}
                onClose={handleMenuClose}
                PaperProps={{ elevation: 1, sx: { minWidth: 150 } }}
            >
                <MenuItem onClick={handleEditClick}>
                    <ListItemIcon><EditIcon fontSize="small" /></ListItemIcon>
                    Edit
                </MenuItem>
                <MenuItem onClick={handleDeleteClick} sx={{ color: 'error.main' }}>
                    <ListItemIcon><DeleteIcon fontSize="small" color="error" /></ListItemIcon>
                    Delete
                </MenuItem>
            </Menu>

            {/* Add/Edit Dialog */}
            <Dialog open={openDialog} onClose={() => setOpenDialog(false)} maxWidth="sm" fullWidth>
                <DialogTitle>{editingCustomer.id ? 'Edit Customer' : 'Add New Customer'}</DialogTitle>
                <DialogContent dividers>
                    <Grid container spacing={2}>
                        <Grid item xs={12}>
                            <TextField
                                label="Customer Name"
                                fullWidth
                                value={editingCustomer.name || ''}
                                onChange={(e) => setEditingCustomer({ ...editingCustomer, name: e.target.value })}
                            />
                        </Grid>
                        <Grid item xs={12} sm={6}>
                            <TextField
                                label="Email"
                                fullWidth
                                value={editingCustomer.email || ''}
                                onChange={(e) => setEditingCustomer({ ...editingCustomer, email: e.target.value })}
                            />
                        </Grid>
                        <Grid item xs={12} sm={6}>
                            <TextField
                                label="Contact No"
                                fullWidth
                                value={editingCustomer.contact || ''}
                                onChange={(e) => setEditingCustomer({ ...editingCustomer, contact: e.target.value })}
                            />
                        </Grid>
                        <Grid item xs={12}>
                            <TextField
                                label="Address"
                                fullWidth
                                value={editingCustomer.address || ''}
                                onChange={(e) => setEditingCustomer({ ...editingCustomer, address: e.target.value })}
                            />
                        </Grid>
                        <Grid item xs={12} sm={6}>
                            <TextField
                                label="TRN"
                                fullWidth
                                value={editingCustomer.trn || ''}
                                onChange={(e) => setEditingCustomer({ ...editingCustomer, trn: e.target.value })}
                            />
                        </Grid>
                        <Grid item xs={12} sm={6}>
                            <TextField
                                label="Status"
                                select
                                fullWidth
                                value={editingCustomer.status || 'Active'}
                                onChange={(e) => setEditingCustomer({ ...editingCustomer, status: e.target.value })}
                                SelectProps={{ native: true }}
                            >
                                <option value="Active">Active</option>
                                <option value="Inactive">Inactive</option>
                                <option value="On Hold">On Hold</option>
                            </TextField>
                        </Grid>
                    </Grid>
                </DialogContent>
                <DialogActions>
                    <Button onClick={() => setOpenDialog(false)}>Cancel</Button>
                    <Button variant="contained" onClick={handleSave}>Save</Button>
                </DialogActions>
            </Dialog>
        </Box>
    );
}
