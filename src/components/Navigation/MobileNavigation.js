'use client';

import React, { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import classnames from 'tailwindcss-classnames';

const menuLinks = [
  { title: 'Home', url: '/' },
  { title: 'Services + Pricing', url: '/services' },
  { title: 'About Us', url: '/about-us' },
  { title: 'Contact', url: '/contact' }
];

const burgerBarClassName = classnames('absolute left-0 h-1 w-full rounded-full bg-white transition duration-300');

export const MobileNavigation = () => {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);
  const menuButtonRef = useRef(null);

  useEffect(() => {
    setIsOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!isOpen) {
      return;
    }
    const closeOnEscape = (event) => {
      if (event.key === 'Escape') {
        setIsOpen(false);
        menuButtonRef.current?.focus();
      }
    };
    window.addEventListener('keydown', closeOnEscape);
    return () => window.removeEventListener('keydown', closeOnEscape);
  }, [isOpen]);

  return (
    <div className={classnames('rexine-spa-care-mobile-navigation relative lg:hidden')}>
      <div className={classnames('flex items-center justify-between w-full h-20 px-6 sm:px-12 bg-rexine-blue font-fraunces')}>
        <button
          ref={menuButtonRef}
          type="button"
          aria-label="Menu"
          aria-expanded={isOpen}
          aria-controls="mobile-navigation-menu"
          onClick={() => setIsOpen(!isOpen)}
          className={classnames('relative shrink-0 h-7 w-9')}
        >
          <span className={classnames(burgerBarClassName, isOpen ? 'top-3 rotate-45' : 'top-0')} />
          <span className={classnames('top-3', burgerBarClassName, isOpen ? 'opacity-0' : 'opacity-100')} />
          <span className={classnames(burgerBarClassName, isOpen ? 'top-3 -rotate-45' : 'top-6')} />
        </button>
      </div>

      {isOpen && (
        <div
          className={classnames('fixed inset-x-0 top-20 bottom-0 bg-deep-blue/50')}
          onClick={() => setIsOpen(false)}
          aria-hidden="true"
        />
      )}

      <div
        id="mobile-navigation-menu"
        inert={!isOpen}
        className={classnames(
          'rexine-spa-care-mobile-menu absolute inset-x-0 top-full grid',
          'transition-[grid-template-rows] duration-300',
          isOpen ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'
        )}
      >
        <div className={classnames('overflow-hidden')}>
          <nav aria-label="Main" className={classnames(
            'flex flex-col gap-2 px-6 sm:px-12 pt-4 pb-8',
            'border-b-4 border-deep-blue bg-rexine-blue',
            'font-fraunces text-xl text-white'
          )}>
            {menuLinks.map(({ title, url }) => {
              const isActive = pathname === url;

              return (
                <Link
                  key={url}
                  href={url}
                  aria-current={isActive ? 'page' : undefined}
                  onClick={() => setIsOpen(false)}
                  className={classnames(
                    'px-5 py-2',
                    'rounded-full border-2',
                    'font-wonky',
                    isActive
                      ? 'border-deep-blue bg-white text-deep-blue shadow-[3px_3px_0_var(--color-deep-blue)]'
                      : 'border-transparent hover:border-deep-blue hover:bg-pop-sky hover:text-deep-blue'
                  )}
                >
                  {title}
                </Link>
              );
            })}
            <a
              href='tel:+1623-282-2530'
              className={classnames(
                'mt-4 px-5 py-3',
                'rounded-full border-4 border-deep-blue bg-pop-sky hover:bg-pop-aqua',
                'text-center font-mulish font-extrabold uppercase tracking-wider text-base text-deep-blue'
              )}
            >
              Call or Text Us Today!
            </a>
          </nav>
        </div>
      </div>
    </div>
  );
}
