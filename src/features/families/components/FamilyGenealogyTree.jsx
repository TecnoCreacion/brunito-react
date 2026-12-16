import { useEffect, useMemo, useRef, useState } from "react";
import { IconZoomIn, IconZoomOut, IconFocusCentered, IconRefresh, IconHeart, IconHeartBroken, IconShieldCheck, IconPlus } from "@tabler/icons-react";
import { RELATIONSHIP_LABELS } from "../constants/familyConstants";
import { Button } from "@/shared/components/Button";

const CARD_W = 196;
const CARD_H = 82;
const H_GAP = 64;
const V_GAP = 128;

function computeAutoLayout(members, unions, filiations) {
    if (!members.length) return {};

    // 1. Calcular generación (nivel vertical) por propagación topológica
    const generation = {};
    members.forEach((m) => {
        generation[m.id] = 0;
    });

    for (let pass = 0; pass < members.length + 2; pass++) {
        let changed = false;

        // Hijos siempre 1 nivel debajo de sus padres
        filiations.forEach((f) => {
            const pId = Number(f.parent_member_id ?? f.parentMemberId);
            const cId = Number(f.child_member_id ?? f.childMemberId);
            if (generation[pId] !== undefined && generation[cId] !== undefined) {
                if (generation[cId] <= generation[pId]) {
                    generation[cId] = generation[pId] + 1;
                    changed = true;
                }
            }
        });

        // Parejas en la misma generación (toma la mayor)
        unions.forEach((u) => {
            const aId = Number(u.partner_a_id ?? u.partnerAId);
            const bId = Number(u.partner_b_id ?? u.partnerBId);
            if (generation[aId] !== undefined && generation[bId] !== undefined) {
                const maxGen = Math.max(generation[aId], generation[bId]);
                if (generation[aId] !== maxGen || generation[bId] !== maxGen) {
                    generation[aId] = maxGen;
                    generation[bId] = maxGen;
                    changed = true;
                }
            }
        });

        if (!changed) break;
    }

    // 2. Agrupar por generación y ordenar parejas juntas (ej: Esposa1 - Esposo - Esposa2)
    const levels = {};
    members.forEach((m) => {
        const g = generation[m.id] ?? 0;
        if (!levels[g]) levels[g] = [];
        levels[g].push(m);
    });

    const positions = {};
    Object.keys(levels)
        .map(Number)
        .sort((a, b) => a - b)
        .forEach((gen) => {
            const row = levels[gen];
            const ordered = [];
            const placed = new Set();

            // Priorizar nodos con múltiples uniones en el centro de sus parejas
            const sortedRow = [...row].sort((a, b) => {
                const uA = unions.filter((u) => Number(u.partner_a_id ?? u.partnerAId) === a.id || Number(u.partner_b_id ?? u.partnerBId) === a.id).length;
                const uB = unions.filter((u) => Number(u.partner_a_id ?? u.partnerAId) === b.id || Number(u.partner_b_id ?? u.partnerBId) === b.id).length;
                return uB - uA;
            });

            sortedRow.forEach((member) => {
                if (placed.has(member.id)) return;

                const memberUnions = unions.filter((u) => Number(u.partner_a_id ?? u.partnerAId) === member.id || Number(u.partner_b_id ?? u.partnerBId) === member.id);

                const partners = memberUnions
                    .map((u) => {
                        const a = Number(u.partner_a_id ?? u.partnerAId);
                        const b = Number(u.partner_b_id ?? u.partnerBId);
                        const partnerId = a === member.id ? b : a;
                        return row.find((r) => r.id === partnerId);
                    })
                    .filter((p) => p && !placed.has(p.id));

                if (partners.length >= 2) {
                    // Colocar Pareja 1 — Persona Central — Pareja 2
                    ordered.push(partners[0]);
                    placed.add(partners[0].id);

                    ordered.push(member);
                    placed.add(member.id);

                    partners.slice(1).forEach((p) => {
                        ordered.push(p);
                        placed.add(p.id);
                    });
                } else {
                    ordered.push(member);
                    placed.add(member.id);

                    partners.forEach((p) => {
                        ordered.push(p);
                        placed.add(p.id);
                    });
                }
            });

            const totalWidth = ordered.length * CARD_W + (ordered.length - 1) * H_GAP;
            const startX = -totalWidth / 2;

            ordered.forEach((m, idx) => {
                positions[m.id] = {
                    x: startX + idx * (CARD_W + H_GAP),
                    y: gen * (CARD_H + V_GAP) + 40,
                };
            });
        });

    return positions;
}

