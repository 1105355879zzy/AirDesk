import { Component, StrictMode, type ErrorInfo, type ReactNode } from 'react';
import { createRoot } from 'react-dom/client';
import './index.css';
import App from './App';
import { GalaxyProvider } from './components/GalaxyCanvas';

class ErrorBoundary extends Component<{ children: ReactNode }, { hasError: boolean; message: string }> {
  state = { hasError: false, message: '' };

  static getDerivedStateFromError(error: Error) {
    return { hasError: true, message: error?.message || 'Unexpected render error' };
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    console.error('[AirDesk] Render error:', error, info.componentStack);
  }

  render() {
    if (!this.state.hasError) return this.props.children;
    return (
      <div className="flex h-screen w-screen flex-col items-center justify-center gap-4 bg-[#07090f] px-6 text-center text-white/85">
        <div className="text-[17px] font-medium">AirDesk 界面遇到了一点意外</div>
        <div className="max-w-md text-[12px] text-white/45">{this.state.message}</div>
        <button
          type="button"
          onClick={() => window.location.reload()}
          className="rounded-full border border-white/15 bg-white/10 px-5 py-2 text-[13px] font-medium text-white transition hover:bg-white/15"
        >
          重新加载
        </button>
      </div>
    );
  }
}

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <ErrorBoundary>
      <GalaxyProvider><App /></GalaxyProvider>
    </ErrorBoundary>
  </StrictMode>
);
