"use client";

import { useState, useRef, useEffect, useCallback } from 'react';
import { useParams } from 'next/navigation';
import {
    Plus, Minus, Maximize, X, Play, Square, Trash2,
    Clock, Zap, Send, Database, Globe, GitBranch, Filter, Repeat, GitMerge, Timer, Mail, Webhook
} from 'lucide-react';
import { MOCK_WORKFLOWS, WorkflowNode, WorkflowEdge, NODE_DEFINITIONS } from '@/data/mockData';
import styles from './editor.module.css';

// ============ TYPES ============
interface Position { x: number; y: number }

// ============ ICON MAP - Colored per integration ============
const IconMap: Record<string, { icon: React.ElementType; color: string }> = {
    Clock: { icon: Clock, color: '#F59E0B' },
    Zap: { icon: Zap, color: '#EAB308' },
    Play: { icon: Play, color: '#10B981' },
    Send: { icon: Send, color: '#EC4899' },
    Database: { icon: Database, color: '#6366F1' },
    Globe: { icon: Globe, color: '#3B82F6' },
    Split: { icon: GitBranch, color: '#F97316' },
    GitMerge: { icon: GitMerge, color: '#8B5CF6' },
    Hourglass: { icon: Timer, color: '#6B7280' },
    Filter: { icon: Filter, color: '#14B8A6' },
    Repeat: { icon: Repeat, color: '#0EA5E9' },
    Mail: { icon: Mail, color: '#EF4444' },
    Webhook: { icon: Webhook, color: '#F59E0B' },
};

// ============ HEADER COLOR CLASS ============
const getHeaderClass = (type: string): string => {
    if (type.includes('webhook')) return styles.webhook;
    if (type.includes('http')) return styles.http;
    if (type.includes('message') || type.includes('slack')) return styles.message;
    if (type.includes('google') || type.includes('calendar')) return styles.google;
    if (type.includes('notion')) return styles.notion;
    if (type.includes('record') || type.includes('database')) return styles.database;
    if (type.includes('if') || type.includes('logic')) return styles.logic;
    return '';
};

