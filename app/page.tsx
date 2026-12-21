import HomeView from '@/components/HomeView';
import { readSolverSources } from '@/lib/solverSource';

export default async function HomePage() {
  return <HomeView {...await readSolverSources()} />;
}
