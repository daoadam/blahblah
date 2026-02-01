import styles from './Components.module.css';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
    variant?: 'primary' | 'secondary' | 'ghost' | 'destructive';
    size?: 'default' | 'sm';
}

export function Button({
    children,
    variant = 'primary',
    size = 'default',
    className = '',
    ...props
}: ButtonProps) {
    const variantClass = {
        primary: styles.btnPrimary,
        secondary: styles.btnSecondary,
        ghost: styles.btnGhost,
        destructive: styles.btnDestructive
    }[variant];

    const sizeClass = size === 'sm' ? styles.btnSm : '';

    return (
        <button
            className={`${styles.btn} ${variantClass} ${sizeClass} ${className}`}
            {...props}
        >
            {children}
        </button>
    );
}
