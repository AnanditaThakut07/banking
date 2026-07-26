'use client';

import Image from 'next/image';
import { useEffect, useState } from 'react';
import { UseFormSetValue } from 'react-hook-form';
import { cn, formatAmount } from '@/lib/utils';

export const BankDropdown = ({
  accounts = [],
  setValue,
  otherStyles,
}: BankDropdownProps) => {
  const [selected, setSelected] = useState(accounts[0]);
  const [showDropdown, setShowDropdown] = useState(false);

  const handleBankChange = (account: Account) => {
    setSelected(account);
    const bankId = account.appwriteItemId;
    const bankName = account.name;
    setValue && setValue('senderBank', bankId);
    setShowDropdown(false);
  };

  useEffect(() => {
    if (accounts.length > 0) {
      setSelected(accounts[0]);
      setValue && setValue('senderBank', accounts[0].appwriteItemId);
    }
  }, [accounts, setValue]);

  return (
    <div className="relative flex flex-col">
      <button
        type="button"
        onClick={() => setShowDropdown((prev) => !prev)}
        className={cn(
          'flex gap-4 rounded-lg border border-gray-300 bg-white px-5 py-3 text-left',
          otherStyles
        )}
      >
        {selected && (
          <>
            <Image
              src="/icons/credit-card.svg"
              width={20}
              height={20}
              alt="credit card"
            />
            <p className="line-clamp-1 w-full text-sm font-medium text-gray-700">
              {selected?.name}
            </p>
          </>
        )}
        <Image
          src="/icons/arrow-down.svg"
          width={12}
          height={12}
          alt="arrow down"
        />
      </button>

      {showDropdown && (
        <ul className="dropdown-item absolute top-full z-10 mt-1 w-full rounded-lg border border-gray-200 bg-white shadow-lg">
          {accounts.map((account: Account) => (
            <li
              key={account.id}
              onClick={() => handleBankChange(account)}
              className="flex cursor-pointer items-center gap-4 border-b px-4 py-3 last:border-b-0 hover:bg-gray-50"
            >
              <div className="flex flex-1 flex-col">
                <p className="text-14 font-medium text-gray-900">
                  {account.name}
                </p>
                <p className="text-12 text-gray-500">
                  {formatAmount(account.currentBalance)}
                </p>
              </div>
              {selected?.id === account.id && (
                <span className="text-blue-600 font-bold text-lg">✓</span>
              )}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};
