import React, { useState } from 'react';
import { ChevronDown, Search, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { currencies, getIconPath } from '../data/currencies';
import '../styles/CurrencySelector.css';

const CurrencySelector = ({ selectedCurrency, onCurrencyChange, label, disabled = false }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');

  const filteredCurrencies = currencies.filter(currency =>
    currency.symbol.toLowerCase().includes(searchTerm.toLowerCase()) ||
    currency.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleCurrencySelect = (currency) => {
    onCurrencyChange(currency);
    setIsOpen(false);
    setSearchTerm('');
  };

  return (
    <div className="currency-selector">
      <label className="currency-selector__label">{label}</label>
      
      <motion.div
        className={`currency-selector__trigger ${disabled ? 'currency-selector__trigger--disabled' : ''}`}
        whileTap={{ scale: disabled ? 1 : 0.98 }}
        onClick={() => !disabled && setIsOpen(true)}
      >
        <div className="currency-selector__selected">
          <img 
            src={getIconPath(selectedCurrency.symbol)}
            alt={selectedCurrency.name}
            className="currency-selector__icon"
            onError={(e) => {
              e.target.style.display = 'none';
            }}
          />
          <div className="currency-selector__info">
            <span className="currency-selector__symbol">{selectedCurrency.symbol}</span>
            <span className="currency-selector__name">{selectedCurrency.name}</span>
          </div>
        </div>
        <ChevronDown className={`currency-selector__chevron ${isOpen ? 'currency-selector__chevron--open' : ''}`} />
      </motion.div>

      <AnimatePresence>
        {isOpen && (
          <>
            <motion.div
              className="currency-selector__backdrop"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsOpen(false)}
            />
            
            <motion.div
              className="currency-selector__dropdown"
              initial={{ opacity: 0, scale: 0.95, y: -10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: -10 }}
              transition={{ duration: 0.2 }}
            >
              <div className="currency-selector__header">
                <div className="currency-selector__search">
                  <Search className="currency-selector__search-icon" />
                  <input
                    type="text"
                    placeholder="Search currencies..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="currency-selector__search-input"
                    autoFocus
                  />
                </div>
                <button
                  className="currency-selector__close"
                  onClick={() => setIsOpen(false)}
                >
                  <X />
                </button>
              </div>

              <div className="currency-selector__list">
                {filteredCurrencies.map((currency) => (
                  <motion.div
                    key={currency.symbol}
                    className={`currency-selector__option ${
                      selectedCurrency.symbol === currency.symbol ? 'currency-selector__option--selected' : ''
                    }`}
                    whileHover={{ backgroundColor: 'var(--color-surface-hover)' }}
                    whileTap={{ scale: 0.98 }}
                    onClick={() => handleCurrencySelect(currency)}
                  >
                    <img 
                      src={getIconPath(currency.symbol)}
                      alt={currency.name}
                      className="currency-selector__option-icon"
                      onError={(e) => {
                        e.target.style.display = 'none';
                      }}
                    />
                    <div className="currency-selector__option-info">
                      <span className="currency-selector__option-symbol">{currency.symbol}</span>
                      <span className="currency-selector__option-name">{currency.name}</span>
                    </div>
                    <span className="currency-selector__option-price">
                      ${currency.price.toLocaleString()}
                    </span>
                  </motion.div>
                ))}
              </div>

              {filteredCurrencies.length === 0 && (
                <div className="currency-selector__no-results">
                  No currencies found matching "{searchTerm}"
                </div>
              )}
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
};

export default CurrencySelector;