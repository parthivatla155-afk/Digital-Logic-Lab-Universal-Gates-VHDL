/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useMemo } from 'react';
import { 
  Cpu, 
  FileText, 
  Activity, 
  BookOpen, 
  Terminal, 
  Sparkles, 
  CheckCircle2, 
  RefreshCcw, 
  Play, 
  Pause, 
  Copy, 
  Check, 
  ChevronRight, 
  Layers, 
  Download,
  Table
} from 'lucide-react';

type TabType = 'overview' | 'universal' | 'expressions' | 'tables' | 'timing' | 'notes' | 'tutor';

export default function App() {
  const [activeTab, setActiveTab] = useState<TabType>('tables');

  return (
    <div className="min-h-screen bg-white text-slate-900 flex flex-col font-sans selection:bg-indigo-500 selection:text-white">
      {/* Top Navigation Header */}
      <header className="border-b border-slate-200 bg-white/90 backdrop-blur sticky top-0 z-50 shadow-xs">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-indigo-600 to-violet-500 flex items-center justify-center shadow-md shadow-indigo-600/20">
              <Cpu className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="font-bold text-lg text-slate-900 tracking-tight">
                Digital Logic Lab (EET1211)
              </h1>
              <p className="text-xs text-slate-500">Lab 2: Universal Gates & Boolean Expressions in VHDL</p>
            </div>
          </div>

          <nav className="hidden md:flex items-center space-x-1">
            <NavButton 
              active={activeTab === 'overview'} 
              onClick={() => setActiveTab('overview')} 
              icon={<BookOpen className="w-4 h-4" />} 
              label="Lab Manual" 
            />
            <NavButton 
              active={activeTab === 'universal'} 
              onClick={() => setActiveTab('universal')} 
              icon={<Cpu className="w-4 h-4" />} 
              label="Universal Gates" 
            />
            <NavButton 
              active={activeTab === 'expressions'} 
              onClick={() => setActiveTab('expressions')} 
              icon={<Layers className="w-4 h-4" />} 
              label="Boolean & VHDL" 
            />
            <NavButton 
              active={activeTab === 'tables'} 
              onClick={() => setActiveTab('tables')} 
              icon={<Table className="w-4 h-4" />} 
              label="All Truth Tables" 
            />
            <NavButton 
              active={activeTab === 'timing'} 
              onClick={() => setActiveTab('timing')} 
              icon={<Activity className="w-4 h-4" />} 
              label="Timing Diagrams" 
            />
            <NavButton 
              active={activeTab === 'notes'} 
              onClick={() => setActiveTab('notes')} 
              icon={<FileText className="w-4 h-4" />} 
              label="My Lab Record" 
            />
            <NavButton 
              active={activeTab === 'tutor'} 
              onClick={() => setActiveTab('tutor')} 
              icon={<Sparkles className="w-4 h-4" />} 
              label="AI Logic Tutor" 
            />
          </nav>
        </div>

        {/* Mobile Navigation Bar */}
        <div className="md:hidden flex overflow-x-auto px-4 py-2 bg-slate-50 border-t border-slate-200 space-x-2">
          <MobileNavButton active={activeTab === 'overview'} onClick={() => setActiveTab('overview')} label="Manual" />
          <MobileNavButton active={activeTab === 'universal'} onClick={() => setActiveTab('universal')} label="Universal" />
          <MobileNavButton active={activeTab === 'expressions'} onClick={() => setActiveTab('expressions')} label="Boolean" />
          <MobileNavButton active={activeTab === 'tables'} onClick={() => setActiveTab('tables')} label="Truth Tables" />
          <MobileNavButton active={activeTab === 'timing'} onClick={() => setActiveTab('timing')} label="Timing" />
          <MobileNavButton active={activeTab === 'notes'} onClick={() => setActiveTab('notes')} label="My Notes" />
          <MobileNavButton active={activeTab === 'tutor'} onClick={() => setActiveTab('tutor')} label="AI Tutor" />
        </div>
      </header>

      {/* Main Content Area */}
      <main className="flex-1 max-w-7xl w-full mx-auto p-4 sm:p-6 lg:p-8 bg-slate-50/50">
        {activeTab === 'overview' && <LabOverviewTab />}
        {activeTab === 'universal' && <UniversalGatesTab />}
        {activeTab === 'expressions' && <BooleanExpressionsTab />}
        {activeTab === 'tables' && <AllTruthTablesTab />}
        {activeTab === 'timing' && <TimingDiagramTab />}
        {activeTab === 'notes' && <HandwrittenNotesTab />}
        {activeTab === 'tutor' && <AITutorTab />}
      </main>

      {/* Footer */}
      <footer className="border-t border-slate-200 py-4 text-center text-xs text-slate-500 bg-white">
        Siksha 'O' Anusandhan (Deemed to be University) • Digital Logic Design Laboratory (EET1211)
      </footer>
    </div>
  );
}

function NavButton({ active, onClick, icon, label }: { active: boolean; onClick: () => void; icon: React.ReactNode; label: string }) {
  return (
    <button
      onClick={onClick}
      className={`flex items-center space-x-2 px-3 py-2 rounded-lg text-xs lg:text-sm font-medium transition-all ${
        active 
          ? 'bg-indigo-50 text-indigo-600 border border-indigo-200 shadow-xs' 
          : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
      }`}
    >
      {icon}
      <span>{label}</span>
    </button>
  );
}

function MobileNavButton({ active, onClick, label }: { active: boolean; onClick: () => void; label: string }) {
  return (
    <button
      onClick={onClick}
      className={`px-3 py-1.5 rounded-md text-xs font-medium whitespace-nowrap transition-all ${
        active ? 'bg-indigo-600 text-white' : 'bg-white text-slate-700 border border-slate-200 hover:bg-slate-100'
      }`}
    >
      {label}
    </button>
  );
}

