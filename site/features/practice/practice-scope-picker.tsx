"use client";

import { useEffect, useId, useRef, useState } from "react";
import type { KeyboardEvent } from "react";
import type { MacroId } from "../../../src/content/model/types.ts";

export type PracticeScope = "all" | MacroId;

export interface PracticeScopeOption {
  readonly id: PracticeScope;
  readonly label: string;
}

export function PracticeScopePicker({
  label,
  onChange,
  options,
  value,
}: {
  readonly label: string;
  readonly onChange: (value: PracticeScope) => void;
  readonly options: readonly PracticeScopeOption[];
  readonly value: PracticeScope;
}) {
  const [open, setOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const optionRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const focusOnOpenRef = useRef<number | null>(null);
  const labelId = useId();
  const valueId = useId();
  const menuId = useId();
  const selectedIndex = Math.max(
    0,
    options.findIndex((option) => option.id === value),
  );
  const selectedOption = options[selectedIndex];

  useEffect(() => {
    if (!open) return;
    if (focusOnOpenRef.current !== null) {
      optionRefs.current[focusOnOpenRef.current]?.focus();
      focusOnOpenRef.current = null;
    }
    const closeOnOutsidePointer = (event: PointerEvent) => {
      if (!rootRef.current?.contains(event.target as Node)) setOpen(false);
    };
    document.addEventListener("pointerdown", closeOnOutsidePointer);
    return () => document.removeEventListener("pointerdown", closeOnOutsidePointer);
  }, [open]);

  function focusOption(index: number) {
    optionRefs.current[index]?.focus();
  }

  function openAndFocus(index: number) {
    if (open) {
      focusOption(index);
      return;
    }
    focusOnOpenRef.current = index;
    setOpen(true);
  }

  function selectOption(option: PracticeScopeOption) {
    setOpen(false);
    if (option.id !== value) onChange(option.id);
    triggerRef.current?.focus();
  }

  function handleTriggerKeyDown(event: KeyboardEvent<HTMLButtonElement>) {
    if (event.key === "ArrowDown") {
      event.preventDefault();
      openAndFocus(selectedIndex);
    } else if (event.key === "ArrowUp") {
      event.preventDefault();
      openAndFocus(selectedIndex);
    } else if (event.key === "Escape" && open) {
      event.preventDefault();
      setOpen(false);
    }
  }

  function handleOptionKeyDown(event: KeyboardEvent<HTMLButtonElement>, index: number) {
    if (event.key === "ArrowDown") {
      event.preventDefault();
      focusOption((index + 1) % options.length);
    } else if (event.key === "ArrowUp") {
      event.preventDefault();
      focusOption((index - 1 + options.length) % options.length);
    } else if (event.key === "Home") {
      event.preventDefault();
      focusOption(0);
    } else if (event.key === "End") {
      event.preventDefault();
      focusOption(options.length - 1);
    } else if (event.key === "Escape") {
      event.preventDefault();
      setOpen(false);
      triggerRef.current?.focus();
    } else if (event.key === "Tab") {
      setOpen(false);
    }
  }

  return (
    <div className="practice-scope-picker" ref={rootRef}>
      <span id={labelId}>{label}</span>
      <div className={`practice-scope-select${open ? " is-open" : ""}`}>
        <button
          aria-controls={menuId}
          aria-expanded={open}
          aria-haspopup="listbox"
          aria-labelledby={`${labelId} ${valueId}`}
          className="practice-scope-trigger"
          onClick={() => setOpen((current) => !current)}
          onKeyDown={handleTriggerKeyDown}
          ref={triggerRef}
          type="button"
        >
          <span className="practice-scope-value" id={valueId}>
            {selectedOption?.label}
          </span>
          <i className="practice-scope-chevron" aria-hidden="true" />
        </button>

        {open && (
          <div className="practice-scope-menu" id={menuId} role="listbox">
            {options.map((option, index) => {
              const selected = option.id === value;
              return (
                <button
                  aria-selected={selected}
                  className={`practice-scope-option${selected ? " is-selected" : ""}`}
                  key={option.id}
                  onClick={() => selectOption(option)}
                  onKeyDown={(event) => handleOptionKeyDown(event, index)}
                  ref={(node) => {
                    optionRefs.current[index] = node;
                  }}
                  role="option"
                  tabIndex={selected ? 0 : -1}
                  type="button"
                >
                  <span>{option.label}</span>
                  <i className="ti ti-check" aria-hidden="true" />
                </button>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
