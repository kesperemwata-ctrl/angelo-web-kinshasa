import React from 'react';

interface ErrorBoundaryState {
  hasError: boolean;
  errorMessage: string;
}

export class ErrorBoundary extends React.Component<{ children: React.ReactNode }, ErrorBoundaryState> {
  constructor(props: { children: React.ReactNode }) {
    super(props);
    this.state = { hasError: false, errorMessage: '' };
  }

  static getDerivedStateFromError(error: Error): ErrorBoundaryState {
    return {
      hasError: true,
      errorMessage: error.message || 'Unexpected error',
    };
  }

  override render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen bg-slate-50 flex items-center justify-center p-6">
          <div className="max-w-lg w-full bg-white border border-slate-200 rounded-xl p-8">
            <h1 className="font-display text-xl font-semibold text-slate-950 mb-2">
              ANGELO WEB — System Notice
            </h1>
            <p className="text-sm text-slate-600 mb-4 leading-relaxed">
              An operational error occurred while processing data. Please reload or return to the home view.
            </p>
            <pre className="text-xs font-mono bg-slate-950 text-slate-200 p-3 rounded-lg overflow-auto max-h-40 mb-5">
              {this.state.errorMessage}
            </pre>
            <button
              type="button"
              onClick={() => {
                this.setState({ hasError: false, errorMessage: '' });
                window.location.href = '/';
              }}
              className="px-4 py-2 bg-electric-600 text-white text-sm font-medium rounded-lg hover:bg-electric-500 transition-colors"
            >
              Reload Platform
            </button>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}
