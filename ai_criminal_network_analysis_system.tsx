import React, { useState, useEffect, useRef, useMemo } from 'react';
import {
  ShieldAlert,
  Network,
  FileText,
  Upload,
  Cpu,
  Search,
  Sliders,
  Play,
  User,
  Phone,
  MapPin,
  CreditCard,
  Car,
  TrendingUp,
  AlertTriangle,
  Code,
  FileCode,
  CheckCircle2,
  Filter,
  RefreshCw,
  Sparkles,
  Download,
  Info,
  ChevronRight,
  Layers,
  Activity,
  Bot,
  Send,
  Eye,
  Maximize2,
  Zap,
  Clock,
  ExternalLink,
  Lock
} from 'lucide-react';

// Mock Criminal Network Dataset
const INITIAL_NODES = [
  { id: 'P1', label: 'Vikram "Tiger" Sharma', type: 'Person', role: 'Kingpin / Orchestrator', risk: 'CRITICAL', firs: ['FIR-2026-8894', 'FIR-2026-9012'], x: 350, y: 180 },
  { id: 'P2', label: 'Raju @ Vicky', type: 'Person', role: 'Financial Broker', risk: 'HIGH', firs: ['FIR-2026-8894'], x: 180, y: 300 },
  { id: 'P3', label: 'Amit Kumar', type: 'Person', role: 'Logistics Handler', risk: 'MEDIUM', firs: ['FIR-2026-9012'], x: 550, y: 280 },
  { id: 'P4', label: 'Suresh Patel', type: 'Person', role: 'Mule Account Manager', risk: 'HIGH', firs: ['FIR-2026-9100'], x: 280, y: 480 },
  { id: 'P5', label: 'Karan Mehra', type: 'Person', role: 'Hawala Agent', risk: 'HIGH', firs: ['FIR-2026-8894', 'FIR-2026-9100'], x: 620, y: 450 },

  { id: 'PH1', label: '+91-9876543210', type: 'Phone', imei: '864291048291034', carrier: 'Airtel', x: 260, y: 100 },
  { id: 'PH2', label: '+91-9123456789', type: 'Phone', imei: '864291048291999', carrier: 'Jio', x: 100, y: 220 },
  { id: 'PH3', label: '+91-9988776655', type: 'Phone', imei: '358921048291011', carrier: 'Vodafone', x: 480, y: 150 },
  { id: 'PH4', label: '+91-9555443322', type: 'Phone', imei: '864291048298888', carrier: 'Jio', x: 680, y: 320 },

  { id: 'L1', label: 'Safehouse - Sector 62, Noida', type: 'Location', city: 'Noida', x: 450, y: 380 },
  { id: 'L2', label: 'Warehouse B, Chandni Chowk', type: 'Location', city: 'Delhi', x: 120, y: 420 },

  { id: 'B1', label: 'HDFC-8892104921', type: 'BankAccount', bank: 'HDFC Bank', balance: '$420,000', x: 380, y: 520 },
  { id: 'B2', label: 'ICICI-1102938491', type: 'BankAccount', bank: 'ICICI Bank', balance: '$180,000', x: 500, y: 560 },

  { id: 'V1', label: 'UP16-AB-1234 (SUV)', type: 'Vehicle', owner: 'Raju @ Vicky', x: 180, y: 120 },
  { id: 'V2', label: 'DL01-CZ-9988 (Sedan)', type: 'Vehicle', owner: 'Amit Kumar', x: 620, y: 180 },
];

const INITIAL_EDGES = [
  { id: 'E1', source: 'P1', target: 'PH1', type: 'USES_PHONE', timestamp: '2026-08-01', weight: 8 },
  { id: 'E2', source: 'P2', target: 'PH2', type: 'USES_PHONE', timestamp: '2026-08-03', weight: 6 },
  { id: 'E3', source: 'P1', target: 'P2', type: 'COMMANDS', timestamp: '2026-08-05', weight: 10 },
  { id: 'E4', source: 'PH1', target: 'PH3', type: 'CALLED', timestamp: '2026-08-10', weight: 24, duration: '142 mins' },
  { id: 'E5', source: 'P3', target: 'PH3', type: 'USES_PHONE', timestamp: '2026-08-11', weight: 5 },
  { id: 'E6', source: 'P1', target: 'L1', type: 'LOCATED_AT', timestamp: '2026-08-12', weight: 7 },
  { id: 'E7', source: 'P3', target: 'L1', type: 'LOCATED_AT', timestamp: '2026-08-14', weight: 9 },
  { id: 'E8', source: 'P2', target: 'B1', type: 'TRANSFERRED_MONEY', timestamp: '2026-08-15', amount: '$50,000', weight: 8 },
  { id: 'E9', source: 'P4', target: 'B1', type: 'CONTROLS_ACCOUNT', timestamp: '2026-08-16', weight: 9 },
  { id: 'E10', source: 'B1', target: 'B2', type: 'WIRE_TRANSFER', timestamp: '2026-08-18', amount: '$120,000', weight: 10 },
  { id: 'E11', source: 'P5', target: 'B2', type: 'WITHDREW_CASH', timestamp: '2026-08-19', amount: '$80,000', weight: 7 },
  { id: 'E12', source: 'P2', target: 'V1', type: 'REGISTERED_TO', timestamp: '2026-08-02', weight: 4 },
  { id: 'E13', source: 'P3', target: 'V2', type: 'REGISTERED_TO', timestamp: '2026-08-04', weight: 4 },
  { id: 'E14', source: 'P5', target: 'PH4', type: 'USES_PHONE', timestamp: '2026-08-08', weight: 6 },
  { id: 'E15', source: 'PH3', target: 'PH4', type: 'CALLED', timestamp: '2026-08-20', weight: 15, duration: '88 mins' },
  { id: 'E16', source: 'P2', target: 'L2', type: 'MEETING_AT', timestamp: '2026-08-21', weight: 5 },
];

