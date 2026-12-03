"use client";

import { Component, type ReactNode } from "react";

type Props = { children: ReactNode; fallback: ReactNode };
type State = { failed: boolean };

/** Any 3D failure silently falls back to the poster. */
export class HeroErrorBoundary extends Component<Props, State> {
  state: State = { failed: false };

  static getDerivedStateFromError(): State {
    return { failed: true };
  }

  componentDidCatch() {
    // Intentionally quiet — poster remains visible.
  }

  render() {
    if (this.state.failed) return this.props.fallback;
    return this.props.children;
  }
}
