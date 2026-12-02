import React from 'react';
import { AlertTriangle, RotateCcw, Home } from 'lucide-react';

interface ErrorBoundaryState {
  hasError: boolean;
  errorMessage: string;
}

export class ErrorBoundary extends React.Component<
  { children: React.ReactNode },
  ErrorBoundaryState
> {
  declare readonly props: { children: React.ReactNode };
  state: ErrorBoundaryState;

  constructor(props: { children: React.ReactNode }) {
    super(props);
    this.state = { hasError: false, errorMessage: '' };
  }

  static getDerivedStateFromError(error: Error): ErrorBoundaryState {
    return {
      hasError: true,
      errorMessage: error?.message || 'An unexpected rendering issue occurred.',
    };
  }

  handleReload = () => {
    window.location.reload();
  };

  handleGoHome = () => {
    try {
      window.history.pushState({ page: 'home' }, '', '/');
    } catch {
      // Ignore pushState errors in sandboxed frames
    }
    window.location.reload();
  };

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen bg-[#101827] text-[#F4F7FB] flex items-center justify-center p-6">
          <div className="max-w-md w-full surface-card rounded-3xl p-8 text-center space-y-5">
            <div className="w-14 h-14 rounded-2xl bg-[#63A9FF]/15 border border-[#63A9FF]/35 text-[#63A9FF] flex items-center justify-center mx-auto">
              <AlertTriangle className="w-7 h-7" />
            </div>
            <div className="space-y-2">
              <h1 className="text-xl font-extrabold font-display text-[#F4F7FB]">
                Something went wrong
              </h1>
              <p className="text-sm text-[#B9D5F5] leading-relaxed">
                This screen encountered an unexpected problem. Reloading usually restores normal navigation.
              </p>
            </div>
            <div className="flex flex-col sm:flex-row gap-3 pt-2">
              <button
                type="button"
                onClick={this.handleReload}
                className="flex-1 px-5 py-3 rounded-xl bg-[#63A9FF] hover:bg-[#8BC5FF] text-[#101827] font-semibold text-sm flex items-center justify-center gap-2 transition-colors cursor-pointer"
              >
                <RotateCcw className="w-4 h-4" />
                <span>Reload Page</span>
              </button>
              <button
                type="button"
                onClick={this.handleGoHome}
                className="flex-1 px-5 py-3 rounded-xl bg-[#101827]/70 border border-[#344B69] hover:border-[#63A9FF] hover:bg-[#263B58] text-[#F4F7FB] font-semibold text-sm flex items-center justify-center gap-2 transition-colors cursor-pointer"
              >
                <Home className="w-4 h-4" />
                <span>Go Home</span>
              </button>
            </div>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}
