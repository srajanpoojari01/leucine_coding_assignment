import { Dashboard } from './pages/Dashboard';
import { AppLayout } from './components/AppLayout';
import './App.css';

function App() {
  return (
    <div className="min-h-screen bg-background text-foreground antialiased selection:bg-primary selection:text-primary-foreground">
      <AppLayout>
        <Dashboard />
      </AppLayout>
    </div>
  );
}

export default App;
