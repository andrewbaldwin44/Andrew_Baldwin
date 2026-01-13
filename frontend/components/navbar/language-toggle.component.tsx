import { useEffect, useRef, useState } from 'react';
import cx from 'classnames';
import Link from 'next/link';
import { useRouter } from 'next/router';

const languages = [
  { name: 'English', code: 'en', flag: '🇬🇧' },
  { name: 'Français', code: 'fr', flag: '🇫🇷' },
  { name: 'Deutsch', code: 'de', flag: '🇩🇪' },
];

export default function LanguageToggle() {
  const { locale, pathname } = useRouter();
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef<HTMLButtonElement>(null);

  const currentLang = languages.find(lang => lang.code === locale) || languages[0];

  const buttonClasses = cx(
    'flex items-center space-x-2 px-3 py-2 active:bg-gray-200 active:dark:bg-gray-700 rounded-md hover:bg-gray-200 hover:dark:bg-gray-700',
    {
      'bg-gray-200 dark:bg-gray-700': isOpen,
    },
  );

  const handleClickOutside = (event: MouseEvent) => {
    if (dropdownRef.current && !dropdownRef.current.contains(event.target as HTMLElement)) {
      setIsOpen(false);
    }
  };

  useEffect(() => {
    document.addEventListener('click', handleClickOutside);
    return () => {
      document.removeEventListener('click', handleClickOutside);
    };
  }, []);

  return (
    <div className='relative'>
      <button ref={dropdownRef} onClick={() => setIsOpen(!isOpen)} className={buttonClasses}>
        <span>{currentLang.flag}</span>
        <span>{currentLang.name}</span>
      </button>

      {isOpen && (
        <div className='absolute mt-2 w-48 bg-white dark:bg-gray-800 border rounded-lg shadow-lg z-10'>
          <div className='p-2'>
            {languages.map(
              action =>
                action.code !== locale && (
                  <Link
                    key={action.code}
                    href={pathname}
                    locale={action.code}
                    className='block px-4 py-2 text-gray-700 dark:text-gray-100 hover:bg-gray-200 dark:hover:bg-gray-600 rounded-md'
                    onClick={() => setIsOpen(false)}
                  >
                    <span className='mr-2'>{action.flag}</span>
                    {action.name}
                  </Link>
                ),
            )}
          </div>
        </div>
      )}
    </div>
  );
}
