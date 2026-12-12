"use client";
import { useMemo, useState } from "react";
import { RotateCcw, Zap, Activity, Gauge } from "lucide-react";

export default function CircuitSimulator() {
  const [voltage, setVoltage] = useState(12);
  const [resistance, setResistance] = useState(6);
  const current = voltage / resistance;
  const power = voltage * current;
  const [mode, setMode] = useState<"series"|"parallel">("series");
  const effective = mode === "series" ? resistance : resistance / 2;
  const effectiveCurrent = voltage / effective;
  const fmt = (n:number) => Number.isFinite(n) ? n.toFixed(2) : "—";
  return <div className="simulator">
    <div className="sim-main">
      <div className="sim-toolbar"><span><span className="live-dot"/> МОДЕЛЬ ЦЕПИ</span><button onClick={()=>{setVoltage(12);setResistance(6);setMode("series")}}><RotateCcw size={14}/> Сбросить</button></div>
      <div className="sim-canvas">
        <svg viewBox="0 0 620 300" className="sim-svg" aria-label="Интерактивная схема источника напряжения и резистора">
          <path className="sim-wire" d="M90 65 H530 V235 H90 V65 M90 65 V112 M90 188 V235"/>
          <path className="sim-wire" d="M70 112 H110 M78 126 H102 M90 126 V188"/>
          <path className="sim-wire" d="M310 65 V105 M310 195 V235"/>
          <rect x="278" y="105" width="64" height="90" rx="5" className="sim-resistor"/>
          <circle cx="90" cy="65" r="5" className="node"/><circle cx="530" cy="65" r="5" className="node"/><circle cx="530" cy="235" r="5" className="node"/>
          <path className="flow-line" d="M145 65 H225 M225 65 l-10 -7 m10 7 l-10 7 M380 235 H460 M460 235 l-10 -7 m10 7 l-10 7"/>
          <text x="46" y="158" className="sim-label">U</text><text x="355" y="154" className="sim-label">R</text>
          <text x="310" y="157" textAnchor="middle" className="resistor-value">{resistance} Ω</text>
          <text x="310" y="42" textAnchor="middle" className="sim-label small">I = {fmt(current)} A</text>
          <text x="310" y="276" textAnchor="middle" className="sim-label small">ЗАМКНУТАЯ ЦЕПЬ ПОСТОЯННОГО ТОКА</text>
          <text x="90" y="210" textAnchor="middle" className="sim-label small">{voltage} V</text>
          <circle cx="310" cy="150" r="55" className="sim-orbit"/>
        </svg>
      </div>
      <div className="sim-readouts"><div><span>НАПРЯЖЕНИЕ</span><strong>{voltage} <small>В</small></strong></div><div><span>СОПРОТИВЛЕНИЕ</span><strong>{resistance} <small>Ом</small></strong></div><div><span>СИЛА ТОКА</span><strong>{fmt(current)} <small>А</small></strong></div><div><span>МОЩНОСТЬ</span><strong>{fmt(power)} <small>Вт</small></strong></div></div>
    </div>
    <aside className="sim-controls"><div className="control-title">ПАРАМЕТРЫ ЭКСПЕРИМЕНТА</div>
      <label className="range-label"><span>Напряжение источника</span><b>{voltage} В</b></label><input type="range" min="1" max="48" value={voltage} onChange={e=>setVoltage(Number(e.target.value))}/>
      <div className="range-limits"><span>1 В</span><span>48 В</span></div>
      <label className="range-label"><span>Сопротивление</span><b>{resistance} Ом</b></label><input type="range" min="1" max="100" value={resistance} onChange={e=>setResistance(Number(e.target.value))}/>
      <div className="range-limits"><span>1 Ом</span><span>100 Ом</span></div>
      <div className="control-title mode-title">СХЕМА СОЕДИНЕНИЯ</div>
      <div className="mode-switch"><button className={mode==="series"?"selected":""} onClick={()=>setMode("series")}>Последоват.</button><button className={mode==="parallel"?"selected":""} onClick={()=>setMode("parallel")}>Параллел.</button></div>
      <div className="result-note"><Zap size={16}/><div><b>Результат расчёта</b><span>Эквивалентное сопротивление: {fmt(effective)} Ом<br/>Общий ток: {fmt(effectiveCurrent)} А</span></div></div>
      <p className="sim-hint">Измени значения ползунков — результаты пересчитаются автоматически по закону Ома.</p>
    </aside>
  </div>;
}
