import * as styles from './pageHeader.css'
import { Button } from "../Button/Button"

type PageHeaderProps = {
    title: string
    subtitle?: string
}

export const PageHeader = ({title, subtitle}: PageHeaderProps) => (
  <header className={styles.header}>
    <div>
        <h1 className={styles.title}>{title}</h1>
        {subtitle && <p className={styles.subtitle}>{subtitle}</p>}
    </div>
    <Button>New Task</Button>
  </header>  
)