export const FamilyGenealogyTree = ({ members = [], unions = [], filiations = [], isOwner = false, onOpenLinkModal }) => {
    const containerRef = useRef(null);

    const autoPositions = useMemo(() => computeAutoLayout(members, unions, filiations), [members, unions, filiations]);

    const [nodePositions, setNodePositions] = useState({});
    const [viewport, setViewport] = useState({ x: 420, y: 30, scale: 1 });
    const [dragState, setDragState] = useState(null); // { type: 'pan' | 'node', nodeId?, startX, startY, origX, origY }

    useEffect(() => {
        setNodePositions((prev) => {
            const next = { ...autoPositions };
            Object.keys(prev).forEach((id) => {
                if (next[id]) next[id] = prev[id];
            });
            return next;
        });
    }, [autoPositions]);

    useEffect(() => {
        if (!containerRef.current) return;
        const rect = containerRef.current.getBoundingClientRect();
        setViewport((v) => ({ ...v, x: rect.width / 2, y: 24 }));
    }, []);

    useEffect(() => {
        const el = containerRef.current;
        if (!el) return;

        const onNativeWheel = (e) => {
            e.preventDefault();
            const delta = e.deltaY < 0 ? 0.1 : -0.1;
            setViewport((prev) => ({
                ...prev,
                scale: Math.min(1.8, Math.max(0.45, Number((prev.scale + delta).toFixed(2)))),
            }));
        };

        el.addEventListener("wheel", onNativeWheel, { passive: false });
        return () => el.removeEventListener("wheel", onNativeWheel);
    }, []);

    const handleResetLayout = () => {
        setNodePositions(autoPositions);
        if (containerRef.current) {
            const rect = containerRef.current.getBoundingClientRect();
            setViewport({ x: rect.width / 2, y: 24, scale: 1 });
        }
    };

    const handleCanvasPointerDown = (e) => {
        if (e.button !== 0) return;
        e.currentTarget.setPointerCapture(e.pointerId);
        setDragState({
            type: "pan",
            startX: e.clientX,
            startY: e.clientY,
            origX: viewport.x,
            origY: viewport.y,
        });
    };

    const handleNodePointerDown = (e, memberId) => {
        e.stopPropagation();
        if (e.button !== 0) return;
        e.currentTarget.setPointerCapture(e.pointerId);
        const pos = nodePositions[memberId] || { x: 0, y: 0 };
        setDragState({
            type: "node",
            nodeId: memberId,
            startX: e.clientX,
            startY: e.clientY,
            origX: pos.x,
            origY: pos.y,
        });
    };

    const handlePointerMove = (e) => {
        if (!dragState) return;
        const dx = e.clientX - dragState.startX;
        const dy = e.clientY - dragState.startY;

        if (dragState.type === "pan") {
            setViewport((prev) => ({
                ...prev,
                x: dragState.origX + dx,
                y: dragState.origY + dy,
            }));
        } else if (dragState.type === "node") {
            setNodePositions((prev) => ({
                ...prev,
                [dragState.nodeId]: {
                    x: dragState.origX + dx / viewport.scale,
                    y: dragState.origY + dy / viewport.scale,
                },
            }));
        }
    };

    const handlePointerUp = () => {
        setDragState(null);
    };

    // Calcular puntos de unión de parejas para trazar líneas de pareja e hijos
    const unionAnchors = useMemo(() => {
        const map = {};
        unions.forEach((u) => {
            const aId = Number(u.partner_a_id ?? u.partnerAId);
            const bId = Number(u.partner_b_id ?? u.partnerBId);
            const posA = nodePositions[aId];
            const posB = nodePositions[bId];
            if (!posA || !posB) return;

            const centerAX = posA.x + CARD_W / 2;
            const centerAY = posA.y + CARD_H / 2;
            const centerBX = posB.x + CARD_W / 2;
            const centerBY = posB.y + CARD_H / 2;

            map[u.id] = {
                id: u.id,
                type: u.union_type ?? u.unionType ?? "partnership",
                ax: centerAX,
                ay: centerAY,
                bx: centerBX,
                by: centerBY,
                midX: (centerAX + centerBX) / 2,
                midY: (centerAY + centerBY) / 2,
            };
        });
        return map;
    }, [unions, nodePositions]);

    return (
        <div className="card border-0 shadow-sm overflow-hidden">
            {/* Barra de herramientas del lienzo */}
            <div className="card-header py-2 px-3 d-flex flex-wrap align-items-center justify-content-between gap-2 bg-light">
                <div className="small text-muted">Arrastra el fondo para mover el árbol · Arrastra cualquier tarjeta para reubicarla · Usa la rueda para zoom</div>

                <div className="d-flex align-items-center gap-1">
                    {isOwner && members.length >= 2 && (
                        <Button size="sm" variant="teal" onClick={onOpenLinkModal} className="d-inline-flex align-items-center gap-1 me-2">
                            <IconPlus size={14} />
                            <span>Vincular Pareja / Hijo</span>
                        </Button>
                    )}

                    <button type="button" className="btn btn-sm btn-outline-secondary" title="Alejar" onClick={() => setViewport((v) => ({ ...v, scale: Math.max(0.45, Number((v.scale - 0.15).toFixed(2))) }))}>
                        <IconZoomOut size={15} />
                    </button>
                    <span className="badge bg-white text-dark border px-2">{Math.round(viewport.scale * 100)}%</span>
                    <button type="button" className="btn btn-sm btn-outline-secondary" title="Acercar" onClick={() => setViewport((v) => ({ ...v, scale: Math.min(1.8, Number((v.scale + 0.15).toFixed(2))) }))}>
                        <IconZoomIn size={15} />
                    </button>
                    <button
                        type="button"
                        className="btn btn-sm btn-outline-secondary"
                        title="Centrar vista"
                        onClick={() => {
                            if (!containerRef.current) return;
                            const rect = containerRef.current.getBoundingClientRect();
                            setViewport((v) => ({ ...v, x: rect.width / 2, y: 24 }));
                        }}
                    >
                        <IconFocusCentered size={15} />
                    </button>
                    <button type="button" className="btn btn-sm btn-outline-secondary" title="Reordenar automáticamente" onClick={handleResetLayout}>
                        <IconRefresh size={15} />
                    </button>
                </div>
            </div>

            {/* Área interactiva Pan & Zoom */}
            <div
                ref={containerRef}
                onPointerDown={handleCanvasPointerDown}
                onPointerMove={handlePointerMove}
                onPointerUp={handlePointerUp}
                style={{
                    height: "540px",
                    position: "relative",
                    overflow: "hidden",
                    cursor: dragState?.type === "pan" ? "grabbing" : "grab",
                    backgroundImage: "radial-gradient(#cbd5e1 1px, transparent 1px)",
                    backgroundSize: "20px 20px",
                    backgroundColor: "#f8fafc",
                    touchAction: "none",
                    userSelect: "none",
                }}
            >
                <div
                    style={{
                        position: "absolute",
                        left: 0,
                        top: 0,
                        transform: `translate(${viewport.x}px, ${viewport.y}px) scale(${viewport.scale})`,
                        transformOrigin: "0 0",
                    }}
                >
                    {/* Capa SVG de conexiones (Parejas e Hijos) */}
                    <svg
                        style={{
                            position: "absolute",
                            left: -4000,
                            top: -4000,
                            width: 8000,
                            height: 8000,
                            pointerEvents: "none",
                            overflow: "visible",
                        }}
                    >
                        <g transform="translate(4000, 4000)">
                            {/* Líneas entre parejas */}
                            {Object.values(unionAnchors).map((u) => {
                                const isEnded = ["separated", "divorced"].includes(u.type);
                                return <line key={`union-${u.id}`} x1={u.ax} y1={u.ay} x2={u.bx} y2={u.by} stroke={isEnded ? "#94a3b8" : "#0ca678"} strokeWidth={2.5} strokeDasharray={isEnded ? "6 5" : undefined} />;
                            })}

                            {/* Líneas desde unión o progenitor hacia hijo */}
                            {filiations.map((f) => {
                                const childId = Number(f.child_member_id ?? f.childMemberId);
                                const parentId = Number(f.parent_member_id ?? f.parentMemberId);
                                const unionId = f.union_id ?? f.unionId;

                                const childPos = nodePositions[childId];
                                if (!childPos) return null;

                                const targetX = childPos.x + CARD_W / 2;
                                const targetY = childPos.y;

                                let sourceX;
                                let sourceY;

                                if (unionId && unionAnchors[unionId]) {
                                    // Evitar dibujar doble línea si ambos padres pertenecen a la misma unión
                                    const u = unions.find((item) => Number(item.id) === Number(unionId));
                                    const firstPartner = Number(u?.partner_a_id ?? u?.partnerAId);
                                    if (parentId !== firstPartner) return null;

                                    sourceX = unionAnchors[unionId].midX;
                                    sourceY = unionAnchors[unionId].midY;
                                } else {
                                    const parentPos = nodePositions[parentId];
                                    if (!parentPos) return null;
                                    sourceX = parentPos.x + CARD_W / 2;
                                    sourceY = parentPos.y + CARD_H;
                                }

                                const midY = (sourceY + targetY) / 2;
                                const pathData = `M ${sourceX} ${sourceY} C ${sourceX} ${midY}, ${targetX} ${midY}, ${targetX} ${targetY}`;

                                return <path key={`fil-${f.id}`} d={pathData} fill="none" stroke="#64748b" strokeWidth={2} strokeDasharray={(f.filiation_type ?? f.filiationType) !== "biological" ? "5 4" : undefined} />;
                            })}
                        </g>
                    </svg>

                    {/* Nodos de unión (Corazón en el punto medio de cada pareja) */}
                    {Object.values(unionAnchors).map((u) => {
                        const isEnded = ["separated", "divorced"].includes(u.type);
                        return (
                            <div
                                key={`badge-union-${u.id}`}
                                style={{
                                    position: "absolute",
                                    left: u.midX - 13,
                                    top: u.midY - 13,
                                    width: 26,
                                    height: 26,
                                    borderRadius: "50%",
                                    backgroundColor: "#ffffff",
                                    border: `2px solid ${isEnded ? "#94a3b8" : "#0ca678"}`,
                                    display: "flex",
                                    alignItems: "center",
                                    justifyContent: "center",
                                    zIndex: 2,
                                }}
                                title={isEnded ? "Ex-pareja" : "Pareja / Matrimonio"}
                            >
                                {isEnded ? <IconHeartBroken size={13} className="text-muted" /> : <IconHeart size={13} className="text-teal" />}
                            </div>
                        );
                    })}

                    {/* Tarjetas de cada integrante familiar */}
                    {members.map((member) => {
                        const pos = nodePositions[member.id] || { x: 0, y: 0 };
                        const isLinked = member.invitationStatus === "accepted";

                        return (
                            <div
                                key={member.id}
                                onPointerDown={(e) => handleNodePointerDown(e, member.id)}
                                style={{
                                    position: "absolute",
                                    left: pos.x,
                                    top: pos.y,
                                    width: CARD_W,
                                    height: CARD_H,
                                    cursor: "move",
                                    zIndex: 3,
                                }}
                                className={`card shadow-sm mb-0 border-2 ${isLinked ? "border-teal" : "border-light"}`}
                            >
                                <div className="card-body p-2 d-flex flex-column justify-content-between">
                                    <div className="d-flex align-items-center justify-content-between gap-1">
                                        <span className="fw-bold text-dark text-truncate small">{member.name}</span>
                                        {isLinked && <IconShieldCheck size={15} className="text-teal flex-shrink-0" title="Cuenta BrunOS vinculada" />}
                                    </div>

                                    <div className="d-flex align-items-center justify-content-between gap-1">
                                        <span className="badge bg-blue-lt" style={{ fontSize: "0.68rem" }}>
                                            {RELATIONSHIP_LABELS[member.relationship] || "Familiar"}
                                        </span>
                                        {member.identifier && (
                                            <span className="text-muted font-monospace" style={{ fontSize: "0.68rem" }}>
                                                {member.identifier}
                                            </span>
                                        )}
                                    </div>
                                </div>
                            </div>
                        );
                    })}
                </div>
            </div>
        </div>
    );
};
