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
    Rating,
    Stack,
    CircularProgress,
    Pagination,
    Chip,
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
import { MockDB, Supplier } from '../lib/mockDb';

export default function Suppliers() {
    const [suppliers, setSuppliers] = useState<Supplier[]>([]);
    const [loading, setLoading] = useState(true);
    const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);
    const [selectedId, setSelectedId] = useState<string | null>(null);

    // Dialog State
    const [openDialog, setOpenDialog] = useState(false);
    const [editingSupplier, setEditingSupplier] = useState<Partial<Supplier>>({});

    useEffect(() => {
        loadData();
    }, []);

    const loadData = () => {
        setSuppliers(MockDB.getSuppliers());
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
        exportToCSV(suppliers, 'suppliers_list');
    };

    // CRUD Handlers
    const handleAddClick = () => {
        setEditingSupplier({ status: 'Active', rating: 0, materials: [] });
        setOpenDialog(true);
    };

    const handleEditClick = () => {
        const supplier = suppliers.find(s => s.id === selectedId);
        if (supplier) {
            setEditingSupplier(supplier);
            setOpenDialog(true);
        }
        handleMenuClose();
    };

    const handleDeleteClick = () => {
        if (selectedId && window.confirm('Are you sure you want to delete this supplier?')) {
            MockDB.deleteSupplier(selectedId);
            loadData();
        }
        handleMenuClose();
    };

    const handleSave = () => {
        if (!editingSupplier.name || !editingSupplier.email) {
            alert('Name and Email are required.');
            return;
        }

        if (editingSupplier.id) {
            MockDB.updateSupplier(editingSupplier.id, editingSupplier);
        } else {
            MockDB.addSupplier({
                name: editingSupplier.name!,
                contactPerson: editingSupplier.contactPerson || '',
                email: editingSupplier.email!,
                phone: editingSupplier.phone || '',
                materials: editingSupplier.materials || [],
                rating: editingSupplier.rating || 0,
                status: editingSupplier.status || 'Active',
                trn: editingSupplier.trn || ''
            });
        }
        setOpenDialog(false);
        loadData();
    };

    return (
        <Box>
            <Box display="flex" justifyContent="space-between" alignItems="center" mb={4}>
                <Box>
                    <Typography variant="h4" fontWeight={700} gutterBottom>
                        Suppliers
                    </Typography>
                    <Typography variant="body1" color="text.secondary">
                        Manage raw material vendors and performance ratings.
                    </Typography>
                </Box>
                <Button
                    variant="contained"
                    startIcon={<AddIcon />}
                    size="large"
                    onClick={handleAddClick}
                >
                    Add Supplier
                </Button>
            </Box>

            <Card sx={{ mb: 4, p: 2 }}>
                <Stack direction="row" spacing={2} alignItems="center">
                    <TextField
                        placeholder="Search suppliers..."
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
                        Export CSV
                    </Button>
                </Stack>
            </Card>

            <Card>
                <TableContainer>
                    <Table>
                        <TableHead>
                            <TableRow>
                                <TableCell>Supplier Info</TableCell>
                                <TableCell>Contact</TableCell>
                                <TableCell>Materials</TableCell>
                                <TableCell>Rating</TableCell>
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
                                suppliers.map((supplier) => (
                                    <TableRow key={supplier.id} hover>
                                        <TableCell>
                                            <Box>
                                                <Typography variant="subtitle2" fontWeight={600}>
                                                    {supplier.name}
                                                </Typography>
                                                <Typography variant="caption" color="text.secondary">
                                                    TRN: {supplier.trn}
                                                </Typography>
                                            </Box>
                                        </TableCell>
                                        <TableCell>
                                            <Stack spacing={0.5}>
                                                <Typography variant="body2" fontWeight={500}>
                                                    {supplier.contactPerson}
                                                </Typography>
                                                <Box display="flex" alignItems="center" gap={1}>
                                                    <EmailIcon sx={{ fontSize: 14, color: 'text.secondary' }} />
                                                    <Typography variant="caption" color="text.secondary">{supplier.email}</Typography>
                                                </Box>
                                                <Box display="flex" alignItems="center" gap={1}>
                                                    <PhoneIcon sx={{ fontSize: 14, color: 'text.secondary' }} />
                                                    <Typography variant="caption" color="text.secondary">{supplier.phone}</Typography>
                                                </Box>
                                            </Stack>
                                        </TableCell>
                                        <TableCell>
                                            <Stack direction="row" gap={0.5} flexWrap="wrap">
                                                {supplier.materials.slice(0, 3).map((mat, i) => (
                                                    <Chip key={i} label={mat} size="small" variant="outlined" />
                                                ))}
                                                {supplier.materials.length > 3 && (
                                                    <Chip label={`+${supplier.materials.length - 3}`} size="small" variant="outlined" />
                                                )}
                                            </Stack>
                                        </TableCell>
                                        <TableCell>
                                            <Rating value={supplier.rating} readOnly size="small" />
                                        </TableCell>
                                        <TableCell>
                                            <StatusChip status={supplier.status} type={supplier.status === 'Active' ? 'success' : 'error'} />
                                        </TableCell>
                                        <TableCell align="right">
                                            <IconButton onClick={(e) => handleMenuOpen(e, supplier.id)}>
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
                    <Pagination count={Math.ceil(suppliers.length / 10)} color="primary" />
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

            <Dialog open={openDialog} onClose={() => setOpenDialog(false)} maxWidth="sm" fullWidth>
                <DialogTitle>{editingSupplier.id ? 'Edit Supplier' : 'Add New Supplier'}</DialogTitle>
                <DialogContent dividers>
                    <Grid container spacing={2}>
                        <Grid item xs={12}>
                            <TextField
                                label="Supplier Name"
                                fullWidth
                                value={editingSupplier.name || ''}
                                onChange={(e) => setEditingSupplier({ ...editingSupplier, name: e.target.value })}
                            />
                        </Grid>
                        <Grid item xs={12} sm={6}>
                            <TextField
                                label="Contact Person"
                                fullWidth
                                value={editingSupplier.contactPerson || ''}
                                onChange={(e) => setEditingSupplier({ ...editingSupplier, contactPerson: e.target.value })}
                            />
                        </Grid>
                        <Grid item xs={12} sm={6}>
                            <TextField
                                label="Email"
                                fullWidth
                                value={editingSupplier.email || ''}
                                onChange={(e) => setEditingSupplier({ ...editingSupplier, email: e.target.value })}
                            />
                        </Grid>
                        <Grid item xs={12} sm={6}>
                            <TextField
                                label="Phone"
                                fullWidth
                                value={editingSupplier.phone || ''}
                                onChange={(e) => setEditingSupplier({ ...editingSupplier, phone: e.target.value })}
                            />
                        </Grid>
                        <Grid item xs={12} sm={6}>
                            <TextField
                                label="TRN"
                                fullWidth
                                value={editingSupplier.trn || ''}
                                onChange={(e) => setEditingSupplier({ ...editingSupplier, trn: e.target.value })}
                            />
                        </Grid>
                        <Grid item xs={12}>
                            <TextField
                                label="Materials (comma separated)"
                                fullWidth
                                placeholder="e.g. GI Sheets, Flanges"
                                value={editingSupplier.materials?.join(', ') || ''}
                                onChange={(e) => setEditingSupplier({
                                    ...editingSupplier,
                                    materials: e.target.value.split(',').map(s => s.trim()).filter(Boolean)
                                })}
                            />
                        </Grid>
                        <Grid item xs={12} sm={6}>
                            <Box display="flex" alignItems="center" gap={1}>
                                <Typography component="legend">Rating</Typography>
                                <Rating
                                    value={editingSupplier.rating || 0}
                                    onChange={(_, newValue) => setEditingSupplier({ ...editingSupplier, rating: newValue || 0 })}
                                />
                            </Box>
                        </Grid>
                        <Grid item xs={12} sm={6}>
                            <TextField
                                label="Status"
                                select
                                fullWidth
                                value={editingSupplier.status || 'Active'}
                                onChange={(e) => setEditingSupplier({ ...editingSupplier, status: e.target.value })}
                                SelectProps={{ native: true }}
                            >
                                <option value="Active">Active</option>
                                <option value="Inactive">Inactive</option>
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
