import { useState, useRef, useEffect } from 'react';
import { Globe } from 'lucide-react';
import { useCurrencySafe, SUPPORTED_CURRENCIES, Currency } from '../../lib/CurrencyContext';

export function CurrencySelector() {
  const { currency, setCurrency } = useCurrencySafe();
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };

    if (isOpen) {
      document.addEventListener('mousedown', handleClickOutside);
    }

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [isOpen]);

  const handleCurrencyChange = (newCurrency: Currency) => {
    setCurrency(newCurrency);
    setIsOpen(false);
  };

  return (
    <div className="relative" ref={dropdownRef}>
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center gap-2 px-3 py-2 rounded-lg hover:bg-muted transition-colors text-sm"
        aria-label="Thay đổi tiền tệ"
      >
        <Globe className="w-4 h-4" />
        <span className="hidden sm:inline">{currency.code}</span>
        <span className="sm:hidden">{currency.symbol}</span>
      </button>

      {isOpen && (
        <div className="absolute right-0 mt-2 w-64 bg-card border border-border rounded-lg shadow-lg z-50 max-h-[400px] overflow-y-auto">
          <div className="p-3 border-b border-border">
            <p className="text-sm font-medium">Chọn tiền tệ</p>
          </div>
          <div className="py-2">
            {SUPPORTED_CURRENCIES.map((curr) => (
              <button
                key={curr.code}
                onClick={() => handleCurrencyChange(curr)}
                className={`w-full px-4 py-2 text-left hover:bg-muted transition-colors flex items-center justify-between ${
                  currency.code === curr.code ? 'bg-muted' : ''
                }`}
              >
                <span className="flex items-center gap-3">
                  <span className="text-lg">{curr.symbol}</span>
                  <span className="text-sm">
                    {curr.code} - {curr.name}
                  </span>
                </span>
                {currency.code === curr.code && (
                  <span className="text-primary">✓</span>
                )}
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}