import React, { useEffect, useId, useRef, useState } from 'react';
import clsx from 'clsx';
import useIsBrowser from '@docusaurus/useIsBrowser';
import { translate } from '@docusaurus/Translate';
import IconLightMode from '@theme/Icon/LightMode';
import IconDarkMode from '@theme/Icon/DarkMode';
import IconSystemColorMode from '@theme/Icon/SystemColorMode';
import type { Props } from '@theme/ColorModeToggle';
import type { ColorMode } from '@docusaurus/theme-common';
import styles from './styles.module.css';

type ThemeChoice = 'light' | 'dark' | 'system';

function modeLabel(mode: ThemeChoice): string {
  switch (mode) {
    case 'light':
      return translate({
        id: 'theme.colorToggle.ariaLabel.mode.light',
        message: 'light mode',
        description: 'The name for the light color mode',
      });
    case 'dark':
      return translate({
        id: 'theme.colorToggle.ariaLabel.mode.dark',
        message: 'dark mode',
        description: 'The name for the dark color mode',
      });
    default:
      return translate({
        id: 'theme.colorToggle.ariaLabel.mode.system',
        message: 'system mode',
        description: 'The name for the system color mode',
      });
  }
}

function ModeIcon({ mode }: { mode: ThemeChoice }): React.JSX.Element {
  if (mode === 'light') {
    return <IconLightMode className={styles.icon} aria-hidden />;
  }
  if (mode === 'dark') {
    return <IconDarkMode className={styles.icon} aria-hidden />;
  }
  return <IconSystemColorMode className={styles.icon} aria-hidden />;
}

function ColorModeToggle({
  className,
  buttonClassName,
  respectPrefersColorScheme,
  value,
  onChange,
}: Props): React.JSX.Element {
  const isBrowser = useIsBrowser();
  const [open, setOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const itemRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const menuId = useId();
  const current: ThemeChoice = value === null ? 'system' : value;
  const choices: ThemeChoice[] = respectPrefersColorScheme ? ['light', 'dark', 'system'] : ['light', 'dark'];

  useEffect(() => {
    if (!open) {
      return undefined;
    }
    const onPointerDown = (event: PointerEvent) => {
      if (!rootRef.current?.contains(event.target as Node)) {
        setOpen(false);
      }
    };
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setOpen(false);
        triggerRef.current?.focus();
      }
    };
    document.addEventListener('pointerdown', onPointerDown);
    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('pointerdown', onPointerDown);
      document.removeEventListener('keydown', onKeyDown);
    };
  }, [open]);

  const select = (choice: ThemeChoice) => {
    onChange(choice === 'system' ? null : (choice as ColorMode));
    setOpen(false);
    triggerRef.current?.focus();
  };

  const onTriggerKeyDown = (event: React.KeyboardEvent<HTMLButtonElement>) => {
    if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
      event.preventDefault();
      setOpen(true);
      window.requestAnimationFrame(() => {
        const index = event.key === 'ArrowDown' ? 0 : choices.length - 1;
        itemRefs.current[index]?.focus();
      });
    }
  };

  const onItemKeyDown = (event: React.KeyboardEvent<HTMLButtonElement>, index: number) => {
    let nextIndex: number | null = null;
    if (event.key === 'ArrowDown') {
      nextIndex = (index + 1) % choices.length;
    } else if (event.key === 'ArrowUp') {
      nextIndex = (index - 1 + choices.length) % choices.length;
    } else if (event.key === 'Home') {
      nextIndex = 0;
    } else if (event.key === 'End') {
      nextIndex = choices.length - 1;
    }
    if (nextIndex !== null) {
      event.preventDefault();
      itemRefs.current[nextIndex]?.focus();
    }
  };

  return (
    <div className={clsx(styles.toggle, className)} ref={rootRef}>
      <button
        ref={triggerRef}
        className={clsx('clean-btn', styles.trigger, buttonClassName)}
        type="button"
        disabled={!isBrowser}
        aria-haspopup="menu"
        aria-expanded={open}
        aria-controls={menuId}
        aria-label={translate(
          {
            id: 'theme.colorToggle.ariaLabel',
            message: 'Color theme: {mode}. Open theme menu',
            description: 'The ARIA label for the color theme menu trigger',
          },
          { mode: modeLabel(current) }
        )}
        title={modeLabel(current)}
        onClick={() => setOpen((wasOpen) => !wasOpen)}
        onKeyDown={onTriggerKeyDown}
      >
        <span className={styles.currentIcons} aria-hidden>
          <IconLightMode className={clsx(styles.icon, styles.lightIcon)} aria-hidden />
          <IconDarkMode className={clsx(styles.icon, styles.darkIcon)} aria-hidden />
          <IconSystemColorMode className={clsx(styles.icon, styles.systemIcon)} aria-hidden />
        </span>
        <svg className={styles.chevron} viewBox="0 0 12 12" aria-hidden>
          <path d="M2.5 4.5 6 8l3.5-3.5" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
      </button>
      {open ? (
        <div className={styles.menu} role="menu" id={menuId} aria-label="Color theme">
          {choices.map((choice, index) => (
            <button
              key={choice}
              ref={(node) => {
                itemRefs.current[index] = node;
              }}
              className={clsx(styles.item, current === choice && styles.itemActive)}
              type="button"
              role="menuitemradio"
              aria-checked={current === choice}
              tabIndex={-1}
              onClick={() => select(choice)}
              onKeyDown={(event) => onItemKeyDown(event, index)}
            >
              <ModeIcon mode={choice} />
              <span>{modeLabel(choice)}</span>
              <span className={styles.check} aria-hidden>
                {current === choice ? '✓' : ''}
              </span>
            </button>
          ))}
        </div>
      ) : null}
    </div>
  );
}

export default React.memo(ColorModeToggle);
