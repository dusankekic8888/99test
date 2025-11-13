import React, { useState, useEffect } from 'react';
import { CheckCircle, AlertCircle, X } from 'lucide-react';
// eslint-disable-next-line no-unused-vars
import { motion, AnimatePresence } from 'framer-motion';
import CurrencySelector from './components/CurrencySelector';
import AmountInput from './components/AmountInput';
import SwapInterface from './components/SwapInterface';
import SwapButton from './components/SwapButton';
import { currencies } from './data/currencies';
import { validateAmount, calculateExchange, formatNumber, simulateApiCall } from './utils/helpers';
import './App.css';

function App() {
  const [fromCurrency, setFromCurrency] = useState(currencies[1]); // ETH
  const [toCurrency, setToCurrency] = useState(currencies[0]); // USD
  const [fromAmount, setFromAmount] = useState('');
  const [toAmount, setToAmount] = useState('');
  const [errors, setErrors] = useState({});
  const [isLoading, setIsLoading] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);
  const [showError, setShowError] = useState(false);
  const [transactionResult, setTransactionResult] = useState(null);

  // Calculate exchange rate and to amount when from amount or currencies change
  useEffect(() => {
    if (fromAmount && !isNaN(parseFloat(fromAmount))) {
      const result = calculateExchange(parseFloat(fromAmount), fromCurrency.price, toCurrency.price);
      setToAmount(formatNumber(result, 6));
    } else {
      setToAmount('');
    }
  }, [fromAmount, fromCurrency, toCurrency]);

  const handleFromAmountChange = (e) => {
    const value = e.target.value;
    setFromAmount(value);
    
    const validation = validateAmount(value);
    setErrors(prev => ({
      ...prev,
      fromAmount: validation.error
    }));
  };

  const handleFromCurrencyChange = (currency) => {
    if (currency.symbol === toCurrency.symbol) {
      // If selecting the same currency as 'to', swap them
      setToCurrency(fromCurrency);
    }
    setFromCurrency(currency);
  };

  const handleToCurrencyChange = (currency) => {
    if (currency.symbol === fromCurrency.symbol) {
      // If selecting the same currency as 'from', swap them
      setFromCurrency(toCurrency);
    }
    setToCurrency(currency);
  };

  const handleFlipCurrencies = () => {
    const tempCurrency = fromCurrency;
    setFromCurrency(toCurrency);
    setToCurrency(tempCurrency);
    
    // Also flip amounts
    setFromAmount(toAmount);
    setToAmount(fromAmount);
  };

  const handleSwap = async () => {
    // Validate form
    const amountValidation = validateAmount(fromAmount);
    
    if (!amountValidation.isValid) {
      setErrors(prev => ({
        ...prev,
        fromAmount: amountValidation.error
      }));
      return;
    }

    setIsLoading(true);
    setErrors({});
    
    try {
      const result = await simulateApiCall();
      
      if (result.success) {
        setTransactionResult(result);
        setShowSuccess(true);
        // Clear form after successful swap
        setTimeout(() => {
          setFromAmount('');
          setToAmount('');
          setShowSuccess(false);
          setTransactionResult(null);
        }, 3000);
      } else {
        setShowError(true);
        setTimeout(() => setShowError(false), 3000);
      }
    // eslint-disable-next-line no-unused-vars
    } catch (error) {
      setShowError(true);
      setTimeout(() => setShowError(false), 3000);
    } finally {
      setIsLoading(false);
    }
  };

  const isSwapDisabled = !fromAmount || !!errors.fromAmount || fromCurrency.symbol === toCurrency.symbol;

  return (
    <div className="app">
      <div className="app__container">
        <motion.main 
          className="app__main"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
        >
          <div className="swap-form">
            <div className="swap-form__section">
              <CurrencySelector
                selectedCurrency={fromCurrency}
                onCurrencyChange={handleFromCurrencyChange}
                label="From"
              />
              
              <AmountInput
                amount={fromAmount}
                onChange={handleFromAmountChange}
                currency={fromCurrency}
                label="You pay"
                error={errors.fromAmount}
                placeholder="Enter amount"
                showUsdValue={true}
              />
            </div>

            <SwapInterface 
              onFlipCurrencies={handleFlipCurrencies}
              disabled={isLoading}
            />

            <div className="swap-form__section">
              <CurrencySelector
                selectedCurrency={toCurrency}
                onCurrencyChange={handleToCurrencyChange}
                label="To"
              />
              
              <AmountInput
                amount={toAmount}
                onChange={() => {}} // Read-only
                currency={toCurrency}
                label="You receive"
                disabled={true}
                placeholder="0.0"
                showUsdValue={true}
              />
            </div>

            {fromAmount && toAmount && (
              <motion.div 
                className="swap-form__rate"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.3 }}
              >
                1 {fromCurrency.symbol} = {formatNumber(fromCurrency.price / toCurrency.price, 6)} {toCurrency.symbol}
              </motion.div>
            )}

            <SwapButton
              onSwap={handleSwap}
              loading={isLoading}
              disabled={isSwapDisabled}
              fromAmount={fromAmount}
              fromCurrency={fromCurrency}
              toCurrency={toCurrency}
            />
          </div>
        </motion.main>

        {/* Success Modal */}
        <AnimatePresence>
          {showSuccess && (
            <motion.div
              className="modal-backdrop"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              <motion.div
                className="modal modal--success"
                initial={{ opacity: 0, scale: 0.8, y: 50 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.8, y: 50 }}
                transition={{ type: "spring", damping: 25, stiffness: 300 }}
              >
                <div className="modal__header">
                  <CheckCircle className="modal__icon modal__icon--success" />
                  <h2 className="modal__title">Swap Successful!</h2>
                  <button 
                    className="modal__close"
                    onClick={() => setShowSuccess(false)}
                  >
                    <X />
                  </button>
                </div>
                <div className="modal__content">
                  <p>Your transaction has been completed successfully.</p>
                  {transactionResult && (
                    <div className="modal__details">
                      <div className="modal__detail">
                        <span>Transaction ID:</span>
                        <span>{transactionResult.transactionId}</span>
                      </div>
                      <div className="modal__detail">
                        <span>Swapped:</span>
                        <span>{fromAmount} {fromCurrency.symbol} → {toAmount} {toCurrency.symbol}</span>
                      </div>
                    </div>
                  )}
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Error Modal */}
        <AnimatePresence>
          {showError && (
            <motion.div
              className="modal-backdrop"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              <motion.div
                className="modal modal--error"
                initial={{ opacity: 0, scale: 0.8, y: 50 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.8, y: 50 }}
                transition={{ type: "spring", damping: 25, stiffness: 300 }}
              >
                <div className="modal__header">
                  <AlertCircle className="modal__icon modal__icon--error" />
                  <h2 className="modal__title">Swap Failed</h2>
                  <button 
                    className="modal__close"
                    onClick={() => setShowError(false)}
                  >
                    <X />
                  </button>
                </div>
                <div className="modal__content">
                  <p>Something went wrong with your transaction. Please try again.</p>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}

export default App;
