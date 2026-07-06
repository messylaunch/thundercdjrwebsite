import { useEffect, useRef, useState } from "react";

/**
 * Local "draft" state for a text/number input whose source of truth lives
 * elsewhere (in our case: the URL query string). Typing updates the visible
 * value instantly; the real commit is debounced so a fast typist doesn't
 * fire a router navigation on every keystroke, and so the controlled input
 * never flickers back to a stale value while a navigation is in flight.
 *
 * If the external `value` changes for a reason other than our own commit
 * (browser back/forward, a filter chip removed, "Clear All", etc.) the
 * draft snaps back in sync.
 */
export function useDraftField(
  value: string,
  commit: (value: string) => void,
  delay = 350,
) {
  const [draft, setDraft] = useState(value);
  const committedRef = useRef(value);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    if (value !== committedRef.current) {
      committedRef.current = value;
      setDraft(value);
    }
  }, [value]);

  useEffect(() => {
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, []);

  const setValue = (next: string) => {
    setDraft(next);
    if (timerRef.current) clearTimeout(timerRef.current);
    timerRef.current = setTimeout(() => {
      committedRef.current = next;
      commit(next);
    }, delay);
  };

  return [draft, setValue] as const;
}
