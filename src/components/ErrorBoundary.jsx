import React from 'react';

class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true };
  }

  componentDidCatch(error, errorInfo) {
    console.error('ErrorBoundary caught an error:', error, errorInfo);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen flex flex-col items-center justify-center bg-zinc-50 px-6 text-center">
          <h2 className="font-serif text-4xl md:text-5xl text-zinc-950 mb-4">Something went wrong.</h2>
          <p className="text-zinc-500 font-light mb-8">Even the best squads have a bad game. Try refreshing the page.</p>
          <button
            onClick={() => window.location.reload()}
            className="bg-zinc-950 text-white px-8 py-4 uppercase tracking-widest text-xs font-bold hover:bg-zinc-800 transition-colors"
          >
            Refresh Pitch
          </button>
        </div>
      );
    }

    return this.props.children;
  }
}

export default ErrorBoundary;
