import { Component, type ErrorInfo, type ReactNode } from 'react';
import { RefreshCw } from 'lucide-react';

interface ErrorBoundaryProps {
  children: ReactNode;
}

interface ErrorBoundaryState {
  hasError: boolean;
}

/**
 * Top-level safety net that catches unexpected render errors and shows a calm
 * KinoVolt-branded recovery screen instead of a blank viewport.
 */
export class ErrorBoundary extends Component<
  ErrorBoundaryProps,
  ErrorBoundaryState
> {
  state: ErrorBoundaryState = { hasError: false };

  static getDerivedStateFromError(): ErrorBoundaryState {
    return { hasError: true };
  }

  componentDidCatch(_error: Error, _info: ErrorInfo): void {
    // Intentionally silent in UI; recovery reload resets transient state.
  }

  private handleReload = () => {
    window.location.reload();
  };

  render() {
    if (this.state.hasError) {
      return (
        <div className="flex min-h-screen items-center justify-center bg-[var(--bg-canvas)] px-6 text-[var(--ink-primary)]">
          <div className="glass-panel flex w-full max-w-sm flex-col items-center rounded-3xl p-8 text-center">
            <span
              aria-hidden="true"
              className="h-2.5 w-2.5 rounded-full bg-[#fd3e00]"
            />
            <h1 className="font-display mt-4 text-[22px] font-bold tracking-[-0.02em] text-[#f4f7f4]">
              Something interrupted playback
            </h1>
            <p className="mt-2 text-[14px] leading-relaxed text-[#9eb19f]">
              Reload the page to restore your session safely.
            </p>
            <button
              type="button"
              onClick={this.handleReload}
              className="btn-blaze mt-6 inline-flex h-11 items-center justify-center gap-2 rounded-full px-6 text-[13px] font-extrabold tracking-[0.04em] uppercase"
            >
              <RefreshCw className="h-4 w-4" strokeWidth={2.3} />
              Reload KinoVolt
            </button>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}
