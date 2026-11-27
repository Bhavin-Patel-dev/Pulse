import * as styles from './statCard.css'

type StatCardProps = {
    label: string
    value: number
    trend?: string
    trendDirection?: 'up'| 'down'
}

export const StatCard = ({label, value, trend, trendDirection = 'up'}: StatCardProps) => {
    const trendClass = trendDirection === 'down' ? styles.trendDown : styles.trendUp

    return(
        <div className={styles.card}>
            <span className={styles.label}>{label}</span>
            <span className={styles.value}>{value}</span>
            {trend && <span className={trendClass}>{trend}</span>}
        </div>
    )
}