"use client";

import { useState } from "react";
import { disciplines } from "@/data/content";
import { ja } from "@/data/ja";

function DiagramNode({ x, y, width = 60, height = 34, children, lines, className = "" }) {
  const labels = lines ?? [children];
  const lineHeight = 14;
  const startY = y + height / 2 - ((labels.length - 1) * lineHeight) / 2 + 4;
  return <g className={`discipline-svg-node ${className}`}><rect x={x} y={y} width={width} height={height} rx="5" />{labels.map((label, index) => <text key={`${label}-${index}`} x={x + width / 2} y={startY + index * lineHeight} textAnchor="middle">{label}</text>)}</g>;
}

function FlowDot({ points, duration = 5 }) {
  const distances = points.slice(1).map((point, index) => Math.hypot(point[0] - points[index][0], point[1] - points[index][1]));
  const totalDistance = distances.reduce((sum, distance) => sum + distance, 0);
  const positions = [0];
  distances.forEach((distance, index) => positions.push(positions[index] + distance / totalDistance));
  positions[positions.length - 1] = 1;
  const arrivals = points.map((_, index) => (0.82 * index) / (points.length - 1));
  const keyTimes = arrivals.flatMap((arrival) => [arrival, arrival + 0.1]);
  const keyPoints = positions.flatMap((position) => [position, position]);
  keyTimes.push(1);
  keyPoints.push(1);
  const path = points.map(([x, y], index) => `${index === 0 ? "M" : "L"}${x} ${y}`).join(" ");

  return <g className="diagram-flow-animation" aria-hidden="true">
    {points.map(([x, y], index) => <circle key={`${x}-${y}`} className="diagram-arrival-ring" cx={x} cy={y} r="6" opacity="0">
      <animate attributeName="r" values="6;12;14;14" keyTimes="0;0.06;0.12;1" dur={`${duration}s`} begin={`${arrivals[index] * duration}s`} repeatCount="indefinite" />
      <animate attributeName="opacity" values="0;0.8;0;0" keyTimes="0;0.02;0.12;1" dur={`${duration}s`} begin={`${arrivals[index] * duration}s`} repeatCount="indefinite" />
    </circle>)}
    <circle className="diagram-flow-dot" r="5">
      <animateMotion path={path} dur={`${duration}s`} calcMode="linear" keyPoints={keyPoints.join(";")} keyTimes={keyTimes.join(";")} repeatCount="indefinite" />
      <animate attributeName="opacity" values="1;1;0;0" keyTimes="0;0.9;0.96;1" dur={`${duration}s`} repeatCount="indefinite" />
    </circle>
  </g>;
}

function VerticalDiagram({ label, caption, nodes, jp }) {
  return <svg className="discipline-diagram discipline-diagram--vertical" viewBox={`0 0 300 ${nodes.length * 60 + 60}`} role="img" aria-label={label}>
    <text className="diagram-caption" x="16" y="18">{jp ? translate(caption) : caption}</text>
    <path className="diagram-rule" d="M16 28H160" />
    <path className="diagram-dash" d={nodes.slice(1).map((_, index) => `M150 ${82 + index * 60}V${100 + index * 60}`).join(" ")} />
    {nodes.map((node, index) => <DiagramNode key={node} x={70} y={40 + index * 60} width={160} height={42} className={index % 2 ? "diagram-accent" : ""}>{jp ? translate(node) : node}</DiagramNode>)}
    <FlowDot points={nodes.map((_, index) => [150, 61 + index * 60])} />
  </svg>;
}

