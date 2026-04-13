import React, { Component, ErrorInfo, ReactNode } from 'react';

interface Props {
  children: ReactNode;
}

interface State {
  hasError: boolean;
  error: Error | null;
}

export default class ErrorBoundary extends Component<Props, State> {
  public state: State = {
    hasError: false,
    error: null,
  };

  public static getDerivedStateFromError(error: Error): State {
    return { hasError: true, error };
  }

  public componentDidCatch(error: Error, errorInfo: ErrorInfo) {
    console.error('Uncaught error:', error, errorInfo);
  }

  public render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen bg-primary flex items-center justify-center p-6 text-center">
          <div className="glass-card max-w-md p-10">
            <h2 className="text-3xl font-bold text-accent mb-4">Xatolik yuz berdi</h2>
            <p className="text-text/60 mb-8">
              Kechirasiz, kutilmagan xatolik yuz berdi. Sahifani yangilab ko'ring.
            </p>
            <button
              onClick={() => window.location.reload()}
              className="btn-primary"
            >
              Sahifani yangilash
            </button>
            {process.env.NODE_ENV === 'development' && (
              <pre className="mt-8 p-4 bg-black/50 rounded-lg text-left text-xs text-red-400 overflow-auto max-h-40">
                {this.state.error?.toString()}
              </pre>
            )}
          </div>
        </div>
      );
    }

    return (this as any).props.children;
  }
}
