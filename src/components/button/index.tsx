import styles from './button.module.css'
import type { ComponentProps } from 'react'

type ButtonProps = ComponentProps<'button'> & {
    variant?: 'primary' | 'outline'
}

function Button({
    children,
    variant = 'primary',
    type = 'button',
    ...rest }: ButtonProps) {
    return (
        <button
            className={`${styles.button} ${styles[variant]}`}
            type={type}
            {...rest}>
            {children}
        </button>
    )
}

export default Button