import React, { useState, useEffect } from 'react';
import './App.css';

export default function App() {
  const [regimen, setRegimen] = useState('permanente');
  const [estratos, setEstratos] = useState('1');
  const [tipoDren, setTipoDren] = useState('tubo');
  const [formula, setFormula] = useState('donnan');

  const [inputs, setInputs] = useState({});
  const [resultado, setResultado] = useState('');

  const inputConfigs = {
    'donnan': [
      { key: 'K', label: 'K (m/día)', placeholder: 'Ej: 1.2' },
      { key: 'R', label: 'R (m/día)', placeholder: 'Ej: 0.01' },
      { key: 'H', label: 'H (m)', placeholder: 'Ej: 3.8' },
      { key: 'D0', label: 'D₀ (m)', placeholder: 'Ej: 4.3' }
    ],
    'dagan-h': [
      { key: 'K', label: 'K (m/día)', placeholder: 'Ej: 1.2' },
      { key: 'R', label: 'R (m/día)', placeholder: 'Ej: 0.01' },
      { key: 'h', label: 'h (m)', placeholder: 'Ej: 1.0' },
      { key: 'D0', label: 'D₀ (m)', placeholder: 'Ej: 4.3' },
      { key: 'p', label: 'p (m)', placeholder: 'Ej: 2.0' }
    ],
    'dagan-het': [
      { key: 'K1', label: 'K₁ (m/día)', placeholder: 'Ej: 1.6' },
      { key: 'K2', label: 'K₂ (m/día)', placeholder: 'Ej: 2.1' },
      { key: 'R', label: 'R (m/día)', placeholder: 'Ej: 0.006' },
      { key: 'h', label: 'h (m)', placeholder: 'Ej: 1.0' },
      { key: 'D0', label: 'D₀ (m)', placeholder: 'Ej: 4.3' },
      { key: 'p', label: 'p (m)', placeholder: 'Ej: 2.0' }
    ],
    'hoogh-h': [
      { key: 'K', label: 'K (m/día)', placeholder: 'Ej: 1.2' },
      { key: 'R', label: 'R (m/día)', placeholder: 'Ej: 0.01' },
      { key: 'h', label: 'h (m)', placeholder: 'Ej: 1.0' },
      { key: 'D', label: 'D (m)', placeholder: 'Ej: 4.9' },
      { key: 'p', label: 'p (m)', placeholder: 'Ej: 2.0' }
    ],
    'hoogh-het': [
      { key: 'K1', label: 'K₁ (m/día)', placeholder: 'Ej: 1.6' },
      { key: 'K2', label: 'K₂ (m/día)', placeholder: 'Ej: 2.1' },
      { key: 'R', label: 'R (m/día)', placeholder: 'Ej: 0.006' },
      { key: 'h', label: 'h (m)', placeholder: 'Ej: 1.0' },
      { key: 'D', label: 'D (m)', placeholder: 'Ej: 4.3' },
      { key: 'p', label: 'p (m)', placeholder: 'Ej: 2.0' }
    ],
    'ernst-h': [
      { key: 'h', label: 'h (m)', placeholder: 'Ej: 0.3' },
      { key: 'R', label: 'R (m/día)', placeholder: 'Ej: 0.006' },
      { key: 'K', label: 'K (m/día)', placeholder: 'Ej: 1.6' },
      { key: 'D1', label: 'D₁ (m)', placeholder: 'Ej: 3.0' },
      { key: 'D0', label: 'D₀ (m)', placeholder: 'Ej: 0.9' },
      { key: 'u', label: 'u (m)', placeholder: 'Ej: 2.0' }
    ],
    'ernst-superior': [
      { key: 'h', label: 'h (m)', placeholder: 'Ej: 0.3' },
      { key: 'y', label: 'y (m, solo zanjas)', placeholder: 'Ej: 0.2' },
      { key: 'R', label: 'R (m/día)', placeholder: 'Ej: 0.006' },
      { key: 'K1', label: 'K₁ (m/día)', placeholder: 'Ej: 0.2' },
      { key: 'K2', label: 'K₂ (m/día)', placeholder: 'Ej: 2.0' },
      { key: 'D1', label: 'D₁ (m)', placeholder: 'Ej: 2.7' },
      { key: 'D2', label: 'D₂ (m)', placeholder: 'Ej: 2.0' },
      { key: 'Dr', label: 'Dᵣ (m)', placeholder: 'Ej: 0.8' },
      { key: 'u', label: 'u (m)', placeholder: 'Ej: 2.0' },
      { key: 'a', label: 'a (factor geométrico)', placeholder: 'Ej: 3.0' }
    ],
    'ernst-inferior': [
      { key: 'h', label: 'h (m)', placeholder: 'Ej: 0.3' },
      { key: 'y', label: 'y (m, solo zanjas)', placeholder: 'Ej: 0.2' },
      { key: 'R', label: 'R (m/día)', placeholder: 'Ej: 0.006' },
      { key: 'K1', label: 'K₁ (m/día)', placeholder: 'Ej: 0.2' },
      { key: 'K2', label: 'K₂ (m/día)', placeholder: 'Ej: 2.0' },
      { key: 'D1', label: 'D₁ (m)', placeholder: 'Ej: 2.7' },
      { key: 'D2', label: 'D₂ (m)', placeholder: 'Ej: 2.0' },
      { key: 'D0', label: 'D₀ (m)', placeholder: 'Ej: 0.8' },
      { key: 'u', label: 'u (m)', placeholder: 'Ej: 2.0' }
    ],
    'glover': [
      { key: 'K', label: 'K (m/día)', placeholder: 'Ej: 0.9' },
      { key: 'phi', label: 'φ (porosidad drenable)', placeholder: 'Ej: 0.05' },
      { key: 't', label: 't (días)', placeholder: 'Ej: 3' },
      { key: 'h0', label: 'h₀ (m)', placeholder: 'Ej: 0.65' },
      { key: 'ht', label: 'hₜ (m)', placeholder: 'Ej: 1.1' },
      { key: 'D', label: 'D (m)', placeholder: 'Ej: 4.9' },
      { key: 'p', label: 'p (m)', placeholder: 'Ej: 2.0' }
    ],
    'jenab': [
      { key: 'K', label: 'K (m/día)', placeholder: 'Ej: 0.9' },
      { key: 'phi', label: 'φ (porosidad drenable)', placeholder: 'Ej: 0.05' },
      { key: 't', label: 't (días)', placeholder: 'Ej: 3' },
      { key: 'h0', label: 'h₀ (m)', placeholder: 'Ej: 0.65' },
      { key: 'ht', label: 'hₜ (m)', placeholder: 'Ej: 1.1' },
      { key: 'D', label: 'D (m)', placeholder: 'Ej: 4.9' },
      { key: 'p', label: 'p (m)', placeholder: 'Ej: 2.0' },
      { key: 'C', label: 'C (del nomograma)', placeholder: 'Ej: 3.0' }
    ]
  };

  useEffect(() => {
    const formulas = getFormulas(regimen, estratos);
    if (formulas.length > 0 && !formulas.find(f => f.value === formula)) {
      setFormula(formulas[0].value);
    }
  }, [regimen, estratos]);

  useEffect(() => {
    const config = inputConfigs[formula] || [];
    const newInputs = {};
    config.forEach(({ key }) => {
      newInputs[key] = '';
    });
    setInputs(newInputs);
    setResultado('');
  }, [formula]);

  const getFormulas = (reg, est) => {
    if (reg === 'permanente') {
      if (est === '1') {
        return [
          { value: 'donnan', label: 'Donnan' },
          { value: 'dagan-h', label: 'Dagan (homogéneo)' },
          { value: 'hoogh-h', label: 'Hooghoudt (homogéneo)' },
          { value: 'ernst-h', label: 'Ernst (homogéneo)' }
        ];
      } else {
        return [
          { value: 'dagan-het', label: 'Dagan (2 estratos)' },
          { value: 'hoogh-het', label: 'Hooghoudt (2 estratos)' },
          { value: 'ernst-superior', label: 'Ernst – estrato superior' },
          { value: 'ernst-inferior', label: 'Ernst – estrato inferior' }
        ];
      }
    } else {
      return [
        { value: 'glover', label: 'Glover–Dumm' },
        { value: 'jenab', label: 'Jenab' }
      ];
    }
  };

  const parseNum = (val) => parseFloat(String(val).replace(',', '.'));

  const quadPos = (a, b, c) => {
    const disc = b * b - 4 * a * c;
    if (disc < 0) return NaN;
    return (-b + Math.sqrt(disc)) / (2 * a);
  };

  const dEq = (D, p, L) => {
    return D / ((8 * D / (Math.PI * L)) * Math.log(D / p) + 1);
  };

  const setRes = (L) => {
    if (!isFinite(L)) {
      setResultado("Error: revise los datos");
    } else {
      setResultado(`${L.toFixed(3)} m`);
    }
  };

  const calcDonnan = () => {
    const K = parseNum(inputs.K);
    const R = parseNum(inputs.R);
    const H = parseNum(inputs.H);
    const D0 = parseNum(inputs.D0);
    const L2 = 4 * K * (H * H - D0 * D0) / R;
    setRes(Math.sqrt(L2));
  };

  const calcDaganHom = () => {
    const K = parseNum(inputs.K);
    const R = parseNum(inputs.R);
    const h = parseNum(inputs.h);
    const D0 = parseNum(inputs.D0);
    const p = parseNum(inputs.p);
    const beta = (2 / Math.PI) * Math.log(2 * Math.cosh(p / D0) - 2);
    const a = R / (2 * D0);
    const b = -R * beta;
    const c = -4 * h * K;
    const L = quadPos(a, b, c);
    setRes(L);
  };

  const calcDaganHet = () => {
    const K1 = parseNum(inputs.K1);
    const K2 = parseNum(inputs.K2);
    const R = parseNum(inputs.R);
    const h = parseNum(inputs.h);
    const D0 = parseNum(inputs.D0);
    const p = parseNum(inputs.p);
    const C = 1 / (1 - R / K1);
    const beta = (2 / Math.PI) * Math.log(2 * Math.cosh(p / D0) - 2);
    const a = C * R / (2 * D0);
    const b = -C * R * beta;
    const c = -4 * h * K2;
    const L = quadPos(a, b, c);
    setRes(L);
  };

  const calcHoogHom = () => {
    const K = parseNum(inputs.K);
    const R = parseNum(inputs.R);
    const h = parseNum(inputs.h);
    const D = parseNum(inputs.D);
    const p = parseNum(inputs.p);
    let L = 20;
    for (let i = 0; i < 40; i++) {
      const d = dEq(D, p, L);
      const Lnew = Math.sqrt((8 * K * d * h + 4 * K * h * h) / R);
      if (!isFinite(Lnew)) break;
      if (Math.abs(Lnew - L) < 1e-5) {
        L = Lnew;
        break;
      }
      L = Lnew;
    }
    setRes(L);
  };

  const calcHoogHet = () => {
    const K1 = parseNum(inputs.K1);
    const K2 = parseNum(inputs.K2);
    const R = parseNum(inputs.R);
    const h = parseNum(inputs.h);
    const D = parseNum(inputs.D);
    const p = parseNum(inputs.p);
    let L = 20;
    for (let i = 0; i < 40; i++) {
      const d = dEq(D, p, L);
      const Lnew = Math.sqrt((8 * K2 * d * h + 4 * K1 * h * h) / R);
      if (!isFinite(Lnew)) break;
      if (Math.abs(Lnew - L) < 1e-5) {
        L = Lnew;
        break;
      }
      L = Lnew;
    }
    setRes(L);
  };

  const calcErnstHom = () => {
    const h = parseNum(inputs.h);
    const R = parseNum(inputs.R);
    const K = parseNum(inputs.K);
    const D1 = parseNum(inputs.D1);
    const D0 = parseNum(inputs.D0);
    const u = parseNum(inputs.u);
    const hvert = h;
    const term1 = R * hvert / K;
    const A = R / (8 * K * D1);
    const B = R / (Math.PI * K) * Math.log(D0 / u);
    const C = term1 - h;
    const L = quadPos(A, B, C);
    setRes(L);
  };

  const calcErnstSuperior = () => {
    const h = parseNum(inputs.h);
    const y = parseNum(inputs.y);
    const R = parseNum(inputs.R);
    const K1 = parseNum(inputs.K1);
    const K2 = parseNum(inputs.K2);
    const D1 = parseNum(inputs.D1);
    const D2 = parseNum(inputs.D2);
    const Dr = parseNum(inputs.Dr);
    const u = parseNum(inputs.u);
    const a = parseNum(inputs.a);
    const hv = tipoDren === 'zanja' ? h + y : h;
    const term1 = R * hv / K1;
    const lnTerm = Math.log(a * Dr / u);
    const A = R / (8 * (K1 * D1 + K2 * D2));
    const B = R / (Math.PI * K1) * lnTerm;
    const C = term1 - h;
    const L = quadPos(A, B, C);
    setRes(L);
  };

  const calcErnstInferior = () => {
    const h = parseNum(inputs.h);
    const y = parseNum(inputs.y);
    const R = parseNum(inputs.R);
    const K1 = parseNum(inputs.K1);
    const K2 = parseNum(inputs.K2);
    const D1 = parseNum(inputs.D1);
    const D2 = parseNum(inputs.D2);
    const D0 = parseNum(inputs.D0);
    const u = parseNum(inputs.u);
    const hv = tipoDren === 'tubo' ? 2 * D1 : h + y;
    const term1 = R * hv / K1;
    const lnTerm = Math.log(D0 / u);
    const A = R / (8 * K2 * D2);
    const B = R / (Math.PI * K2) * lnTerm;
    const C = term1 - h;
    const L = quadPos(A, B, C);
    setRes(L);
  };

  const calcGlover = () => {
    const K = parseNum(inputs.K);
    const phi = parseNum(inputs.phi);
    const t = parseNum(inputs.t);
    const h0 = parseNum(inputs.h0);
    const ht = parseNum(inputs.ht);
    const D = parseNum(inputs.D);
    const p = parseNum(inputs.p);
    let L = 20;
    const logTerm = Math.log(1.16 * h0 / ht);
    for (let i = 0; i < 40; i++) {
      const d = dEq(D, p, L);
      const L2 = (Math.PI * Math.PI * K * t * (d + (h0 + ht) / 4)) / (phi * logTerm);
      const Lnew = Math.sqrt(L2);
      if (!isFinite(Lnew)) break;
      if (Math.abs(Lnew - L) < 1e-5) {
        L = Lnew;
        break;
      }
      L = Lnew;
    }
    setRes(L);
  };

  const calcJenab = () => {
    const K = parseNum(inputs.K);
    const phi = parseNum(inputs.phi);
    const t = parseNum(inputs.t);
    const h0 = parseNum(inputs.h0);
    const ht = parseNum(inputs.ht);
    const D = parseNum(inputs.D);
    const p = parseNum(inputs.p);
    const C = parseNum(inputs.C);
    let L = 20;
    for (let i = 0; i < 40; i++) {
      const d = dEq(D, p, L);
      const inside = (4 * t * K / phi) * (d + (h0 + ht) / 4);
      const Lnew = (1 / C) * Math.sqrt(inside);
      if (!isFinite(Lnew)) break;
      if (Math.abs(Lnew - L) < 1e-5) {
        L = Lnew;
        break;
      }
      L = Lnew;
    }
    setRes(L);
  };

  const handleCalcular = () => {
    setResultado('');
    switch (formula) {
      case 'donnan': calcDonnan(); break;
      case 'dagan-h': calcDaganHom(); break;
      case 'dagan-het': calcDaganHet(); break;
      case 'hoogh-h': calcHoogHom(); break;
      case 'hoogh-het': calcHoogHet(); break;
      case 'ernst-h': calcErnstHom(); break;
      case 'ernst-superior': calcErnstSuperior(); break;
      case 'ernst-inferior': calcErnstInferior(); break;
      case 'glover': calcGlover(); break;
      case 'jenab': calcJenab(); break;
      default: break;
    }
  };

  const updateInput = (key, value) => {
    setInputs(prev => ({ ...prev, [key]: value }));
  };

  const getFormulaInfo = () => {
    const info = {
      'donnan': {
        badge: 'Permanente',
        title: 'Fórmula de Donnan',
        formula: 'L² = 4K(H² − D₀²) / R',
        isPermanent: true
      },
      'dagan-h': {
        badge: 'Permanente',
        title: 'Dagan (Homogéneo)',
        formula: '(R/2D₀)·L² − RβL − 4hK = 0',
        isPermanent: true
      },
      'dagan-het': {
        badge: 'Permanente',
        title: 'Dagan (2 Estratos)',
        formula: '(CR/2D₀)·L² − CRβL − 4hK₂ = 0',
        isPermanent: true
      },
      'hoogh-h': {
        badge: 'Permanente',
        title: 'Hooghoudt (Homogéneo)',
        formula: 'L² = (8Kdh + 4Kh²) / R',
        isPermanent: true,
        note: 'd se calcula iterativamente: d = D / ((8D/πL)ln(D/p) + 1)'
      },
      'hoogh-het': {
        badge: 'Permanente',
        title: 'Hooghoudt (2 Estratos)',
        formula: 'L² = (8K₂dh + 4K₁h²) / R',
        isPermanent: true
      },
      'ernst-h': {
        badge: 'Permanente',
        title: 'Ernst (Homogéneo)',
        formula: 'h = R·(h/K) + R·L²/(8KD₁) + R·L/(πK)ln(D₀/u)',
        isPermanent: true
      },
      'ernst-superior': {
        badge: 'Permanente',
        title: 'Ernst – Estrato Superior',
        formula: 'h = R(h)/K₁ + RL²/[8(K₁D₁+K₂D₂)] + RL/(πK₁)ln(aDᵣ/u)',
        isPermanent: true,
        note: 'Si K₂ > 20K₁ → a≈4; si K₂ < 0.1K₁ → suelo homogéneo (a≈1)'
      },
      'ernst-inferior': {
        badge: 'Permanente',
        title: 'Ernst – Estrato Inferior',
        formula: 'h = R·(2D₁/K₁) + RL²/(8K₂D₂) + RL/(πK₂)ln(D₀/u)',
        isPermanent: true
      },
      'glover': {
        badge: 'No Permanente',
        title: 'Glover–Dumm',
        formula: 'L² = π²Kt(d + (h₀+hₜ)/4) / [φ ln(1.16h₀/hₜ)]',
        isPermanent: false
      },
      'jenab': {
        badge: 'No Permanente',
        title: 'Jenab',
        formula: 'L = (1/C)√[4tK/φ(d + (h₀+hₜ)/4)]',
        isPermanent: false
      }
    };
    return info[formula] || {};
  };

  const formulaInfo = getFormulaInfo();
  const currentInputs = inputConfigs[formula] || [];

  return (
    <div className="app">
      {/* Header */}
      <header className="header">
        <div className="logo">
          <div className="logo-icon">💧</div>
          <div className="logo-text">
            <h1>DrainCalc Pro</h1>
            <span>Calculadora de Espaciamiento entre Drenes</span>
          </div>
        </div>
        <div className="header-badge">
          Marcelo Quesada
        </div>
      </header>

      {/* Main Container */}
      <div className="main-container">
        {/* Sidebar */}
        <aside className="sidebar">
          <div className="sidebar-header">
            <div className="sidebar-header-icon">⚙️</div>
            <h2>Configuración</h2>
          </div>

          {/* Card 1: Régimen */}
          <div className="config-card">
            <div className="config-card-header">
              <div className="config-number">1</div>
              <h3>Tipo de Régimen</h3>
            </div>
            <p>Selecciona el tipo de flujo para el cálculo</p>
            <div className="option-group">
              <label
                className={`option-item ${regimen === 'permanente' ? 'selected' : ''}`}
                onClick={() => setRegimen('permanente')}
              >
                <input
                  type="radio"
                  name="regimen"
                  value="permanente"
                  checked={regimen === 'permanente'}
                  onChange={() => {}}
                />
                <div className="radio-custom"></div>
                <span>Permanente</span>
              </label>
              <label
                className={`option-item ${regimen === 'noperm' ? 'selected' : ''}`}
                onClick={() => setRegimen('noperm')}
              >
                <input
                  type="radio"
                  name="regimen"
                  value="noperm"
                  checked={regimen === 'noperm'}
                  onChange={() => {}}
                />
                <div className="radio-custom"></div>
                <span>No Permanente</span>
              </label>
            </div>
          </div>

          {/* Card 2: Estratos (solo si es permanente) */}
          {regimen === 'permanente' && (
            <div className="config-card">
              <div className="config-card-header">
                <div className="config-number">2</div>
                <h3>Tipo de Suelo</h3>
              </div>
              <p>Define la estructura del perfil del suelo</p>
              <div className="option-group">
                <label
                  className={`option-item ${estratos === '1' ? 'selected' : ''}`}
                  onClick={() => setEstratos('1')}
                >
                  <input
                    type="radio"
                    name="estratos"
                    value="1"
                    checked={estratos === '1'}
                    onChange={() => {}}
                  />
                  <div className="radio-custom"></div>
                  <span>Homogéneo (1 estrato)</span>
                </label>
                <label
                  className={`option-item ${estratos === '2' ? 'selected' : ''}`}
                  onClick={() => setEstratos('2')}
                >
                  <input
                    type="radio"
                    name="estratos"
                    value="2"
                    checked={estratos === '2'}
                    onChange={() => {}}
                  />
                  <div className="radio-custom"></div>
                  <span>Heterogéneo (2 estratos)</span>
                </label>
              </div>
            </div>
          )}

          {/* Card 3: Tipo de Dren */}
          <div className="config-card">
            <div className="config-card-header">
              <div className="config-number">{regimen === 'permanente' ? '3' : '2'}</div>
              <h3>Tipo de Dren</h3>
            </div>
            <p>Solo afecta a las fórmulas de Ernst</p>
            <div className="select-wrapper">
              <select value={tipoDren} onChange={(e) => setTipoDren(e.target.value)}>
                <option value="tubo">Dren Entubado</option>
                <option value="zanja">Dren Zanja</option>
              </select>
            </div>
          </div>

          {/* Card 4: Fórmula */}
          <div className="config-card">
            <div className="config-card-header">
              <div className="config-number">{regimen === 'permanente' ? '4' : '3'}</div>
              <h3>Fórmula</h3>
            </div>
            <p>Escoge la ecuación de diseño</p>
            <div className="select-wrapper">
              <select
                value={formula}
                onChange={(e) => {
                  setFormula(e.target.value);
                  setResultado('');
                }}
              >
                {getFormulas(regimen, estratos).map(({ value, label }) => (
                  <option key={value} value={value}>
                    {label}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </aside>

        {/* Content Area */}
        <main className="content-area">
          <div className="content-header">
            <h2>Parámetros de Cálculo</h2>
            <p>Ingresa los valores en unidades coherentes (m, m/día, días)</p>
          </div>

          {/* Formula Card */}
          <div className="formula-card">
            <div className="formula-header">
              <div className="formula-title">
                <span className={`formula-badge ${formulaInfo.isPermanent ? 'permanent' : 'non-permanent'}`}>
                  {formulaInfo.badge}
                </span>
                <h3>{formulaInfo.title}</h3>
              </div>
              <div className="formula-equation">{formulaInfo.formula}</div>
            </div>

            <div className="formula-body">
              <div className="inputs-label">Parámetros de entrada</div>

              <div className="inputs-grid">
                {currentInputs.map(({ key, label, placeholder }) => (
                  <div className="input-group" key={key}>
                    <label>{label}</label>
                    <input
                      type="text"
                      value={inputs[key] || ''}
                      onChange={(e) => updateInput(key, e.target.value)}
                      placeholder={placeholder}
                    />
                  </div>
                ))}
              </div>

              {formulaInfo.note && (
                <div className="formula-note">
                  <p>💡 {formulaInfo.note}</p>
                </div>
              )}

              <button className="btn-calculate" onClick={handleCalcular}>
                <span>⚡</span>
                Calcular Espaciamiento L
              </button>

              {resultado && (
                <div className="result-container">
                  <div className="result-icon">📐</div>
                  <div className="result-content">
                    <h4>Resultado</h4>
                    <p>L = {resultado}</p>
                  </div>
                </div>
              )}
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
