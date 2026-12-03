import { useId } from "react";
import { useApp } from "./AppContext";
import type { TowerSighting } from "../lib/tokyoPlan";

export function TokyoTowerSighting({
  value,
  onChange,
  error,
}: {
  value: TowerSighting;
  onChange: (value: TowerSighting) => void;
  error: boolean;
}) {
  const { t } = useApp();
  const id = useId();
  return (
    <div className="tower-sighting">
      <label htmlFor={id}>
        {t("Tokyo Tower sighting on 25 Dec", "12 月 25 日观塔结果")}
      </label>
      <select
        id={id}
        value={value}
        onChange={(event) => {
          const next = event.target.value;
          onChange(next === "seen" || next === "not-yet" ? next : "");
        }}
      >
        <option value="">{t("To be recorded", "待记录")}</option>
        <option value="seen">
          {t("Already saw orange Tokyo Tower", "已看到暖橙色东京铁塔")}
        </option>
        <option value="not-yet">{t("Not yet", "还没看到")}</option>
      </select>
      {error && (
        <p role="alert">
          {t("Could not save on this device.", "无法保存在此设备。")}
        </p>
      )}
    </div>
  );
}