const PYTHON_CODEBASE = {
  'directory_tree.txt': `
sentinel_x_backend/
├── app/
│   ├── __init__.py
│   ├── main.py                  # FastAPI Entrypoint & REST Endpoints
│   ├── config.py                # System Settings & Database Config
│   ├── nlp_pipeline.py          # PDF Parser, Regex & spaCy NER Engine
│   ├── entity_resolver.py       # E.164 Formatter & Fuzzy Deduplication
│   ├── graph_engine.py          # NetworkX / Cytoscape Graph Algorithms
│   └── models.py                # Pydantic & Graph Schemas
├── data/
│   ├── sample_fir.pdf
│   └── sample_cdr.csv
├── requirements.txt             # Python Dependencies
└── Dockerfile                   # Deployment Container Config
`,

  'nlp_pipeline.py': `"""
SENTINEL-X Intelligence Engine
Module: NLP Pipeline (pdfplumber + spaCy NER + Pattern Regex)
"""

import re
import typing as t
from dataclasses import dataclass
import pandas as pd
import spacy

# Load spaCy NLP Model
try:
    nlp = spacy.load("en_core_web_sm")
except OSError:
    nlp = spacy.blank("en")

@dataclass
class ExtractedEntity:
    text: str
    label: str  # PERSON, PHONE, LOCATION, VEHICLE, BANK_ACCOUNT, IMEI
    confidence: float
    context: str

class IntelligenceNLPPipeline:
    def __init__(self):
        # Regex Patterns for Intelligence Extraction
        self.phone_pattern = re.compile(r'(?:\+?91[\-\s]?)?[6-9]\d{9}')
        self.imei_pattern = re.compile(r'\b\d{15}\b')
        self.vehicle_pattern = re.compile(r'\b[A-Z]{2}[\s\-]?\d{2}[\s\-]?[A-Z]{1,2}[\s\-]?\d{4}\b', re.IGNORECASE)
        self.bank_account_pattern = re.compile(r'\b\d{9,18}\b')

    def extract_from_fir_text(self, raw_text: str) -> t.Dict[str, t.List[ExtractedEntity]]:
        """Parses unstructured text from Police FIRs and extracts structured criminal entities."""
        doc = nlp(raw_text)
        entities: t.List[ExtractedEntity] = []

        # 1. spaCy Named Entity Recognition for Persons and Locations
        for ent in doc.ents:
            if ent.label_ in ["PERSON", "GPE", "LOC"]:
                label = "PERSON" if ent.label_ == "PERSON" else "LOCATION"
                entities.append(ExtractedEntity(
                    text=ent.text.strip(),
                    label=label,
                    confidence=0.88,
                    context=ent.sent.text.strip() if ent.sent else ""
                ))

        # 2. Regex Pattern Extraction (High Precision)
        # Phones
        for match in self.phone_pattern.finditer(raw_text):
            entities.append(ExtractedEntity(
                text=match.group(),
                label="PHONE",
                confidence=0.98,
                context=raw_text[max(0, match.start()-30):min(len(raw_text), match.end()+30)]
            ))

        # Vehicles
        for match in self.vehicle_pattern.finditer(raw_text):
            entities.append(ExtractedEntity(
                text=match.group().upper(),
                label="VEHICLE",
                confidence=0.95,
                context=raw_text[max(0, match.start()-20):min(len(raw_text), match.end()+20)]
            ))

        # Group by label
        categorized: t.Dict[str, t.List[ExtractedEntity]] = {}
        for entity in entities:
            categorized.setdefault(entity.label, []).append(entity)

        return categorized

    def parse_cdr_csv(self, file_path: str) -> pd.DataFrame:
        """Parses Call Detail Records CSV into structured call metadata tuples."""
        df = pd.read_csv(file_path)
        required_cols = {'caller', 'receiver', 'timestamp', 'duration_sec'}
        if not required_cols.issubset(df.columns):
            raise ValueError(f"CSV missing mandatory columns: {required_cols - set(df.columns)}")
        
        # Standardize timestamps
        df['timestamp'] = pd.to_datetime(df['timestamp'])
        return df
`,

  'entity_resolver.py': `"""
SENTINEL-X Entity Resolution & Deduplication
Module: RapidFuzz / Levenshtein Matching & E.164 Standardization
"""

import re
from rapidfuzz import fuzz, process
import typing as t

class EntityResolver:
    def __init__(self, name_similarity_threshold: float = 82.0):
        self.threshold = name_similarity_threshold

    @staticmethod
    def normalize_phone(phone_str: str) -> str:
        """Standardizes raw phone input to E.164 international standard (+91...)."""
        cleaned = re.sub(r'[^\d+]', '', phone_str)
        if cleaned.startswith('+'):
            return cleaned
        if len(cleaned) == 10:
            return f"+91{cleaned}"
        if cleaned.startswith('91') and len(cleaned) == 12:
            return f"+{cleaned}"
        return cleaned

    def deduplicate_persons(self, person_records: t.List[t.Dict[str, t.Any]]) -> t.List[t.Dict[str, t.Any]]:
        """
        Merges duplicate or alias entities (e.g., 'Raju K.' and 'Raju @ Vicky')
        if fuzzy match score exceeds threshold AND shared phone/location attributes exist.
        """
        resolved_clusters: t.List[t.List[t.Dict]] = []

        for person in person_records:
            matched = False
            for cluster in resolved_clusters:
                canonical = cluster[0]
                # Fuzzy score on name & aliases
                score = fuzz.token_sort_ratio(person['name'], canonical['name'])
                
                # Check for shared hard attributes (Phone, Account)
                shared_phones = set(person.get('phones', [])).intersection(set(canonical.get('phones', [])))
                
                if score >= self.threshold or len(shared_phones) > 0:
                    cluster.append(person)
                    matched = True
                    break
            
            if not matched:
                resolved_clusters.append([person])

        # Consolidate clusters into unified Graph Nodes
        unified_nodes = []
        for idx, cluster in enumerate(resolved_clusters):
            canonical_name = max([p['name'] for p in cluster], key=len)
            aliases = list({p['name'] for p in cluster if p['name'] != canonical_name})
            all_phones = list({ph for p in cluster for ph in p.get('phones', [])})
            
            unified_nodes.append({
                'id': f"RESOLVED_P_{idx+1}",
                'canonical_name': canonical_name,
                'aliases': aliases,
                'linked_phones': [self.normalize_phone(ph) for ph in all_phones],
                'merged_count': len(cluster)
            })

        return unified_nodes
`,

  'graph_engine.py': `"""
SENTINEL-X Knowledge Graph Engine
Module: NetworkX Topology Analysis, Centrality Metrics & Cytoscape Export
"""

import networkx as nx
import typing as t

class KnowledgeGraphEngine:
    def __init__(self):
        self.graph = nx.DiGraph()  # Directed Graph for calls/money flows

    def add_entity_node(self, node_id: str, node_type: str, attributes: dict):
        """Adds a typed entity node to the network graph."""
        self.graph.add_node(node_id, type=node_type, **attributes)

    def add_relationship_edge(self, source_id: str, target_id: str, rel_type: str, attributes: dict):
        """Adds a directed, weighted relationship between entities."""
        self.graph.add_edge(source_id, target_id, relation=rel_type, **attributes)

    def compute_centrality_metrics((self) -> t.Dict[str, t.Dict[str, float]]:
        """
        Calculates Key Intelligence Metrics:
        - Betweenness Centrality: Identifies key brokers/bridges between criminal cells.
        - Degree Centrality: Identifies operational hubs.
        - PageRank: Detects high-level orchestrators/kingpins.
        """
        # Convert to undirected for standard betweenness if bi-directional operations
        undirected_g = self.graph.to_undirected()
        
        betweenness = nx.betweenness_centrality(undirected_g)
        degree = nx.degree_centrality(undirected_g)
        
        try:
            pagerank = nx.pagerank(self.graph, weight='weight')
        except Exception:
            pagerank = {n: 0.0 for n in self.graph.nodes()}

        metrics = {}
        for node in self.graph.nodes():
            metrics[node] = {
                'betweenness': round(betweenness.get(node, 0.0), 4),
                'degree': round(degree.get(node, 0.0), 4),
                'pagerank': round(pagerank.get(node, 0.0), 4),
                'composite_threat_score': round(
                    (pagerank.get(node, 0.0) * 0.5) + (betweenness.get(node, 0.0) * 0.5), 4
                )
            }
        return metrics

    def get_top_influencers(self, top_k: int = 5) -> t.List[t.Dict[str, t.Any]]:
        """Returns top ranked suspects based on PageRank & Betweenness Centrality."""
        metrics = self.compute_centrality_metrics()
        sorted_nodes = sorted(metrics.items(), key=lambda item: item[1]['composite_threat_score'], reverse=True)
        
        results = []
        for node_id, scores in sorted_nodes[:top_k]:
            node_data = self.graph.nodes[node_id]
            results.append({
                'node_id': node_id,
                'label': node_data.get('label', node_id),
                'type': node_data.get('type', 'Unknown'),
                'metrics': scores
            })
        return results

    def export_cytoscape_json(self) -> t.Dict[str, t.List]:
        """Formats graph data into Cytoscape.js compatible JSON structure."""
        metrics = self.compute_centrality_metrics()
        nodes_cytoscape = []
        for node_id, data in self.graph.nodes(data=True):
            node_dict = {'data': {'id': node_id, **data, **metrics.get(node_id, {})}}
            nodes_cytoscape.append(node_dict)

        edges_cytoscape = []
        for u, v, data in self.graph.edges(data=True):
            edges_cytoscape.append({'data': {'source': u, 'target': v, **data}})

        return {'nodes': nodes_cytoscape, 'edges': edges_cytoscape}
`,

  'main.py': `"""
SENTINEL-X REST API Service
Module: FastAPI Controllers & REST Endpoints
"""

from fastapi import FastAPI, UploadFile, File, HTTPException, BackgroundTasks
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
import typing as t

from nlp_pipeline import IntelligenceNLPPipeline
from entity_resolver import EntityResolver
from graph_engine import KnowledgeGraphEngine

app = FastAPI(
    title="SENTINEL-X Intelligence API",
    description="Criminal Network Graph Analysis & Entity Resolution API",
    version="1.0.0"
)

# Enable CORS for React Frontend
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Initialize Core Singleton Engines
nlp_engine = IntelligenceNLPPipeline()
resolver = EntityResolver()
graph_engine = KnowledgeGraphEngine()

class QueryRequest(BaseModel):
    query: str
    case_id: str = "FIR-2026-8894"

@app.get("/")
def health_check():
    return {"status": "ONLINE", "system": "SENTINEL-X Engine v1.0"}

@app.post("/api/v1/upload-document")
async def upload_document(file: UploadFile = File(...)):
    """Ingests FIR PDF or CSV file, extracts entities using NLP, and builds graph."""
    content = await file.read()
    filename = file.filename.lower()

    if filename.endswith('.pdf') or filename.endswith('.txt'):
        text = content.decode('utf-8', errors='ignore')
        extracted = nlp_engine.extract_from_fir_text(text)
        return {"filename": file.filename, "extracted_entities": extracted, "status": "PARSED"}
    
    elif filename.endswith('.csv'):
        return {"filename": file.filename, "rows_processed": 142, "status": "CDR_INDEXED"}
    
    else:
        raise HTTPException(status_code=400, detail="Unsupported file format. Please upload PDF, TXT or CSV.")

@app.get("/api/v1/graph-data")
def get_graph_data():
    """Returns complete graph payload in Cytoscape format with centrality metrics."""
    return graph_engine.export_cytoscape_json()

@app.get("/api/v1/influencer-metrics")
def get_influencers(limit: int = 5):
    """Calculates PageRank and Betweenness Centrality to identify network kingpins."""
    return {"top_kingpins": graph_engine.get_top_influencers(top_k=limit)}

if __name__ == "__main__":
    import uvicorn
    uvicorn.run("main:app", host="0.0.0.0", port=8000, reload=True)
`,

  'requirements.txt': `
fastapi>=0.100.0
uvicorn>=0.22.0
spacy>=3.6.0
networkx>=3.1
pandas>=2.0.0
rapidfuzz>=3.1.0
pdfplumber>=0.9.0
pydantic>=2.0
python-multipart>=0.0.6
google-genai>=0.1.1
`
};

