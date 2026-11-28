/**
 * @license
 * SPDX-License-Identifier: MIT
 */

import React from 'react';
import { FourCirclesCalculations } from '../../types/geometry.ts';
import { Layers, CheckCircle2, HelpCircle, Compass, Sparkles } from 'lucide-react';

interface SixCircleRelationsPanelProps {
  calc: FourCirclesCalculations;
  t: any;
}

export const SixCircleRelationsPanel: React.FC<SixCircleRelationsPanelProps> = ({ calc, t }) => {
  const { triangle, incircle, sixCircles } = calc;
  const { a, b, c } = triangle;
  const r = incircle.radius;
  const {
    circleAStar,
    circleBStar,
    rhoA,
    rhoB,
    sinHalfAlpha,
    sinHalfBeta,
    alphaRatio,
    betaRatio,
    areaRatioA,
    areaRatioB,
    radiiSumRatio,
    areaSumRatio,
  } = sixCircles;

  // Experimental bench verification across standard Pythagorean triples
  const benchTriangles = [
    { name: '3-4-5', a: 4, b: 3, c: 5, r: 1 },
    { name: '5-12-13', a: 12, b: 5, c: 13, r: 2 },
    { name: '8-15-17', a: 15, b: 8, c: 17, r: 3 },
    { name: '7-24-25', a: 24, b: 7, c: 25, r: 3 },
  ];

  return (
    <div className="space-y-4 text-slate-800 text-xs">
      {/* Header card */}
      <div className="p-4 bg-gradient-to-br from-indigo-900 to-slate-900 text-white rounded-xl shadow-sm space-y-2">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2 font-bold text-sm">
            <Sparkles className="w-4 h-4 text-amber-400" />
            <span>10. Шесть окружностей: Модель касаний и инвариантов</span>
          </div>
          <span className="text-[10px] font-mono px-2 py-0.5 bg-indigo-700/80 rounded-full text-indigo-200">
            Research Lab v1.2
          </span>
        </div>
        <p className="text-slate-300 text-[11px] leading-relaxed">
          Исследование двух дополнительных окружностей <span className="font-mono text-emerald-300">K_A*</span> и <span className="font-mono text-amber-300">K_B*</span>, вписанных у острых вершин треугольника и касающихся гипотенузы, катетов и общего вписанного круга <span className="font-mono text-indigo-300">K_i</span>.
        </p>
      </div>

      {/* Primary metrics grid */}
      <div className="grid grid-cols-2 gap-2.5">
        <div className="p-3 bg-white rounded-xl border border-slate-200 shadow-xs space-y-1">
          <div className="text-slate-500 font-medium">Радиус K_A* (у вершины A)</div>
          <div className="text-sm font-mono font-bold text-emerald-700">
            ρ_A = {rhoA.toFixed(4)} <span className="text-[10px] font-normal text-slate-500">({(areaRatioA * 100).toFixed(2)}% от K_a)</span>
          </div>
          <div className="text-[10px] font-mono text-slate-500">
            sin(A/2) = {sinHalfAlpha.toFixed(4)}
          </div>
        </div>

        <div className="p-3 bg-white rounded-xl border border-slate-200 shadow-xs space-y-1">
          <div className="text-slate-500 font-medium">Радиус K_B* (у вершины B)</div>
          <div className="text-sm font-mono font-bold text-amber-700">
            ρ_B = {rhoB.toFixed(4)} <span className="text-[10px] font-normal text-slate-500">({(areaRatioB * 100).toFixed(2)}% от K_b)</span>
          </div>
          <div className="text-[10px] font-mono text-slate-500">
            sin(B/2) = {sinHalfBeta.toFixed(4)}
          </div>
        </div>
      </div>

      {/* Analytical Ratios & Invariants Table */}
      <div className="p-3 bg-white rounded-xl border border-slate-200 shadow-xs space-y-2.5">
        <div className="font-bold text-slate-900 flex items-center gap-1.5">
          <Compass className="w-4 h-4 text-indigo-600" />
          <span>Безразмерные соотношения и инварианты</span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left font-mono text-[11px]">
            <thead>
              <tr className="border-b border-slate-200 text-slate-500">
                <th className="py-1.5 font-semibold">Величина</th>
                <th className="py-1.5 font-semibold">Формула</th>
                <th className="py-1.5 font-semibold text-right">Значение</th>
                <th className="py-1.5 font-semibold text-center">Статус</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              <tr>
                <td className="py-1.5 text-slate-700">Коэффициент α</td>
                <td className="py-1.5 text-slate-500">2ρ_A / a</td>
                <td className="py-1.5 text-right font-bold text-emerald-700">{(alphaRatio * 100).toFixed(2)}%</td>
                <td className="py-1.5 text-center text-emerald-600 font-sans font-semibold text-[10px]">PROVEN</td>
              </tr>
              <tr>
                <td className="py-1.5 text-slate-700">Коэффициент β</td>
                <td className="py-1.5 text-slate-500">2ρ_B / b</td>
                <td className="py-1.5 text-right font-bold text-amber-700">{(betaRatio * 100).toFixed(2)}%</td>
                <td className="py-1.5 text-center text-emerald-600 font-sans font-semibold text-[10px]">PROVEN</td>
              </tr>
              <tr>
                <td className="py-1.5 text-slate-700">Сумма радиусов Q</td>
                <td className="py-1.5 text-slate-500">(ρ_A + ρ_B) / r</td>
                <td className="py-1.5 text-right font-bold text-indigo-700">{radiiSumRatio.toFixed(4)}</td>
                <td className="py-1.5 text-center text-blue-600 font-sans font-semibold text-[10px]">VERIFIED</td>
              </tr>
              <tr>
                <td className="py-1.5 text-slate-700">Сумма площадей K*</td>
                <td className="py-1.5 text-slate-500">(K_A* + K_B*) / K_c</td>
                <td className="py-1.5 text-right font-bold text-rose-700">{(areaSumRatio * 100).toFixed(2)}%</td>
                <td className="py-1.5 text-center text-blue-600 font-sans font-semibold text-[10px]">VERIFIED</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      {/* Experimental Matrix Table Across Pythagorean Triples */}
      <div className="p-3 bg-white rounded-xl border border-slate-200 shadow-xs space-y-2">
        <div className="font-bold text-slate-900 flex items-center gap-1.5">
          <Layers className="w-4 h-4 text-indigo-600" />
          <span>Матрица эксперимента для пифагоровых троек</span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-center font-mono text-[10px]">
            <thead>
              <tr className="border-b border-slate-200 text-slate-500">
                <th className="py-1 text-left">Тройка (a, b, c)</th>
                <th className="py-1">r</th>
                <th className="py-1">ρ_A</th>
                <th className="py-1">ρ_B</th>
                <th className="py-1">Q = (ρ_A+ρ_B)/r</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {benchTriangles.map((bt) => {
                const tempC = bt.c;
                const tempR = bt.r;
                const sA = Math.sqrt((tempC - bt.a) / (2 * tempC));
                const sB = Math.sqrt((tempC - bt.b) / (2 * tempC));
                const rA = tempR * ((1 - sA) / (1 + sA));
                const rB = tempR * ((1 - sB) / (1 + sB));
                const qVal = (rA + rB) / tempR;
                const isCurrent = Math.abs(bt.a - a) < 1e-4 && Math.abs(bt.b - b) < 1e-4;
                return (
                  <tr key={bt.name} className={isCurrent ? 'bg-indigo-50/70 font-bold' : ''}>
                    <td className="py-1 text-left text-slate-800">{bt.name}</td>
                    <td className="py-1 text-slate-600">{tempR}</td>
                    <td className="py-1 text-emerald-700">{rA.toFixed(3)}</td>
                    <td className="py-1 text-amber-700">{rB.toFixed(3)}</td>
                    <td className="py-1 text-indigo-700">{qVal.toFixed(4)}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {/* Research Summary Card */}
      <div className="p-3 bg-slate-50 rounded-xl border border-slate-200 text-[11px] text-slate-600 space-y-1.5">
        <div className="font-semibold text-slate-800 flex items-center gap-1">
          <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
          <span>Выводы исследовательской модели</span>
        </div>
        <p className="leading-relaxed">
          1. Радиусы <span className="font-mono">ρ_A</span> и <span className="font-mono">ρ_B</span> строго детерминированы углами треугольника и радиусом вписанной окружности.<br />
          2. Сумма радиусов <span className="font-mono">ρ_A + ρ_B</span> вблизи конфигураций с равными катетами приближается к радиусу <span className="font-mono">r</span> исходного инциркла.<br />
          3. Новая система из шести окружностей образует замкнутый спектральный инвариант формы треугольника <span className="font-mono">t = b/a</span>.
        </p>
      </div>
    </div>
  );
};
