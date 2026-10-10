import React, { Component, type ReactNode } from 'react';
import { PromotionsView } from '../features/promotions';
import { AlertCircle, RefreshCw } from 'lucide-react';

interface Props {
  children?: ReactNode;
}

interface State {
  hasError: boolean;
  error: Error | null;
}

class PromotionErrorBoundary extends Component<Props, State> {
  public state: State = {
    hasError: false,
    error: null,
  };

  public static getDerivedStateFromError(error: Error): State {
    return { hasError: true, error };
  }

  public componentDidCatch(error: Error, errorInfo: any) {
    console.error('PromotionsPage crashed:', error, errorInfo);
  }

  public render() {
    if (this.state.hasError) {
      return (
        <div className="bg-white border border-rose-200 p-8 rounded-xl max-w-xl mx-auto my-12 text-center shadow-xs">
          <AlertCircle className="w-10 h-10 text-rose-500 mx-auto mb-3" />
          <h3 className="font-bold text-slate-900 text-base">Gagal Memuat Kenaikan Kelas</h3>
          <p className="text-xs text-slate-600 mt-1 mb-4">
            Terjadi kendala saat memuat data penempatan atau kenaikan rombel: {this.state.error?.message}
          </p>
          <button
            type="button"
            onClick={() => {
              this.setState({ hasError: false, error: null });
              window.location.reload();
            }}
            className="inline-flex items-center gap-1.5 px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white text-xs font-semibold rounded-lg cursor-pointer transition-colors shadow-xs"
          >
            <RefreshCw className="w-3.5 h-3.5" />
            <span>Muat Ulang Halaman</span>
          </button>
        </div>
      );
    }
    return this.props.children;
  }
}

export const PromotionsPage: React.FC = () => {
  return (
    <PromotionErrorBoundary>
      <PromotionsView />
    </PromotionErrorBoundary>
  );
};

export default PromotionsPage;
