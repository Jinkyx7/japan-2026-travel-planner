import { useEffect, useMemo, useRef, useState } from "react";
import { Check, Search, X } from "lucide-react";
import { useApp } from "./AppContext";
import { BottomSheet } from "./BottomSheet";
import { expenseTargets, getExpenseTarget, type ExpenseTarget } from "../lib/expenseLinks";
import { itinerary } from "../data/itinerary";
import { dateLabel } from "../lib/trip";

export function ExpenseTargetPicker({ value, expenseDate, onSelect, onClose }: {
  value:string; expenseDate:string; onSelect:(id:string)=>void; onClose:()=>void;
}) {
  const { t, lang } = useApp();
  const initial = itinerary.find(day=>day.date===expenseDate)?.id
    ?? getExpenseTarget(value)?.dayId ?? "all";
  const [group, setGroup] = useState(initial);
  const [search, setSearch] = useState("");
  const list = useRef<HTMLDivElement>(null);
  const activeChip = useRef<HTMLButtonElement>(null);
  const chipBar = useRef<HTMLDivElement>(null);
  const normalise = (s:string)=>s.normalize("NFKC").toLocaleLowerCase();
  const query = normalise(search.trim());
  const groups = useMemo(()=>[
    { id:"stay", label:t("Accommodation","住宿"), targets:expenseTargets.filter(target=>target.kind==="stay") },
    ...itinerary.map(day=>({
      id:day.id, label:`${dateLabel(day.date,lang,{month:"short",day:"numeric"})} · ${day.name[lang]}`,
      targets:expenseTargets.filter(target=>target.dayId===day.id),
    })).filter(day=>day.targets.length),
  ],[t,lang]);
  const shown = groups
    .filter(g=>query || group==="all" || group===g.id)
    .map(g=>({...g,targets:g.targets.filter(target=>!query || normalise(`${target.title.en} ${target.title.zh} ${target.date} ${g.label}`).includes(query))}))
    .filter(g=>g.targets.length);
  useEffect(()=>{
    // Measure after the native sheet has entered the top layer.
    const frame=requestAnimationFrame(()=>{
      const bar=chipBar.current, chip=activeChip.current;
      if(bar && chip) {
        const bounds=bar.getBoundingClientRect(), current=chip.getBoundingClientRect();
        bar.scrollLeft += current.left + current.width/2 - bounds.left - bounds.width/2;
      }
      if(list.current) list.current.scrollTop=0;
    });
    return ()=>cancelAnimationFrame(frame);
  },[group,query]);
  function choose(id:string) { onSelect(id); onClose(); }
  function targetButton(target:ExpenseTarget) {
    return <button key={target.id} type="button" className="target-picker-row" aria-pressed={value===target.id} onClick={()=>choose(target.id)}>
      <span>{target.kind==="stay" && <small>{dateLabel(target.date,lang,{month:"short",day:"numeric"})}</small>}{target.title[lang]}</span>
      {value===target.id && <Check size={19} strokeWidth={1.5} aria-hidden="true"/>}
    </button>;
  }
  return <BottomSheet label={t("Linked item","关联项目")} className="target-picker-sheet" onClose={onClose}>
    <div className="target-picker-header">
      <h2 tabIndex={-1} data-sheet-focus>{t("Linked item","关联项目")}</h2>
      <button type="button" className="split-calculator-close" onClick={onClose} aria-label={t("Close linked items","关闭关联项目")}><X size={22} strokeWidth={1.5}/></button>
    </div>
    <div className="target-picker-search"><Search size={17} strokeWidth={1.5} aria-hidden="true"/><input type="search" aria-label={t("Search itinerary or accommodation","搜索行程或住宿")}
      placeholder={t("Search itinerary or accommodation","搜索行程或住宿")} value={search} onChange={e=>{setSearch(e.target.value); if(e.target.value.trim())setGroup("all");}} />
      {!!search && <button className="target-picker-clear" type="button" aria-label={t("Clear search","清除搜索")} onClick={()=>setSearch("")}><X size={16} strokeWidth={1.5}/></button>}
    </div>
    <button type="button" className="target-picker-none" aria-pressed={!value} onClick={()=>choose("")}>{t("No linked item","不关联项目")}{!value && <Check size={19} strokeWidth={1.5} aria-hidden="true"/>}</button>
    <div className="target-picker-chips" ref={chipBar} role="group" aria-label={t("Filter by date","按日期筛选")}>
      {[{id:"all",label:t("All","全部")},...itinerary.map(day=>({id:day.id,label:day.date.slice(5).replace(/^0/,"").replace("-","/")})),{id:"stay",label:t("Stays","住宿")}].map(chip=>
        <button key={chip.id} ref={group===chip.id?activeChip:undefined} type="button" aria-pressed={group===chip.id} onClick={()=>{setSearch("");setGroup(chip.id);}}>{chip.label}</button>
      )}
    </div>
    <div className="target-picker-list" ref={list}>
      {shown.map(g=><section key={g.id} className="target-picker-group"><h3>{g.label}</h3>{g.targets.map(targetButton)}</section>)}
      {!shown.length && <p className="target-picker-empty">{t("No matching items","没有找到匹配项目")}</p>}
    </div>
  </BottomSheet>;
}
