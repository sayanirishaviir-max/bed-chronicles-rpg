import { Component, ErrorInfo, ReactNode } from 'react';

interface State {
  hasError: boolean;
  message: string;
}

export class ErrorBoundary extends Component<{ children: ReactNode }, State> {
  state: State = { hasError: false, message: '' };

  static getDerivedStateFromError(error: Error): State {
    return { hasError: true, message: error.message || 'Unexpected error occurred.' };
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    console.error('ErrorBoundary caught:', error, info);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-[100dvh] flex items-center justify-center bg-[#141C24] text-[#FAF7F0] p-6">
          <div className="max-w-md w-full rounded-2xl bg-[#1D2A38] border border-[#D9A441]/60 p-6 space-y-4 text-center">
            <h2 className="font-display text-xl font-bold text-[#FDE68A]">
              কিছু সমস্যা হয়েছে
            </h2>
            <p className="text-xs text-[#CBD5E1] break-words">
              পেজটি রিলোড করে আবার চেষ্টা করুন।
            </p>
            <button
              type="button"
              onClick={() => window.location.reload()}
              className="min-h-[42px] px-5 rounded-xl bg-[#D9A441] text-[#141C24] text-sm font-bold cursor-pointer"
            >
              রিলোড করুন
            </button>
          </div>
        </div>
      );
    }
    return this.props.children;
  }
}
