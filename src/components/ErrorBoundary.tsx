import { Component, type ErrorInfo, type ReactNode } from 'react';

/** Catches a rendering error in one part of the site so the rest keeps working. */
export default class ErrorBoundary extends Component<{ children: ReactNode; fallback: ReactNode; name?: string }, { failed: boolean }> {
  state = { failed: false };

  static getDerivedStateFromError() {
    return { failed: true };
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    console.error(`[${this.props.name ?? 'section'}] failed to render`, error, info.componentStack);
  }

  render() {
    return this.state.failed ? this.props.fallback : this.props.children;
  }
}
