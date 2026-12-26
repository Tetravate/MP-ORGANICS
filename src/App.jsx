import ErrorBoundary from './components/common/ErrorBoundary';
import { LanguageProvider } from './context/LanguageContext';
import AppRoutes from './routes/AppRoutes';

export default function App() {
  return (
    <ErrorBoundary>
      <LanguageProvider>
        <AppRoutes />
      </LanguageProvider>
    </ErrorBoundary>
  );
}