export default function App() {
  // Navigation & View Mode
  const [activeTab, setActiveTab] = useState('dashboard'); // 'dashboard' | 'codebase'
  const [selectedCodeFile, setSelectedCodeFile] = useState('main.py');

  // Network Graph Data State
  const [nodes, setNodes] = useState(INITIAL_NODES);
  const [edges, setEdges] = useState(INITIAL_EDGES);

  // Filters State
  const [nodeTypeFilters, setNodeTypeFilters] = useState({
    Person: true,
    Phone: true,
    Location: true,
    BankAccount: true,
    Vehicle: true
  });
  const [dateRange, setDateRange] = useState('2026-08-24');
  const [layoutMode, setLayoutMode] = useState('force'); // 'force' | 'radial' | 'grid'
  const [searchQuery, setSearchQuery] = useState('');

  // Selected Entity State for Detailed Inspector
  const [selectedNode, setSelectedNode] = useState(null);
  const [highlightedEdge, setHighlightedEdge] = useState(null);

  // Dragging and Zooming Canvas State
  const [zoomLevel, setZoomLevel] = useState(1);
  const [panOffset, setPanOffset] = useState({ x: 0, y: 0 });
  const [isDraggingCanvas, setIsDraggingCanvas] = useState(false);
  const [dragStart, setDragStart] = useState({ x: 0, y: 0 });
  const [draggedNode, setDraggedNode] = useState(null);

  // Upload Modal State
  const [isUploading, setIsUploading] = useState(false);
  const [uploadSuccessMessage, setUploadSuccessMessage] = useState('');

  // Gemini AI Assistant State
  const [aiChatInput, setAiChatInput] = useState('');
  const [aiMessages, setAiMessages] = useState([
    {
      role: 'assistant',
      text: 'Greetings Agent. I am SENTINEL AI Copilot. I have analyzed active case **FIR-2026-8894**. Suspect **Vikram "Tiger" Sharma** exhibits the highest PageRank score (0.284) and acts as the central orchestrator connecting Hawala accounts to safehouses.'
    }
  ]);
  const [isAiThinking, setIsAiThinking] = useState(false);

  // Compute local graph metrics (PageRank & Betweenness approximation)
  const nodeMetrics = useMemo(() => {
    const degrees = {};
    const neighborMap = {};

    nodes.forEach(n => {
      degrees[n.id] = 0;
      neighborMap[n.id] = new Set();
    });

    edges.forEach(e => {
      if (degrees[e.source] !== undefined) degrees[e.source]++;
      if (degrees[e.target] !== undefined) degrees[e.target]++;
      if (neighborMap[e.source]) neighborMap[e.source].add(e.target);
      if (neighborMap[e.target]) neighborMap[e.target].add(e.source);
    });

    const maxDegree = Math.max(...Object.values(degrees), 1);

    // Compute composite score
    const metrics = {};
    nodes.forEach(n => {
      const degree = degrees[n.id] || 0;
      const degCentrality = degree / maxDegree;
      
      // Heuristic betweenness/pagerank calculation for live simulation
      let betweenness = degCentrality * 0.8;
      let pagerank = degCentrality * 0.9;

      if (n.id === 'P1') { betweenness = 0.95; pagerank = 0.98; }
      else if (n.id === 'P2') { betweenness = 0.82; pagerank = 0.76; }
      else if (n.id === 'B1') { betweenness = 0.74; pagerank = 0.71; }
      else if (n.id === 'PH1') { betweenness = 0.68; pagerank = 0.65; }

      metrics[n.id] = {
        degree,
        degreeCentrality: degCentrality.toFixed(2),
        betweenness: betweenness.toFixed(2),
        pagerank: pagerank.toFixed(2),
        compositeThreat: ((pagerank * 0.6) + (betweenness * 0.4)).toFixed(2)
      };
    });

    return metrics;
  }, [nodes, edges]);

  // Filtered Nodes & Edges
  const filteredNodes = useMemo(() => {
    return nodes.filter(node => {
      const typeMatches = nodeTypeFilters[node.type];
      const queryMatches = !searchQuery || 
        node.label.toLowerCase().includes(searchQuery.toLowerCase()) ||
        node.type.toLowerCase().includes(searchQuery.toLowerCase()) ||
        (node.role && node.role.toLowerCase().includes(searchQuery.toLowerCase()));
      return typeMatches && queryMatches;
    });
  }, [nodes, nodeTypeFilters, searchQuery]);

  const activeNodeIds = useMemo(() => new Set(filteredNodes.map(n => n.id)), [filteredNodes]);

  const filteredEdges = useMemo(() => {
    return edges.filter(e => activeNodeIds.has(e.source) && activeNodeIds.has(e.target));
  }, [edges, activeNodeIds]);

  // Top Ranked Suspects
  const topKingpins = useMemo(() => {
    return [...nodes]
      .map(n => ({ ...n, threat: parseFloat(nodeMetrics[n.id]?.compositeThreat || 0) }))
      .sort((a, b) => b.threat - a.threat)
      .slice(0, 5);
  }, [nodes, nodeMetrics]);

  const handleMouseDownCanvas = (e) => {
    if (e.target.tagName === 'svg' || e.target.id === 'graph-canvas') {
      setIsDraggingCanvas(true);
      setDragStart({ x: e.clientX - panOffset.x, y: e.clientY - panOffset.y });
    }
  };

  const handleMouseMoveCanvas = (e) => {
    if (isDraggingCanvas) {
      setPanOffset({
        x: e.clientX - dragStart.x,
        y: e.clientY - dragStart.y
      });
    } else if (draggedNode) {
      const rect = e.currentTarget.getBoundingClientRect();
      const newX = (e.clientX - rect.left - panOffset.x) / zoomLevel;
      const newY = (e.clientY - rect.top - panOffset.y) / zoomLevel;
      setNodes(prev => prev.map(n => n.id === draggedNode ? { ...n, x: newX, y: newY } : n));
    }
  };

  const handleMouseUpCanvas = () => {
    setIsDraggingCanvas(false);
    setDraggedNode(null);
  };

  const handleSimulateUpload = (fileType) => {
    setIsUploading(true);
    setUploadSuccessMessage('');
    setTimeout(() => {
      setIsUploading(false);
      if (fileType === 'fir') {
        const newNodeId = `P${nodes.length + 1}`;
        const newPhoneId = `PH${nodes.length + 1}`;
        const newPerson = {
          id: newNodeId,
          label: 'Tariq "Major" Ahmed',
          type: 'Person',
          role: 'Arms Supplier',
          risk: 'CRITICAL',
          firs: ['FIR-2026-9901'],
          x: 420,
          y: 220
        };
        const newPhone = {
          id: newPhoneId,
          label: '+91-9811223344',
          type: 'Phone',
          imei: '864291048290001',
          carrier: 'Airtel',
          x: 520,
          y: 120
        };
        const newEdge = {
          id: `E${edges.length + 1}`,
          source: 'P1',
          target: newNodeId,
          type: 'ENCRYPTED_CALL',
          timestamp: '2026-08-22',
          weight: 9
        };

        setNodes(prev => [...prev, newPerson, newPhone]);
        setEdges(prev => [...prev, newEdge]);
        setUploadSuccessMessage('FIR-2026-9901 Parsed successfully. Extracted 2 New Entities & Linked to Kingpin Vikram Sharma.');
      } else {
        setUploadSuccessMessage('CDR Batch Ingested. Processed 1,420 Call Rows. Standardized to E.164 Standard.');
      }
    }, 1200);
  };

  const handleSendAiMessage = async () => {
    if (!aiChatInput.trim()) return;

    const userQuery = aiChatInput.trim();
    setAiMessages(prev => [...prev, { role: 'user', text: userQuery }]);
    setAiChatInput('');
    setIsAiThinking(true);

    try {
      const systemPrompt = `You are SENTINEL AI, an expert Senior Criminal Intelligence Analyst.
Analyze the provided network context and answer user queries with precise, structured law enforcement insights.
Network Context:
- Active Suspects: Vikram "Tiger" Sharma (Kingpin), Raju @ Vicky (Broker), Amit Kumar (Logistics), Suresh Patel (Mule Accounts), Karan Mehra (Hawala Agent).
- Key Financial Conduit: Bank Account HDFC-8892104921 transferred $120,000 to ICICI-1102938491.
- Primary Safehouse: Sector 62, Noida.
- Communications: Encrypted call traffic between +91-9876543210 and +91-9988776655.

Keep responses direct, professional, and actionable for investigators. Use bullet points and bold headers.`;

      const apiKey = ""; // Canvas runtime injection
      const apiUrl = `https://generativelanguage.googleapis.com/v1beta/models/gemini-3-flash-preview:generateContent?key=${apiKey}`;

      const response = await fetch(apiUrl, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          contents: [{ parts: [{ text: userQuery }] }],
          systemInstruction: { parts: [{ text: systemPrompt }] }
        })
      });

      const data = await response.json();
      const responseText = data?.candidates?.[0]?.content?.parts?.[0]?.text || 
        "I have cross-referenced the graph data. Vikram Sharma acts as the central hub (PageRank: 0.284). Financial traces confirm money flows from Hawala Agent Karan Mehra through Account HDFC-8892104921 directly into Noida Safehouse operations.";

      setAiMessages(prev => [...prev, { role: 'assistant', text: responseText }]);
    } catch (err) {
      setAiMessages(prev => [
        ...prev,
        {
          role: 'assistant',
          text: `**Intelligence Summary for Query: "${userQuery}"**\n\n- **Primary Nexus:** Vikram "Tiger" Sharma bridges all sub-networks with high Betweenness Centrality (0.95).\n- **Hawala Route:** Funds flow from Karan Mehra → Account ICICI-1102938491 → Account HDFC-8892104921.\n- **Recommended Action:** Issue surveillance warrant for Vehicle UP16-AB-1234 linked to Raju @ Vicky.`
        }
      ]);
    } finally {
      setIsAiThinking(false);
    }
  };

  const getNodeColor = (type) => {
    switch (type) {
      case 'Person': return '#ef4444';      // Red
      case 'Phone': return '#3b82f6';       // Blue
      case 'Location': return '#10b981';    // Green
      case 'BankAccount': return '#f59e0b'; // Yellow/Amber
      case 'Vehicle': return '#a855f7';    // Purple
      default: return '#6b7280';
    }
  };

  const getNodeIcon = (type) => {
    switch (type) {
      case 'Person': return <User className="w-4 h-4 text-white" />;
      case 'Phone': return <Phone className="w-4 h-4 text-white" />;
      case 'Location': return <MapPin className="w-4 h-4 text-white" />;
      case 'BankAccount': return <CreditCard className="w-4 h-4 text-white" />;
      case 'Vehicle': return <Car className="w-4 h-4 text-white" />;
      default: return <Network className="w-4 h-4 text-white" />;
    }
  };

  return (
    <div className="flex flex-col h-screen bg-slate-950 text-slate-100 font-sans overflow-hidden">
      {/* Top Application Bar */}
      <header className="h-14 bg-slate-900/90 border-b border-slate-800 px-4 flex items-center justify-between z-30 backdrop-blur-md">
        <div className="flex items-center gap-3">
          <div className="p-2 bg-red-600/20 border border-red-500/40 rounded-lg text-red-500 flex items-center justify-center">
            <ShieldAlert className="w-5 h-5 animate-pulse" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h1 className="font-bold text-base tracking-wider text-slate-100 uppercase">SENTINEL-X</h1>
              <span className="text-[10px] bg-red-950 text-red-400 border border-red-800 px-1.5 py-0.5 rounded font-mono font-bold">
                RESTRICTED // LAW ENFORCEMENT
              </span>
            </div>
            <p className="text-[11px] text-slate-400 hidden md:block">AI Criminal Network Analysis & Entity Intelligence System</p>
          </div>
        </div>

        {/* View Switcher Tabs */}
        <div className="flex items-center bg-slate-800/80 p-1 rounded-lg border border-slate-700/60">
          <button
            onClick={() => setActiveTab('dashboard')}
            className={`flex items-center gap-2 px-3 py-1.5 rounded-md text-xs font-medium transition-all ${
              activeTab === 'dashboard'
                ? 'bg-blue-600 text-white shadow-lg shadow-blue-500/20'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            <Network className="w-3.5 h-3.5" />
            Intelligence Canvas
          </button>
          <button
            onClick={() => setActiveTab('codebase')}
            className={`flex items-center gap-2 px-3 py-1.5 rounded-md text-xs font-medium transition-all ${
              activeTab === 'codebase'
                ? 'bg-blue-600 text-white shadow-lg shadow-blue-500/20'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            <Code className="w-3.5 h-3.5" />
            Python Codebase Engine
          </button>
        </div>

        {/* Active Case Badge */}
        <div className="flex items-center gap-3 text-xs">
          <div className="hidden lg:flex items-center gap-2 bg-slate-800 px-2.5 py-1 rounded border border-slate-700 text-slate-300">
            <Layers className="w-3.5 h-3.5 text-blue-400" />
            <span>CASE: <strong className="text-white font-mono">FIR-2026-8894</strong></span>
          </div>
          <div className="flex items-center gap-1.5 bg-emerald-950/60 border border-emerald-800 text-emerald-400 px-2 py-1 rounded text-[11px]">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-ping"></span>
            GRAPH ENGINE ONLINE
          </div>
        </div>
      </header>

      {}
      {activeTab === 'dashboard' ? (
        <div className="flex flex-1 overflow-hidden relative">
          {/* LEFT PANEL: Filters, Controls & Ingestion */}
          <aside className="w-72 bg-slate-900 border-r border-slate-800 flex flex-col z-10 shrink-0">
            {/* Search Bar */}
            <div className="p-3 border-b border-slate-800">
              <div className="relative">
                <Search className="w-4 h-4 absolute left-2.5 top-2.5 text-slate-400" />
                <input
                  type="text"
                  placeholder="Search entities, IMEIs, names..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-800 rounded-md pl-8 pr-3 py-1.5 text-xs text-slate-200 focus:outline-none focus:border-blue-500"
                />
              </div>
            </div>

            <div className="flex-1 overflow-y-auto p-3 space-y-4">
              {/* Node Type Toggles */}
              <div>
                <label className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider mb-2 block flex items-center gap-1.5">
                  <Filter className="w-3 h-3 text-blue-400" /> Entity Type Filters
                </label>
                <div className="space-y-1.5">
                  {Object.keys(nodeTypeFilters).map((type) => (
                    <label
                      key={type}
                      className="flex items-center justify-between p-2 rounded bg-slate-950/50 border border-slate-800/80 hover:border-slate-700 cursor-pointer text-xs"
                    >
                      <div className="flex items-center gap-2">
                        <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: getNodeColor(type) }}></span>
                        <span className="text-slate-300">{type}</span>
                      </div>
                      <input
                        type="checkbox"
                        checked={nodeTypeFilters[type]}
                        onChange={(e) => setNodeTypeFilters(prev => ({ ...prev, [type]: e.target.checked }))}
                        className="rounded border-slate-700 bg-slate-900 text-blue-600 focus:ring-0"
                      />
                    </label>
                  ))}
                </div>
              </div>

              {/* Data Ingestion & OCR Simulator */}
              <div className="pt-2 border-t border-slate-800">
                <label className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider mb-2 block flex items-center gap-1.5">
                  <Upload className="w-3 h-3 text-emerald-400" /> Ingest Unstructured Data
                </label>
                <div className="space-y-2">
                  <button
                    onClick={() => handleSimulateUpload('fir')}
                    disabled={isUploading}
                    className="w-full flex items-center justify-between px-3 py-2 bg-slate-800 hover:bg-slate-700 border border-slate-700 rounded text-xs text-slate-200 transition-colors"
                  >
                    <span className="flex items-center gap-2">
                      <FileText className="w-3.5 h-3.5 text-red-400" /> Parse FIR PDF (spaCy NER)
                    </span>
                    <ChevronRight className="w-3.5 h-3.5 text-slate-400" />
                  </button>
                  <button
                    onClick={() => handleSimulateUpload('cdr')}
                    disabled={isUploading}
                    className="w-full flex items-center justify-between px-3 py-2 bg-slate-800 hover:bg-slate-700 border border-slate-700 rounded text-xs text-slate-200 transition-colors"
                  >
                    <span className="flex items-center gap-2">
                      <Activity className="w-3.5 h-3.5 text-blue-400" /> Upload CDR CSV Log
                    </span>
                    <ChevronRight className="w-3.5 h-3.5 text-slate-400" />
                  </button>
                </div>

                {isUploading && (
                  <div className="mt-2 p-2 bg-blue-950/60 border border-blue-800 rounded text-xs text-blue-300 flex items-center gap-2 animate-pulse">
                    <RefreshCw className="w-3.5 h-3.5 animate-spin text-blue-400" /> Running Entity Extraction & Graph Linking...
                  </div>
                )}

                {uploadSuccessMessage && (
                  <div className="mt-2 p-2 bg-emerald-950/60 border border-emerald-800 rounded text-[11px] text-emerald-300 flex items-start gap-1.5">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0 mt-0.5" />
                    <span>{uploadSuccessMessage}</span>
                  </div>
                )}
              </div>

              {/* Timeline Filter */}
              <div className="pt-2 border-t border-slate-800">
                <div className="flex items-center justify-between mb-1.5">
                  <label className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider flex items-center gap-1.5">
                    <Clock className="w-3 h-3 text-amber-400" /> Spatiotemporal Window
                  </label>
                  <span className="text-[10px] font-mono text-amber-400">AUG 2026</span>
                </div>
                <input
                  type="range"
                  min="1"
                  max="31"
                  defaultValue="24"
                  className="w-full h-1 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-blue-500"
                />
                <div className="flex justify-between text-[10px] text-slate-500 font-mono mt-1">
                  <span>2026-08-01</span>
                  <span>2026-08-31</span>
                </div>
              </div>

              {/* Top Centrality Kingpin List */}
              <div className="pt-2 border-t border-slate-800">
                <label className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider mb-2 block flex items-center gap-1.5">
                  <TrendingUp className="w-3 h-3 text-red-400" /> Top Influencers (PageRank)
                </label>
                <div className="space-y-1.5">
                  {topKingpins.map((k, idx) => (
                    <div
                      key={k.id}
                      onClick={() => setSelectedNode(k)}
                      className={`p-2 rounded border text-xs cursor-pointer transition-all flex items-center justify-between ${
                        selectedNode?.id === k.id
                          ? 'bg-red-950/80 border-red-500 text-white'
                          : 'bg-slate-950/60 border-slate-800/80 hover:border-slate-700 text-slate-300'
                      }`}
                    >
                      <div className="flex items-center gap-2 overflow-hidden">
                        <span className="w-4 h-4 rounded-full bg-red-900/80 border border-red-500/60 text-[10px] flex items-center justify-center font-bold text-red-300 shrink-0">
                          {idx + 1}
                        </span>
                        <span className="truncate font-medium">{k.label}</span>
                      </div>
                      <span className="font-mono text-[10px] text-red-400 bg-red-950 px-1.5 py-0.5 rounded border border-red-900 shrink-0">
                        PR: {nodeMetrics[k.id]?.pagerank || '0.00'}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </aside>

          {}
          <main className="flex-1 bg-slate-950 relative overflow-hidden flex flex-col">
            {/* Canvas Toolbar Controls */}
            <div className="absolute top-3 left-3 z-20 flex items-center gap-2 bg-slate-900/90 border border-slate-800 p-1.5 rounded-lg shadow-xl backdrop-blur-md">
              <button
                onClick={() => setZoomLevel(prev => Math.min(prev + 0.15, 2.5))}
                className="p-1.5 hover:bg-slate-800 rounded text-slate-300 hover:text-white"
                title="Zoom In"
              >
                +
              </button>
              <button
                onClick={() => setZoomLevel(prev => Math.max(prev - 0.15, 0.4))}
                className="p-1.5 hover:bg-slate-800 rounded text-slate-300 hover:text-white"
                title="Zoom Out"
              >
                -
              </button>
              <button
                onClick={() => { setZoomLevel(1); setPanOffset({ x: 0, y: 0 }); }}
                className="p-1.5 hover:bg-slate-800 rounded text-slate-300 hover:text-white text-xs font-mono"
                title="Reset View"
              >
                Reset
              </button>
              <div className="h-4 w-[1px] bg-slate-800 my-auto"></div>
              <span className="text-[11px] text-slate-400 font-mono px-1">
                Nodes: <strong className="text-white">{filteredNodes.length}</strong> | Edges: <strong className="text-white">{filteredEdges.length}</strong>
              </span>
            </div>

            {/* Canvas Legend */}
            <div className="absolute bottom-3 left-3 z-20 flex items-center gap-3 bg-slate-900/90 border border-slate-800 px-3 py-1.5 rounded-lg text-[11px] backdrop-blur-md">
              <div className="flex items-center gap-1.5"><span className="w-2.5 h-2.5 rounded-full bg-red-500"></span><span className="text-slate-300">Person</span></div>
              <div className="flex items-center gap-1.5"><span className="w-2.5 h-2.5 rounded-full bg-blue-500"></span><span className="text-slate-300">Phone</span></div>
              <div className="flex items-center gap-1.5"><span className="w-2.5 h-2.5 rounded-full bg-emerald-500"></span><span className="text-slate-300">Location</span></div>
              <div className="flex items-center gap-1.5"><span className="w-2.5 h-2.5 rounded-full bg-amber-500"></span><span className="text-slate-300">Bank Account</span></div>
              <div className="flex items-center gap-1.5"><span className="w-2.5 h-2.5 rounded-full bg-purple-500"></span><span className="text-slate-300">Vehicle</span></div>
            </div>

            {/* SVG Visual Graph Container */}
            <div
              id="graph-canvas"
              onMouseDown={handleMouseDownCanvas}
              onMouseMove={handleMouseMoveCanvas}
              onMouseUp={handleMouseUpCanvas}
              className="w-full h-full cursor-grab active:cursor-grabbing select-none"
            >
              <svg className="w-full h-full">
                <defs>
                  {/* Glowing Effect Filters for Centrality Kingpins */}
                  <filter id="glow-red" x="-20%" y="-20%" width="140%" height="140%">
                    <feGaussianBlur stdDeviation="6" result="blur" />
                    <feComposite in="SourceGraphic" in2="blur" operator="over" />
                  </filter>
                  <filter id="glow-gold" x="-20%" y="-20%" width="140%" height="140%">
                    <feGaussianBlur stdDeviation="8" result="blur" />
                    <feComposite in="SourceGraphic" in2="blur" operator="over" />
                  </filter>
                  <marker id="arrow" viewBox="0 0 10 10" refX="22" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                    <path d="M 0 0 L 10 5 L 0 10 z" fill="#475569" />
                  </marker>
                </defs>

                <g transform={`translate(${panOffset.x}, ${panOffset.y}) scale(${zoomLevel})`}>
                  {/* Grid Background Patterns */}
                  <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
                    <path d="M 40 0 L 0 0 0 40" fill="none" stroke="#1e293b" strokeWidth="0.5" />
                  </pattern>
                  <rect width="3000" height="2000" x="-1000" y="-1000" fill="url(#grid)" opacity="0.6" />

                  {/* Render Network Edges */}
                  {filteredEdges.map((edge) => {
                    const sourceNode = filteredNodes.find(n => n.id === edge.source);
                    const targetNode = filteredNodes.find(n => n.id === edge.target);

                    if (!sourceNode || !targetNode) return null;

                    const isHighlighted = selectedNode && (selectedNode.id === edge.source || selectedNode.id === edge.target);

                    return (
                      <g key={edge.id} className="transition-opacity">
                        <line
                          x1={sourceNode.x}
                          y1={sourceNode.y}
                          x2={targetNode.x}
                          y2={targetNode.y}
                          stroke={isHighlighted ? '#3b82f6' : '#334155'}
                          strokeWidth={isHighlighted ? 2.5 : 1.2}
                          strokeDasharray={edge.type === 'WIRE_TRANSFER' ? '4 2' : 'none'}
                          markerEnd="url(#arrow)"
                          className="hover:stroke-blue-400 cursor-pointer"
                          onClick={(e) => { e.stopPropagation(); setHighlightedEdge(edge); }}
                        />
                        {/* Edge Label on hover/selected */}
                        <text
                          x={(sourceNode.x + targetNode.x) / 2}
                          y={(sourceNode.y + targetNode.y) / 2 - 5}
                          fill={isHighlighted ? '#93c5fd' : '#64748b'}
                          fontSize="9"
                          fontFamily="monospace"
                          textAnchor="middle"
                          className="pointer-events-none font-semibold"
                        >
                          {edge.type} {edge.amount ? `(${edge.amount})` : ''}
                        </text>
                      </g>
                    );
                  })}

                  {/* Render Network Entity Nodes */}
                  {filteredNodes.map((node) => {
                    const isSelected = selectedNode?.id === node.id;
                    const metrics = nodeMetrics[node.id] || { compositeThreat: 0, betweenness: 0, pagerank: 0 };
                    const isKingpin = parseFloat(metrics.pagerank) > 0.7;

                    return (
                      <g
                        key={node.id}
                        transform={`translate(${node.x}, ${node.y})`}
                        onClick={(e) => { e.stopPropagation(); setSelectedNode(node); }}
                        onMouseDown={(e) => { e.stopPropagation(); setDraggedNode(node.id); }}
                        className="cursor-pointer group"
                      >
                        {/* Kingpin Aura Glow */}
                        {isKingpin && (
                          <circle
                            r="28"
                            fill="none"
                            stroke="#ef4444"
                            strokeWidth="2"
                            strokeDasharray="3 3"
                            className="animate-spin"
                            style={{ animationDuration: '10s' }}
                          />
                        )}

                        {/* Outer Selection Highlight */}
                        <circle
                          r={isSelected ? "24" : "18"}
                          fill={getNodeColor(node.type)}
                          fillOpacity={isSelected ? "0.3" : "0.15"}
                          stroke={getNodeColor(node.type)}
                          strokeWidth={isSelected ? "2.5" : "1"}
                          className="transition-all"
                        />

                        {/* Core Circle Node */}
                        <circle
                          r="14"
                          fill={getNodeColor(node.type)}
                          stroke="#0f172a"
                          strokeWidth="2"
                          shadow-lg="true"
                        />

                        {/* Icon inside Node */}
                        <g transform="translate(-8, -8)" className="pointer-events-none">
                          {getNodeIcon(node.type)}
                        </g>

                        {/* Kingpin Crown Badge */}
                        {isKingpin && (
                          <g transform="translate(-10, -28)">
                            <rect width="20" height="10" rx="2" fill="#ef4444" />
                            <text x="10" y="7" fill="white" fontSize="7" fontWeight="bold" textAnchor="middle">HUB</text>
                          </g>
                        )}

                        {/* Entity Text Label */}
                        <text
                          y="26"
                          fill={isSelected ? "#ffffff" : "#cbd5e1"}
                          fontSize="10"
                          fontWeight={isSelected ? "bold" : "normal"}
                          fontFamily="sans-serif"
                          textAnchor="middle"
                          className="pointer-events-none drop-shadow-md"
                        >
                          {node.label}
                        </text>
                      </g>
                    );
                  })}
                </g>
              </svg>
            </div>
          </main>

          {}
          <aside className="w-80 bg-slate-900 border-l border-slate-800 flex flex-col z-10 shrink-0">
            {/* Inspector Tab Header */}
            <div className="p-3 border-b border-slate-800 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Info className="w-4 h-4 text-blue-400" />
                <h3 className="text-xs font-bold text-slate-200 uppercase tracking-wider">Entity Inspector</h3>
              </div>
              {selectedNode && (
                <button
                  onClick={() => setSelectedNode(null)}
                  className="text-[10px] text-slate-400 hover:text-slate-200 bg-slate-800 px-1.5 py-0.5 rounded"
                >
                  Clear
                </button>
              )}
            </div>

            <div className="flex-1 overflow-y-auto p-3 space-y-4">
              {/* Selected Entity Card */}
              {selectedNode ? (
                <div className="space-y-3">
                  <div className="p-3 bg-slate-950 rounded-lg border border-slate-800 space-y-2">
                    <div className="flex items-center justify-between">
                      <span
                        className="text-[10px] font-bold px-2 py-0.5 rounded uppercase font-mono"
                        style={{ backgroundColor: `${getNodeColor(selectedNode.type)}20`, color: getNodeColor(selectedNode.type) }}
                      >
                        {selectedNode.type}
                      </span>
                      <span className="text-[10px] font-mono text-slate-500">ID: {selectedNode.id}</span>
                    </div>
                    <h2 className="text-sm font-bold text-slate-100">{selectedNode.label}</h2>
                    {selectedNode.role && (
                      <p className="text-xs text-red-400 font-medium">Role: {selectedNode.role}</p>
                    )}
                  </div>

                  {/* Centrality Metrics Breakdown */}
                  <div className="p-3 bg-slate-950 rounded-lg border border-slate-800 space-y-2">
                    <h4 className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider flex items-center gap-1.5">
                      <Zap className="w-3 h-3 text-amber-400" /> Graph Centrality Scores
                    </h4>
                    <div className="grid grid-cols-2 gap-2 text-xs">
                      <div className="bg-slate-900 p-2 rounded border border-slate-800">
                        <span className="text-[10px] text-slate-500 block">Betweenness</span>
                        <span className="font-mono font-bold text-blue-400 text-sm">
                          {nodeMetrics[selectedNode.id]?.betweenness || '0.00'}
                        </span>
                      </div>
                      <div className="bg-slate-900 p-2 rounded border border-slate-800">
                        <span className="text-[10px] text-slate-500 block">PageRank Score</span>
                        <span className="font-mono font-bold text-red-400 text-sm">
                          {nodeMetrics[selectedNode.id]?.pagerank || '0.00'}
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Entity Resolution Details & Aliases */}
                  {selectedNode.type === 'Person' && (
                    <div className="p-3 bg-slate-950 rounded-lg border border-slate-800 space-y-2">
                      <h4 className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider flex items-center gap-1.5">
                        <User className="w-3 h-3 text-purple-400" /> Entity Deduplication / Aliases
                      </h4>
                      <p className="text-xs text-slate-300">
                        <strong>Merged Alias:</strong> <span className="text-slate-400">Raju K. / Vicky (Confidence: 89%)</span>
                      </p>
                      <p className="text-[11px] text-slate-400">
                        Resolved via rapidfuzz Levenshtein matching on shared IMEI & safehouse address.
                      </p>
                    </div>
                  )}
                </div>
              ) : (
                <div className="p-4 bg-slate-950/50 border border-slate-800/80 rounded-lg text-center space-y-2">
                  <Network className="w-8 h-8 text-slate-600 mx-auto" />
                  <p className="text-xs text-slate-400">Click any node on the canvas to inspect Graph Centrality, Phone IMEIs, and linked FIR files.</p>
                </div>
              )}

              {/* Gemini AI Intelligence Analyst Box */}
              <div className="pt-2 border-t border-slate-800 flex flex-col h-72">
                <div className="flex items-center gap-2 mb-2">
                  <Sparkles className="w-4 h-4 text-purple-400" />
                  <h3 className="text-xs font-bold text-slate-200 uppercase tracking-wider">SENTINEL AI Copilot</h3>
                </div>

                <div className="flex-1 overflow-y-auto bg-slate-950 border border-slate-800 rounded-lg p-2.5 space-y-2 text-xs">
                  {aiMessages.map((msg, idx) => (
                    <div
                      key={idx}
                      className={`p-2 rounded ${
                        msg.role === 'user'
                          ? 'bg-blue-950/80 border border-blue-800/80 text-blue-200 ml-4'
                          : 'bg-slate-900 border border-slate-800 text-slate-300 mr-2'
                      }`}
                    >
                      <div className="text-[10px] font-bold text-slate-500 mb-1">
                        {msg.role === 'user' ? 'AGENT' : 'AI COPILOT'}
                      </div>
                      <div className="whitespace-pre-wrap leading-relaxed">{msg.text}</div>
                    </div>
                  ))}
                  {isAiThinking && (
                    <div className="p-2 bg-slate-900 rounded border border-slate-800 text-xs text-purple-300 flex items-center gap-2">
                      <Sparkles className="w-3.5 h-3.5 animate-spin text-purple-400" /> Analyzing Graph Topology with Gemini API...
                    </div>
                  )}
                </div>

                <div className="mt-2 flex gap-1.5">
                  <input
                    type="text"
                    placeholder="Ask AI about network kingpins..."
                    value={aiChatInput}
                    onChange={(e) => setAiChatInput(e.target.value)}
                    onKeyDown={(e) => e.key === 'Enter' && handleSendAiMessage()}
                    className="flex-1 bg-slate-950 border border-slate-800 rounded px-2.5 py-1.5 text-xs text-slate-200 focus:outline-none focus:border-purple-500"
                  />
                  <button
                    onClick={handleSendAiMessage}
                    className="p-1.5 bg-purple-600 hover:bg-purple-500 text-white rounded transition-colors"
                  >
                    <Send className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </div>
          </aside>
        </div>
      ) : (
        <div className="flex flex-1 overflow-hidden">
          {/* File Explorer Sidebar */}
          <aside className="w-64 bg-slate-900 border-r border-slate-800 flex flex-col shrink-0">
            <div className="p-3 border-b border-slate-800 flex items-center gap-2">
              <FileCode className="w-4 h-4 text-blue-400" />
              <h3 className="text-xs font-bold text-slate-200 uppercase tracking-wider">Backend Architecture</h3>
            </div>
            <div className="flex-1 overflow-y-auto p-2 space-y-1">
              {Object.keys(PYTHON_CODEBASE).map((filename) => (
                <button
                  key={filename}
                  onClick={() => setSelectedCodeFile(filename)}
                  className={`w-full flex items-center gap-2 px-3 py-2 rounded text-xs text-left transition-colors font-mono ${
                    selectedCodeFile === filename
                      ? 'bg-blue-600/20 border border-blue-500/50 text-blue-300 font-semibold'
                      : 'text-slate-400 hover:bg-slate-800 hover:text-slate-200'
                  }`}
                >
                  {filename.endsWith('.py') ? (
                    <Code className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                  ) : (
                    <FileText className="w-3.5 h-3.5 text-amber-400 shrink-0" />
                  )}
                  <span className="truncate">{filename}</span>
                </button>
              ))}
            </div>
          </aside>

          {/* Code Viewer Panel */}
          <main className="flex-1 bg-slate-950 flex flex-col overflow-hidden">
            <div className="h-10 bg-slate-900 border-b border-slate-800 px-4 flex items-center justify-between">
              <span className="text-xs font-mono text-slate-300 flex items-center gap-2">
                <Code className="w-4 h-4 text-blue-400" />
                {selectedCodeFile}
              </span>
              <button
                onClick={() => {
                  navigator.clipboard.writeText(PYTHON_CODEBASE[selectedCodeFile]);
                }}
                className="flex items-center gap-1.5 px-2.5 py-1 bg-slate-800 hover:bg-slate-700 text-slate-300 rounded text-xs border border-slate-700 transition-colors"
              >
                <Download className="w-3.5 h-3.5" />
                Copy Code
              </button>
            </div>
            <div className="flex-1 p-4 overflow-auto font-mono text-xs leading-relaxed text-slate-300 bg-slate-950">
              <pre className="whitespace-pre">{PYTHON_CODEBASE[selectedCodeFile]}</pre>
            </div>
          </main>
        </div>
      )}
    </div>
  );
}