// ---------------------------------------------------------
// 1. LAB OVERVIEW TAB
// ---------------------------------------------------------
function LabOverviewTab() {
  return (
    <div className="space-y-6">
      <div className="bg-gradient-to-r from-indigo-50 via-white to-white border border-indigo-100 rounded-2xl p-6 sm:p-8 shadow-sm">
        <div className="max-w-3xl">
          <span className="inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium bg-indigo-100 text-indigo-700 border border-indigo-200 mb-4">
            Laboratory Assignment 2
          </span>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
            Design and Verification of Boolean Expressions Using Universal Gates in VHDL
          </h2>
          <p className="mt-3 text-slate-600 text-sm sm:text-base leading-relaxed">
            Welcome to the Digital Logic Design Laboratory workbench. Universal gates (NAND and NOR) can implement any boolean function or logic gate without requiring other gate types. This lab investigates universal gate equivalences, complex VHDL behavioral/structural models, minimum two-level sum-of-products (SOP) circuits, and timing verification.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm">
          <div className="flex items-center space-x-3 mb-4">
            <div className="p-2.5 rounded-xl bg-violet-50 text-violet-600 border border-violet-100">
              <BookOpen className="w-5 h-5" />
            </div>
            <h3 className="text-lg font-bold text-slate-900">Lab Objectives</h3>
          </div>
          <ul className="space-y-3 text-sm text-slate-600">
            <li className="flex items-start space-x-2">
              <ChevronRight className="w-4 h-4 text-violet-600 mt-0.5 shrink-0" />
              <span><strong>Objective 1:</strong> Design standard logic gates (AND, OR, NOT, XOR) using a universal NAND gate.</span>
            </li>
            <li className="flex items-start space-x-2">
              <ChevronRight className="w-4 h-4 text-violet-600 mt-0.5 shrink-0" />
              <span><strong>Objective 2:</strong> Design VHDL model for <code className="text-xs bg-slate-100 px-1.5 py-0.5 rounded text-indigo-600">Z = A'D + A'C + AB'C'D'</code> using NOR gates only.</span>
            </li>
            <li className="flex items-start space-x-2">
              <ChevronRight className="w-4 h-4 text-violet-600 mt-0.5 shrink-0" />
              <span><strong>Objective 3:</strong> Design VHDL model for <code className="text-xs bg-slate-100 px-1.5 py-0.5 rounded text-indigo-600">Z = ABC + AD + C'D'</code> using NAND gates only.</span>
            </li>
          </ul>
        </div>

        <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm">
          <div className="flex items-center space-x-3 mb-4">
            <div className="p-2.5 rounded-xl bg-emerald-50 text-emerald-600 border border-emerald-100">
              <CheckCircle2 className="w-5 h-5" />
            </div>
            <h3 className="text-lg font-bold text-slate-900">Post-Lab Exercises</h3>
          </div>
          <ul className="space-y-3 text-sm text-slate-600">
            <li className="flex items-start space-x-2">
              <ChevronRight className="w-4 h-4 text-emerald-600 mt-0.5 shrink-0" />
              <span><strong>Post-Lab 1:</strong> Design AND, OR, NOT, XOR, and XNOR gates using universal NOR gates.</span>
            </li>
            <li className="flex items-start space-x-2">
              <ChevronRight className="w-4 h-4 text-emerald-600 mt-0.5 shrink-0" />
              <span><strong>Post-Lab 2:</strong> Realize <code className="text-xs bg-slate-100 px-1.5 py-0.5 rounded text-emerald-700">F(A,B,C,D) = BD' + B'CD + A'BC + A'BC'D' + B'D'</code> as a minimum two-level NAND gate circuit and minimum two-level NOR gate circuit.</span>
            </li>
          </ul>
        </div>
      </div>

      <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-6">
          <div className="flex items-center space-x-3">
            <div className="p-2.5 rounded-xl bg-blue-50 text-blue-600 border border-blue-100">
              <FileText className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-lg font-bold text-slate-900">Original Laboratory Manual Document</h3>
              <p className="text-xs text-slate-500">Lab_2_DLDEET1211-1_7e902a0a.pdf</p>
            </div>
          </div>
          <a
            href="/public/assets/aistudio/Lab_2_DLDEET1211-1_7e902a0a.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center space-x-2 px-4 py-2 bg-indigo-600 hover:bg-indigo-500 text-white rounded-xl text-sm font-medium transition-all shadow-sm"
          >
            <Download className="w-4 h-4" />
            <span>Open PDF Manual</span>
          </a>
        </div>

        <div className="border border-slate-200 rounded-xl overflow-hidden bg-slate-50 p-4">
          <div className="aspect-[4/3] w-full flex flex-col items-center justify-center text-center p-6">
            <FileText className="w-16 h-16 text-indigo-500/40 mb-4 animate-pulse" />
            <h4 className="text-slate-900 font-medium text-lg">Siksha 'O' Anusandhan University Lab Sheet Loaded</h4>
            <p className="text-slate-500 text-sm max-w-md mt-2">
              The official lab manual PDF is available in the workspace. Use the truth tables tab to view boolean expressions and truth tables for all questions.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

// ---------------------------------------------------------
// 2. UNIVERSAL GATES TAB (NAND & NOR realizations)
// ---------------------------------------------------------
type GateType = 'AND' | 'OR' | 'NOT' | 'XOR' | 'XNOR';
type UniversalType = 'NAND' | 'NOR';

function UniversalGatesTab() {
  const [universalType, setUniversalType] = useState<UniversalType>('NAND');
  const [gateType, setGateType] = useState<GateType>('AND');
  const [inputA, setInputA] = useState<boolean>(false);
  const [inputB, setInputB] = useState<boolean>(false);

  const { output, description, vhdlSnippet, schematic } = useMemo(() => {
    const a = inputA;
    const b = inputB;

    if (universalType === 'NAND') {
      switch (gateType) {
        case 'NOT':
          return {
            output: !a,
            description: 'Implemented using a single NAND gate with tied inputs: NOT(A) = (A NAND A).',
            vhdlSnippet: 'Z <= not (A and A); -- or simply not A',
            schematic: 'A ──[ NAND ]── Z (!A)'
          };
        case 'AND':
          const nand1 = !(a && b);
          return {
            output: !(nand1 && nand1),
            description: 'Implemented with two NAND gates: AND(A,B) = NOT(A NAND B). First NAND computes A NAND B, second NAND inverts it.',
            vhdlSnippet: 'signal s1: std_logic;\n...\ns1 <= not (A and B);\nZ <= not (s1 and s1);',
            schematic: 'A,B ──[ NAND ]──(s1)──[ NAND ]── Z (A AND B)'
          };
        case 'OR':
          const notA = !a;
          const notB = !b;
          return {
            output: !(notA && notB),
            description: 'Implemented with three NAND gates: OR(A,B) = A\' NAND B\'. Inputs A and B are inverted first using NAND inverters.',
            vhdlSnippet: 'signal na, nb: std_logic;\n...\nna <= not (A and A);\nnb <= not (B and B);\nZ <= not (na and nb);',
            schematic: 'A ──[NAND]──(nA)\n                \\──[NAND]── Z (A OR B)\nB ──[NAND]──(nB)──/'
          };
        case 'XOR':
          const abNand = !(a && b);
          const t1 = !(a && abNand);
          const t2 = !(b && abNand);
          return {
            output: !(t1 && t2),
            description: 'Implemented with 4 NAND gates: XOR(A,B) = AB\' + A\'B.',
            vhdlSnippet: 'signal n1, n2, n3: std_logic;\n...\nn1 <= not (A and B);\nn2 <= not (A and n1);\nn3 <= not (B and n1);\nZ <= not (n2 and n3);',
            schematic: 'A,B ──[4-NAND Network]── Z (A XOR B)'
          };
        case 'XNOR':
          const xorVal = !((!(a && !( !(a && b) ))) && (!(b && !( !(a && b) ))));
          return {
            output: !xorVal,
            description: 'Implemented using NAND gates followed by an inverter or direct 5-NAND network for XNOR.',
            vhdlSnippet: 'signal xor_out: std_logic;\n...\nZ <= not xor_out;',
            schematic: 'A,B ──[XOR Network]──[NAND Inverter]── Z (A XNOR B)'
          };
      }
    } else {
      switch (gateType) {
        case 'NOT':
          return {
            output: !a,
            description: 'Implemented using a single NOR gate with tied inputs: NOT(A) = (A NOR A).',
            vhdlSnippet: 'Z <= not (A or A);',
            schematic: 'A ──[ NOR ]── Z (!A)'
          };
        case 'OR':
          const nor1 = !(a || b);
          return {
            output: !(nor1 || nor1),
            description: 'Implemented with two NOR gates: OR(A,B) = NOT(A NOR B).',
            vhdlSnippet: 'signal s1: std_logic;\n...\ns1 <= not (A or B);\nZ <= not (s1 or s1);',
            schematic: 'A,B ──[ NOR ]──(s1)──[ NOR ]── Z (A OR B)'
          };
        case 'AND':
          const norA = !a;
          const norB = !b;
          return {
            output: !(norA || norB),
            description: 'Implemented with three NOR gates: AND(A,B) = A\' NOR B\'.',
            vhdlSnippet: 'signal na, nb: std_logic;\n...\nna <= not (A or A);\nnb <= not (B or B);\nZ <= not (na or nb);',
            schematic: 'A ──[NOR]──(nA)\n                \\──[NOR]── Z (A AND B)\nB ──[NOR]──(nB)──/'
          };
        case 'XOR':
          const norSub1 = !(a || b);
          const nx1 = !(a || norSub1);
          const nx2 = !(b || norSub1);
          const xnorVal = !(nx1 || nx2);
          return {
            output: !xnorVal,
            description: 'XOR using NOR gates: Inverted XNOR realization.',
            vhdlSnippet: 'Z <= not xnor_signal;',
            schematic: 'A,B ──[NOR Network]── Z (A XOR B)'
          };
        case 'XNOR':
          const sub1 = !(a || b);
          const n1 = !(a || sub1);
          const n2 = !(b || sub1);
          return {
            output: !(n1 || n2),
            description: 'XNOR implemented directly using 4 NOR gates.',
            vhdlSnippet: 'signal s1, s2, s3: std_logic;\n...\ns1 <= not (A or B);\ns2 <= not (A or s1);\ns3 <= not (B or s1);\nZ <= not (s2 or s3);',
            schematic: 'A,B ──[4-NOR Network]── Z (A XNOR B)'
          };
      }
    }
  }, [universalType, gateType, inputA, inputB]);

  return (
    <div className="space-y-6">
      <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm flex flex-col md:flex-row items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-bold text-slate-900">Universal Gates Laboratory Workbench</h2>
          <p className="text-xs sm:text-sm text-slate-500 mt-1">
            Test how universal {universalType} gates can construct any logic gate (Objective 1 & Post-Lab 1).
          </p>
        </div>

        <div className="flex items-center space-x-3 bg-slate-100 p-1.5 rounded-xl border border-slate-200">
          <button
            onClick={() => setUniversalType('NAND')}
            className={`px-4 py-2 rounded-lg text-xs sm:text-sm font-medium transition-all ${
              universalType === 'NAND' ? 'bg-indigo-600 text-white shadow-xs' : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            NAND Universal (Lab Obj 1)
          </button>
          <button
            onClick={() => setUniversalType('NOR')}
            className={`px-4 py-2 rounded-lg text-xs sm:text-sm font-medium transition-all ${
              universalType === 'NOR' ? 'bg-indigo-600 text-white shadow-xs' : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            NOR Universal (Post-Lab 1)
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="space-y-6">
          <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm space-y-4">
            <h3 className="text-sm font-semibold text-slate-700 uppercase tracking-wider">Select Target Gate</h3>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
              {(['AND', 'OR', 'NOT', 'XOR', 'XNOR'] as GateType[]).map((g) => (
                <button
                  key={g}
                  onClick={() => setGateType(g)}
                  className={`py-2.5 px-3 rounded-xl text-xs sm:text-sm font-bold border transition-all ${
                    gateType === g 
                      ? 'bg-violet-50 text-violet-700 border-violet-300 shadow-xs' 
                      : 'bg-white text-slate-600 border-slate-200 hover:border-slate-300'
                  }`}
                >
                  {g}
                </button>
              ))}
            </div>
          </div>

          <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm space-y-4">
            <h3 className="text-sm font-semibold text-slate-700 uppercase tracking-wider">Input Test Vectors</h3>
            
            <div className="flex items-center justify-between bg-slate-50 p-4 rounded-xl border border-slate-200">
              <span className="font-mono text-sm text-slate-700">Input A</span>
              <button
                onClick={() => setInputA(!inputA)}
                className={`w-14 h-8 rounded-full transition-colors relative p-1 ${inputA ? 'bg-emerald-600' : 'bg-slate-300'}`}
              >
                <div className={`w-6 h-6 rounded-full bg-white transition-transform shadow-xs ${inputA ? 'translate-x-6' : 'translate-x-0'}`} />
              </button>
            </div>

            {gateType !== 'NOT' && (
              <div className="flex items-center justify-between bg-slate-50 p-4 rounded-xl border border-slate-200">
                <span className="font-mono text-sm text-slate-700">Input B</span>
                <button
                  onClick={() => setInputB(!inputB)}
                  className={`w-14 h-8 rounded-full transition-colors relative p-1 ${inputB ? 'bg-emerald-600' : 'bg-slate-300'}`}
                >
                  <div className={`w-6 h-6 rounded-full bg-white transition-transform shadow-xs ${inputB ? 'translate-x-6' : 'translate-x-0'}`} />
                </button>
              </div>
            )}
          </div>
        </div>

        <div className="lg:col-span-2 space-y-6">
          <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm space-y-6">
            <div className="flex items-center justify-between border-b border-slate-200 pb-4">
              <div>
                <span className="text-xs text-indigo-600 font-mono uppercase tracking-widest">{universalType} Realization</span>
                <h3 className="text-xl font-bold text-slate-900 mt-1">{gateType} Gate Circuit</h3>
              </div>
              <div className="flex items-center space-x-2">
                <span className="text-xs text-slate-500 font-mono">Output Z:</span>
                <div className={`px-4 py-1.5 rounded-lg font-mono text-sm font-bold border ${
                  output ? 'bg-emerald-50 text-emerald-700 border-emerald-300 shadow-sm' : 'bg-slate-100 text-slate-600 border-slate-200'
                }`}>
                  {output ? '1 (HIGH)' : '0 (LOW)'}
                </div>
              </div>
            </div>

            <div className="bg-slate-50 border border-slate-200 rounded-xl p-6 flex flex-col items-center justify-center space-y-4">
              <div className="text-xs text-slate-500 font-mono">Schematic Topology</div>
              <div className="font-mono text-indigo-700 text-sm sm:text-base bg-white px-6 py-3 rounded-lg border border-slate-200 text-center shadow-xs">
                {schematic}
              </div>
              <p className="text-xs text-slate-600 text-center max-w-lg mt-2">
                {description}
              </p>
            </div>

            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold text-slate-700 uppercase tracking-wider flex items-center space-x-1.5">
                  <Terminal className="w-3.5 h-3.5 text-indigo-600" />
                  <span>VHDL Structural / Concurrent Model</span>
                </span>
                <span className="text-xs text-slate-400 font-mono">IEEE.STD_LOGIC_1164</span>
              </div>
              <div className="bg-slate-50 border border-slate-200 rounded-xl p-4 font-mono text-xs text-slate-700 overflow-x-auto">
                <pre>{vhdlSnippet}</pre>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// ---------------------------------------------------------
// 3. BOOLEAN EXPRESSIONS & VHDL DESIGNER TAB
// ---------------------------------------------------------
type ExpressionKey = 'exp1' | 'exp2' | 'postlab2' | 'custom';

function BooleanExpressionsTab() {
  const [selectedExp, setSelectedExp] = useState<ExpressionKey>('exp1');
  const [customExpr, setCustomExpr] = useState<string>("(A and D) or (not A and C)");
  const [copied, setCopied] = useState<boolean>(false);

  const expDetails = useMemo(() => {
    switch (selectedExp) {
      case 'exp1':
        return {
          title: "Lab Objective 2: Z = A'D + A'C + AB'C'D' (NOR only)",
          expression: "Z = (not A and D) or (not A and C) or (A and not B and not C and not D)",
          gateRequirement: "NOR gates only",
          inputs: ['A', 'B', 'C', 'D'],
          evaluate: (a: boolean, b: boolean, c: boolean, d: boolean) => {
            return (!a && d) || (!a && c) || (a && !b && !c && !d);
          },
          vhdl: `library IEEE;
use IEEE.STD_LOGIC_1164.ALL;

entity Exp2_NOR is
    Port ( A, B, C, D : in STD_LOGIC;
           Z : out STD_LOGIC );
end Exp2_NOR;

architecture Behavioral of Exp2_NOR is
begin
    Z <= not ( (not (not A or not D)) or (not (not A or not C)) or (not (A or not B or not C or not D)) );
end Behavioral;`
        };
      case 'exp2':
        return {
          title: "Lab Objective 3: Z = ABC + AD + C'D' (NAND only)",
          expression: "Z = (A and B and C) or (A and D) or (not C and not d)",
          gateRequirement: "NAND gates only",
          inputs: ['A', 'B', 'C', 'D'],
          evaluate: (a: boolean, b: boolean, c: boolean, d: boolean) => {
            return (a && b && c) || (a && d) || (!c && !d);
          },
          vhdl: `library IEEE;
use IEEE.STD_LOGIC_1164.ALL;

entity Exp3_NAND is
    Port ( A, B, C, D : in STD_LOGIC;
           Z : out STD_LOGIC );
end Exp3_NAND;

architecture Behavioral of Exp3_NAND is
begin
    Z <= not ( not(A and B and C) and not(A and D) and not(not C and not D) );
end Behavioral;`
        };
      case 'postlab2':
        return {
          title: "Post-Lab 2: F(A,B,C,D) = BD' + B'CD + A'BC + A'BC'D' + B'D'",
          expression: "F = (B and not D) or (not B and C and D) or (not A and B and C) or (not A and B and not C and not D) or (not B and not D)",
          gateRequirement: "Min Two-Level NAND & NOR Circuits",
          inputs: ['A', 'B', 'C', 'D'],
          evaluate: (a: boolean, b: boolean, c: boolean, d: boolean) => {
            const term1 = b && !d;
            const term2 = !b && c && d;
            const term3 = !a && b && c;
            const term4 = !a && b && !c && !d;
            const term5 = !b && !d;
            return term1 || term2 || term3 || term4 || term5;
          },
          vhdl: `library IEEE;
use IEEE.STD_LOGIC_1164.ALL;

entity PostLab2_MinCircuit is
    Port ( A, B, C, D : in STD_LOGIC;
           F : out STD_LOGIC );
end PostLab2_MinCircuit;

architecture Structural of PostLab2_MinCircuit is
    signal bd_inv, b_cd, a_bc, a_bc_nd, b_nd : STD_LOGIC;
begin
    bd_inv <= B and (not D);
    b_cd   <= (not B) and C and D;
    a_bc   <= (not A) and B and C;
    a_bc_nd<= (not A) and B and (not C) and (not D);
    b_nd   <= (not B) and (not D);

    F <= bd_inv or b_cd or a_bc or a_bc_nd or b_nd;
end Structural;`
        };
      case 'custom':
      default:
        return {
          title: "Custom Boolean Expression",
          expression: customExpr,
          gateRequirement: "General SOP / POS",
          inputs: ['A', 'B', 'C', 'D'],
          evaluate: (a: boolean, b: boolean, c: boolean, d: boolean) => {
            try {
              const fn = new Function('A', 'B', 'C', 'D', `return Boolean(${customExpr});`);
              return fn(a, b, c, d);
            } catch {
              return false;
            }
          },
          vhdl: `library IEEE;
use IEEE.STD_LOGIC_1164.ALL;

entity CustomExpr is
    Port ( A, B, C, D : in STD_LOGIC;
           Z : out STD_LOGIC );
end CustomExpr;

architecture Behavioral of CustomExpr is
begin
    Z <= ${customExpr};
end Behavioral;`
        };
    }
  }, [selectedExp, customExpr]);

  const truthTableRows = useMemo(() => {
    const rows = [];
    for (let i = 0; i < 16; i++) {
      const a = Boolean((i >> 3) & 1);
      const b = Boolean((i >> 2) & 1);
      const c = Boolean((i >> 1) & 1);
      const d = Boolean(i & 1);
      const out = expDetails.evaluate(a, b, c, d);
      rows.push({ a, b, c, d, out, index: i });
    }
    return rows;
  }, [expDetails]);

  const handleCopyCode = () => {
    navigator.clipboard.writeText(expDetails.vhdl);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="space-y-6">
      <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm space-y-4">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
          <div>
            <h2 className="text-xl font-bold text-slate-900">Boolean Expressions & VHDL Designer</h2>
            <p className="text-xs sm:text-sm text-slate-500 mt-1">
              Verify lab expressions, generate complete truth tables, and examine VHDL code (Objectives 2 & 3, Post-Lab 2).
            </p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 w-full md:w-auto">
            <button
              onClick={() => setSelectedExp('exp1')}
              className={`px-3 py-2 rounded-xl text-xs font-medium border transition-all ${
                selectedExp === 'exp1' ? 'bg-indigo-600 text-white border-indigo-600 shadow-xs' : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-50'
              }`}
            >
              Obj 2 (NOR)
            </button>
            <button
              onClick={() => setSelectedExp('exp2')}
              className={`px-3 py-2 rounded-xl text-xs font-medium border transition-all ${
                selectedExp === 'exp2' ? 'bg-indigo-600 text-white border-indigo-600 shadow-xs' : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-50'
              }`}
            >
              Obj 3 (NAND)
            </button>
            <button
              onClick={() => setSelectedExp('postlab2')}
              className={`px-3 py-2 rounded-xl text-xs font-medium border transition-all ${
                selectedExp === 'postlab2' ? 'bg-indigo-600 text-white border-indigo-600 shadow-xs' : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-50'
              }`}
            >
              Post-Lab 2 Function
            </button>
            <button
              onClick={() => setSelectedExp('custom')}
              className={`px-3 py-2 rounded-xl text-xs font-medium border transition-all ${
                selectedExp === 'custom' ? 'bg-indigo-600 text-white border-indigo-600 shadow-xs' : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-50'
              }`}
            >
              Custom
            </button>
          </div>
        </div>

        {selectedExp === 'custom' && (
          <div className="pt-2 flex items-center space-x-2">
            <span className="text-xs text-slate-500 font-mono">Expression:</span>
            <input
              type="text"
              value={customExpr}
              onChange={(e) => setCustomExpr(e.target.value)}
              placeholder="e.g. (A and B) or (not C and D)"
              className="flex-1 bg-slate-50 border border-slate-200 rounded-xl px-4 py-2 text-sm text-slate-900 font-mono focus:outline-none focus:border-indigo-500"
            />
          </div>
        )}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm flex flex-col space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-bold text-slate-900 uppercase tracking-wider">Complete Truth Table (16 Combinations)</h3>
            <span className="text-xs text-indigo-600 font-mono">{expDetails.gateRequirement}</span>
          </div>
          <p className="text-xs text-slate-500">{expDetails.title}</p>

          <div className="border border-slate-200 rounded-xl overflow-hidden bg-slate-50 max-h-[420px] overflow-y-auto">
            <table className="w-full text-left border-collapse font-mono text-xs">
              <thead>
                <tr className="bg-slate-100 text-slate-600 border-b border-slate-200 sticky top-0">
                  <th className="p-3 text-center">#</th>
                  <th className="p-3 text-center">A</th>
                  <th className="p-3 text-center">B</th>
                  <th className="p-3 text-center">C</th>
                  <th className="p-3 text-center">D</th>
                  <th className="p-3 text-center text-indigo-600">Output</th>
                </tr>
              </thead>
              <tbody>
                {truthTableRows.map((row) => (
                  <tr key={row.index} className={`border-b border-slate-200/60 hover:bg-indigo-50/40 ${row.out ? 'bg-indigo-50/80 text-indigo-900 font-bold' : 'text-slate-600'}`}>
                    <td className="p-2.5 text-center text-slate-400">{row.index}</td>
                    <td className="p-2.5 text-center">{row.a ? '1' : '0'}</td>
                    <td className="p-2.5 text-center">{row.b ? '1' : '0'}</td>
                    <td className="p-2.5 text-center">{row.c ? '1' : '0'}</td>
                    <td className="p-2.5 text-center">{row.d ? '1' : '0'}</td>
                    <td className={`p-2.5 text-center font-bold ${row.out ? 'text-emerald-600' : 'text-slate-400'}`}>
                      {row.out ? '1' : '0'}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm flex flex-col space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <Terminal className="w-4 h-4 text-indigo-600" />
              <h3 className="text-sm font-bold text-slate-900 uppercase tracking-wider">VHDL Model Implementation</h3>
            </div>
            <button
              onClick={handleCopyCode}
              className="flex items-center space-x-1.5 px-3 py-1.5 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-lg text-xs font-medium transition-all border border-slate-200"
            >
              {copied ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
              <span>{copied ? 'Copied to Clipboard' : 'Copy VHDL'}</span>
            </button>
          </div>

          <p className="text-xs text-slate-500">
            Synthesizable VHDL entity and architecture ready for FPGA / Xilinx ISE / ModelSim simulation.
          </p>

          <div className="bg-slate-50 border border-slate-200 rounded-xl p-4 font-mono text-xs text-indigo-700 overflow-x-auto flex-1">
            <pre>{expDetails.vhdl}</pre>
          </div>
        </div>
      </div>
    </div>
  );
}

// ---------------------------------------------------------
// 4. ALL TRUTH TABLES & BOOLEAN EXPRESSIONS TAB (NEW)
// ---------------------------------------------------------
function AllTruthTablesTab() {
  const [selectedCategory, setSelectedCategory] = useState<'obj1' | 'postlab1' | 'obj2' | 'obj3' | 'postlab2'>('obj1');

  // Generate 2-input truth tables (A, B)
  const truth2Inputs = (fn: (a: boolean, b: boolean) => boolean) => {
    const rows = [];
    for (let i = 0; i < 4; i++) {
      const a = Boolean((i >> 1) & 1);
      const b = Boolean(i & 1);
      rows.push({ a, b, out: fn(a, b), index: i });
    }
    return rows;
  };

  // Generate 4-input truth tables (A, B, C, D)
  const truth4Inputs = (fn: (a: boolean, b: boolean, c: boolean, d: boolean) => boolean) => {
    const rows = [];
    for (let i = 0; i < 16; i++) {
      const a = Boolean((i >> 3) & 1);
      const b = Boolean((i >> 2) & 1);
      const c = Boolean((i >> 1) & 1);
      const d = Boolean(i & 1);
      rows.push({ a, b, c, d, out: fn(a, b, c, d), index: i });
    }
    return rows;
  };

  const obj1Gates = {
    AND: {
      name: "AND Gate using Universal NAND",
      expression: "Y = A · B = (A NAND B) NAND (A NAND B)",
      table: truth2Inputs((a, b) => a && b)
    },
    OR: {
      name: "OR Gate using Universal NAND",
      expression: "Y = A + B = (A NAND A) NAND (B NAND B)",
      table: truth2Inputs((a, b) => a || b)
    },
    NOT: {
      name: "NOT Gate using Universal NAND",
      expression: "Y = A' = A NAND A",
      table: truth2Inputs((a) => !a).slice(0, 2)
    },
    XOR: {
      name: "XOR Gate using Universal NAND",
      expression: "Y = A ⊕ B = AB' + A'B",
      table: truth2Inputs((a, b) => a !== b)
    }
  };

  const postlab1Gates = {
    AND: {
      name: "AND Gate using Universal NOR",
      expression: "Y = A · B = (A NOR A) NOR (B NOR B)",
      table: truth2Inputs((a, b) => a && b)
    },
    OR: {
      name: "OR Gate using Universal NOR",
      expression: "Y = A + B = (A NOR B) NOR (A NOR B)",
      table: truth2Inputs((a, b) => a || b)
    },
    NOT: {
      name: "NOT Gate using Universal NOR",
      expression: "Y = A' = A NOR A",
      table: truth2Inputs((a) => !a).slice(0, 2)
    },
    XOR: {
      name: "XOR Gate using Universal NOR",
      expression: "Y = A ⊕ B = (A+B) NOR ((A NOR B) NOR (A NOR B)) ... inverted XNOR",
      table: truth2Inputs((a, b) => a !== b)
    },
    XNOR: {
      name: "XNOR Gate using Universal NOR",
      expression: "Y = A ⊙ B = AB + A'B'",
      table: truth2Inputs((a, b) => a === b)
    }
  };

  const obj2Data = {
    name: "Lab Objective 2: Boolean Expression using NOR Gates Only",
    expression: "Z = A'D + A'C + AB'C'D'",
    table: truth4Inputs((a, b, c, d) => (!a && d) || (!a && c) || (a && !b && !c && !d))
  };

  const obj3Data = {
    name: "Lab Objective 3: Boolean Expression using NAND Gates Only",
    expression: "Z = ABC + AD + C'D'",
    table: truth4Inputs((a, b, c, d) => (a && b && c) || (a && d) || (!c && !d))
  };

  const postlab2Data = {
    name: "Post-Lab 2: Minimum Two-Level SOP Function",
    expression: "F(A,B,C,D) = BD' + B'CD + A'BC + A'BC'D' + B'D'",
    table: truth4Inputs((a, b, c, d) => {
      const t1 = b && !d;
      const t2 = !b && c && d;
      const t3 = !a && b && c;
      const t4 = !a && b && !c && !d;
      const t5 = !b && !d;
      return t1 || t2 || t3 || t4 || t5;
    })
  };

  return (
    <div className="space-y-6">
      <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm space-y-4">
        <div>
          <h2 className="text-xl font-bold text-slate-900">All Lab Questions: Boolean Expressions & Truth Tables</h2>
          <p className="text-xs sm:text-sm text-slate-500 mt-1">
            Complete reference guide containing exact Boolean expressions and truth tables for all Lab 2 objectives and post-lab assignments.
          </p>
        </div>

        <div className="flex flex-wrap gap-2 pt-2">
          <button
            onClick={() => setSelectedCategory('obj1')}
            className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-medium border transition-all ${
              selectedCategory === 'obj1' ? 'bg-indigo-600 text-white border-indigo-600 shadow-xs' : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-50'
            }`}
          >
            Objective 1 (NAND Gates)
          </button>
          <button
            onClick={() => setSelectedCategory('postlab1')}
            className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-medium border transition-all ${
              selectedCategory === 'postlab1' ? 'bg-indigo-600 text-white border-indigo-600 shadow-xs' : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-50'
            }`}
          >
            Post-Lab 1 (NOR Gates)
          </button>
          <button
            onClick={() => setSelectedCategory('obj2')}
            className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-medium border transition-all ${
              selectedCategory === 'obj2' ? 'bg-indigo-600 text-white border-indigo-600 shadow-xs' : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-50'
            }`}
          >
            Objective 2 (NOR Expression)
          </button>
          <button
            onClick={() => setSelectedCategory('obj3')}
            className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-medium border transition-all ${
              selectedCategory === 'obj3' ? 'bg-indigo-600 text-white border-indigo-600 shadow-xs' : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-50'
            }`}
          >
            Objective 3 (NAND Expression)
          </button>
          <button
            onClick={() => setSelectedCategory('postlab2')}
            className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-medium border transition-all ${
              selectedCategory === 'postlab2' ? 'bg-indigo-600 text-white border-indigo-600 shadow-xs' : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-50'
            }`}
          >
            Post-Lab 2 (Min SOP Function)
          </button>
        </div>
      </div>

      {/* Category Content */}
      {selectedCategory === 'obj1' && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {Object.entries(obj1Gates).map(([key, gate]) => (
            <div key={key} className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm space-y-4">
              <div>
                <span className="text-xs font-semibold text-indigo-600 font-mono uppercase">Universal NAND Realization</span>
                <h3 className="text-lg font-bold text-slate-900 mt-0.5">{gate.name}</h3>
                <div className="mt-2 bg-slate-50 border border-slate-200 rounded-xl p-3 font-mono text-xs text-indigo-700">
                  {gate.expression}
                </div>
              </div>

              <div className="border border-slate-200 rounded-xl overflow-hidden bg-slate-50">
                <table className="w-full text-center font-mono text-xs">
                  <thead>
                    <tr className="bg-slate-100 text-slate-600 border-b border-slate-200">
                      <th className="p-2.5">A</th>
                      {key !== 'NOT' && <th className="p-2.5">B</th>}
                      <th className="p-2.5 text-indigo-600">Output (Y)</th>
                    </tr>
                  </thead>
                  <tbody>
                    {gate.table.map((row: any, idx: number) => (
                      <tr key={idx} className="border-b border-slate-200/60 hover:bg-indigo-50/50">
                        <td className="p-2">{row.a ? '1' : '0'}</td>
                        {key !== 'NOT' && <td className="p-2">{row.b ? '1' : '0'}</td>}
                        <td className={`p-2 font-bold ${row.out ? 'text-emerald-600' : 'text-slate-500'}`}>
                          {row.out ? '1' : '0'}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          ))}
        </div>
      )}

      {selectedCategory === 'postlab1' && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {Object.entries(postlab1Gates).map(([key, gate]) => (
            <div key={key} className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm space-y-4">
              <div>
                <span className="text-xs font-semibold text-emerald-600 font-mono uppercase">Universal NOR Realization</span>
                <h3 className="text-base font-bold text-slate-900 mt-0.5">{gate.name}</h3>
                <div className="mt-2 bg-slate-50 border border-slate-200 rounded-xl p-3 font-mono text-xs text-emerald-700 truncate" title={gate.expression}>
                  {gate.expression}
                </div>
              </div>

              <div className="border border-slate-200 rounded-xl overflow-hidden bg-slate-50">
                <table className="w-full text-center font-mono text-xs">
                  <thead>
                    <tr className="bg-slate-100 text-slate-600 border-b border-slate-200">
                      <th className="p-2.5">A</th>
                      {key !== 'NOT' && <th className="p-2.5">B</th>}
                      <th className="p-2.5 text-emerald-600">Output (Y)</th>
                    </tr>
                  </thead>
                  <tbody>
                    {gate.table.map((row: any, idx: number) => (
                      <tr key={idx} className="border-b border-slate-200/60 hover:bg-emerald-50/50">
                        <td className="p-2">{row.a ? '1' : '0'}</td>
                        {key !== 'NOT' && <td className="p-2">{row.b ? '1' : '0'}</td>}
                        <td className={`p-2 font-bold ${row.out ? 'text-emerald-600' : 'text-slate-500'}`}>
                          {row.out ? '1' : '0'}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          ))}
        </div>
      )}

      {(selectedCategory === 'obj2' || selectedCategory === 'obj3' || selectedCategory === 'postlab2') && (() => {
        const item = selectedCategory === 'obj2' ? obj2Data : selectedCategory === 'obj3' ? obj3Data : postlab2Data;
        return (
          <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm space-y-6">
            <div>
              <span className="text-xs font-semibold text-indigo-600 font-mono uppercase">Lab Expression & Circuit</span>
              <h3 className="text-xl font-bold text-slate-900 mt-1">{item.name}</h3>
              <div className="mt-3 bg-slate-50 border border-slate-200 rounded-xl p-4 font-mono text-sm text-indigo-700 shadow-2xs">
                {item.expression}
              </div>
            </div>

            <div className="border border-slate-200 rounded-xl overflow-hidden bg-slate-50">
              <table className="w-full text-center font-mono text-xs">
                <thead>
                  <tr className="bg-slate-100 text-slate-600 border-b border-slate-200">
                    <th className="p-3">Row #</th>
                    <th className="p-3">A</th>
                    <th className="p-3">B</th>
                    <th className="p-3">C</th>
                    <th className="p-3">D</th>
                    <th className="p-3 text-indigo-600 font-bold">Output (Z / F)</th>
                  </tr>
                </thead>
                <tbody>
                  {item.table.map((row: any, idx: number) => (
                    <tr key={idx} className={`border-b border-slate-200/60 hover:bg-indigo-50/50 ${row.out ? 'bg-indigo-50/80 text-indigo-900 font-bold' : 'text-slate-600'}`}>
                      <td className="p-2.5 text-slate-400">{row.index}</td>
                      <td className="p-2.5">{row.a ? '1' : '0'}</td>
                      <td className="p-2.5">{row.b ? '1' : '0'}</td>
                      <td className="p-2.5">{row.c ? '1' : '0'}</td>
                      <td className="p-2.5">{row.d ? '1' : '0'}</td>
                      <td className={`p-2.5 font-bold ${row.out ? 'text-emerald-600' : 'text-slate-400'}`}>
                        {row.out ? '1' : '0'}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        );
      })()}
    </div>
  );
}

// ---------------------------------------------------------
// 5. TIMING DIAGRAM & WAVEFORM SIMULATOR TAB
// ---------------------------------------------------------
function TimingDiagramTab() {
  const [isPlaying, setIsPlaying] = useState<boolean>(false);
  const [currentTimeStep, setCurrentTimeStep] = useState<number>(0);
  const totalSteps = 8;

  const waveforms = {
    A: [0, 0, 1, 1, 0, 0, 1, 1],
    B: [0, 1, 0, 1, 0, 1, 0, 1],
    C: [0, 0, 0, 0, 1, 1, 1, 1],
    D: [1, 0, 1, 0, 1, 0, 1, 0],
  };

  const outputWaveform = useMemo(() => {
    return waveforms.A.map((_, idx) => {
      const a = Boolean(waveforms.A[idx]);
      const b = Boolean(waveforms.B[idx]);
      const c = Boolean(waveforms.C[idx]);
      const d = Boolean(waveforms.D[idx]);
      const val = (b && !d) || (!b && c && d) || (!a && b && c) || (!a && b && !c && !d) || (!b && !d);
      return val ? 1 : 0;
    });
  }, [waveforms]);

  return (
    <div className="space-y-6">
      <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-bold text-slate-900">Interactive Timing Diagrams & Waveform Viewer</h2>
          <p className="text-xs sm:text-sm text-slate-500 mt-1">
            Observe propagation delays and logic state transitions across synchronized clock cycles.
          </p>
        </div>

        <div className="flex items-center space-x-3">
          <button
            onClick={() => setIsPlaying(!isPlaying)}
            className="flex items-center space-x-2 px-4 py-2 bg-indigo-600 hover:bg-indigo-500 text-white rounded-xl text-xs sm:text-sm font-medium transition-all shadow-sm"
          >
            {isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
            <span>{isPlaying ? 'Pause Simulation' : 'Play Waveform'}</span>
          </button>
          <button
            onClick={() => setCurrentTimeStep(0)}
            className="p-2 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-xl transition-all border border-slate-200"
            title="Reset Simulation"
          >
            <RefreshCcw className="w-4 h-4" />
          </button>
        </div>
      </div>

      <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm space-y-6">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <Activity className="w-5 h-5 text-indigo-600" />
            <h3 className="text-sm font-bold text-slate-900 uppercase tracking-wider">Logic Analyzer View</h3>
          </div>
          <span className="text-xs font-mono bg-slate-100 px-3 py-1 rounded-lg border border-slate-200 text-indigo-700">
            Current Time Step: t<sub>{currentTimeStep}</sub> / t<sub>{totalSteps - 1}</sub>
          </span>
        </div>

        <div className="bg-slate-50 border border-slate-200 rounded-xl p-6 overflow-x-auto space-y-6">
          <div className="grid grid-cols-8 gap-2 border-b border-slate-200 pb-2 min-w-[600px]">
            {Array.from({ length: totalSteps }).map((_, idx) => (
              <div 
                key={idx} 
                onClick={() => setCurrentTimeStep(idx)}
                className={`text-center font-mono text-xs cursor-pointer py-1 rounded transition-colors ${
                  currentTimeStep === idx ? 'bg-indigo-600 text-white font-bold' : 'text-slate-500 hover:text-slate-900 hover:bg-slate-200/60'
                }`}
              >
                t{idx}
              </div>
            ))}
          </div>

          <div className="space-y-4 min-w-[600px]">
            <WaveformRow label="Input A" data={waveforms.A} currentTime={currentTimeStep} />
            <WaveformRow label="Input B" data={waveforms.B} currentTime={currentTimeStep} />
            <WaveformRow label="Input C" data={waveforms.C} currentTime={currentTimeStep} />
            <WaveformRow label="Input D" data={waveforms.D} currentTime={currentTimeStep} />
            <div className="border-t border-slate-200 pt-2">
              <WaveformRow label="Output F (Post-Lab 2)" data={outputWaveform} currentTime={currentTimeStep} />
            </div>
          </div>
        </div>

        <div className="text-xs text-slate-500 flex items-center justify-between">
          <span>Click any time step <code className="text-indigo-600">t0-t7</code> above to inspect state values.</span>
          <span className="text-emerald-600 font-mono">● High (1) / ─ Low (0)</span>
        </div>
      </div>
    </div>
  );
}

function WaveformRow({ label, data, currentTime }: { label: string; data: number[]; currentTime: number }) {
  return (
    <div className="flex items-center space-x-4">
      <div className="w-36 font-mono text-xs font-semibold text-slate-700 truncate">{label}</div>
      <div className="flex-1 grid grid-cols-8 gap-2 bg-white p-2 rounded-lg border border-slate-200 shadow-2xs">
        {data.map((val, idx) => (
          <div 
            key={idx} 
            className={`h-10 rounded flex items-center justify-center font-mono text-sm font-bold transition-all border ${
              currentTime === idx ? 'ring-2 ring-indigo-500' : ''
            } ${
              val === 1 
                ? 'bg-indigo-50 text-indigo-700 border-indigo-300 shadow-inner' 
                : 'bg-slate-100 text-slate-400 border-slate-200'
            }`}
          >
            {val}
          </div>
        ))}
      </div>
    </div>
  );
}

// ---------------------------------------------------------
// 6. HANDWRITTEN LAB NOTES TAB
// ---------------------------------------------------------
function HandwrittenNotesTab() {
  const notesList = [
    {
      title: "Objective 1 (a): AND Gate using NAND Gate",
      path: "/public/assets/aistudio/WhatsApp_Image_2026-12-16_at_12.11.36_PM__1__86eebf8b.jpeg",
      desc: "Handwritten VHDL entity/architecture and schematic for AND gate using NAND."
    },
    {
      title: "Objective 1 (b): OR Gate using NAND Gate",
      path: "/public/assets/aistudio/WhatsApp_Image_2026-12-16_at_12.11.36_PM_1e8beab6.jpeg",
      desc: "Handwritten VHDL behavioral model and schematic network using NAND gates for OR operation."
    },
    {
      title: "Objective 1 (c): NOT Gate using NAND Gate",
      path: "/public/assets/aistudio/WhatsApp_Image_2026-12-16_at_12.11.35_PM__3__193444fe.jpeg",
      desc: "Single-input NAND gate inverter (NOT) VHDL code and schematic."
    },
    {
      title: "Objective 1 (d): XOR Gate using NAND Gate",
      path: "/public/assets/aistudio/WhatsApp_Image_2026-12-16_at_12.11.35_PM__2__ef9c3139.jpeg",
      desc: "Multi-gate NAND network realizing XOR logic with VHDL architecture."
    },
    {
      title: "Post-Lab 1 & Objective 3: Boolean Expressions (NAND)",
      path: "/public/assets/aistudio/WhatsApp_Image_2026-12-16_at_12.11.34_PM_e9e6988a.jpeg",
      desc: "VHDL dataflow model for boolean expression using NAND gates."
    },
    {
      title: "Post-Lab 2: Boolean Expression (NOR)",
      path: "/public/assets/aistudio/WhatsApp_Image_2026-12-16_at_12.11.35_PM__1__947fe273.jpeg",
      desc: "VHDL dataflow model for boolean expression using NOR gates."
    },
    {
      title: "Post-Lab 3: Boolean Expression Dataflow (Continuation)",
      path: "/public/assets/aistudio/WhatsApp_Image_2026-12-16_at_12.11.35_PM_708ee395.jpeg",
      desc: "Additional handwritten VHDL dataflow notes and truth table derivations."
    }
  ];

  const [selectedImage, setSelectedImage] = useState<string | null>(null);

  return (
    <div className="space-y-6">
      <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm">
        <h2 className="text-xl font-bold text-slate-900">My Handwritten Lab Record Notes</h2>
        <p className="text-xs sm:text-sm text-slate-500 mt-1">
          Your uploaded lab notebook entries for Lab 2 VHDL code and universal gate schematics. Click any card to inspect.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {notesList.map((note, idx) => (
          <div 
            key={idx}
            onClick={() => setSelectedImage(note.path)}
            className="bg-white border border-slate-200 rounded-2xl overflow-hidden shadow-sm hover:border-indigo-400 transition-all cursor-pointer group flex flex-col"
          >
            <div className="aspect-[4/3] bg-slate-50 overflow-hidden relative">
              <img 
                src={note.path} 
                alt={note.title}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
              />
              <div className="absolute inset-0 bg-indigo-950/10 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                <span className="px-3 py-1.5 bg-indigo-600 text-white rounded-lg text-xs font-semibold shadow-sm">View Fullscreen</span>
              </div>
            </div>
            <div className="p-4 flex-1 flex flex-col justify-between">
              <div>
                <h3 className="font-bold text-slate-900 text-sm">{note.title}</h3>
                <p className="text-xs text-slate-500 mt-1">{note.desc}</p>
              </div>
            </div>
          </div>
        ))}
      </div>

      {selectedImage && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="relative max-w-4xl w-full max-h-[90vh] bg-white border border-slate-200 rounded-2xl overflow-hidden flex flex-col shadow-2xl">
            <div className="flex items-center justify-between p-4 border-b border-slate-200 bg-slate-50">
              <span className="text-sm font-bold text-slate-900">Notebook Page Preview</span>
              <button
                onClick={() => setSelectedImage(null)}
                className="px-3 py-1.5 bg-white hover:bg-slate-100 text-slate-700 rounded-lg text-xs font-medium border border-slate-200"
              >
                Close (Esc)
              </button>
            </div>
            <div className="p-4 overflow-auto flex-1 flex items-center justify-center bg-slate-100">
              <img src={selectedImage} alt="Handwritten Note Full" className="max-h-[75vh] object-contain rounded-lg border border-slate-200 bg-white shadow-md" />
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

// ---------------------------------------------------------
// 7. AI LOGIC TUTOR & ASSISTANT TAB
// ---------------------------------------------------------
function AITutorTab() {
  const [messages, setMessages] = useState<Array<{ role: 'user' | 'assistant'; text: string }>>([
    {
      role: 'assistant',
      text: "Hello! I'm your AI Digital Logic Tutor. Ask me anything about universal NAND/NOR gates, Boolean expression minimization, De Morgan's laws, or VHDL synthesis for Lab 2!"
    }
  ]);
  const [inputMessage, setInputMessage] = useState<string>('');
  const [loading, setLoading] = useState<boolean>(false);

  const handleSendMessage = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputMessage.trim() || loading) return;

    const userText = inputMessage;
    setInputMessage('');
    setMessages(prev => [...prev, { role: 'user', text: userText }]);
    setLoading(true);

    try {
      const response = await fetch('/api/ai-explain', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          prompt: userText,
          context: "Lab 2: Design and Verification of Boolean Expressions Using Universal Gates in VHDL (Siksha 'O' Anusandhan University)"
        })
      });

      const data = await response.json();
      if (data.error) {
        throw new Error(data.error);
      }

      setMessages(prev => [...prev, { role: 'assistant', text: data.answer }]);
    } catch (err: any) {
      setMessages(prev => [...prev, { role: 'assistant', text: `Sorry, I couldn't reach the AI tutor service. Please check your GEMINI_API_KEY. (${err.message})` }]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm">
        <div className="flex items-center space-x-3 mb-2">
          <div className="p-2.5 rounded-xl bg-violet-50 text-violet-600 border border-violet-100">
            <Sparkles className="w-5 h-5" />
          </div>
          <div>
            <h2 className="text-xl font-bold text-slate-900">AI Logic Tutor & VHDL Assistant</h2>
            <p className="text-xs sm:text-sm text-slate-500">Powered by Gemini • Expert in Digital Logic Design & VHDL</p>
          </div>
        </div>
      </div>

      <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm flex flex-col h-[500px]">
        <div className="flex-1 overflow-y-auto space-y-4 pr-2">
          {messages.map((m, idx) => (
            <div key={idx} className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}>
              <div className={`max-w-[80%] rounded-2xl px-4 py-3 text-sm leading-relaxed ${
                m.role === 'user' 
                  ? 'bg-indigo-600 text-white rounded-br-none shadow-xs' 
                  : 'bg-slate-50 text-slate-800 border border-slate-200 rounded-bl-none shadow-2xs'
              }`}>
                <pre className="whitespace-pre-wrap font-sans">{m.text}</pre>
              </div>
            </div>
          ))}
          {loading && (
            <div className="flex justify-start">
              <div className="bg-slate-50 border border-slate-200 rounded-2xl px-4 py-3 text-sm text-slate-500 animate-pulse">
                Thinking and analyzing logic...
              </div>
            </div>
          )}
        </div>

        <form onSubmit={handleSendMessage} className="mt-4 pt-4 border-t border-slate-200 flex items-center space-x-3">
          <input
            type="text"
            value={inputMessage}
            onChange={(e) => setInputMessage(e.target.value)}
            placeholder="Ask about universal gates, Karnaugh maps, or VHDL code..."
            className="flex-1 bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm text-slate-900 focus:outline-none focus:border-indigo-500"
          />
          <button
            type="submit"
            disabled={loading || !inputMessage.trim()}
            className="px-6 py-3 bg-indigo-600 hover:bg-indigo-500 disabled:opacity-50 text-white rounded-xl text-sm font-medium transition-all shadow-sm flex items-center space-x-2"
          >
            <span>Ask AI</span>
          </button>
        </form>
      </div>
    </div>
  );
}
