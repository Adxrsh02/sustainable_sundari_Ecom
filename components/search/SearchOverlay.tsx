"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useRef, useState, type FormEvent, type KeyboardEvent } from "react";
import { CloseIcon, SearchIcon } from "@/components/icons";
import { PriceTag } from "@/components/product/PriceTag";
import { Thumb } from "@/components/product/Thumb";
import { useModalDialog } from "@/components/ui/useModalDialog";
import { loadCatalog } from "@/lib/catalog-client";
import { CATEGORY_INFO, CATEGORY_SLUGS, categoryPath } from "@/lib/categories";
import { cx } from "@/lib/cx";
import { rankProducts } from "@/lib/search";
import type { SearchItem } from "@/lib/types";
import { setOverlay } from "@/lib/ui";
import { Highlight } from "./Highlight";

const POPULAR = ["Necklace", "Heart pendant", "Gold ring", "Kada", "Earrings"];
const MAX_RESULTS = 6;
const DEBOUNCE_MS = 120;

const close = () => setOverlay(null);
const searchPath = (q: string) => `/search?q=${encodeURIComponent(q)}`;

export function SearchOverlay({ open }: { open: boolean }) {
  const router = useRouter();
  const dialog = useModalDialog(open, close);
  const inputRef = useRef<HTMLInputElement>(null);
  const timer = useRef(0);
  const [value, setValue] = useState("");
  const [query, setQuery] = useState("");
  const [active, setActive] = useState(-1);
  const [catalog, setCatalog] = useState<SearchItem[] | null>(null);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    if (!open) return;
    inputRef.current?.focus();
    inputRef.current?.select();
    loadCatalog()
      .then((items) => {
        setCatalog(items);
        setFailed(false);
      })
      .catch(() => setFailed(true));
  }, [open]);

  useEffect(() => () => window.clearTimeout(timer.current), []);

  const matches = catalog ? rankProducts(query, catalog) : [];
  const results = matches.slice(0, MAX_RESULTS);

  const type = (next: string) => {
    setValue(next);
    setActive(-1);
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setQuery(next.trim()), DEBOUNCE_MS);
  };

  const suggest = (term: string) => {
    window.clearTimeout(timer.current);
    setValue(term);
    setQuery(term);
    setActive(-1);
    inputRef.current?.focus();
  };

  const go = (href: string) => {
    close();
    router.push(href);
  };

  const submit = (event: FormEvent) => {
    event.preventDefault();
    if (results[active]) go(`/products/${results[active].slug}`);
    else if (value.trim()) go(searchPath(value.trim()));
  };

  const onKeyDown = (event: KeyboardEvent) => {
    if (!results.length || (event.key !== "ArrowDown" && event.key !== "ArrowUp")) return;
    event.preventDefault();
    const step = event.key === "ArrowDown" ? 1 : -1;
    setActive((i) =>
      i === -1
        ? step === 1
          ? 0
          : results.length - 1
        : (i + step + results.length) % results.length,
    );
  };

  const chips = (
    <ul className="flex flex-wrap gap-2">
      {POPULAR.map((term) => (
        <li key={term}>
          <button
            type="button"
            onClick={() => suggest(term)}
            className="min-h-11 rounded-full border border-blush-border px-4 font-body text-label-lg text-ink-black hover:border-primary-magenta hover:text-primary-magenta"
          >
            {term}
          </button>
        </li>
      ))}
    </ul>
  );
  const label = "mb-3 font-body text-label-caps text-subtle-rose uppercase";

  return (
    <dialog
      {...dialog}
      aria-label="Search jewellery"
      onClick={(e) => e.target === e.currentTarget && close()} // backdrop
      className="m-0 h-dvh max-h-none w-full max-w-full bg-ivory-white p-0 text-ink-black backdrop:bg-ink-black/40 lg:mx-auto lg:mt-24 lg:h-fit lg:max-h-[70dvh] lg:w-[640px] lg:overflow-hidden lg:rounded-xl lg:shadow-card"
    >
      <div className="flex h-full flex-col lg:max-h-[70dvh]">
        <form
          role="search"
          onSubmit={submit}
          className="flex items-center gap-2 border-b-2 border-rose-hairline px-3 py-2 focus-within:border-primary-magenta"
        >
          <span className="text-primary-magenta">
            <SearchIcon />
          </span>
          <input
            ref={inputRef}
            type="search"
            role="combobox"
            aria-label="Search jewellery"
            aria-expanded={results.length > 0}
            aria-controls="search-results"
            aria-autocomplete="list"
            aria-activedescendant={results[active] ? `search-${results[active].slug}` : undefined}
            autoComplete="off"
            enterKeyHint="search"
            placeholder="Search necklaces, rings, hearts…"
            value={value}
            onChange={(e) => type(e.target.value)}
            onKeyDown={onKeyDown}
            className="min-h-11 min-w-0 flex-1 bg-transparent font-body text-body-lg outline-none placeholder:text-subtle-rose focus-visible:outline-none [&::-webkit-search-cancel-button]:appearance-none"
          />
          <button
            type="button"
            aria-label="Close search"
            onClick={close}
            className="inline-flex size-11 shrink-0 items-center justify-center rounded-full hover:bg-petal-mist"
          >
            <CloseIcon />
          </button>
        </form>

        <p role="status" className="sr-only">
          {query && catalog ? `${matches.length} results` : ""}
        </p>

        <div data-lenis-prevent className="flex-1 overflow-y-auto overscroll-contain p-4">
          <ul id="search-results" role="listbox" aria-label="Matching products">
            {results.map((item, i) => (
              <li key={item.slug} role="presentation">
                <Link
                  id={`search-${item.slug}`}
                  role="option"
                  aria-selected={active === i}
                  href={`/products/${item.slug}`}
                  onClick={close}
                  className={cx(
                    "flex items-center gap-3 rounded-md p-2 hover:bg-petal-mist",
                    active === i && "bg-petal-mist",
                  )}
                >
                  <Thumb
                    thumb={item.thumb}
                    sizes="56px"
                    alt=""
                    className="block aspect-[4/5] w-14 shrink-0 overflow-hidden rounded-sm"
                  />
                  <span className="min-w-0 flex-1">
                    <span className="block font-headline text-body-lg">
                      <Highlight text={item.name} query={query} />
                    </span>
                    <span className="block font-body text-label-md text-subtle-rose">
                      <Highlight text={CATEGORY_INFO[item.category].label} query={query} />
                    </span>
                    <PriceTag price={item.price} mrp={item.mrp} />
                  </span>
                </Link>
              </li>
            ))}
          </ul>

          {matches.length > 0 && (
            <Link
              href={searchPath(query)}
              onClick={close}
              className="mt-2 flex min-h-11 items-center justify-center font-body text-label-lg text-primary-magenta underline-offset-4 hover:underline"
            >
              See all {matches.length} results →
            </Link>
          )}

          {!query && (
            <div className="flex flex-col gap-6">
              <div>
                <p className={label}>Popular searches</p>
                {chips}
              </div>
              <div>
                <p className={label}>Categories</p>
                <ul className="grid grid-cols-2 gap-2">
                  {CATEGORY_SLUGS.map((slug) => (
                    <li key={slug}>
                      <Link
                        href={categoryPath(slug)}
                        onClick={close}
                        className="flex min-h-11 items-center justify-center rounded-md bg-petal-mist font-body text-label-lg text-deep-berry hover:bg-blush-pink"
                      >
                        {CATEGORY_INFO[slug].label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          )}

          {query && catalog && matches.length === 0 && (
            <div className="flex flex-col gap-3">
              <p className="font-headline text-headline-md text-deep-berry">
                No results for “{query}”
              </p>
              <p className="font-body text-body-md text-muted-plum">
                Check the spelling, or try one of these.
              </p>
              {chips}
            </div>
          )}
          {query && !catalog && (
            <p className="font-body text-body-md text-muted-plum">
              {failed ? "Press Enter to see results." : "Searching…"}
            </p>
          )}
        </div>
      </div>
    </dialog>
  );
}
