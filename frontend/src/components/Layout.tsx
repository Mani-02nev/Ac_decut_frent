import { ReactNode, useState } from 'react';
import {
    AppBar,
    Box,
    CssBaseline,
    Drawer,
    IconButton,
    List,
    ListItem,
    ListItemButton,
    ListItemIcon,
    ListItemText,
    Toolbar,
    Typography,
    Avatar,
    Menu,
    MenuItem,
    Divider,
    Breadcrumbs,
    Link,
    useTheme,
    useMediaQuery,
    Badge,
} from '@mui/material';
import {
    Menu as MenuIcon,
    Dashboard as DashboardIcon,
    People as PeopleIcon,
    Business as BusinessIcon,
    Inventory as InventoryIcon,
    Assignment as AssignmentIcon,
    Description as DescriptionIcon,
    ShoppingCart as ShoppingCartIcon,
    LocalShipping as LocalShippingIcon,
    Factory as FactoryIcon,
    Receipt as ReceiptIcon,
    Assessment as AssessmentIcon,
    Settings as SettingsIcon,
    Logout as LogoutIcon,
    Notifications as NotificationsIcon,
    NavigateNext as NavigateNextIcon,
    Search as SearchIcon,
} from '@mui/icons-material';
import { useNavigate, useLocation } from 'react-router-dom';
import { useAuthStore } from '../store/authStore';

const drawerWidth = 280;

interface LayoutProps {
    children: ReactNode;
}

const menuItems = [
    { text: 'Dashboard', icon: <DashboardIcon />, path: '/' },
    { type: 'divider', text: 'Relations' },
    { text: 'Customers', icon: <PeopleIcon />, path: '/customers' },
    { text: 'Suppliers', icon: <BusinessIcon />, path: '/suppliers' },
    { type: 'divider', text: 'Operations' },
    { text: 'Materials', icon: <InventoryIcon />, path: '/materials' },
    { text: 'Inquiries', icon: <AssignmentIcon />, path: '/inquiries' },
    { text: 'Quotations', icon: <DescriptionIcon />, path: '/quotations' },
    { text: 'Sales Orders', icon: <ShoppingCartIcon />, path: '/sales-orders' },
    { text: 'Purchase Orders', icon: <LocalShippingIcon />, path: '/purchase-orders' },
    { text: 'Production', icon: <FactoryIcon />, path: '/production' },
    { text: 'Delivery', icon: <LocalShippingIcon />, path: '/delivery' },
    { text: 'Invoices', icon: <ReceiptIcon />, path: '/invoices' },
    { type: 'divider', text: 'System' },
    { text: 'Reports', icon: <AssessmentIcon />, path: '/reports' },
    { text: 'Settings', icon: <SettingsIcon />, path: '/settings' },
];

