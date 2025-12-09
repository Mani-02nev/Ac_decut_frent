import { Chip } from '@mui/material';
import { alpha, useTheme } from '@mui/material/styles';

interface StatusChipProps {
    status: string;
    type?: 'success' | 'warning' | 'error' | 'info' | 'default';
}

export default function StatusChip({ status, type = 'default' }: StatusChipProps) {
    const theme = useTheme();

    const getColor = () => {
        switch (type) {
            case 'success':
                return theme.palette.success.main;
            case 'warning':
                return theme.palette.warning.main;
            case 'error':
                return theme.palette.error.main;
            case 'info':
                return theme.palette.info.main;
            default:
                return theme.palette.text.secondary;
        }
    };

    const color = getColor();

    return (
        <Chip
            label={status}
            size="small"
            sx={{
                color: color,
                bgcolor: alpha(color, 0.1),
                fontWeight: 600,
                fontSize: '0.75rem',
                textTransform: 'uppercase',
                border: `1px solid ${alpha(color, 0.2)}`,
            }}
        />
    );
}
