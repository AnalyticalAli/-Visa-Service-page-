"use client";

import { AlertCircle, ChevronDown, Search } from "lucide-react";
import { useEffect, useId, useMemo, useRef, useState } from "react";
import { COUNTRIES, flagUrl, type Country } from "@/data/countries";

type CountryComboboxProps = {
  id: string;
  label: string;
  hint?: string;
  value: string;
  onChange: (name: string) => void;
  onAdd?: (name: string) => void;
  addLabel?: string;
  placeholder?: string;
  error?: string;
  exclude?: string[];
};

export function CountryCombobox({
  id,
  label,
  hint,
  value,
  onChange,
  onAdd,
  addLabel = "Add",
  placeholder = "Select your country from the list",
  error,
  exclude = [],
}: CountryComboboxProps) {
  const listId = useId();
  const hintId = useId();
  const errorId = useId();
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState(value);
  const [activeIndex, setActiveIndex] = useState(0);
  const rootRef = useRef<HTMLDivElement>(null);
  const listRef = useRef<HTMLUListElement>(null);

  const options = useMemo(() => {
    const q = query.trim().toLowerCase();
    return COUNTRIES.filter((c) => {
      if (exclude.includes(c.name) && c.name !== value) return false;
      if (!q) return true;
      return c.name.toLowerCase().includes(q);
    }).slice(0, 80);
  }, [query, exclude, value]);

  useEffect(() => {
    setQuery(value);
  }, [value]);

  useEffect(() => {
    function onPointer(e: MouseEvent) {
      if (!rootRef.current?.contains(e.target as Node)) setOpen(false);
    }
    document.addEventListener("mousedown", onPointer);
    return () => document.removeEventListener("mousedown", onPointer);
  }, []);

  useEffect(() => {
    if (!open) return;
    const el = listRef.current?.querySelector("[data-active='true']");
    el?.scrollIntoView({ block: "nearest" });
  }, [activeIndex, open]);

  function selectCountry(country: Country) {
    if (onAdd) {
      onAdd(country.name);
      setQuery("");
    } else {
      onChange(country.name);
      setQuery(country.name);
    }
    setOpen(false);
  }

  function handleAdd() {
    const match =
      COUNTRIES.find((c) => c.name.toLowerCase() === query.trim().toLowerCase()) ||
      options[0];
    if (!match) return;
    if (onAdd) onAdd(match.name);
    else onChange(match.name);
    setQuery(onAdd ? "" : match.name);
    setOpen(false);
  }

  function onKeyDown(e: React.KeyboardEvent<HTMLInputElement>) {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setOpen(true);
      setActiveIndex((i) => Math.min(i + 1, Math.max(options.length - 1, 0)));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setOpen(true);
      setActiveIndex((i) => Math.max(i - 1, 0));
    } else if (e.key === "Enter") {
      e.preventDefault();
      if (open && options[activeIndex]) selectCountry(options[activeIndex]);
      else handleAdd();
    } else if (e.key === "Escape") {
      setOpen(false);
    }
  }

  return (
    <div ref={rootRef} className="relative">
      <label htmlFor={id} className="block text-[17px] font-semibold text-slate-800 sm:text-[16px]">
        {label} <span className="text-danger">*</span>
      </label>
      {hint ? (
        <p id={hintId} className="mt-1 text-[14px] leading-relaxed text-slate-500 sm:text-[13px]">
          {hint}
        </p>
      ) : null}

      <div className="mt-3 flex items-stretch gap-2">
        <div className="relative min-w-0 flex-1">
          <Search
            className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400"
            aria-hidden
          />
          <input
            id={id}
            role="combobox"
            aria-expanded={open}
            aria-controls={listId}
            aria-autocomplete="list"
            aria-activedescendant={open && options[activeIndex] ? `${id}-opt-${activeIndex}` : undefined}
            aria-invalid={Boolean(error)}
            aria-describedby={[hint ? hintId : null, error ? errorId : null].filter(Boolean).join(" ") || undefined}
            autoComplete="off"
            value={query}
            placeholder={placeholder}
            onChange={(e) => {
              setQuery(e.target.value);
              setOpen(true);
              setActiveIndex(0);
            }}
            onFocus={() => setOpen(true)}
            onKeyDown={onKeyDown}
            className={[
              "h-12 w-full rounded-lg border bg-white pl-10 pr-10 text-[16px] text-slate-800 shadow-sm outline-none transition placeholder:text-slate-400 sm:text-[14px]",
              error
                ? "border-danger focus:border-danger"
                : "border-slate-200 focus:border-primary",
            ].join(" ")}
          />
          <ChevronDown
            className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400"
            aria-hidden
          />
        </div>
        {onAdd ? (
          <button
            type="button"
            onClick={handleAdd}
            aria-label="Add country"
            className="inline-flex h-12 min-w-[44px] shrink-0 items-center justify-center rounded-lg bg-primary px-4 text-[14px] font-semibold text-white transition hover:bg-primary-dark"
          >
            {addLabel}
          </button>
        ) : null}
      </div>

      {open ? (
        <ul
          id={listId}
          ref={listRef}
          role="listbox"
          aria-label={label}
          className="absolute z-[60] mt-1 max-h-64 w-full overflow-auto rounded-lg border border-slate-200 bg-white py-1 shadow-lg"
        >
          {options.length === 0 ? (
            <li className="px-3 py-2.5 text-[13px] text-slate-500">No countries match that search.</li>
          ) : (
            options.map((country, i) => (
              <li
                key={country.iso}
                id={`${id}-opt-${i}`}
                role="option"
                aria-selected={country.name === value}
                data-active={i === activeIndex}
                className={[
                  "flex min-h-11 cursor-pointer items-center gap-2.5 px-3 py-2.5 text-[15px] sm:text-[14px]",
                  i === activeIndex ? "bg-blue-50 text-primary" : "text-slate-700",
                ].join(" ")}
                onMouseEnter={() => setActiveIndex(i)}
                onMouseDown={(e) => {
                  e.preventDefault();
                  selectCountry(country);
                }}
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={flagUrl(country.iso, 40)}
                  alt=""
                  width={20}
                  height={14}
                  className="h-3.5 w-5 rounded-[2px] object-cover"
                />
                {country.name}
              </li>
            ))
          )}
        </ul>
      ) : null}

      {error ? (
        <p id={errorId} className="mt-2 flex items-center gap-1.5 text-[13px] text-danger" role="alert">
          <AlertCircle className="h-4 w-4 shrink-0" aria-hidden />
          {error}
        </p>
      ) : null}
    </div>
  );
}
