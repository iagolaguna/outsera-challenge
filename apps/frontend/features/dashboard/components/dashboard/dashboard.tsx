import * as styles from './dashboard.css';
import { ProducerIntervalsPanel } from './producer-intervals-panel/producer-intervals-panel';
import { TopStudiosPanel } from './top-studios-panel/top-studios-panel';
import { WinnersByYearPanel } from './winners-by-year-panel/winners-by-year-panel';
import { YearsWithMultipleWinnersPanel } from './years-with-multiple-winners-panel/years-with-multiple-winners-panel';

export function Dashboard() {
  return (
    <div className={styles.grid}>
      <YearsWithMultipleWinnersPanel />
      <TopStudiosPanel />
      <ProducerIntervalsPanel />
      <WinnersByYearPanel />
    </div>
  );
}
