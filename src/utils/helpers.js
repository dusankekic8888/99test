export const formatNumber = (num, decimals = 6) => {
  if (isNaN(num) || num === 0) return '0';
  
  // For very small numbers, show more decimals
  if (num < 0.001) return num.toFixed(8);
  
  // For normal numbers, show appropriate decimals
  return parseFloat(num).toFixed(decimals).replace(/\.?0+$/, '');
};

export const calculateExchange = (amount, fromPrice, toPrice) => {
  if (!amount || amount <= 0) return 0;
  return (amount * fromPrice) / toPrice;
};

export const validateAmount = (amount) => {
  if (!amount || amount === '') return { isValid: false, error: '' };
  
  const numAmount = parseFloat(amount);
  
  if (isNaN(numAmount)) {
    return { isValid: false, error: 'Please enter a valid number' };
  }
  
  if (numAmount <= 0) {
    return { isValid: false, error: 'Amount must be greater than 0' };
  }
  
  if (numAmount > 1000000000) {
    return { isValid: false, error: 'Amount too large' };
  }
  
  return { isValid: true, error: '' };
};

export const simulateApiCall = (delay = 2000) => {
  return new Promise((resolve) => {
    setTimeout(() => {
      // Simulate some random success/failure for demonstration
      const success = Math.random() > 0.1; // 90% success rate
      if (success) {
        resolve({ 
          success: true, 
          transactionId: `tx_${Math.random().toString(36).substring(2, 15)}`,
          timestamp: new Date().toISOString()
        });
      } else {
        resolve({ 
          success: false, 
          error: 'Transaction failed. Please try again.' 
        });
      }
    }, delay);
  });
};