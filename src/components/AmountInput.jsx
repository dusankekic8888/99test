import React from 'react';
import { AlertCircle } from 'lucide-react';
import { formatNumber } from '../utils/helpers';
import '../styles/AmountInput.css';

const AmountInput = ({ 
  amount, 
  onChange, 
  currency, 
  label, 
  error, 
  disabled = false,
  placeholder = "0.0",
  showUsdValue = false
}) => {
  const usdValue = amount && currency ? (parseFloat(amount) * currency.price) : 0;

  return (
    <div className="amount-input">
      <div className="amount-input__header">
        <label className="amount-input__label">{label}</label>
        {showUsdValue && amount && (
          <span className="amount-input__usd-value">
            ≈ ${formatNumber(usdValue, 2)}
          </span>
        )}
      </div>
      
      <div className={`amount-input__container ${error ? 'amount-input__container--error' : ''} ${disabled ? 'amount-input__container--disabled' : ''}`}>
        <input
          type="text"
          inputMode="decimal"
          pattern="[0-9]*[.,]?[0-9]*"
          placeholder={placeholder}
          value={amount}
          onChange={onChange}
          disabled={disabled}
          className="amount-input__field"
        />
        
        <div className="amount-input__currency">
          <img 
            src={`/tokens/${currency.symbol}.svg`}
            alt={currency.symbol}
            className="amount-input__currency-icon"
            onError={(e) => {
              e.target.style.display = 'none';
            }}
          />
          <span className="amount-input__currency-symbol">{currency.symbol}</span>
        </div>
      </div>

      {error && (
        <div
          className="amount-input__error"
        >
          <AlertCircle className="amount-input__error-icon" />
          <span className="amount-input__error-text">{error}</span>
        </div>
      )}
    </div>
  );
};

export default AmountInput;