export default function Layout({ children }: LayoutProps) {
    const [mobileOpen, setMobileOpen] = useState(false);
    const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);
    const navigate = useNavigate();
    const location = useLocation();
    const { user, logout } = useAuthStore();
    const theme = useTheme();
    const isMobile = useMediaQuery(theme.breakpoints.down('sm'));

    const handleDrawerToggle = () => {
        setMobileOpen(!mobileOpen);
    };

    const handleMenuOpen = (event: React.MouseEvent<HTMLElement>) => {
        setAnchorEl(event.currentTarget);
    };

    const handleMenuClose = () => {
        setAnchorEl(null);
    };

    const handleLogout = () => {
        logout();
        handleMenuClose();
    };

    // Helper to generate breadcrumbs
    const pathnames = location.pathname.split('/').filter((x) => x);

    const drawer = (
        <Box sx={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
            <Toolbar sx={{ px: 3, mb: 1 }}>
                <Box display="flex" alignItems="center" gap={1.5}>
                    <Box
                        sx={{
                            width: 32,
                            height: 32,
                            bgcolor: 'primary.main',
                            borderRadius: 1,
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            color: 'white',
                            fontWeight: 'bold',
                        }}
                    >
                        AC
                    </Box>
                    <Typography variant="h6" color="primary.main" fontWeight={800} letterSpacing={1}>
                        AC DUCT - 02
                    </Typography>
                </Box>
            </Toolbar>

            <Box sx={{ flexGrow: 1, overflowY: 'auto', px: 2 }}>
                <List disablePadding>
                    {menuItems.map((item, index) => {
                        if (item.type === 'divider') {
                            return (
                                <Box key={index} sx={{ mt: 3, mb: 1, pl: 2 }}>
                                    <Typography variant="caption" sx={{ color: 'rgba(255,255,255,0.4)', fontWeight: 600, textTransform: 'uppercase' }}>
                                        {item.text}
                                    </Typography>
                                </Box>
                            );
                        }

                        return (
                            <ListItem key={item.text} disablePadding sx={{ mb: 0.5 }}>
                                <ListItemButton
                                    selected={location.pathname === item.path}
                                    onClick={() => {
                                        navigate(item.path!);
                                        if (isMobile) setMobileOpen(false);
                                    }}
                                >
                                    <ListItemIcon>{item.icon}</ListItemIcon>
                                    <ListItemText primary={item.text} />
                                </ListItemButton>
                            </ListItem>
                        );
                    })}
                </List>
            </Box>

            <Box sx={{ p: 2, bgcolor: 'rgba(0,0,0,0.2)' }}>
                <Box display="flex" alignItems="center" gap={2}>
                    <Avatar
                        sx={{
                            width: 40,
                            height: 40,
                            bgcolor: 'primary.main',
                            fontWeight: 600
                        }}
                    >
                        {user?.name?.charAt(0).toUpperCase()}
                    </Avatar>
                    <Box sx={{ overflow: 'hidden' }}>
                        <Typography variant="body2" sx={{ color: 'white', fontWeight: 600 }} noWrap>
                            {user?.name}
                        </Typography>
                        <Typography variant="caption" sx={{ color: 'rgba(255,255,255,0.6)' }} noWrap>
                            {user?.role}
                        </Typography>
                    </Box>
                </Box>
            </Box>
        </Box>
    );

    return (
        <Box sx={{ display: 'flex' }}>
            <CssBaseline />
            <AppBar
                position="fixed"
                sx={{
                    width: { sm: `calc(100% - ${drawerWidth}px)` },
                    ml: { sm: `${drawerWidth}px` },
                }}
            >
                <Toolbar sx={{ justifyContent: 'space-between' }}>
                    <Box display="flex" alignItems="center">
                        <IconButton
                            color="inherit"
                            aria-label="open drawer"
                            edge="start"
                            onClick={handleDrawerToggle}
                            sx={{ mr: 2, display: { sm: 'none' } }}
                        >
                            <MenuIcon />
                        </IconButton>

                        {/* Breadcrumbs */}
                        <Breadcrumbs
                            separator={<NavigateNextIcon fontSize="small" />}
                            aria-label="breadcrumb"
                            sx={{ display: { xs: 'none', md: 'flex' } }}
                        >
                            <Link
                                color="inherit"
                                href="/"
                                onClick={(e) => {
                                    e.preventDefault();
                                    navigate('/');
                                }}
                                sx={{ display: 'flex', alignItems: 'center', cursor: 'pointer', textDecoration: 'none' }}
                            >
                                <DashboardIcon sx={{ mr: 0.5 }} fontSize="inherit" />
                                Home
                            </Link>
                            {pathnames.map((value, index) => {
                                const last = index === pathnames.length - 1;
                                const to = `/${pathnames.slice(0, index + 1).join('/')}`;

                                return last ? (
                                    <Typography color="text.primary" key={to} sx={{ textTransform: 'capitalize', fontWeight: 600 }}>
                                        {value.replace('-', ' ')}
                                    </Typography>
                                ) : (
                                    <Link
                                        color="inherit"
                                        href={to}
                                        onClick={(e) => {
                                            e.preventDefault();
                                            navigate(to);
                                        }}
                                        key={to}
                                        sx={{ textTransform: 'capitalize', cursor: 'pointer', textDecoration: 'none' }}
                                    >
                                        {value.replace('-', ' ')}
                                    </Link>
                                );
                            })}
                        </Breadcrumbs>
                    </Box>

                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                        <IconButton sx={{ color: 'text.secondary' }}>
                            <SearchIcon />
                        </IconButton>
                        <IconButton sx={{ color: 'text.secondary' }}>
                            <Badge badgeContent={3} color="error">
                                <NotificationsIcon />
                            </Badge>
                        </IconButton>
                        <IconButton onClick={handleMenuOpen} sx={{ ml: 1 }}>
                            <Avatar sx={{ width: 32, height: 32, bgcolor: 'primary.main', fontSize: '0.875rem' }}>
                                {user?.name?.charAt(0).toUpperCase()}
                            </Avatar>
                        </IconButton>
                    </Box>
                    <Menu
                        anchorEl={anchorEl}
                        open={Boolean(anchorEl)}
                        onClose={handleMenuClose}
                        PaperProps={{
                            elevation: 0,
                            sx: {
                                overflow: 'visible',
                                filter: 'drop-shadow(0px 2px 8px rgba(0,0,0,0.32))',
                                mt: 1.5,
                                '& .MuiAvatar-root': {
                                    width: 32,
                                    height: 32,
                                    ml: -0.5,
                                    mr: 1,
                                },
                                '&:before': {
                                    content: '""',
                                    display: 'block',
                                    position: 'absolute',
                                    top: 0,
                                    right: 14,
                                    width: 10,
                                    height: 10,
                                    bgcolor: 'background.paper',
                                    transform: 'translateY(-50%) rotate(45deg)',
                                    zIndex: 0,
                                },
                            },
                        }}
                        transformOrigin={{ horizontal: 'right', vertical: 'top' }}
                        anchorOrigin={{ horizontal: 'right', vertical: 'bottom' }}
                    >
                        <MenuItem onClick={handleMenuClose}>
                            <Avatar /> Profile
                        </MenuItem>
                        <MenuItem onClick={handleMenuClose}>
                            <ListItemIcon>
                                <SettingsIcon fontSize="small" />
                            </ListItemIcon>
                            Settings
                        </MenuItem>
                        <Divider />
                        <MenuItem onClick={handleLogout} sx={{ color: 'error.main' }}>
                            <ListItemIcon>
                                <LogoutIcon fontSize="small" color="error" />
                            </ListItemIcon>
                            Logout
                        </MenuItem>
                    </Menu>
                </Toolbar>
            </AppBar>
            <Box
                component="nav"
                sx={{ width: { sm: drawerWidth }, flexShrink: { sm: 0 } }}
            >
                <Drawer
                    variant="temporary"
                    open={mobileOpen}
                    onClose={handleDrawerToggle}
                    ModalProps={{ keepMounted: true }}
                    sx={{
                        display: { xs: 'block', sm: 'none' },
                        '& .MuiDrawer-paper': { boxSizing: 'border-box', width: drawerWidth },
                    }}
                >
                    {drawer}
                </Drawer>
                <Drawer
                    variant="permanent"
                    sx={{
                        display: { xs: 'none', sm: 'block' },
                        '& .MuiDrawer-paper': { boxSizing: 'border-box', width: drawerWidth },
                    }}
                    open
                >
                    {drawer}
                </Drawer>
            </Box>
            <Box
                component="main"
                sx={{
                    flexGrow: 1,
                    p: 3,
                    width: { sm: `calc(100% - ${drawerWidth}px)` },
                    minHeight: '100vh',
                    backgroundColor: 'background.default',
                }}
            >
                <Toolbar />
                <Box sx={{ maxWidth: 1600, mx: 'auto' }}>
                    {children}
                </Box>
            </Box>
        </Box>
    );
}
