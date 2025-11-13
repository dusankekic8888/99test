import React from 'react';
import { ArrowDownUp } from 'lucide-react';
import '../styles/SwapInterface.css';

const SwapInterface = ({ onFlipCurrencies, disabled = false }) => {
  return (
    <div className="swap-interface">
      <button
        className={`swap-interface__button ${disabled ? 'swap-interface__button--disabled' : ''}`}
        onClick={onFlipCurrencies}
        disabled={disabled}
      >
        <ArrowDownUp className="swap-interface__icon" />
      </button>
    </div>
  );
};

export default SwapInterface;