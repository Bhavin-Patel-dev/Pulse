import type { ComponentPropsWithoutRef } from 'react'
import * as styles from './button.css'

type ButtonProps = ComponentPropsWithoutRef<'button'> & {
    variant?: 'primary' | 'secondary'
}

export const Button = ({variant = 'primary', type = 'button', ...rest}: ButtonProps) => {
    const variantClass = variant === 'secondary' ? styles.secondary : styles.primary
    return <button type={type} {...rest} className={variantClass}/>
}