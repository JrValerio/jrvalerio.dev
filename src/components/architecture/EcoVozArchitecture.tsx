"use client";

import type { V2Locale } from "../../i18n/v2";
import { useMemo, useState, type MouseEvent } from "react";
import ReactFlow, {
  Background,
  Controls,
  MarkerType,
  type Edge,
  type Node,
} from "reactflow";

type EcoNodeData = {
  label: string;
  description: string;
  responsibilities: string[];
};

const baseNodeStyle = {
  border: "1px solid var(--jr-border)",
  borderRadius: "12px",
  background: "color-mix(in srgb, var(--jr-surface) 94%, transparent)",
  color: "var(--jr-text)",
  width: 190,
  padding: 12,
  fontSize: 12,
  lineHeight: 1.4,
};

const positions = [
  { id: "user", position: { x: 10, y: 160 } },
  { id: "web-app", position: { x: 250, y: 160 } },
  { id: "api-gateway", position: { x: 490, y: 160 } },
  { id: "ai-engine", position: { x: 730, y: 160 } },
  { id: "data", position: { x: 490, y: 330 } },
];

const descriptions: Record<V2Locale, [string, string, string[]][]> = {
  "pt-BR": [
    ["Usuário", "Pessoa utilizando o fluxo assistivo.", ["CAA, gestos e teclado", "Retorno textual e sonoro"]],
    ["Web (React + Vite)", "Interface e composição de frases.", ["Painel de CAA acessível", "Interações e sugestões"]],
    ["API (Node.js / Express)", "Camada de comunicação e acesso.", ["Validação de requisições", "Controle de acesso e sessão"]],
    ["Motor de IA (Python)", "Inferência de gestos e processamento multimodal.", ["FastAPI e MediaPipe", "Reconhecimento de voz parcial"]],
    ["Dados (MongoDB)", "Persistência de contexto e eventos.", ["Histórico e perfis", "Configurações assistivas"]],
  ],
  "en-GB": [
    ["User", "Person using the assistive flow.", ["AAC, gestures and keyboard", "Text and audio feedback"]],
    ["Web (React + Vite)", "Interface and phrase composition.", ["Accessible AAC board", "Interactions and suggestions"]],
    ["API (Node.js / Express)", "Communication and access layer.", ["Request validation", "Access and session control"]],
    ["AI engine (Python)", "Gesture inference and multimodal processing.", ["FastAPI and MediaPipe", "Partial voice recognition"]],
    ["Data (MongoDB)", "Persistence of context and events.", ["History and profiles", "Assistive settings"]],
  ],
  es: [
    ["Usuario", "Persona que utiliza el flujo asistido.", ["CAA, gestos y teclado", "Respuesta textual y sonora"]],
    ["Web (React + Vite)", "Interfaz y composición de frases.", ["Tablero CAA accesible", "Interacciones y sugerencias"]],
    ["API (Node.js / Express)", "Capa de comunicación y acceso.", ["Validación de solicitudes", "Control de acceso y sesión"]],
    ["Motor de IA (Python)", "Inferencia de gestos y procesamiento multimodal.", ["FastAPI y MediaPipe", "Reconocimiento de voz parcial"]],
    ["Datos (MongoDB)", "Persistencia de contexto y eventos.", ["Historial y perfiles", "Configuraciones asistivas"]],
  ],
};

function getNodes(locale: V2Locale): Node<EcoNodeData>[] {
  return positions.map((node, index) => {
    const [label, description, responsibilities] = descriptions[locale][index];
    return { ...node, data: { label, description, responsibilities }, style: baseNodeStyle };
  });
}

const edges: Edge[] = [
  {
    id: "user-web",
    source: "user",
    target: "web-app",
    animated: true,
    markerEnd: { type: MarkerType.ArrowClosed },
    style: { stroke: "var(--jr-accent)", strokeWidth: 1.5 },
  },
  {
    id: "web-api",
    source: "web-app",
    target: "api-gateway",
    animated: true,
    markerEnd: { type: MarkerType.ArrowClosed },
    style: { stroke: "var(--jr-accent)", strokeWidth: 1.5 },
  },
  {
    id: "api-ai",
    source: "api-gateway",
    target: "ai-engine",
    animated: true,
    markerEnd: { type: MarkerType.ArrowClosed },
    style: { stroke: "var(--jr-accent)", strokeWidth: 1.5 },
  },
  {
    id: "api-data",
    source: "api-gateway",
    target: "data",
    markerEnd: { type: MarkerType.ArrowClosed },
    style: { stroke: "var(--jr-border)", strokeWidth: 1.2 },
  },
];

export default function EcoVozArchitecture({ locale = "pt-BR" }: { locale?: V2Locale }) {
  const [activeNodeId, setActiveNodeId] = useState("web-app");

  const nodes = useMemo(
    () =>
      getNodes(locale).map((node) => {
        const isActive = node.id === activeNodeId;
        return {
          ...node,
          style: {
            ...node.style,
            borderColor: isActive ? "var(--jr-accent)" : "var(--jr-border)",
            boxShadow: isActive ? "0 0 0 1px var(--jr-accent)" : "none",
          },
        };
      }),
    [activeNodeId, locale]
  );

  const activeNode = useMemo(
    () => nodes.find((node) => node.id === activeNodeId) ?? nodes[0],
    [nodes, activeNodeId]
  );

  const handleNodeClick = (_event: MouseEvent, node: Node<EcoNodeData>) => {
    setActiveNodeId(node.id);
  };

  return (
    <div className="grid gap-4">
      <div className="jr-surface-card h-[400px] sm:h-[440px] overflow-hidden">
        <ReactFlow
          nodes={nodes}
          edges={edges}
          fitView
          fitViewOptions={{ padding: 0.2 }}
          minZoom={0.25}
          maxZoom={1.6}
          onNodeClick={handleNodeClick}
          defaultEdgeOptions={{ type: "smoothstep" }}
          proOptions={{ hideAttribution: true }}
        >
          <Controls />
          <Background color="var(--jr-border)" gap={24} />
        </ReactFlow>
      </div>

      <aside className="jr-detail-card p-5" aria-live="polite">
        <div className="mb-4 flex flex-wrap gap-2">{nodes.map(node => <button key={node.id} type="button" aria-pressed={activeNodeId === node.id} onClick={() => setActiveNodeId(node.id)} className="min-h-11 rounded-lg border border-[var(--jr-border)] px-3 py-2 text-xs text-[var(--jr-text)] aria-pressed:border-[var(--jr-accent)]">{node.data.label}</button>)}</div>
        <p className="jr-meta mb-2">{({ "pt-BR": "Nó selecionado", "en-GB": "Selected node", es: "Nodo seleccionado" })[locale]}</p>
        <h3 className="text-lg font-semibold text-[var(--jr-text)]">{activeNode.data.label}</h3>
        <p className="mt-3 text-sm leading-7 text-[var(--jr-muted)]">{activeNode.data.description}</p>
        <ul className="mt-4 grid gap-2">
          {activeNode.data.responsibilities.map((item) => (
            <li
              key={`${activeNode.id}-${item}`}
              className="rounded-lg border border-[var(--jr-border)] px-3 py-2 text-sm text-[var(--jr-muted)]"
            >
              {item}
            </li>
          ))}
        </ul>
      </aside>
    </div>
  );
}
