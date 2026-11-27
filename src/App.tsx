import { Button } from "./components/Button/Button"
import { Input, Textarea } from "./components/Input/Input"
import { StatCard } from "./components/StatCard/StatCard"
import * as styles from './app.css'
import { PageHeader } from "./components/PageHeader/PageHeader"

function App() {
  return (
  <main className={styles.page}>
  <PageHeader title="Dashboard" subtitle="Track your team's work"/>
  
  <section className={styles.statsGrid} >
    <StatCard label="Open tasks" value={12} trend="+3 this week" />
    <StatCard label="Overdue" value={3} />
    <StatCard label="Complete" value={28} trend="+5 this week" />
    <StatCard label="Overdue" value={3} trend="+1 since yesterday" trendDirection="down" />
  </section>

    <form className={styles.form}>
      <Input placeholder="Task title" />
      <Textarea placeholder="Description (optional)"/>
      <div className={styles.formActions}>
        <Button type="submit">Add Task</Button>
        <Button variant="secondary">Cancel</Button>
        <Button disabled>Saving...</Button>
      </div>
    </form>
  </main>
  )
}
  
export default App
