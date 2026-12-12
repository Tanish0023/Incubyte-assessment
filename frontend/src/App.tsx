import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import { Ticket } from 'lucide-react';

const queryClient = new QueryClient();

function PlaceholderPage() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-background px-4 text-center text-foreground">
      <div className="flex items-center gap-2 text-primary">
        <Ticket className="h-8 w-8" />
        <h1 className="text-3xl font-bold tracking-tight">Event Ticket Booking System</h1>
      </div>
      <p className="mt-3 max-w-md text-sm text-muted-foreground">
        Project scaffolding initialized. Ready for feature development.
      </p>
    </main>
  );
}

export function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <BrowserRouter>
        <Routes>
          <Route path="*" element={<PlaceholderPage />} />
        </Routes>
      </BrowserRouter>
    </QueryClientProvider>
  );
}

export default App;
