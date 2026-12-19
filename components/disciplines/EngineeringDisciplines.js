"use client";

import { useState } from "react";
import { disciplines } from "@/data/content";

function DiagramNode({ x, y, width = 60, height = 34, children, lines, className = "" }) {
  const labels = lines ?? [children];
  const lineHeight = 14;
  const startY = y + height / 2 - ((labels.length - 1) * lineHeight) / 2 + 4;
  return <g className={`discipline-svg-node ${className}`}><rect x={x} y={y} width={width} height={height} rx="5" />{labels.map((label, index) => <text key={`${label}-${index}`} x={x + width / 2} y={startY + index * lineHeight} textAnchor="middle">{label}</text>)}</g>;
}

function FlowDot({ path, duration = "3.2s" }) {
  return <circle className="diagram-flow-dot" r="5">
    <animateMotion path={path} dur={duration} repeatCount="indefinite" />
    <animate attributeName="opacity" values="0;1;1;0;0" keyTimes="0;0.08;0.82;0.94;1" dur={duration} repeatCount="indefinite" />
  </circle>;
}

function VerticalDiagram({ label, caption, nodes }) {
  return <svg className="discipline-diagram discipline-diagram--vertical" viewBox="0 0 300 300" role="img" aria-label={label}>
    <text className="diagram-caption" x="16" y="18">{caption}</text>
    <path className="diagram-rule" d="M16 28H160" />
    <path className="diagram-dash" d="M150 82V100 M150 142V160 M150 202V220" />
    {nodes.map((node, index) => <DiagramNode key={node} x={70} y={40 + index * 60} width={160} height={42} className={index % 2 ? "diagram-accent" : ""}>{node}</DiagramNode>)}
    <FlowDot path="M150 82 V241" />
  </svg>;
}

function DisciplineDiagram({ type }) {
  if (type === "frontend") {
    return <svg className="discipline-diagram" viewBox="0 0 500 190" role="img" aria-label="Frontend component tree diagram">
      <text className="diagram-caption" x="16" y="18">COMPONENT ARCHITECTURE</text><path className="diagram-rule" d="M16 28H118" />
      <path className="diagram-dash" d="M130 105H165 M285 105H320" />
      <DiagramNode x={18} y={84} width={112} height={43}>Page / Layout</DiagramNode>
      <DiagramNode x={165} y={84} width={120} height={43} className="diagram-accent">UI Components</DiagramNode>
      <DiagramNode x={320} y={84} width={160} height={43}>Interactive Features</DiagramNode><FlowDot path="M130 105 H400" />
    </svg>;
  }

  if (type === "backend") {
    return <><svg className="discipline-diagram discipline-diagram--horizontal" viewBox="0 0 440 190" role="img" aria-label="Backend API diagram">
      <text className="diagram-caption" x="16" y="18">REQUEST / RESPONSE FLOW</text><path className="diagram-rule" d="M16 28H142" />
      <path className="diagram-dash" d="M78 101H100 M184 101H206 M306 101H328" />
      <DiagramNode x={12} y={80} width={66} height={42}>Request</DiagramNode>
      <DiagramNode x={100} y={80} width={84} height={42} className="diagram-accent">Router</DiagramNode>
      <DiagramNode x={206} y={80} width={100} height={42}>Controller</DiagramNode>
      <DiagramNode x={328} y={80} width={94} height={42} className="diagram-accent">Service</DiagramNode><FlowDot path="M78 101 H375" />
    </svg><VerticalDiagram label="Backend API diagram" caption="REQUEST / RESPONSE FLOW" nodes={["Request", "Router", "Controller", "Service"]} /></>;
  }

  if (type === "data") {
    return <svg className="discipline-diagram" viewBox="0 0 420 190" role="img" aria-label="Data engineering diagram">
      <text className="diagram-caption" x="16" y="18">DATA ACCESS / REPORTING</text><path className="diagram-rule" d="M16 28H145" />
      <path className="diagram-dash" d="M132 96H164 M294 96H326" />
      <DiagramNode x={10} y={70} width={122} height={52}>Business Service</DiagramNode>
      <DiagramNode x={164} y={70} width={130} height={52} className="diagram-accent">Mongoose Models</DiagramNode>
      <ellipse className="db-top" cx="364" cy="71" rx="38" ry="10" /><path className="db-body" d="M326 71V126C326 139 402 139 402 126V71" /><ellipse className="db-bottom" cx="364" cy="126" rx="38" ry="10" /><text className="diagram-db-label" x="364" y="106" textAnchor="middle">MongoDB</text><FlowDot path="M132 96 H364" />
    </svg>;
  }

  return <><svg className="discipline-diagram discipline-diagram--horizontal" viewBox="0 0 440 190" role="img" aria-label="Infrastructure delivery pipeline diagram">
    <text className="diagram-caption" x="16" y="18">SOURCE TO DEPLOYMENT</text><path className="diagram-rule" d="M16 28H125" />
    <path className="diagram-dash" d="M86 101H108 M192 101H214 M308 101H330" />
    <DiagramNode x={10} y={82} width={76} height={38}>Source</DiagramNode><DiagramNode x={108} y={82} width={84} height={38} className="diagram-accent">Build</DiagramNode><DiagramNode x={214} y={82} width={94} height={38}>Package</DiagramNode><DiagramNode x={330} y={82} width={92} height={38} className="diagram-accent">Deploy</DiagramNode><FlowDot path="M86 101 H376" />
  </svg><VerticalDiagram label="Infrastructure delivery pipeline diagram" caption="SOURCE TO DEPLOYMENT" nodes={["Source", "Build", "Package", "Deploy"]} /></>;
}

function DisciplineCard({ discipline, active, onActivate }) {
  const handleKeyDown = (event) => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      onActivate();
    }
  };

  return <article className={`discipline-card ${active ? "is-active" : ""}`} data-section-reveal tabIndex="0" role="button" aria-pressed={active} onClick={onActivate} onFocus={onActivate} onKeyDown={handleKeyDown}>
    <span className="discipline-corner discipline-corner--tl" aria-hidden="true" /><span className="discipline-corner discipline-corner--tr" aria-hidden="true" /><span className="discipline-corner discipline-corner--bl" aria-hidden="true" /><span className="discipline-corner discipline-corner--br" aria-hidden="true" />
    <div className="discipline-copy"><div className="discipline-number"><span>{discipline.number}</span><i>/</i><span>04</span><b>– {discipline.phase}</b></div><h3>{discipline.title}</h3><p className="discipline-stack">{discipline.stack}</p><p className="discipline-description">{discipline.description}</p></div>
    <div className="discipline-visual"><DisciplineDiagram type={discipline.diagram} /></div>
  </article>;
}

export default function EngineeringDisciplines() {
  const [activeId, setActiveId] = useState(null);

  return <section id="disciplines" className="section-shell disciplines-shell">
    <div className="container disciplines-container">
      <div className="disciplines-heading" data-section-reveal><div><div className="disciplines-eyebrow"><span />CAPABILITIES</div><h2>Engineering Disciplines</h2></div><p>Four connected areas of work, from the interface a user touches to the pipeline that ships it.</p></div>
      <div className="disciplines-grid">{disciplines.map((discipline) => <DisciplineCard key={discipline.id} discipline={discipline} active={activeId === discipline.id} onActivate={() => setActiveId(discipline.id)} />)}</div>
    </div>
  </section>;
}

