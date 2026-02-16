import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './components/App/App.tsx';
import 'modern-normalize/modern-normalize.css';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { ReactQueryDevtools } from '@tanstack/react-query-devtools';
const queryClient = new QueryClient();


ReactDOM.createRoot(document.getElementById('root') as HTMLDivElement).render(
  <QueryClientProvider client={queryClient}>
    <React.StrictMode>
      <App />
      <ReactQueryDevtools initialIsOpen={false} />
  </React.StrictMode>
  </QueryClientProvider>
)
