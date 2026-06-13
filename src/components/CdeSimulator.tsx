import { useState } from 'react';
import { 
  Folder, FileCode, CheckCircle2, AlertCircle, ArrowRight, 
  Upload, Search, File, Database, Shield, Layers, RefreshCw, 
  Check, Play, Trash2, HardDrive, Filter, Eye, ChevronRight,
  Maximize2, RotateCw, Activity, CheckSquare
} from 'lucide-react';

interface CdeFile {
  id: string;
  name: string;
  discipline: 'Arquitectura' | 'Estructuras' | 'MEP' | 'Coordinación';
  size: string;
  author: string;
  version: string;
  status: 'WIP' | 'SHARED' | 'PUBLISHED' | 'ARCHIVED';
  compliance: {
    iso19650Rule: boolean;
    clashFree: boolean;
    modelValid: boolean;
  };
  lastModified: string;
}

const INITIAL_FILES: CdeFile[] = [
  {
    id: "f1",
    name: "AR_C-AR_P01_N01_MOD_0001.rvt",
    discipline: "Arquitectura",
    size: "142.5 MB",
    author: "C. Martínez",
    version: "V3.2",
    status: "SHARED",
    compliance: { iso19650Rule: true, clashFree: true, modelValid: true },
    lastModified: "Hace 2 horas"
  },
  {
    id: "f2",
    name: "ES_C-AR_P01_N01_MOD_0001.rvt",
    discipline: "Estructuras",
    size: "185.2 MB",
    author: "Ing. R. Gómez",
    version: "V2.1",
    status: "SHARED",
    compliance: { iso19650Rule: true, clashFree: true, modelValid: true },
    lastModified: "Hace 1 día"
  },
  {
    id: "f3",
    name: "MP_C-AR_P01_ZZ_MOD_0001.rvt",
    discipline: "MEP",
    size: "94.8 MB",
    author: "Ing. L. Castro",
    version: "V1.0",
    status: "WIP",
    compliance: { iso19650Rule: true, clashFree: false, modelValid: true },
    lastModified: "Hace 10 mins"
  },
  {
    id: "f4",
    name: "Modelo_Coordinacion_General_Final_2026.rvt",
    discipline: "Coordinación",
    size: "412.0 MB",
    author: "C. Martínez",
    version: "V1.0",
    status: "WIP",
    compliance: { iso19650Rule: false, clashFree: false, modelValid: true },
    lastModified: "Hace 4 horas"
  },
  {
    id: "f5",
    name: "AR_C-AR_P01_LIT_0001_APROBADO.rvt",
    discipline: "Arquitectura",
    size: "138.1 MB",
    author: "C. Martínez",
    version: "V1.0",
    status: "PUBLISHED",
    compliance: { iso19650Rule: true, clashFree: true, modelValid: true },
    lastModified: "08/06/2026"
  }
];