const terms = { "Page / Layout":"ページ / レイアウト", "UI Components":"UI部品", "Interactive Features":"対話機能", Request:"リクエスト", Router:"ルーター", Validation:"検証", Controller:"制御", Service:"サービス", "Business Service":"業務サービス", "Mongoose Models":"Mongooseモデル", Source:"ソース", Build:"ビルド", Package:"パッケージ", Deploy:"デプロイ", "COMPONENT ARCHITECTURE":"コンポーネント構成", "REQUEST / RESPONSE FLOW":"リクエスト / レスポンス", "DATA ACCESS / REPORTING":"データアクセス / 報告", "SOURCE TO DEPLOYMENT":"ソースからデプロイ" };
const translate = (value) => terms[value] || value;
function DisciplineDiagram({ type, jp }) {
  if (type === "frontend") {
    return <svg className="discipline-diagram" viewBox="0 0 500 190" role="img" aria-label="Frontend component tree diagram">
      <text className="diagram-caption" x="16" y="18">{jp ? translate("COMPONENT ARCHITECTURE") : "COMPONENT ARCHITECTURE"}</text><path className="diagram-rule" d="M16 28H118" />
      <path className="diagram-dash" d="M130 105H165 M285 105H320" />
      <DiagramNode x={18} y={84} width={112} height={43}>{jp ? translate("Page / Layout") : "Page / Layout"}</DiagramNode>
      <DiagramNode x={165} y={84} width={120} height={43} className="diagram-accent">{jp ? translate("UI Components") : "UI Components"}</DiagramNode>
      <DiagramNode x={320} y={84} width={160} height={43}>{jp ? translate("Interactive Features") : "Interactive Features"}</DiagramNode><FlowDot points={[[74, 105], [225, 105], [400, 105]]} />
    </svg>;
  }

  if (type === "backend") {
    return <><svg className="discipline-diagram discipline-diagram--horizontal" viewBox="0 0 550 190" role="img" aria-label="Backend API flow: Request, Router, Validation, Controller, Service">
      <text className="diagram-caption" x="16" y="18">{jp ? translate("REQUEST / RESPONSE FLOW") : "REQUEST / RESPONSE FLOW"}</text><path className="diagram-rule" d="M16 28H142" />
      <path className="diagram-dash" d="M78 101H100 M184 101H206 M296 101H318 M418 101H440" />
      <DiagramNode x={12} y={80} width={66} height={42}>{jp ? translate("Request") : "Request"}</DiagramNode>
      <DiagramNode x={100} y={80} width={84} height={42} className="diagram-accent">{jp ? translate("Router") : "Router"}</DiagramNode>
      <DiagramNode x={206} y={80} width={90} height={42}>{jp ? translate("Validation") : "Validation"}</DiagramNode>
      <DiagramNode x={318} y={80} width={100} height={42} className="diagram-accent">{jp ? translate("Controller") : "Controller"}</DiagramNode>
      <DiagramNode x={440} y={80} width={94} height={42}>{jp ? translate("Service") : "Service"}</DiagramNode><FlowDot points={[[45, 101], [142, 101], [251, 101], [368, 101], [487, 101]]} />
    </svg><VerticalDiagram jp={jp} label="Backend API flow: Request, Router, Validation, Controller, Service" caption="REQUEST / RESPONSE FLOW" nodes={["Request", "Router", "Validation", "Controller", "Service"]} /></>;
  }

  if (type === "data") {
    return <svg className="discipline-diagram" viewBox="0 0 420 190" role="img" aria-label="Data engineering diagram">
      <text className="diagram-caption" x="16" y="18">{jp ? translate("DATA ACCESS / REPORTING") : "DATA ACCESS / REPORTING"}</text><path className="diagram-rule" d="M16 28H145" />
      <path className="diagram-dash" d="M132 96H164 M294 96H326" />
      <DiagramNode x={10} y={70} width={122} height={52}>{jp ? translate("Business Service") : "Business Service"}</DiagramNode>
      <DiagramNode x={164} y={70} width={130} height={52} className="diagram-accent">{jp ? translate("Mongoose Models") : "Mongoose Models"}</DiagramNode>
      <ellipse className="db-top" cx="364" cy="71" rx="38" ry="10" /><path className="db-body" d="M326 71V126C326 139 402 139 402 126V71" /><ellipse className="db-bottom" cx="364" cy="126" rx="38" ry="10" /><text className="diagram-db-label" x="364" y="106" textAnchor="middle">MongoDB</text><FlowDot points={[[71, 96], [229, 96], [364, 96]]} />
    </svg>;
  }

  return <><svg className="discipline-diagram discipline-diagram--horizontal" viewBox="0 0 440 190" role="img" aria-label="Infrastructure delivery pipeline diagram">
    <text className="diagram-caption" x="16" y="18">{jp ? translate("SOURCE TO DEPLOYMENT") : "SOURCE TO DEPLOYMENT"}</text><path className="diagram-rule" d="M16 28H125" />
    <path className="diagram-dash" d="M86 101H108 M192 101H214 M308 101H330" />
    <DiagramNode x={10} y={82} width={76} height={38}>{jp ? translate("Source") : "Source"}</DiagramNode><DiagramNode x={108} y={82} width={84} height={38} className="diagram-accent">{jp ? translate("Build") : "Build"}</DiagramNode><DiagramNode x={214} y={82} width={94} height={38}>{jp ? translate("Package") : "Package"}</DiagramNode><DiagramNode x={330} y={82} width={92} height={38} className="diagram-accent">{jp ? translate("Deploy") : "Deploy"}</DiagramNode><FlowDot points={[[48, 101], [150, 101], [261, 101], [376, 101]]} />
  </svg><VerticalDiagram jp={jp} label="Infrastructure delivery pipeline diagram" caption="SOURCE TO DEPLOYMENT" nodes={["Source", "Build", "Package", "Deploy"]} /></>;
}

