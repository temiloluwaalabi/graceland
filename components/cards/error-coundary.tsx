/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import { Component, ReactNode } from "react";

class ErrorBoundary extends Component<{ children: ReactNode }> {
  state = { hasError: false };

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  componentDidCatch(error: any) {
    console.error("Render error:", error);
  }

  render() {
    if (this.state.hasError) {
      return <div>Something went wrong in page content.</div>;
    }
    return this.props.children;
  }
}

export default ErrorBoundary;
