import { Component } from 'react';
import { ErrorState } from './StateMessage';

export default class ErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  componentDidCatch(error, errorInfo) {
    if (import.meta.env.DEV) {
      console.error('Unhandled application error:', error, errorInfo);
    }
  }

  handleReload = () => {
    this.setState({ hasError: false });
    window.location.assign('/');
  };

  render() {
    if (this.state.hasError) {
      return (
        <main className="flex min-h-screen items-center justify-center bg-[#FAF8F0] px-4 py-16">
          <div className="w-full max-w-lg">
            <ErrorState
              title="Something went wrong"
              description="An unexpected error occurred while loading this page. Please return to the homepage and try again."
              actionLabel="Return Home"
              onRetry={this.handleReload}
            />
          </div>
        </main>
      );
    }

    return this.props.children;
  }
}
