import { useState } from 'react';
import {
    Box,
    CardContent,
    TextField,
    Button,
    Typography,
    Alert,
    Container,
    Paper,
} from '@mui/material';
import { LockOutlined as LockIcon } from '@mui/icons-material';
import { useAuthStore } from '../store/authStore';
import api from '../lib/api';

export default function Login() {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);
    const { setAuth } = useAuthStore();

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setError('');
        setLoading(true);

        try {
            const response = await api.post('/auth/login', { email, password });
            const { token, user } = response.data;
            setAuth(token, user);
        } catch (err: any) {
            setError(err.response?.data?.error || 'Login failed. Please try again.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <Box
            sx={{
                minHeight: '100vh',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                background: 'linear-gradient(135deg, #ffffffff 0%, #b8b8b8ff 100%)',
            }}
        >
            <Container maxWidth="sm">
                <Paper elevation={10} sx={{ borderRadius: 3, overflow: 'hidden' }}>
                    <Box
                        sx={{
                            bgcolor: 'primary.main',
                            color: 'white',
                            py: 3,
                            textAlign: 'center',
                        }}
                    >
                        <LockIcon sx={{ fontSize: 48, mb: 1 }} />
                        <Typography variant="h4" fontWeight={600}>
                            AC Duct
                        </Typography>
                        <Typography variant="body2" sx={{ mt: 1, opacity: 0.9 }}>
                            Manufacturing Management System
                        </Typography>
                    </Box>
                    <CardContent sx={{ p: 4 }}>
                        <Typography variant="h5" gutterBottom fontWeight={500}>
                            Sign In
                        </Typography>
                        <Typography variant="body2" color="text.secondary" sx={{ mb: 3 }}>
                            Enter your credentials to access the system
                        </Typography>

                        {error && (
                            <Alert severity="error" sx={{ mb: 2 }}>
                                {error}
                            </Alert>
                        )}

                        <form onSubmit={handleSubmit}>
                            <TextField
                                fullWidth
                                label="Email Address"
                                type="email"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                required
                                margin="normal"
                                autoComplete="email"
                                autoFocus
                            />
                            <TextField
                                fullWidth
                                label="Password"
                                type="password"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                required
                                margin="normal"
                                autoComplete="current-password"
                            />
                            <Button
                                type="submit"
                                fullWidth
                                variant="contained"
                                size="large"
                                disabled={loading}
                                sx={{ mt: 3, mb: 2, py: 1.5 }}
                            >
                                {loading ? 'Signing In...' : 'Sign In'}
                            </Button>
                        </form>

                        <Box sx={{ mt: 3, p: 2, bgcolor: 'info.lighter', borderRadius: 1 }}>
                            <Typography variant="caption" color="text.secondary">
                                <strong>Demo Credentials:</strong><br />
                                Email: admin@acduct.com<br />
                                Password: admin123
                            </Typography>
                        </Box>
                    </CardContent>
                </Paper>
            </Container>
        </Box>
    );
}
