import { Component, type ErrorInfo, type ReactNode } from 'react';

interface ErrorBoundaryProps {
  children: ReactNode;
}

interface ErrorBoundaryState {
  hasError: boolean;
  errorMessage: string;
}

export class ErrorBoundary extends Component<ErrorBoundaryProps, ErrorBoundaryState> {
  state: ErrorBoundaryState = {
    hasError: false,
    errorMessage: '',
  };

  static getDerivedStateFromError(error: Error): ErrorBoundaryState {
    return {
      hasError: true,
      errorMessage: error.message || 'An unexpected error occurred.',
    };
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    console.error('Application ErrorBoundary caught:', error, info);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen bg-warm-sand flex items-center justify-center p-6">
          <div className="max-w-lg w-full bg-light-surface rounded-2xl border border-light-outline-variant p-8 shadow-md flex flex-col gap-4 text-center">
            <h1 className="font-headline text-[24px] font-bold text-light-primary">
              Something went wrong
            </h1>
            <p className="font-body text-[14px] text-light-on-surface-variant">
              Please refresh the page to continue browsing PRI Travels.
            </p>
            <button
              type="button"
              onClick={() => window.location.reload()}
              className="mx-auto inline-flex items-center justify-center rounded-full bg-light-secondary text-white px-6 py-2.5 font-label text-[14px] font-semibold hover:bg-emerald-700 transition-colors cursor-pointer"
            >
              Reload Page
            </button>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}
