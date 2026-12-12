"use client";
import { useState } from "react";
import { Calculator, ArrowRight } from "lucide-react";
export default function OhmCalculator() {
  const [u,setU]=useState("12"); const [r,setR]=useState("6");
  const voltage=Number(u), resistance=Number(r);
  const valid=voltage>0 && resistance>0 && Number.isFinite(voltage) && Number.isFinite(resistance);
  const current=valid?voltage/resistance:0;
  return <div className="calculator-card"><div className="calc-card-head"><span><Calculator size={18}/> КАЛЬКУЛЯТОР ЗАКОНА ОМА</span><span className="calc-status">ГОТОВ К РАСЧЁТУ</span></div>
    <div className="calc-inputs"><label>Напряжение (U), В<input type="number" min="0.01" step="any" value={u} onChange={e=>setU(e.target.value)} placeholder="Например, 12"/></label><label>Сопротивление (R), Ом<input type="number" min="0.01" step="any" value={r} onChange={e=>setR(e.target.value)} placeholder="Например, 6"/></label></div>
    <div className="calc-equation"><span>{valid?`${voltage} / ${resistance}`:"U / R"}</span><ArrowRight size={20}/><strong>{valid?current.toFixed(3):"—"} <small>А</small></strong></div>
    <div className="calc-explain">{valid?`Сила тока равна ${current.toFixed(3)} А. Расчёт выполнен по формуле I = U / R.`:"Введи положительные значения напряжения и сопротивления."}</div>
  </div>;
}