export default function CdeSimulator() {
  const [files, setFiles] = useState<CdeFile[]>(INITIAL_FILES);
  const [activeSection, setActiveSection] = useState<'WIP' | 'SHARED' | 'PUBLISHED' | 'ARCHIVED'>('WIP');
  const [searchTerm, setSearchTerm] = useState<string>('');
  const [uploadName, setUploadName] = useState<string>('AR_C-AR_P01_N02_MOD_0001.rvt');
  const [uploadDiscipline, setUploadDiscipline] = useState<'Arquitectura' | 'Estructuras' | 'MEP' | 'Coordinación'>('Arquitectura');
  const [validationState, setValidationState] = useState<'idle' | 'running' | 'success' | 'failed'>('idle');
  const [validationMessage, setValidationMessage] = useState<string>('');
  const [systemLogs, setSystemLogs] = useState<string[]>([
    "CDE iniciado bajo estándar ISO Iberoamérica",
    "Validación sintáctica para proyectos multifamiliares activa"
  ]);
  const [filterDiscipline, setFilterDiscipline] = useState<string>('all');
  
  // Right side presentation tab: "files" or "viewer3d"
  const [rightTab, setRightTab] = useState<'files' | 'viewer3d'>('viewer3d');

  // Interactive 3D Mock model settings
  const [orbitAngle, setOrbitAngle] = useState<number>(35); // Degrees rotation
  const [activeFloor, setActiveFloor] = useState<number>(0); // 0 = Todos, 1 = Piso 1, 2 = Piso 2, 3 = Cubierta
  const [showArq, setShowArq] = useState<boolean>(true);
  const [showStr, setShowStr] = useState<boolean>(true);
  const [showMep, setShowMep] = useState<boolean>(true);
  const [clashCheckMode, setClashCheckMode] = useState<boolean>(false);
  const [activeSelectedElement, setActiveSelectedElement] = useState<{
    id: string;
    type: string;
    discipline: string;
    level: string;
    material: string;
  } | null>({
    id: "WALL_AR_0921",
    type: "Muro Cortina Cortafuego 150mm",
    discipline: "Arquitectura",
    level: "Nivel 01",
    material: "Perfilería Aluminio + Cristal Templado doble"
  });

  // ISO 19650 naming convention tester
  const testIsoCompliance = (fileName: string) => {
    const regex = /^[A-Z]{2}_[C-Z0-9]+-[A-Z0-9]+_P[0-9]{2}_[A-Z0-9]+_MOD_[0-9]{4}\.(rvt|ifc|dwg|nwc)$/i;
    return regex.test(fileName);
  };

  const logAction = (msg: string) => {
    const time = new Date().toLocaleTimeString('es-CO', { hour12: false });
    setSystemLogs(prev => [`[${time}] ${msg}`, ...prev.slice(0, 15)]);
  };

  const handleValidateAnUpload = () => {
    if (!uploadName.trim()) return;
    setValidationState('running');
    setValidationMessage('Analizando patrones de nombres y estructura de parámetros regulados...');
    logAction(`Iniciando análisis sintáctico del archivo: ${uploadName}`);

    setTimeout(() => {
      const isCompliant = testIsoCompliance(uploadName);
      if (isCompliant) {
        setValidationState('success');
        setValidationMessage('¡Estructura de metadatos 100% compatible con estándar ISO 19650!');
        logAction(`VALIDACIÓN EXITOSA: Metadatos correctos para ${uploadName}`);
      } else {
        setValidationState('failed');
        setValidationMessage('Error de nomenclatura en archivo. El nombre no cumple el diccionario de datos del BEP.');
        logAction(`RECHAZADO: El archivo "${uploadName}" incumple el plan de ejecución BIM.`);
      }
    }, 1100);
  };

  const handleInsertFile = () => {
    if (validationState !== 'success') return;
    
    const newFile: CdeFile = {
      id: "upl-" + Date.now(),
      name: uploadName,
      discipline: uploadDiscipline,
      size: `${(Math.random() * (220 - 50) + 50).toFixed(1)} MB`,
      author: "C. Martínez (Autor)",
      version: "V1.0",
      status: activeSection,
      compliance: {
        iso19650Rule: true,
        clashFree: Math.random() > 0.4,
        modelValid: true
      },
      lastModified: "Ahora mismo"
    };

    setFiles(prev => [newFile, ...prev]);
    setValidationState('idle');
    setUploadName('AR_C-AR_P01_N03_MOD_0001.rvt');
    logAction(`Archivo integrado al contenedor federado [${activeSection}]: ${newFile.name}`);
    setRightTab('files'); // Switch to view it
  };

  const handlePromoteFile = (id: string) => {
    setFiles(prev => prev.map(f => {
      if (f.id === id) {
        let nextStatus: 'WIP' | 'SHARED' | 'PUBLISHED' | 'ARCHIVED' = f.status;
        if (f.status === 'WIP') nextStatus = 'SHARED';
        else if (f.status === 'SHARED') nextStatus = 'PUBLISHED';
        else if (f.status === 'PUBLISHED') nextStatus = 'ARCHIVED';
        
        logAction(`PROMOCIÓN: Archivo ${f.name} promovido de ${f.status} a ${nextStatus}`);
        return { ...f, status: nextStatus, lastModified: "Hace unos segundos" };
      }
      return f;
    }));
  };

  const handleDeleteFile = (id: string) => {
    const target = files.find(f => f.id === id);
    if (target) {
      setFiles(prev => prev.filter(f => f.id !== id));
      logAction(`ELIMINADO: Removido contenedor ${target.name} del CDE.`);
    }
  };

  const applyPresetName = (preset: string) => {
    setUploadName(preset);
    setValidationState('idle');
  };

  const filteredFiles = files.filter(f => {
    const matchesTab = f.status === activeSection;
    const matchesSearch = f.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          f.discipline.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesDiscipline = filterDiscipline === 'all' || f.discipline === filterDiscipline;
    return matchesTab && matchesSearch && matchesDiscipline;
  });

  // Isometric projection points calculator based on orbitAngle
  // Tilted downwards at a fixed angle (alt: 25 deg matches nicely)
  const getProj = (x: number, y: number, z: number) => {
    const rad = (orbitAngle * Math.PI) / 180;
    const altRad = (25 * Math.PI) / 180;
    
    // Rotate around Y axis
    const rx = x * Math.cos(rad) - z * Math.sin(rad);
    const rz = x * Math.sin(rad) + z * Math.cos(rad);
    
    // Flatten with tilt elevation
    const projX = rx;
    const projY = y * Math.cos(altRad) - rz * Math.sin(altRad);
    
    // Shift center to fits in SVG (300, 210)
    return { x: projX + 220, y: projY + 160 };
  };

  // Wireframe mockup objects data
  const wireframeElements = [
    // --- FOUNDATIONS & SYSTEM SLABS ---
    { id: "SLAB_01", type: "Placa Aligerada con Caserones", discipline: "Estructuras", level: "Piso 1", material: "Concreto 4000 PSI", activeFloors: [0, 1], points: [ {x:-100,y:40,z:-100}, {x:100,y:40,z:-100}, {x:100,y:40,z:100}, {x:-100,y:40,z:100} ], isSlab: true },
    { id: "SLAB_02", type: "Placa Entrepiso Bloquetes", discipline: "Estructuras", level: "Piso 2", material: "Concreto 3000 PSI", activeFloors: [0, 2], points: [ {x:-100,y:-10,z:-100}, {x:100,y:-10,z:-100}, {x:100,y:-10,z:100}, {x:-100,y:-10,z:100} ], isSlab: true },
    { id: "SLAB_03", type: "Losa de Cubierta Impermeabilizada", discipline: "Estructuras", level: "Cubierta", material: "Concreto Liviano", activeFloors: [0, 3], points: [ {x:-100,y:-60,z:-100}, {x:100,y:-60,z:-100}, {x:100,y:-60,z:100}, {x:-100,y:-60,z:100} ], isSlab: true },
    
    // --- COLUMNS (Estructuras) ---
    { id: "COL_A1", type: "Columna de Concreto Rectangular 40x40", discipline: "Estructuras", level: "Piso 1", material: "Concreto 4000 PSI", activeFloors: [0, 1], points: [ {x:-80,y:40,z:-80}, {x:-80,y:-10,z:-80} ] },
    { id: "COL_A2", type: "Columna de Concreto Rectangular 40x40", discipline: "Estructuras", level: "Piso 1", material: "Concreto 4000 PSI", activeFloors: [0, 1], points: [ {x:80,y:40,z:-80}, {x:80,y:-10,z:-80} ] },
    { id: "COL_A3", type: "Columna de Concreto Rectangular 40x40", discipline: "Estructuras", level: "Piso 1", material: "Concreto 4000 PSI", activeFloors: [0, 1], points: [ {x:80,y:40,z:80}, {x:80,y:-10,z:80} ] },
    { id: "COL_A4", type: "Columna de Concreto Rectangular 40x40", discipline: "Estructuras", level: "Piso 1", material: "Concreto 4000 PSI", activeFloors: [0, 1], points: [ {x:-80,y:40,z:80}, {x:-80,y:-10,z:80} ] },
    
    { id: "COL_B1", type: "Caja Columna Reducción", discipline: "Estructuras", level: "Piso 2", material: "Concreto 3000 PSI", activeFloors: [0, 2], points: [ {x:-80,y:-10,z:-80}, {x:-80,y:-60,z:-80} ] },
    { id: "COL_B2", type: "Caja Columna Reducción", discipline: "Estructuras", level: "Piso 2", material: "Concreto 3000 PSI", activeFloors: [0, 2], points: [ {x:80,y:-10,z:-80}, {x:80,y:-60,z:-80} ] },
    { id: "COL_B3", type: "Caja Columna Reducción", discipline: "Estructuras", level: "Piso 2", material: "Concreto 3000 PSI", activeFloors: [0, 2], points: [ {x:80,y:-10,z:80}, {x:80,y:-60,z:80} ] },
    { id: "COL_B4", type: "Caja Columna Reducción", discipline: "Estructuras", level: "Piso 2", material: "Concreto 3000 PSI", activeFloors: [0, 2], points: [ {x:-80,y:-10,z:80}, {x:-80,y:-60,z:80} ] },

    // --- ARCHITECTURE WALLS (Translucent Panels) ---
    { id: "WALL_M1", type: "Drywall Fibrocemento Exteriores", discipline: "Arquitectura", level: "Piso 1", material: "Panel acústico Gyplac ST", activeFloors: [0, 1], points: [ {x:-100,y:40,z:-100}, {x:100,y:40,z:-100}, {x:100,y:-10,z:-100}, {x:-100,y:-10,z:-100} ], isWall: true },
    { id: "WALL_M2", type: "Muro en Ladrillo Tolete Común", discipline: "Arquitectura", level: "Piso 1", material: "Mampostería Cerámica Revoque", activeFloors: [0, 1], points: [ {x:-100,y:40,z:100}, {x:-100,y:-10,z:100}, {x:-100,y:-10,z:-100}, {x:-100,y:40,z:-100} ], isWall: true },
    { id: "WALL_M3", type: "Ventanal Doble Vidriado Térmico", discipline: "Arquitectura", level: "Piso 2", material: "Vidrio Flotado Control Solar", activeFloors: [0, 2], points: [ {x:100,y:-10,z:-100}, {x:100,y:-10,z:100}, {x:100,y:-60,z:100}, {x:100,y:-60,z:-100} ], isWall: true },

    // --- MEP PIPING (Colores Neón) ---
    { id: "MEP_PIPE_S1", type: "Colector Desagüe Aguas Sanitarias 4\"", discipline: "MEP", level: "Piso 1", material: "Tubería PVC Sanitaria Pavco", activeFloors: [0, 1], points: [ {x:-70,y:20,z:-50}, {x:95,y:20,z:-50} ] },
    { id: "MEP_PIPE_S2", type: "Ramal Tubería Distribución Rociadores Contra Incendios", discipline: "MEP", level: "Piso 2", material: "Acero Negro Roscado ASTM A53", activeFloors: [0, 2], points: [ {x:-90,y:-35,z:-40}, {x:90,y:-35,z:-40} ] },
    { id: "MEP_PIPE_V1", type: "Ducto Columna de Ventilación Vertical 12x12\"", discipline: "MEP", level: "Piso 1", material: "Lámina Galvanizada Calibre 26", activeFloors: [0, 1], points: [ {x:40,y:40,z:30}, {x:40,y:-60,z:30} ] }
  ];

  // High-performance filter elements
  const activeDrawList = wireframeElements.filter(el => {
    // Floor level filters
    const matchesFloor = activeFloor === 0 || el.activeFloors.includes(activeFloor);
    // Layer toggles 
    if (el.discipline === 'Arquitectura' && !showArq) return false;
    if (el.discipline === 'Estructuras' && !showStr) return false;
    if (el.discipline === 'MEP' && !showMep) return false;
    return matchesFloor;
  });

  // Simulated clash list (clash checking trigger)
  // Standard intersection points representing hard contacts: e.g. column A2 or pipe S2 intersection
  const simulatedClashes = [
    { x: -80, y: -35, z: -80, id: "CLASH_001", label: "Colisión: Ramal Rociadores vs Columna estructural B1", sev: "ALTA", info: "Intersección dura de 4.2cm. Tubería atraviesa viga sin camisa." }
  ];

  return (
    <div className="bg-zinc-950 border-2 border-zinc-900 rounded-none overflow-hidden relative" id="cde-portfolio-achievement">
      {/* Visual background blueprint */}
      <div className="absolute inset-0 blueprint-dots opacity-5 pointer-events-none" />

      {/* Title block */}
      <div className="p-6 border-b border-zinc-900 text-left relative z-10 bg-black/40">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center space-x-3 text-left">
            <span className="p-2.5 bg-neon/10 border border-neon/30 text-neon rounded-none">
              <HardDrive className="w-5 h-5 text-neon" />
            </span>
            <div className="text-left">
              <span className="text-[9px] text-neon font-mono font-bold uppercase tracking-widest block">// GESTIÓN ISO 19650 e Innovaciones Propias</span>
              <h3 className="text-xl sm:text-2xl font-black text-white italic tracking-tight font-display uppercase">
                Entorno Común de Datos (CDE) con Visor 3D
              </h3>
            </div>
          </div>
          <div className="flex items-center space-x-2 bg-zinc-900 text-zinc-300 font-mono text-[10px] uppercase font-bold px-3 py-1.5 border border-zinc-800">
            <Shield className="w-3.5 h-3.5 text-neon" />
            <span>Auditoría Automatizada Colombiana</span>
          </div>
        </div>
        <p className="text-xs sm:text-sm text-zinc-400 font-sans font-light mt-3 max-w-4xl leading-relaxed">
          Para erradicar reprocesos y sobrecostos en obra, Camilo Martínez programó un <strong>Entorno Común de Datos (CDE)</strong> que recopila, valida la nomenclatura ISO de contenedores, detecta colisiones de redes y analiza el modelo en tiempo real antes de liberar planos para construcción.
        </p>
      </div>

      {/* Sandbox stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 border-b border-zinc-900 divide-x divide-zinc-900 bg-black/50 relative z-10 text-left">
        {[
          { label: "Validación de Nombres", val: "Automatización BEP", color: "text-neon" },
          { label: "Cumplimiento ISO 19650", val: "Fase Carga Restringida", color: "text-white" },
          { label: "Auditoría 3D Integrada", val: "Detección instantánea", color: "text-neon" },
          { label: "Formatos Homologados", val: "RVT | IFC | NWC | DWG", color: "text-white" }
        ].map((stat, i) => (
          <div key={i} className="p-4 sm:p-5">
            <span className="text-[9px] text-[#CCFF00] font-mono uppercase font-bold block">// {stat.label}</span>
            <span className={`text-sm sm:text-base font-black font-display uppercase block mt-1 ${stat.color}`}>{stat.val}</span>
          </div>
        ))}
      </div>

      {/* Sandbox Interactive workspace */}
      <div className="grid grid-cols-1 lg:grid-cols-12 relative z-10 min-h-[500px]">
        
        {/* Left Side: Upload validation & metadata console */}
        <div className="lg:col-span-5 border-r border-zinc-900 p-6 flex flex-col justify-between bg-black/30">
          <div className="space-y-6 text-left">
            <div>
              <span className="text-[10px] text-neon font-mono uppercase tracking-widest font-bold block mb-2">// 01 // Auditoría de Admisión CDE</span>
              <h4 className="text-white text-sm font-bold uppercase tracking-tight mb-1">Cargar Modelo al Entorno</h4>
              <p className="text-xs text-zinc-450 leading-relaxed font-light font-sans">
                Para ingresar un contenedor de información al CDE, este debe validar la nomenclatura tipológica de acuerdo al estándar regulado del proyecto (BEP).
              </p>
            </div>

            {/* Simulated file loader inputs */}
            <div className="space-y-4 pt-1">
              <div>
                <label className="text-[10px] text-zinc-500 font-mono uppercase font-bold block mb-1.5">Nombre del Contenedor de Información</label>
                <input
                  type="text"
                  value={uploadName}
                  onChange={(e) => {
                    setUploadName(e.target.value);
                    setValidationState('idle');
                  }}
                  className="w-full text-xs font-mono py-2.5 px-3 rounded-none border border-zinc-800 bg-zinc-950 text-white focus:outline-none focus:border-neon focus:ring-1 focus:ring-neon transition"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-[10px] text-zinc-500 font-mono uppercase font-bold block mb-1.5">Disciplina del Archivo</label>
                  <select
                    value={uploadDiscipline}
                    onChange={(e: any) => setUploadDiscipline(e.target.value)}
                    className="w-full text-xs font-mono py-2.5 px-3.5 rounded-none border border-zinc-800 bg-zinc-950 text-white focus:outline-none focus:border-neon transition"
                  >
                    <option value="Arquitectura font-mono">Arquitectura</option>
                    <option value="Estructuras font-mono">Estructuras</option>
                    <option value="MEP font-mono">MEP (Tuberías / Redes)</option>
                    <option value="Coordinación font-mono">Coordinación</option>
                  </select>
                </div>
                <div>
                  <label className="text-[10px] text-zinc-500 font-mono uppercase font-bold block mb-1.5">Estado Destino ISO</label>
                  <div className="w-full text-xs font-mono py-2.5 px-3 bg-zinc-900 border border-zinc-800 text-neon font-bold text-center">
                    📂 {activeSection}
                  </div>
                </div>
              </div>

              {/* Template quick inject links */}
              <div>
                <span className="text-[9px] text-zinc-500 font-mono uppercase font-bold block mb-1">// Demos Disponibles para Pruebas:</span>
                <div className="flex flex-wrap gap-1.5 pt-1">
                  <button
                    onClick={() => applyPresetName('AR_C-AR_P01_N03_MOD_1002.rvt')}
                    className="text-[9px] font-mono bg-zinc-900 hover:bg-zinc-850 hover:text-white border border-zinc-800 text-zinc-300 py-1.5 px-2 rounded-none transition"
                  >
                    AR COMPATIBLE (VAL)
                  </button>
                  <button
                    onClick={() => applyPresetName('ES_C-AR_P01_N04_MOD_4042.ifc')}
                    className="text-[9px] font-mono bg-zinc-900 hover:bg-zinc-850 hover:text-white border border-zinc-800 text-zinc-300 py-1.5 px-2 rounded-none transition"
                  >
                    ES COMPATIBLE (VAL)
                  </button>
                  <button
                    onClick={() => applyPresetName('Modelo_Diseno_Coordinado_FINAL_V12_revizado.rvt')}
                    className="text-[9px] font-mono bg-zinc-900 hover:bg-zinc-850 hover:text-red-400 border border-zinc-800 text-amber-500 py-1.5 px-2 rounded-none transition"
                  >
                    INCUMPLE BEP (ERROR)
                  </button>
                </div>
              </div>

              {/* Action buttons */}
              <div className="pt-3 flex items-center justify-between gap-3">
                <button
                  onClick={handleValidateAnUpload}
                  disabled={validationState === 'running'}
                  className="bg-zinc-900 text-zinc-100 font-mono text-xs uppercase px-4 py-3 border border-zinc-800 hover:bg-zinc-850 hover:text-neon transition rounded-none flex-1 flex items-center justify-center gap-1.5"
                  id="btn-validate-cde"
                >
                  <RefreshCw className={`w-3.5 h-3.5 text-neon ${validationState === 'running' ? 'animate-spin' : ''}`} />
                  Validar Nomenclatura
                </button>

                {validationState === 'success' && (
                  <button
                    onClick={handleInsertFile}
                    className="bg-neon text-black font-mono text-xs font-bold uppercase px-4 py-3 hover:bg-[#b0dc00] transition rounded-none flex-1 flex items-center justify-center gap-1.5 shadow-[2px_2px_0px_0px_rgba(204,255,0,0.2)]"
                    id="btn-insert-cde"
                  >
                    <Check className="w-3.5 h-3.5" />
                    Ingresar a CDE
                  </button>
                )}
              </div>

              {/* Validation Status message */}
              {validationState !== 'idle' && (
                <div className={`p-3 border text-xs font-mono transition-all duration-200 flex items-start gap-2.5 ${
                  validationState === 'running' ? 'border-amber-500/35 bg-amber-500/5 text-amber-400' :
                  validationState === 'success' ? 'border-neon/30 bg-neon/5 text-neon' :
                  'border-red-500/35 bg-red-500/5 text-red-400'
                }`}>
                  {validationState === 'running' && <RefreshCw className="w-4 h-4 animate-spin shrink-0 mt-0.5" />}
                  {validationState === 'success' && <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5 text-neon" />}
                  {validationState === 'failed' && <AlertCircle className="w-4 h-4 shrink-0 mt-0.5 text-red-400" />}
                  <p className="leading-relaxed">{validationMessage}</p>
                </div>
              )}
            </div>
          </div>

          {/* Console logger summary */}
          <div className="pt-6 border-t border-zinc-900 mt-6 text-left">
            <span className="text-[9px] text-zinc-550 font-mono uppercase tracking-widest block mb-2 font-bold">// BITÁCORA DE CONTROL DE ENTREGABLES</span>
            <div className="bg-black border border-zinc-900 p-3 h-32 overflow-y-auto rounded-none font-mono text-[10px] text-zinc-400 divide-y divide-zinc-950">
              {systemLogs.map((log, idx) => (
                <div key={idx} className="py-1 first:pt-0 last:pb-0 break-all leading-normal">
                  {log}
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right Side: Visualizer Tab Folders and simulated 3D and databases */}
        <div className="lg:col-span-7 flex flex-col bg-zinc-950/20">
          
          {/* Main workspace navigation tabs: FILES vs 3D VIEWER */}
          <div className="flex border-b border-zinc-900 bg-black/60 font-mono text-xs select-none">
            <button
              onClick={() => setRightTab('viewer3d')}
              className={`flex-1 py-4 px-4 flex items-center justify-center gap-2 border-b-2 font-bold uppercase transition ${
                rightTab === 'viewer3d'
                  ? "bg-zinc-900/30 border-b-neon text-neon"
                  : "border-b-transparent text-zinc-400 hover:text-white hover:bg-zinc-900/20"
              }`}
            >
              <Eye className="w-4 h-4 text-neon" />
              <span>👁️ Visor 3D Federado (BIM Live)</span>
            </button>
            <button
              onClick={() => setRightTab('files')}
              className={`flex-1 py-4 px-4 flex items-center justify-center gap-2 border-b-2 font-bold uppercase transition ${
                rightTab === 'files'
                  ? "bg-zinc-900/30 border-b-neon text-neon"
                  : "border-b-transparent text-zinc-400 hover:text-white hover:bg-zinc-900/20"
              }`}
            >
              <FileCode className="w-4 h-4 text-zinc-400" />
              <span>📂 Catálogo de Archivos ({files.filter(f => f.status === activeSection).length})</span>
            </button>
          </div>

          {/* Sub Content block: FILES TABLE */}
          {rightTab === 'files' && (
            <div className="flex flex-col flex-1">
              {/* ISO State folder navigation switches */}
              <div className="grid grid-cols-4 border-b border-zinc-900 divide-x divide-zinc-900 select-none bg-black/20">
                {([
                  { key: 'WIP', label: '1. WIP', desc: 'Edición' },
                  { key: 'SHARED', label: '2. SHARED', desc: 'Compartido' },
                  { key: 'PUBLISHED', label: '3. PUBLISHED', desc: 'Licitación' },
                  { key: 'ARCHIVED', label: '4. ARCHIVED', desc: 'Historial' }
                ] as const).map((tab) => {
                  const isSelected = activeSection === tab.key;
                  return (
                    <button
                      key={tab.key}
                      onClick={() => {
                        setActiveSection(tab.key);
                        setValidationState('idle');
                      }}
                      className={`py-2 px-1 flex flex-col items-center justify-center transition border-b-2 ${
                        isSelected 
                          ? "bg-zinc-900/40 border-b-neon text-white font-bold" 
                          : "border-b-transparent text-zinc-500 hover:text-zinc-350 hover:bg-zinc-900/10"
                      }`}
                      id={`cde-folder-tab-${tab.key}`}
                    >
                      <Folder className={`w-3.5 h-3.5 mb-1 ${isSelected ? 'text-neon' : 'text-zinc-650'}`} />
                      <span className="text-[10px] font-mono leading-tight">{tab.label}</span>
                    </button>
                  );
                })}
              </div>

              {/* Filters row */}
              <div className="p-3 border-b border-zinc-900 flex flex-wrap items-center justify-between gap-3 bg-[#0a0a0a]/50 text-left">
                <div className="flex items-center space-x-2 text-xs text-zinc-400">
                  <Filter className="w-3.5 h-3.5 text-zinc-550" />
                  <span>Filtro:</span>
                  <select
                    value={filterDiscipline}
                    onChange={(e) => setFilterDiscipline(e.target.value)}
                    className="bg-zinc-950 border border-zinc-800 text-zinc-300 py-0.5 px-2 text-[10px] font-mono rounded-none focus:outline-none focus:border-neon"
                  >
                    <option value="all">Todas las disciplinas</option>
                    <option value="Arquitectura">Arquitectura</option>
                    <option value="Estructuras">Estructuras</option>
                    <option value="MEP">MEP (Redes / Sanitarios)</option>
                    <option value="Coordinación">Coordinación</option>
                  </select>
                </div>

                <div className="relative w-full sm:w-44 text-left">
                  <Search className="absolute left-2 top-2 w-3 h-3 text-zinc-650" />
                  <input
                    type="text"
                    placeholder="Filtrar archivos..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="w-full bg-zinc-950 text-[10px] font-mono pl-7 pr-2.5 py-1.5 rounded-none border border-zinc-850 text-white placeholder-zinc-600 focus:outline-none"
                  />
                </div>
              </div>

              {/* List layout */}
              <div className="p-4 flex-1 overflow-y-auto max-h-[380px]">
                {filteredFiles.length > 0 ? (
                  <div className="space-y-2">
                    {filteredFiles.map((file) => (
                      <div 
                        key={file.id}
                        className="bg-black/30 border border-zinc-900 hover:border-zinc-800 p-3 rounded-none flex flex-col sm:flex-row sm:items-center justify-between gap-4 transition text-left"
                      >
                        <div className="flex items-start gap-2.5">
                          <div className="p-2 bg-zinc-950 border border-zinc-800 text-zinc-450 shrink-0 select-none">
                            <FileCode className="w-4.5 h-4.5 text-neon" />
                          </div>
                          <div className="space-y-0.5 select-all text-left">
                            <p className="text-[11px] font-mono font-bold text-zinc-100 break-all leading-relaxed">{file.name}</p>
                            <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-[8.5px] font-mono text-zinc-500">
                              <span className="text-zinc-400 font-bold uppercase">{file.discipline}</span>
                              <span>•</span>
                              <span>{file.size}</span>
                              <span>•</span>
                              <span>Por {file.author}</span>
                              <span>•</span>
                              <span className="bg-zinc-900 border border-zinc-850 text-zinc-400 px-1 rounded-none">{file.version}</span>
                            </div>
                          </div>
                        </div>

                        <div className="flex items-center gap-2 self-start sm:self-center shrink-0">
                          {/* Compliance circles */}
                          <div className="flex items-center space-x-1 pr-1.5 border-r border-zinc-900 hidden md:flex select-none text-[8px] font-mono">
                            <span className={`w-3.5 h-3.5 rounded-full flex items-center justify-center font-bold ${file.compliance.iso19650Rule ? 'bg-neon/10 text-neon' : 'bg-red-500/10 text-red-500'}`} title="ISO 19650">N</span>
                            <span className={`w-3.5 h-3.5 rounded-full flex items-center justify-center font-bold ${file.compliance.clashFree ? 'bg-neon/10 text-neon' : 'bg-amber-500/10 text-amber-500'}`} title="Colisiones">C</span>
                            <span className="w-3.5 h-3.5 rounded-full flex items-center justify-center font-bold bg-neon/10 text-neon" title="Geometría">V</span>
                          </div>

                          <div className="flex items-center gap-1">
                            {file.status !== 'ARCHIVED' && (
                              <button
                                onClick={() => handlePromoteFile(file.id)}
                                className="bg-neon/10 hover:bg-neon/20 text-neon border border-neon/30 text-[8.5px] font-mono py-1 px-1.5 rounded-none uppercase transition flex items-center gap-0.5 font-bold"
                              >
                                <span>Promover</span>
                                <ChevronRight className="w-2.5 h-2.5" />
                              </button>
                            )}
                            <button
                              onClick={() => handleDeleteFile(file.id)}
                              className="text-zinc-500 hover:text-red-400 p-1 rounded-none transition"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="py-12 text-center text-zinc-500 border border-dashed border-zinc-900 rounded-none bg-black/10 select-none">
                    <Folder className="w-8 h-8 text-zinc-700 mx-auto mb-2" />
                    <p className="font-mono text-[10px] uppercase tracking-widest">No hay archivos en la carpeta {activeSection}</p>
                    <p className="text-[11px] text-zinc-650 max-w-sm mx-auto mt-0.5 font-light">Suba un archivo con nomenclatura compatible desde el formulario lateral.</p>
                  </div>
                )}
              </div>
            </div>
          )}

          {/* Sub Content block: 3D MODEL SIMULATED VIEWER */}
          {rightTab === 'viewer3d' && (
            <div className="flex flex-col flex-1 bg-black/20 p-4 border-t border-zinc-900/60 text-left">
              {/* Controls layout */}
              <div className="grid grid-cols-1 md:grid-cols-4 gap-3 bg-zinc-950/40 p-3.5 border border-zinc-900 mb-3 block">
                {/* Discipline select toggles */}
                <div className="md:col-span-2 text-left">
                  <span className="text-[8px] text-zinc-500 font-mono uppercase font-bold block mb-1.5">// CAPAS ACTOP-3D (BIM)</span>
                  <div className="flex gap-2">
                    <label className={`flex items-center gap-1.5 text-[10px] font-mono px-2 py-1 select-none cursor-pointer hover:bg-zinc-900/40 border transition ${showArq ? 'bg-cyan-950/20 border-cyan-500/30 text-cyan-400' : 'border-zinc-850 text-zinc-600'}`}>
                      <input type="checkbox" checked={showArq} onChange={() => setShowArq(!showArq)} className="sr-only" />
                      ARQ (Vidrio/Paneles)
                    </label>
                    <label className={`flex items-center gap-1.5 text-[10px] font-mono px-2 py-1 select-none cursor-pointer hover:bg-zinc-900/40 border transition ${showStr ? 'bg-neon/10 border-neon/30 text-neon' : 'border-zinc-850 text-zinc-600'}`}>
                      <input type="checkbox" checked={showStr} onChange={() => setShowStr(!showStr)} className="sr-only" />
                      EST (Columnas/Losa)
                    </label>
                    <label className={`flex items-center gap-1.5 text-[10px] font-mono px-2 py-1 select-none cursor-pointer hover:bg-zinc-900/40 border transition ${showMep ? 'bg-pink-950/20 border-pink-500/30 text-pink-400' : 'border-zinc-850 text-zinc-600'}`}>
                      <input type="checkbox" checked={showMep} onChange={() => setShowMep(!showMep)} className="sr-only" />
                      MEP (Redes)
                    </label>
                  </div>
                </div>

                {/* Level selection filter */}
                <div>
                  <span className="text-[8px] text-zinc-500 font-mono uppercase font-bold block mb-1.5">// SECCIÓN POR NIVEL</span>
                  <select 
                    value={activeFloor}
                    onChange={(e) => {
                      setActiveFloor(Number(e.target.value));
                      logAction(`VISOR 3D: Nivel filtrado a [${e.target.value === '0' ? 'Completo' : 'Nivel ' + e.target.value}]`);
                    }}
                    className="w-full bg-zinc-950 border border-zinc-800 text-zinc-300 py-1.5 px-2.5 text-[10px] font-mono rounded-none focus:outline-none focus:border-neon"
                  >
                    <option value={0}>Todo el Edificio (Federado)</option>
                    <option value={1}>Piso 1 - Cimentación / Placa Base</option>
                    <option value={2}>Piso 2 - Estructura / Sistemas</option>
                    <option value={3}>Cubierta - Azotea / Losas finales</option>
                  </select>
                </div>

                {/* Interactive slider for rotation */}
                <div>
                  <span className="text-[8px] text-zinc-500 font-mono uppercase font-bold block mb-1">// ÓRBITA GEOMÉTRICA (ANGLE)</span>
                  <div className="flex items-center justify-between gap-2 pt-1">
                    <button 
                      onClick={() => setOrbitAngle(prev => (prev - 15) % 360)}
                      className="text-[9px] font-mono bg-zinc-900 border border-zinc-800 text-zinc-300 px-1 py-1 hover:text-white"
                      title="Girar a la izquierda"
                    >
                      <RotateCw className="w-3 h-3 transform scale-x-[-1]" />
                    </button>
                    <input
                      type="range"
                      min="0"
                      max="360"
                      value={orbitAngle}
                      onChange={(e) => setOrbitAngle(Number(e.target.value))}
                      className="w-full accent-[#CCFF00] cursor-pointer h-1 bg-zinc-900"
                    />
                    <button 
                      onClick={() => setOrbitAngle(prev => (prev + 15) % 360)}
                      className="text-[9px] font-mono bg-zinc-900 border border-zinc-800 text-zinc-300 px-1 py-1 hover:text-white"
                      title="Girar a la derecha"
                    >
                      <RotateCw className="w-3 h-3" />
                    </button>
                  </div>
                </div>
              </div>

              {/* SVG 3D Canvas rendering vectors */}
              <div className="relative border border-zinc-900 bg-[#060606] h-[320px] overflow-hidden flex items-center justify-center">
                {/* Coordinate indicators background */}
                <div className="absolute top-2 left-3 font-mono text-[8px] text-zinc-650 flex flex-col pointer-events-none">
                  <span>CAMERA: PERSPECTIVE ISOMETRIC</span>
                  <span>ROTATION OFFSET: {orbitAngle}°</span>
                  <span>LAYERS SHOWN: {[showArq && 'ARQ', showStr && 'EST', showMep && 'MEP'].filter(Boolean).join(' + ') || 'NINGUNA'}</span>
                </div>

                {/* Clash alert toast */}
                <div className="absolute top-3 right-3 flex items-center gap-2 pointer-events-none z-20">
                  <button 
                    onClick={(e) => {
                      e.stopPropagation();
                      setClashCheckMode(!clashCheckMode);
                    }}
                    className={`pointer-events-auto bg-black text-[9px] font-mono font-bold uppercase py-1 px-2.5 border flex items-center gap-1.5 transition ${
                      clashCheckMode 
                        ? 'border-red-500 text-red-400 bg-red-950/10' 
                        : 'border-zinc-800 text-zinc-400 hover:border-zinc-700'
                    }`}
                  >
                    <Activity className={`w-3 h-3 ${clashCheckMode ? 'animate-pulse text-red-500' : ''}`} />
                    <span>Detección Colisiones: {clashCheckMode ? 'ON' : 'OFF'}</span>
                  </button>
                </div>

                {/* Core SVG */}
                <svg className="w-full h-full select-none" viewBox="0 0 440 320">
                  {/* Decorative compass circle */}
                  <ellipse cx="220" cy="240" rx="140" ry="40" fill="none" stroke="#222" strokeWidth="1" strokeDasharray="3,3" />
                  <line x1="220" y1="200" x2="220" y2="280" stroke="#1c1c1c" strokeWidth="1" strokeDasharray="2,5" />
                  <line x1="80" y1="240" x2="360" y2="240" stroke="#1c1c1c" strokeWidth="1" strokeDasharray="2,5" />
                  <text x="365" y="243" fill="#444" className="font-mono text-[8px] font-bold">ESTE</text>
                  <text x="215" y="195" fill="#444" className="font-mono text-[8px] font-bold">NORTE</text>

                  {/* Draw structural grid lines (Anchor foundations floor) */}
                  {showStr && (
                    <>
                      <polygon 
                        points={`
                          ${getProj(-110, 40, -110).x},${getProj(-110, 40, -110).y}
                          ${getProj(110, 40, -110).x},${getProj(110, 40, -110).y}
                          ${getProj(110, 40, 110).x},${getProj(110, 40, 110).y}
                          ${getProj(-110, 40, 110).x},${getProj(-110, 40, 110).y}
                        `} 
                        fill="none" 
                        stroke="#1a1a1a" 
                        strokeWidth="1.5" 
                      />
                    </>
                  )}

                  {/* DRAW DYNAMIC MODELS (Elements in the drawing list) */}
                  {activeDrawList.map((el) => {
                    // Slabs (Polygons)
                    if (el.isSlab) {
                      const pCoords = el.points.map(pt => getProj(pt.x, pt.y, pt.z));
                      const pointString = pCoords.map(c => `${c.x},${c.y}`).join(' ');
                      const isSelected = activeSelectedElement?.id === el.id;
                      
                      return (
                        <polygon
                          key={el.id}
                          points={pointString}
                          fill={isSelected ? "rgba(204, 255, 0, 0.08)" : "rgba(30, 30, 30, 0.4)"}
                          stroke={isSelected ? "#CCFF00" : "#444"}
                          strokeWidth={isSelected ? "1.5" : "1"}
                          className="cursor-pointer transition hover:stroke-neon"
                          onClick={() => {
                            setActiveSelectedElement(el);
                            logAction(`VISOR 3D: Seleccionado ${el.type} [${el.id}]`);
                          }}
                        />
                      );
                    }

                    // Translucent wall panels
                    if (el.isWall) {
                      const pCoords = el.points.map(pt => getProj(pt.x, pt.y, pt.z));
                      const pointString = pCoords.map(c => `${c.x},${c.y}`).join(' ');
                      const isSelected = activeSelectedElement?.id === el.id;
                      
                      return (
                        <polygon
                          key={el.id}
                          points={pointString}
                          fill={isSelected ? "rgba(0, 229, 255, 0.15)" : "rgba(0, 229, 255, 0.03)"}
                          stroke={isSelected ? "#00E5FF" : "rgba(0, 229, 255, 0.35)"}
                          strokeWidth={isSelected ? "1.5" : "1"}
                          className="cursor-pointer transition hover:stroke-cyan-400"
                          onClick={() => {
                            setActiveSelectedElement(el);
                            logAction(`VISOR 3D: Seleccionado panel de arquitectura [${el.id}]`);
                          }}
                        />
                      );
                    }

                    // Columns & General Wireframe Lines
                    const pt1 = getProj(el.points[0].x, el.points[0].y, el.points[0].z);
                    const pt2 = getProj(el.points[1].x, el.points[1].y, el.points[1].z);
                    const isSelected = activeSelectedElement?.id === el.id;
                    
                    let strokeColor = "#888";
                    if (el.discipline === 'Estructuras') strokeColor = isSelected ? "#CCFF00" : "#E5A93C";
                    else if (el.discipline === 'MEP') strokeColor = isSelected ? "#FF007F" : "#FF5E00";

                    return (
                      <line
                        key={el.id}
                        x1={pt1.x}
                        y1={pt1.y}
                        x2={pt2.x}
                        y2={pt2.y}
                        stroke={strokeColor}
                        strokeWidth={isSelected ? "3" : el.discipline === 'MEP' ? "2" : "1.5"}
                        className="cursor-pointer transition hover:stroke-neon"
                        onClick={() => {
                          setActiveSelectedElement(el);
                          logAction(`VISOR 3D: Seleccionado elemento lineal [${el.id}]`);
                        }}
                      />
                    );
                  })}

                  {/* Draw red spheres on collision coordinates when Clash Detection is actived */}
                  {clashCheckMode && showStr && showMep && (
                    simulatedClashes.map((clash) => {
                      const projPos = getProj(clash.x, clash.y, clash.z);
                      return (
                        <g key={clash.id} className="animate-pulse">
                          {/* Inner red flare */}
                          <circle cx={projPos.x} cy={projPos.y} r="18" fill="rgba(239, 68, 68, 0.15)" stroke="red" strokeWidth="1" strokeDasharray="3,3" />
                          <circle cx={projPos.x} cy={projPos.y} r="6" fill="#ef4444" className="cursor-pointer" onClick={() => {
                            logAction(`COLISIÓN DETECTADA: ${clash.info}`);
                            setActiveSelectedElement({
                              id: clash.id,
                              type: clash.label,
                              discipline: "Inters-Coordinación",
                              level: "Nivel 02 (Redes)",
                              material: clash.info
                            });
                          }} />
                        </g>
                      );
                    })
                  )}
                </svg>

                {/* Orbit directions banner help */}
                <p className="absolute bottom-2 right-3 font-mono text-[8px] text-zinc-650 pointer-events-none">
                  *Use los botones u controles de órbita para rotar el modelo 3D
                </p>
              </div>

              {/* Element Properties Inspector Card (Simulating real BIM parameters integration) */}
              {activeSelectedElement ? (
                <div className="bg-[#0b0b0b] border border-zinc-900 p-4 rounded-none text-left relative transition-all duration-300">
                  <div className="flex justify-between items-start mb-2 pb-2 border-b border-zinc-900">
                    <div>
                      <span className="text-[8px] text-zinc-500 font-mono uppercase tracking-widest block font-bold">// Revit Instance Identifiers</span>
                      <h5 className="text-xs font-bold font-mono text-neon">{activeSelectedElement.id}</h5>
                    </div>
                    <span className="bg-zinc-900 text-zinc-400 font-mono text-[8px] px-2 py-0.5 border border-zinc-800 uppercase font-black uppercase tracking-wider">
                      {activeSelectedElement.discipline}
                    </span>
                  </div>
                  
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-3 text-xs leading-tight font-sans">
                    <div>
                      <span className="text-[8.5px] text-zinc-500 font-mono uppercase block font-bold">Elemento Familia</span>
                      <span className="text-zinc-200 block truncate font-medium mt-0.5" title={activeSelectedElement.type}>{activeSelectedElement.type}</span>
                    </div>
                    <div>
                      <span className="text-[8.5px] text-zinc-500 font-mono uppercase block font-bold">Ubicación Nivel</span>
                      <span className="text-zinc-200 block font-medium mt-0.5">{activeSelectedElement.level}</span>
                    </div>
                    <div className="md:col-span-2">
                      <span className="text-[8.5px] text-zinc-500 font-mono uppercase block font-bold">Materiales / Observaciones asignadas</span>
                      <span className="text-zinc-200 block mt-0.5 max-w-full font-light truncate" title={activeSelectedElement.material}>{activeSelectedElement.material}</span>
                    </div>
                  </div>
                </div>
              ) : (
                <div className="p-4 border border-zinc-900 border-dashed text-center text-zinc-650 font-mono text-xs">
                  *Seleccione un elemento del modelo wireframe en el visor para inspeccionar sus parámetros BIM
                </div>
              )}
            </div>
          )}

          {/* Lifecycle workflow indicator footer */}
          <div className="p-4 bg-black/50 border-t border-zinc-900 text-left font-mono text-[9px] text-zinc-500 flex justify-between items-center select-none">
            <span>FLUJO CDE ESTÁNDAR: WIP ➔ SHARED ➔ PUBLISHED ➔ ARCHIVED</span>
            <span className="text-[#CCFF00] font-black">ENTORNO DIGITAL ACTIVO</span>
          </div>
        </div>
      </div>
    </div>
  );
}
