import React from 'react';
import { ArrowUpDown, Loader2 } from 'lucide-react';
import '../styles/SwapButton.css';

const SwapButton = ({ onSwap, loading, disabled, fromAmount, fromCurrency, toCurrency }) => {
  const handleClick = () => {
    if (!disabled && !loading) {
      onSwap();
    }
  };

  return (
    <button
      className={`swap-button ${disabled ? 'swap-button--disabled' : ''} ${loading ? 'swap-button--loading' : ''}`}
      onClick={handleClick}
      disabled={disabled || loading}
    >
      <div className="swap-button__content">
        {loading ? (
          <>
            <Loader2 className="swap-button__spinner" />
            <span>Swapping...</span>
          </>
        ) : (
          <>
            <ArrowUpDown className="swap-button__icon" />
            <span>
              Swap {fromAmount && fromCurrency && toCurrency 
                ? `${fromAmount} ${fromCurrency.symbol} to ${toCurrency.symbol}`
                : 'Currencies'
              }
            </span>
          </>
        )}
      </div>
    </button>
  );
};

export default SwapButton;