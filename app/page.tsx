import { Activity, Atom, BookOpen, BrainCircuit, Calculator, CircuitBoard, GraduationCap, MoveUpRight, Zap } from "lucide-react";
import CircuitSimulator from "@/components/CircuitSimulator";
import OhmCalculator from "@/components/OhmCalculator";

const topics = [
  { n: "01", title: "Основы электрических цепей", desc: "Ток, напряжение, сопротивление и электрическая мощность.", tag: "Базовый уровень", icon: Zap },
  { n: "02", title: "Элементы электрических цепей", desc: "Резисторы, конденсаторы, катушки индуктивности и источники.", tag: "Теория", icon: CircuitBoard },
  { n: "03", title: "Законы Кирхгофа", desc: "Первый и второй законы, узлы и контуры электрической цепи.", tag: "Ключевая тема", icon: Activity },
  { n: "04", title: "Методы расчёта цепей", desc: "Метод узловых потенциалов и метод контурных токов.", tag: "Практика", icon: Calculator },
  { n: "05", title: "Цепи переменного тока", desc: "Синусоидальные сигналы, фаза, частота и импеданс.", tag: "Продвинутый", icon: Atom },
  { n: "06", title: "Переходные процессы", desc: "Заряд и разряд конденсатора, процессы в RL- и RC-цепях.", tag: "Продвинутый", icon: BrainCircuit },
];

export default function Home() {
  return <main>
    <header className="topbar">
      <a className="brand" href="#"><span className="brand-mark"><CircuitBoard size={21}/></span><span>ЭЛЕКТРО<span className="accent">ЦЕПИ</span></span></a>
      <nav><a href="#course">Обучение</a><a href="#simulator">Симулятор</a><a href="#calculator">Калькулятор</a><a href="#tests">Проверка знаний</a></nav>
      <a className="top-cta" href="#course">Начать обучение <MoveUpRight size={15}/></a>
    </header>

    <section className="hero">
      <div className="hero-grid"></div>
      <div className="hero-copy">
        <div className="eyebrow"><span className="pulse"></span> ИНЖЕНЕРНОЕ ОБРАЗОВАНИЕ · ONLINE</div>
        <h1>Пойми, как<br/>работает <span>электричество.</span></h1>
        <p className="hero-lead">От фундаментальных законов до сложных электрических схем. Изучай, экспериментируй и рассчитывай — в одном пространстве.</p>
        <div className="hero-actions"><a className="btn-primary" href="#course">Изучать курс <MoveUpRight size={17}/></a><a className="btn-ghost" href="#simulator"><span className="play">▶</span> Открыть симулятор</a></div>
        <div className="hero-stats"><div><strong>06</strong><span>учебных модулей</span></div><i></i><div><strong>∞</strong><span>возможностей практики</span></div><i></i><div><strong>24/7</strong><span>доступ к материалам</span></div></div>
      </div>
      <div className="hero-visual">
        <div className="visual-label"><span className="live-dot"></span> CIRCUIT / 001 <span>LIVE MODEL</span></div>
        <svg viewBox="0 0 520 360" role="img" aria-label="Схема простой электрической цепи" className="hero-circuit">
          <defs><filter id="glow"><feGaussianBlur stdDeviation="4" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter></defs>
          <path className="wire" d="M90 90 H430 V270 H90 V90 M90 90 V145 M90 215 V270"/>
          <path className="wire dim" d="M90 90 H430 V270 H90 V90"/>
          <path className="wire" d="M72 145 H108 M80 158 H100 M90 158 V215"/>
          <path className="wire" d="M250 90 V125 M250 205 V270"/>
          <rect x="222" y="125" width="56" height="80" rx="5" className="resistor"/>
          <path className="wire" d="M250 125 V135 M250 195 V205"/>
          <circle cx="90" cy="90" r="5" className="node"/><circle cx="430" cy="90" r="5" className="node"/><circle cx="430" cy="270" r="5" className="node"/>
          <path className="current" d="M145 90 H205 M205 90 l-9 -6 m9 6 l-9 6 M330 270 H390 M390 270 l-9 -6 m9 6 l-9 6"/>
          <text x="55" y="180" className="svg-label">U</text><text x="292" y="170" className="svg-label">R</text><text x="260" y="60" className="svg-label small">I = U / R</text><text x="450" y="185" className="svg-label small">DC</text>
          <circle cx="250" cy="165" r="48" className="orbit"/><circle cx="250" cy="165" r="3" className="node"/>
        </svg>
        <div className="visual-bottom"><span>ПРОСТАЯ ЗАМКНУТАЯ ЦЕПЬ</span><span>01 / 06</span></div>
        <div className="float-chip"><Zap size={15}/> <span>Закон Ома</span><b>U = I · R</b></div>
      </div>
    </section>

    <section className="ticker"><span>ТЕОРИЯ</span><b>✳</b><span>МОДЕЛИРОВАНИЕ</span><b>✳</b><span>РАСЧЁТЫ</span><b>✳</b><span>ПРАКТИКА</span><b>✳</b><span>ИНЖЕНЕРНОЕ МЫШЛЕНИЕ</span></section>

    <section className="section course-section" id="course">
      <div className="section-head"><div><div className="eyebrow">01 / ОБУЧЕНИЕ</div><h2>Изучай систему.<br/><span>Понимай процессы.</span></h2></div><p>Последовательно разбирай фундаментальные понятия и переходи к инженерным методам анализа электрических цепей.</p></div>
      <div className="topic-grid">{topics.map(t => { const Icon=t.icon; return <article className="topic-card" key={t.n}><div className="topic-top"><span>{t.n} / MODULE</span><Icon size={20}/></div><h3>{t.title}</h3><p>{t.desc}</p><div className="topic-bottom"><span>{t.tag}</span><a href="#simulator" aria-label={`Перейти к практике: ${t.title}`}><MoveUpRight size={17}/></a></div></article>})}</div>
    </section>

    <section className="sim-section" id="simulator"><div className="section"><div className="eyebrow">02 / ВИРТУАЛЬНАЯ ЛАБОРАТОРИЯ</div><div className="section-head"><h2>Экспериментируй<br/><span>без ограничений.</span></h2><p>Меняй параметры источника и сопротивления. Наблюдай, как закон Ома работает в реальном времени.</p></div><CircuitSimulator/></div></section>

    <section className="section calc-section" id="calculator"><div className="calc-copy"><div className="eyebrow">03 / ИНСТРУМЕНТЫ</div><h2>Расчёт —<br/><span>это просто.</span></h2><p>Введи два известных параметра и мгновенно получи третий. Калькулятор использует закон Ома для участка цепи.</p><div className="formula">I = <span>U</span> / R</div></div><OhmCalculator/></section>

    <section className="section test-section" id="tests"><div className="test-banner"><div><div className="eyebrow">04 / САМООЦЕНКА</div><h2>Проверь, насколько<br/>хорошо ты <span>разобрался.</span></h2><p>Закрепи материал коротким тестом по основам электрических цепей.</p><a className="btn-primary" href="/test">Перейти к тестированию <MoveUpRight size={17}/></a></div><div className="test-icon"><GraduationCap size={86}/><div className="orbit-ring"></div></div></div></section>

    <footer><a className="brand" href="#"><span className="brand-mark"><CircuitBoard size={20}/></span><span>ЭЛЕКТРО<span className="accent">ЦЕПИ</span></span></a><span>Образовательная платформа · Теория электрических цепей</span><span>© 2026</span></footer>
  </main>;
}
