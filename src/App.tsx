import { BrowserRouter } from 'react-router-dom';
import { AppRouter } from './AppRouter';

export default function App() {
  return (
    <BrowserRouter>
      <div className="min-h-screen bg-slate-50">
        <header className="bg-white border-b py-4">
          <div className="max-w-6xl mx-auto px-4 font-black">USER ADMIN</div>
        </header>

        <main className="max-w-6xl mx-auto px-4">
          <AppRouter />
        </main>
      </div>
    </BrowserRouter>
  );
}