// ============ COMPONENT ============
export default function WorkflowEditor() {
    const params = useParams();
    const workflowData = MOCK_WORKFLOWS.find(w => w.id === params?.id) || MOCK_WORKFLOWS[0];

    // State
    const [nodes, setNodes] = useState<WorkflowNode[]>([]);
    const [edges, setEdges] = useState<WorkflowEdge[]>([]);
    const [selectedNode, setSelectedNode] = useState<string | null>(null);
    const [isRunning, setIsRunning] = useState(false);

    // Canvas
    const [pan, setPan] = useState<Position>({ x: 0, y: 0 });
    const [zoom, setZoom] = useState(1);

    // Drag State
    const [dragging, setDragging] = useState<'canvas' | 'node' | null>(null);
    const [dragNodeId, setDragNodeId] = useState<string | null>(null);
    const [connecting, setConnecting] = useState<{ id: string; handle: string } | null>(null);
    const [mousePos, setMousePos] = useState<Position>({ x: 0, y: 0 });

    const lastPos = useRef<Position>({ x: 0, y: 0 });
    const canvasRef = useRef<HTMLDivElement>(null);

    // Init
    useEffect(() => {
        if (workflowData) {
            setNodes(workflowData.nodes);
            setEdges(workflowData.edges);
        }
    }, [workflowData]);

    // ============ HELPERS ============
    const toCanvas = useCallback((sx: number, sy: number): Position => {
        if (!canvasRef.current) return { x: 0, y: 0 };
        const r = canvasRef.current.getBoundingClientRect();
        return { x: (sx - r.left - pan.x) / zoom, y: (sy - r.top - pan.y) / zoom };
    }, [pan, zoom]);

    const getNodeDef = (type: string) => NODE_DEFINITIONS[type] || { label: 'Node', icon: 'Zap', category: 'Other' };

    // ============ MOUSE HANDLERS ============
    const onMouseDown = useCallback((e: React.MouseEvent, target: 'canvas' | 'node' | 'port', id?: string, handle?: string) => {
        e.stopPropagation();
        lastPos.current = { x: e.clientX, y: e.clientY };

        if (target === 'port' && id) {
            setConnecting({ id, handle: handle || 'out' });
            setMousePos(toCanvas(e.clientX, e.clientY));
        } else if (target === 'node' && id) {
            setDragging('node');
            setDragNodeId(id);
            setSelectedNode(id);
        } else {
            setDragging('canvas');
            setSelectedNode(null);
        }
    }, [toCanvas]);

    const onMouseMove = useCallback((e: React.MouseEvent) => {
        const dx = e.clientX - lastPos.current.x;
        const dy = e.clientY - lastPos.current.y;
        lastPos.current = { x: e.clientX, y: e.clientY };

        if (dragging === 'node' && dragNodeId) {
            setNodes(prev => prev.map(n =>
                n.id === dragNodeId ? { ...n, position: { x: n.position.x + dx / zoom, y: n.position.y + dy / zoom } } : n
            ));
        } else if (dragging === 'canvas') {
            setPan(p => ({ x: p.x + dx, y: p.y + dy }));
        } else if (connecting) {
            setMousePos(toCanvas(e.clientX, e.clientY));
        }
    }, [dragging, dragNodeId, zoom, connecting, toCanvas]);

    const onMouseUp = useCallback((e: React.MouseEvent, target?: 'port', targetId?: string) => {
        if (connecting && target === 'port' && targetId && targetId !== connecting.id) {
            const newEdge: WorkflowEdge = {
                id: `e_${Date.now()}`,
                source: connecting.id,
                target: targetId,
                sourceHandle: connecting.handle
            };
            if (!edges.some(ed => ed.source === newEdge.source && ed.target === newEdge.target && ed.sourceHandle === newEdge.sourceHandle)) {
                setEdges(prev => [...prev, newEdge]);
            }
        }
        setDragging(null);
        setDragNodeId(null);
        setConnecting(null);
    }, [connecting, edges]);

    const onWheel = useCallback((e: React.WheelEvent) => {
        e.preventDefault();
        if (e.ctrlKey || e.metaKey) {
            const factor = 1 - e.deltaY * 0.002;
            const newZoom = Math.min(Math.max(zoom * factor, 0.3), 2);
            if (!canvasRef.current) return;
            const r = canvasRef.current.getBoundingClientRect();
            const mx = e.clientX - r.left;
            const my = e.clientY - r.top;
            setPan(p => ({ x: mx - (mx - p.x) * (newZoom / zoom), y: my - (my - p.y) * (newZoom / zoom) }));
            setZoom(newZoom);
        } else {
            setPan(p => ({ x: p.x - e.deltaX, y: p.y - e.deltaY }));
        }
    }, [zoom]);

    // ============ EDGE OPERATIONS ============
    const deleteEdge = useCallback((edgeId: string) => {
        setEdges(prev => prev.filter(e => e.id !== edgeId));
    }, []);

    // ============ BEZIER MATH ============
    const getCurve = (sourceId: string, targetId: string, handle?: string, mouse?: Position) => {
        const src = nodes.find(n => n.id === sourceId);
        const tgt = targetId ? nodes.find(n => n.id === targetId) : null;
        if (!src) return '';

        let sx = src.position.x + 280, sy = src.position.y + 35;
        if (handle === 'true') sy = src.position.y + 25;
        if (handle === 'false') sy = src.position.y + 50;
        if (handle === 'error') { sx = src.position.x + 140; sy = src.position.y + 80; }

        let tx = mouse?.x ?? 0, ty = mouse?.y ?? 0;
        if (tgt) { tx = tgt.position.x - 8; ty = tgt.position.y + 35; }

        const dist = Math.abs(tx - sx);
        const cx1 = sx + Math.max(dist * 0.5, 60);
        const cx2 = tx - Math.max(dist * 0.5, 60);
        return `M ${sx} ${sy} C ${cx1} ${sy} ${cx2} ${ty} ${tx} ${ty}`;
    };

    const getEdgeMid = (sourceId: string, targetId: string, handle?: string): Position => {
        const src = nodes.find(n => n.id === sourceId);
        const tgt = nodes.find(n => n.id === targetId);
        if (!src || !tgt) return { x: 0, y: 0 };

        let sx = src.position.x + 280, sy = src.position.y + 35;
        if (handle === 'true') sy = src.position.y + 25;
        if (handle === 'false') sy = src.position.y + 50;

        const tx = tgt.position.x - 8, ty = tgt.position.y + 35;
        const dist = Math.abs(tx - sx);
        const cx1 = sx + Math.max(dist * 0.5, 60);
        const cx2 = tx - Math.max(dist * 0.5, 60);

        const midX = 0.125 * sx + 0.375 * cx1 + 0.375 * cx2 + 0.125 * tx;
        const midY = 0.125 * sy + 0.375 * sy + 0.375 * ty + 0.125 * ty;
        return { x: midX, y: midY };
    };

    // ============ RUN SIMULATION ============
    const runWorkflow = async () => {
        setIsRunning(true);
        setNodes(prev => prev.map(n => ({ ...n, status: 'idle' })));
        for (const node of nodes) {
            setNodes(prev => prev.map(n => n.id === node.id ? { ...n, status: 'running' } : n));
            await new Promise(r => setTimeout(r, 800));
            setNodes(prev => prev.map(n => n.id === node.id ? { ...n, status: 'success' } : n));
        }
        setIsRunning(false);
    };

    // ============ RENDER ============
    const selectedNodeData = nodes.find(n => n.id === selectedNode);

    return (
        <div className={styles.container}>
            {/* TOP BAR */}
            <div className={styles.topBar}>
                <div className={styles.title}>{workflowData?.title || 'Untitled Workflow'}</div>
                <div className={styles.actions}>
                    <div className={styles.zoomGroup}>
                        <button className={styles.zoomBtn} onClick={() => setZoom(z => Math.max(z - 0.1, 0.3))}><Minus size={16} /></button>
                        <button className={styles.zoomBtn} onClick={() => { setPan({ x: 0, y: 0 }); setZoom(1); }}><Maximize size={16} /></button>
                        <button className={styles.zoomBtn} onClick={() => setZoom(z => Math.min(z + 0.1, 2))}><Plus size={16} /></button>
                    </div>
                    <button className={`${styles.runBtn} ${isRunning ? styles.running : ''}`} onClick={runWorkflow} disabled={isRunning}>
                        {isRunning ? <><Square size={16} fill="white" /> Stop</> : <><Play size={16} fill="white" /> Run Workflow</>}
                    </button>
                </div>
            </div>

            {/* CANVAS */}
            <div
                ref={canvasRef}
                className={styles.canvas}
                onMouseDown={e => onMouseDown(e, 'canvas')}
                onMouseMove={onMouseMove}
                onMouseUp={e => onMouseUp(e)}
                onMouseLeave={e => onMouseUp(e)}
                onWheel={onWheel}
            >
                <div className={styles.transformLayer} style={{ transform: `translate(${pan.x}px, ${pan.y}px) scale(${zoom})` }}>

                    {/* EDGES */}
                    <svg className={styles.edgeSvg}>
                        {edges.map(edge => {
                            const mid = getEdgeMid(edge.source, edge.target, edge.sourceHandle);
                            return (
                                <g key={edge.id} className={styles.edgeGroup}>
                                    <path d={getCurve(edge.source, edge.target, edge.sourceHandle)} className={styles.edgeHit} />
                                    <path d={getCurve(edge.source, edge.target, edge.sourceHandle)} className={styles.edgePath} />

                                    {/* Edge Controls */}
                                    <g className={styles.edgeControls} transform={`translate(${mid.x}, ${mid.y})`}>
                                        <g className={`${styles.edgeBtn} ${styles.delete}`} onClick={() => deleteEdge(edge.id)} transform="translate(-24, -12)">
                                            <rect className={styles.edgeBtnBg} x="0" y="0" width="24" height="24" rx="6" />
                                            <Trash2 size={14} x="5" y="5" stroke="#EF4444" />
                                        </g>
                                        <g className={styles.edgeBtn} transform="translate(4, -12)">
                                            <rect className={styles.edgeBtnBg} x="0" y="0" width="24" height="24" rx="6" />
                                            <Plus size={14} x="5" y="5" stroke="#3B82F6" />
                                        </g>
                                    </g>
                                </g>
                            );
                        })}

                        {/* Ghost connection */}
                        {connecting && <path d={getCurve(connecting.id, '', connecting.handle, mousePos)} className={styles.edgePath} strokeDasharray="8 4" stroke="#3B82F6" />}
                    </svg>

                    {/* NODES */}
                    {nodes.map(node => {
                        const def = getNodeDef(node.type);
                        const iconData = IconMap[def.icon] || { icon: Zap, color: '#6B7280' };
                        const Icon = iconData.icon;
                        const isLogic = node.type === 'logic-if';
                        const headerClass = getHeaderClass(node.type);

                        return (
                            <div
                                key={node.id}
                                className={`${styles.node} ${selectedNode === node.id ? styles.selected : ''} ${styles[node.status || 'idle'] || ''}`}
                                style={{ left: node.position.x, top: node.position.y }}
                                onMouseDown={e => onMouseDown(e, 'node', node.id)}
                            >
                                {/* Ports */}
                                <div className={`${styles.port} ${styles.portIn}`} onMouseUp={e => onMouseUp(e, 'port', node.id)} />

                                {isLogic ? (
                                    <>
                                        <div className={`${styles.port} ${styles.portTrue}`} title="True" onMouseDown={e => onMouseDown(e, 'port', node.id, 'true')} />
                                        <div className={`${styles.port} ${styles.portFalse}`} title="False" onMouseDown={e => onMouseDown(e, 'port', node.id, 'false')} />
                                    </>
                                ) : (
                                    <div className={`${styles.port} ${styles.portOut}`} onMouseDown={e => onMouseDown(e, 'port', node.id, 'out')} />
                                )}

                                <div className={`${styles.port} ${styles.portError}`} title="Error" onMouseDown={e => onMouseDown(e, 'port', node.id, 'error')} />

                                {/* Header with colored background */}
                                <div className={`${styles.nodeHeader} ${headerClass}`}>
                                    <div className={styles.nodeIcon}>
                                        <Icon size={20} color={iconData.color} />
                                    </div>
                                    <div className={styles.nodeLabel}>{node.label}</div>
                                </div>

                                <div className={styles.nodeBody}>
                                    {node.config.url && <span className="font-mono text-xs">{node.config.method} {node.config.url.slice(0, 30)}...</span>}
                                    {node.config.variable && <span>{node.config.variable} {node.config.operator} "{node.config.value}"</span>}
                                    {node.config.to && <span>To: {node.config.to}</span>}
                                    {node.config.channel && <span>Channel: {node.config.channel}</span>}
                                    {node.config.path && <span className="font-mono text-xs">{node.config.method} {node.config.path}</span>}
                                </div>
                            </div>
                        );
                    })}
                </div>
            </div>

            {/* CONFIG PANEL */}
            {selectedNodeData && (
                <aside className={styles.configPanel}>
                    <div className={styles.configHeader}>
                        <span className={styles.configTitle}>{getNodeDef(selectedNodeData.type).label}</span>
                        <button onClick={() => setSelectedNode(null)} className="p-1 hover:bg-gray-100 rounded"><X size={18} className="text-gray-400" /></button>
                    </div>
                    <div className={styles.configBody}>
                        <div className={styles.field}>
                            <label className={styles.fieldLabel}>Label</label>
                            <input className={styles.fieldInput} defaultValue={selectedNodeData.label} />
                        </div>

                        {selectedNodeData.type === 'action-http' && (
                            <>
                                <div className={styles.field}>
                                    <label className={styles.fieldLabel}>Method</label>
                                    <select className={styles.fieldInput} defaultValue={selectedNodeData.config.method}>
                                        <option>GET</option><option>POST</option><option>PUT</option><option>DELETE</option>
                                    </select>
                                </div>
                                <div className={styles.field}>
                                    <label className={styles.fieldLabel}>URL</label>
                                    <input className={styles.fieldInput} defaultValue={selectedNodeData.config.url} placeholder="https://api.example.com/..." />
                                </div>
                            </>
                        )}

                        {selectedNodeData.type === 'logic-if' && (
                            <div className="bg-orange-50 p-4 rounded-lg border border-orange-100 space-y-4">
                                <div className={styles.field}>
                                    <label className={styles.fieldLabel}>Variable</label>
                                    <input className={styles.fieldInput} defaultValue={selectedNodeData.config.variable} />
                                </div>
                                <div className={styles.field}>
                                    <label className={styles.fieldLabel}>Operator</label>
                                    <select className={styles.fieldInput} defaultValue={selectedNodeData.config.operator}>
                                        <option value="equals">Equals</option>
                                        <option value="contains">Contains</option>
                                        <option value="gt">Greater than</option>
                                        <option value="lt">Less than</option>
                                        <option value="exists">Exists</option>
                                    </select>
                                </div>
                                <div className={styles.field}>
                                    <label className={styles.fieldLabel}>Value</label>
                                    <input className={styles.fieldInput} defaultValue={selectedNodeData.config.value} />
                                </div>
                            </div>
                        )}

                        {selectedNodeData.type === 'action-message' && (
                            <>
                                <div className={styles.field}>
                                    <label className={styles.fieldLabel}>Channel / Recipient</label>
                                    <input className={styles.fieldInput} defaultValue={selectedNodeData.config.to || selectedNodeData.config.channel} />
                                </div>
                                <div className={styles.field}>
                                    <label className={styles.fieldLabel}>Message</label>
                                    <textarea className={styles.fieldInput} rows={4} defaultValue={selectedNodeData.config.message} placeholder="Enter your message..." />
                                </div>
                            </>
                        )}
                    </div>
                </aside>
            )}
        </div>
    );
}