function DisciplineCard({ discipline, active, onActivate, jp }) {
  const handleKeyDown = (event) => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      onActivate();
    }
  };

  return <article className={`discipline-card ${active ? "is-active" : ""}`} data-section-reveal tabIndex="0" role="button" aria-pressed={active} onClick={onActivate} onFocus={onActivate} onKeyDown={handleKeyDown}>
    <span className="discipline-corner discipline-corner--tl" aria-hidden="true" /><span className="discipline-corner discipline-corner--tr" aria-hidden="true" /><span className="discipline-corner discipline-corner--bl" aria-hidden="true" /><span className="discipline-corner discipline-corner--br" aria-hidden="true" />
    <div className="discipline-copy"><div className="discipline-number"><span>{discipline.number}</span><i>/</i><span>04</span><b>– {discipline.phase}</b></div><h3>{discipline.title}</h3><p className="discipline-stack">{discipline.stack}</p><p className="discipline-description">{discipline.description}</p></div>
    <div className="discipline-visual"><DisciplineDiagram type={discipline.diagram} jp={jp} /></div>
  </article>;
}

export default function EngineeringDisciplines({ jp }) {
  const [activeId, setActiveId] = useState(null);

  return <section id="disciplines" className="section-shell disciplines-shell">
    <div className="container disciplines-container">
      <div className="disciplines-heading" data-section-reveal><div><div className="section-label" aria-label="02 Disciplines"><span>02</span><span>{jp ? "開発領域" : "Disciplines"}</span></div><h2>{jp ? "私の開発アプローチ" : "How I build"}</h2></div><p>{jp ? "ユーザー画面からリリースまで、つながる4つの開発領域。" : "Four connected areas of work, from the interface a user touches to the pipeline that ships it."}</p></div>
      <div className="disciplines-grid">{disciplines.map((entry, index) => { const discipline = jp ? { ...entry, title: ja.disciplines[index][0], description: ja.disciplines[index][1] } : entry; return <DisciplineCard key={discipline.id} jp={jp} discipline={discipline} active={activeId === discipline.id} onActivate={() => setActiveId(discipline.id)} />; })}</div>
    </div>
  </section>;
}

