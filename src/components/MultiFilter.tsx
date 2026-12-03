import { useRef } from "react";
import { ChevronDown } from "lucide-react";
import { useApp } from "./AppContext";

export function MultiFilter<Key extends string>({
  group,
  label,
  allLabel,
  options,
  selected,
  onChange,
}: {
  group: string;
  label: string;
  allLabel: string;
  options: { key: Key; label: string }[];
  selected: Key[];
  onChange: (next: Key[]) => void;
}) {
  const { t } = useApp();
  const disclosure = useRef<HTMLDetailsElement>(null);
  const summary = useRef<HTMLElement>(null);
  const selectedLabel =
    selected.length > 1
      ? t(`${selected.length} selected`, `已选 ${selected.length} 项`)
      : (options.find(({ key }) => key === selected[0])?.label ?? allLabel);

  function close() {
    if (disclosure.current) disclosure.current.open = false;
    summary.current?.focus();
  }

  return (
    <details
      className="multi-filter"
      name={group}
      ref={disclosure}
      onKeyDown={(event) => {
        if (event.key === "Escape" && disclosure.current?.open) {
          event.stopPropagation();
          close();
        }
      }}
    >
      <summary ref={summary} className="multi-filter-trigger">
        <span className="multi-filter-label">{label}</span>
        <span
          className={`multi-filter-value${selected.length ? " has-selection" : ""}`}
        >
          <span>{selectedLabel}</span>
          <ChevronDown size={15} aria-hidden="true" />
        </span>
      </summary>
      <div className="panel multi-filter-options">
        <fieldset>
          <legend className="sr-only">{label}</legend>
          {options.map(({ key, label: optionLabel }) => (
            <label key={key}>
              <input
                type="checkbox"
                checked={selected.includes(key)}
                onChange={(event) =>
                  onChange(
                    event.target.checked
                      ? [...selected, key]
                      : selected.filter((value) => value !== key),
                  )
                }
              />
              {optionLabel}
            </label>
          ))}
        </fieldset>
        <div className="multi-filter-actions">
          <button
            type="button"
            className="text-link"
            disabled={!selected.length}
            onClick={() => onChange([])}
          >
            {t("Clear", "清空")}
          </button>
          <button type="button" className="text-link" onClick={close}>
            {t("Done", "完成")}
          </button>
        </div>
      </div>
    </details>
  );
}
