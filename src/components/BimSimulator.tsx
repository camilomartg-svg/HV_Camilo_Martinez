import { useState } from 'react';
import { 
  Code, Check, Copy, Settings, Info,
  Layers, Hammer, Terminal, CheckCircle2, ChevronRight, HelpCircle
} from 'lucide-react';

export default function BimSimulator() {
  // Customizable Python variables
  const [paramNivelDest, setParamNivelDest] = useState<string>("NIVEL INTEGRADO");
  const [paramMatDest, setParamMatDest] = useState<string>("MATERIAL INTEGRADO");
  
  // Levels priority scanner list
  const [nivelNamesInput, setNivelNamesInput] = useState<string>(
    '"Nivel de referencia", "Nivel", "Nivel base", "Restricción de base"'
  );

  // Additional customizable behaviors
  const [enablePartsInherit, setEnablePartsInherit] = useState<boolean>(true);
  const [defaultMaterialFallback, setDefaultMaterialFallback] = useState<string>("Sin Material");

  const [activeInstructionTab, setActiveInstructionTab] = useState<'revit' | 'dynamo' | 'usage'>('revit');
  const [copied, setCopied] = useState<boolean>(false);

  // Generate Python code live based on current state
  const generatedCode = `import clr

# Importar Revit API
clr.AddReference('RevitAPI')
from Autodesk.Revit.DB import *

# Importar DocumentManager y TransactionManager
clr.AddReference('RevitServices')
import RevitServices
from RevitServices.Persistence import DocumentManager
from RevitServices.Transactions import TransactionManager

doc = DocumentManager.Instance.CurrentDBDocument

# 1. Colectar todas las instancias del modelo
col = FilteredElementCollector(doc).WhereElementIsNotElementType().ToElements()

# Definición de nombres de parámetros de origen (Nivel) y destinos (Configurado en el Personalizador)
nombres_niveles = [${nivelNamesInput}]
param_nivel_dest = "${paramNivelDest}"
param_mat_dest = "${paramMatDest}"

def obtener_nivel_texto(elemento):
    """Busca el nivel en un elemento según la lista de prioridades."""
    if elemento is None: return None
    for n in nombres_niveles:
        p_ori = elemento.LookupParameter(n)
        if p_ori and p_ori.HasValue:
            txt = p_ori.AsValueString()
            if not txt:
                id_n = p_ori.AsElementId()
                if id_n != ElementId.InvalidElementId:
                    obj_n = doc.GetElement(id_n)
                    if obj_n: return obj_n.Name
            else:
                return txt
    return None

TransactionManager.Instance.EnsureInTransaction(doc)
conteo = 0

for e in col:
    try:
        # Verificar si el elemento tiene los parámetros destino (Instancia)
        p_nivel_out = e.LookupParameter(param_nivel_dest)
        p_mat_out = e.LookupParameter(param_mat_dest)
        
        if not p_nivel_out and not p_mat_out:
            continue

        # --- LÓGICA DE NIVEL ---
        if p_nivel_out and not p_nivel_out.IsReadOnly:
            nivel_final = obtener_nivel_texto(e)
            
            ${enablePartsInherit ? `# Caso especial para Piezas (Parts): Herencia de nivel del anfitrión
            if not nivel_final and isinstance(e, Part):
                # Convertimos a lista para compatibilidad con CPython3
                parent_ids = list(e.GetSourceElementIds())
                for link_id in parent_ids:
                    # El ID suele ser del elemento original en el mismo doc
                    parent_el = doc.GetElement(link_id.ElementId)
                    nivel_final = obtener_nivel_texto(parent_el)
                    if nivel_final: break` : `# Herencia de piezas inactiva para optimizar velocidad`}
            
            if nivel_final:
                p_nivel_out.Set(nivel_final)

        # --- LÓGICA DE MATERIAL ---
        if p_mat_out and not p_mat_out.IsReadOnly:
            nombre_mat = "${defaultMaterialFallback}"
            
            if isinstance(e, Part):
                m_p = e.get_Parameter(BuiltInParameter.DPART_MATERIAL_ID_PARAM)
                if m_p and m_p.HasValue:
                    mat_obj = doc.GetElement(m_p.AsElementId())
                    if mat_obj: nombre_mat = mat_obj.Name
            else:
                # Muros, Suelos, etc.
                e_type = doc.GetElement(e.GetTypeId())
                if e_type:
                    comp_struc = e_type.GetCompoundStructure()
                    if comp_struc:
                        idx = comp_struc.GetFirstCoreLayerIndex()
                        m_id = comp_struc.GetLayerMaterialId(idx)
                        if m_id != ElementId.InvalidElementId:
                            mat_obj = doc.GetElement(m_id)
                            if mat_obj: nombre_mat = mat_obj.Name
            
            p_mat_out.Set(nombre_mat)
            
        conteo += 1
    except Exception:
        continue

TransactionManager.Instance.TransactionTaskDone()

OUT = f"CPython3: Proceso completado. Se actualizaron {conteo} elementos."`;

  const handleCopyToClipboard = () => {
    navigator.clipboard.writeText(generatedCode);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="bg-zinc-950 border-2 border-zinc-900 rounded-none overflow-hidden relative shadow-2xl" id="bim-developer-installer-sandbox">
      {/* Visual background blueprint lines */}
      <div className="absolute inset-0 blueprint-grid-dark opacity-10 pointer-events-none" />

      {/* Prominent Interactive Invitation Banner ("Pruébelo usted mismo") */}
      <div className="bg-gradient-to-r from-neon/15 via-black/80 to-zinc-950 p-5 sm:p-6 border-b border-zinc-905 text-left relative z-10">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="space-y-1.5 max-w-2xl">
            <span className="inline-flex items-center gap-1.5 bg-[#CCFF00] text-black text-[9px] font-mono font-black uppercase px-2.5 py-0.5 select-none animate-pulse">
              ⚡ SCRIPT DYNAMO EDITABLE EN VIVO
            </span>
            <h4 className="text-white text-lg sm:text-xl font-black uppercase font-display tracking-tight flex flex-wrap items-center gap-2">
              <span>¡Pruébelo usted mismo!</span>
              <span className="text-[#CCFF00] font-mono font-light text-sm sm:text-base border border-neon/20 px-2 py-0.5 bg-neon/5">CPython3 COMPATIBLE</span>
            </h4>
            <p className="text-xs sm:text-sm text-zinc-300 leading-relaxed font-sans font-light">
              Modifique los nombres de los parámetros origen, destino u opciones en el panel del personalizador. El script de Python para Revit se regenerará al instante listo para ser copiado e insertado en Dynamo.
            </p>
          </div>
          <div className="shrink-0 flex items-center bg-zinc-900/60 border border-zinc-800/80 px-4 py-3 text-left">
            <div className="space-y-0.5">
              <span className="text-[9px] text-zinc-500 font-mono block uppercase font-bold">// Motor Por Defecto</span>
              <span className="text-xs font-mono font-black text-neon block">CPython3 (Revit 2022-2026+)</span>
            </div>
          </div>
        </div>
      </div>

      {/* Main setup grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 relative z-10 min-h-[500px]">
        
        {/* Left Side: Parameters Customizer menu form */}
        <div className="lg:col-span-5 border-r border-zinc-900 bg-black/40 p-6 flex flex-col justify-between text-left">
          <div className="space-y-6">
            <div className="border-b border-zinc-900 pb-4">
              <span className="text-[10px] text-neon font-mono font-bold uppercase tracking-widest block mb-2">// Parametrización a Medida</span>
              <h4 className="text-white text-base font-bold uppercase tracking-tight font-display italic">
                Sincronizador Automático de Niveles y Materiales
              </h4>
              <p className="text-xs text-zinc-440 font-light font-sans mt-2 leading-relaxed">
                Este script Dynamo/Python localiza el nivel real en Revit (para elementos complejos o piezas anfitrionas) y su material estructural de núcleo, copiándolos en parámetros de texto para unificar sus planificaciones y filtros.
              </p>
            </div>

            {/* Inputs list */}
            <div className="space-y-4">
              {/* Para nivel dest */}
              <div>
                <label className="text-[10px] text-zinc-400 font-mono uppercase font-black block mb-1.5">
                  1. Parámetro Destino (Nivel)
                </label>
                <input
                  type="text"
                  value={paramNivelDest}
                  onChange={(e) => setParamNivelDest(e.target.value.toUpperCase())}
                  className="w-full text-xs font-mono py-2 px-3 rounded-none border border-zinc-800 bg-zinc-950 text-white focus:outline-none focus:border-neon focus:ring-1 focus:ring-neon transition"
                  placeholder="Ej: NIVEL INTEGRADO"
                />
                <span className="text-[9px] text-zinc-500 font-mono mt-1 block">
                  *Debe ser un parámetro personalizado de tipo Texto en Revit.
                </span>
              </div>

              {/* Para mat dest */}
              <div>
                <label className="text-[10px] text-zinc-400 font-mono uppercase font-black block mb-1.5">
                  2. Parámetro Destino (Material)
                </label>
                <input
                  type="text"
                  value={paramMatDest}
                  onChange={(e) => setParamMatDest(e.target.value.toUpperCase())}
                  className="w-full text-xs font-mono py-2 px-4 rounded-none border border-zinc-800 bg-zinc-950 text-white focus:outline-none focus:border-neon focus:ring-1 focus:ring-neon transition"
                  placeholder="Ej: MATERIAL INTEGRADO"
                />
              </div>

              {/* Source lists scan */}
              <div>
                <label className="text-[10px] text-zinc-400 font-mono uppercase font-black block mb-1.5">
                  3. Parámetros de Escaneo de Nivel (Orden de Prioridad)
                </label>
                <textarea
                  value={nivelNamesInput}
                  onChange={(e) => setNivelNamesInput(e.target.value)}
                  rows={2}
                  className="w-full text-xs font-mono py-2.5 px-3 rounded-none border border-zinc-800 bg-zinc-950 text-white focus:outline-none focus:border-neon focus:ring-1 focus:ring-neon transition"
                />
                <span className="text-[9px] text-zinc-550 font-mono mt-1 block">
                  *Nombres encerrados en comillas y separados por comas.
                </span>
              </div>

              {/* Options selectors */}
              <div className="space-y-2 pt-2 border-t border-zinc-900/60">
                <label className="flex items-start gap-2 text-xs text-zinc-300 font-mono cursor-pointer select-none">
                  <input
                    type="checkbox"
                    checked={enablePartsInherit}
                    onChange={(e) => setEnablePartsInherit(e.target.checked)}
                    className="accent-neon mt-0.5"
                  />
                  <span>Habilitar Herencia de Piezas (Revit Parts)</span>
                </label>
                
                <div>
                  <label className="text-[9px] text-zinc-550 font-mono block mb-1">fallback si no hay material:</label>
                  <input
                    type="text"
                    value={defaultMaterialFallback}
                    onChange={(e) => setDefaultMaterialFallback(e.target.value)}
                    className="text-[10px] bg-zinc-950 border border-zinc-850 px-2 py-1 text-zinc-300 rounded-none w-full font-mono max-w-xs focus:outline-none focus:border-neon"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Prompt footer info */}
          <div className="mt-8 pt-4 border-t border-zinc-100/10 text-left">
            <span className="text-[9px] text-[#CCFF00] font-mono uppercase font-bold block mb-1">💡 Ventaja de Integración:</span>
            <p className="text-[11px] text-zinc-400 font-sans font-light leading-relaxed">
              Camilo programó esta solución para coordinar los componentes divididos en "Crear Piezas (Parts)" en Revit, asegurando que se extraigan las cantidades exactas por material y nivel de vaciado real sin errores de planificación.
            </p>
          </div>
        </div>

        {/* Right Side: Generated python script block & setup guide tabs */}
        <div className="lg:col-span-7 flex flex-col bg-zinc-950/40 text-left">
          
          {/* Output header bar */}
          <div className="p-5 border-b border-zinc-900 bg-[#070707] flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center space-x-2">
              <span className="w-2.5 h-2.5 bg-[#CCFF00] rounded-full animate-pulse" />
              <span className="text-xs font-mono font-bold text-zinc-200 uppercase">Script Python Personalizado (Revit API)</span>
            </div>
            
            <button
              onClick={handleCopyToClipboard}
              className="bg-neon text-black font-mono text-xs font-bold uppercase px-4 py-2 hover:bg-[#b0dc00] transition rounded-none flex items-center gap-1.5 shadow-[2px_2px_0px_0px_rgba(204,255,0,0.25)]"
              id="btn-copy-script"
            >
              {copied ? (
                <>
                  <Check className="w-3.5 h-3.5 stroke-[3]" />
                  <span>¡Copiado!</span>
                </>
              ) : (
                <>
                  <Copy className="w-3.5 h-3.5" />
                  <span>Copiar Código</span>
                </>
              )}
            </button>
          </div>

          {/* Real python code container */}
          <div className="p-4 bg-black/60 border-b border-zinc-900 max-h-[290px] overflow-y-auto font-mono text-[11px] text-zinc-300 leading-normal selection:bg-[#CCFF00] selection:text-black">
            <pre className="whitespace-pre select-all">
              {generatedCode}
            </pre>
          </div>

          {/* Quick Setup Instructions Tabs */}
          <div className="flex-1 flex flex-col justify-between p-5 bg-black/30">
            <div>
              {/* Guides tabs list */}
              <div className="flex border-b border-zinc-900 mb-4 select-none">
                <button
                  onClick={() => setActiveInstructionTab('revit')}
                  className={`pb-2 pr-3 text-xs font-mono font-bold uppercase transition border-b-2 tracking-wider ${
                    activeInstructionTab === 'revit' ? 'border-neon text-neon' : 'border-transparent text-zinc-500 hover:text-zinc-300'
                  }`}
                  id="tab-guide-revit"
                >
                  1. Configurar Revit
                </button>
                <button
                  onClick={() => setActiveInstructionTab('dynamo')}
                  className={`pb-2 px-3 text-xs font-mono font-bold uppercase transition border-b-2 tracking-wider ${
                    activeInstructionTab === 'dynamo' ? 'border-neon text-neon' : 'border-transparent text-zinc-500 hover:text-zinc-300'
                  }`}
                  id="tab-guide-dynamo"
                >
                  2. Insertar en Dynamo
                </button>
                <button
                  onClick={() => setActiveInstructionTab('usage')}
                  className={`pb-2 px-3 text-xs font-mono font-bold uppercase transition border-b-2 tracking-wider ${
                    activeInstructionTab === 'usage' ? 'border-neon text-neon' : 'border-transparent text-zinc-500 hover:text-zinc-300'
                  }`}
                  id="tab-guide-usage"
                >
                  3. Ejecutar
                </button>
              </div>

              {/* Guide Contents */}
              <div className="text-xs text-zinc-400 leading-relaxed font-sans font-light">
                {activeInstructionTab === 'revit' && (
                  <div className="space-y-2.5">
                    <p className="font-bold text-zinc-300 uppercase text-[10px] font-mono text-neon">// CREACIÓN DE PARÁMETROS EN REVIT (PASO CLAVE)</p>
                    <div className="space-y-1.5 font-mono text-[11px] text-zinc-400">
                      <div className="flex items-start gap-1.5">
                        <span className="text-neon font-black">✔</span>
                        <span>Ir a <strong>Gestionar</strong> ➔ <strong>Parámetros de Proyecto</strong> en Revit.</span>
                      </div>
                      <div className="flex items-start gap-1.5">
                        <span className="text-neon font-black">✔</span>
                        <span>Clic en <strong>Añadir</strong>. Nombrar exactamente igual a los parámetros destino: <code className="text-[#CCFF00] bg-zinc-900 px-1 py-0.5">"{paramNivelDest}"</code> y <code className="text-[#CCFF00] bg-zinc-900 px-1 py-0.5">"{paramMatDest}"</code>.</span>
                      </div>
                      <div className="flex items-start gap-1.5">
                        <span className="text-neon font-black">✔</span>
                        <span>Configuración: Disciplina: <strong>Común</strong>, Tipo: <strong>Texto</strong>, Agrupación: <strong>Ejemplar (Instance)</strong>.</span>
                      </div>
                      <div className="flex items-start gap-1.5">
                        <span className="text-neon font-black">✔</span>
                        <span>Marcar las Categorías deseadas en el panel derecho (ej: <strong>Muros, Suelos, Piezas (Parts), Pilares Estructurales</strong>).</span>
                      </div>
                    </div>
                  </div>
                )}

                {activeInstructionTab === 'dynamo' && (
                  <div className="space-y-2.5">
                    <p className="font-bold text-zinc-300 uppercase text-[10px] font-mono text-neon">// INCORPORACIÓN DEL SCRIPT EN EL LIENZO</p>
                    <div className="space-y-1.5 font-mono text-[11px] text-zinc-400">
                      <div className="flex items-start gap-1.5">
                        <span className="text-neon font-black">✔</span>
                        <span>Inicie <strong>Dynamo</strong> desde Revit y clic en <strong>Nuevo Proyecto</strong>.</span>
                      </div>
                      <div className="flex items-start gap-1.5">
                        <span className="text-neon font-black">✔</span>
                        <span>Escriba en la biblioteca de buscar: <strong>"Python Script"</strong>, arrastre el nodo al lienzo.</span>
                      </div>
                      <div className="flex items-start gap-1.5">
                        <span className="text-neon font-black">✔</span>
                        <span>Haga doble click sobre el nodo script para abrir el editor de Dynamo. Codificación de motor recomendada: <strong>CPython3</strong>.</span>
                      </div>
                      <div className="flex items-start gap-1.5">
                        <span className="text-neon font-black">✔</span>
                        <span>Borre el software precargado por defecto, pegue el código copiado arriba y pulse <strong>"Aceptar" / "Guardar"</strong>.</span>
                      </div>
                    </div>
                  </div>
                )}

                {activeInstructionTab === 'usage' && (
                  <div className="space-y-2.5">
                    <p className="font-bold text-zinc-300 uppercase text-[10px] font-mono text-neon">// EJECUCIÓN Y PRUEBA DE CAMPO</p>
                    <div className="space-y-1.5 font-mono text-[11px] text-zinc-400">
                      <div className="flex items-start gap-1.5">
                        <span className="text-neon font-black font-mono">➡</span>
                        <span>Asegúrese de tener un modelo abierto que contenga materiales y niveles creados.</span>
                      </div>
                      <div className="flex items-start gap-1.5">
                        <span className="text-neon font-black font-mono">➡</span>
                        <span>Cambie el método de ejecución en Dynamo de Automático a <strong>Manual</strong> en el pie de página.</span>
                      </div>
                      <div className="flex items-start gap-1.5">
                        <span className="text-neon font-black font-mono">➡</span>
                        <span>Clic en <strong>Ejecutar (Run)</strong>. Verifique en las tablas de Revit la actualización instantánea de los parámetros.</span>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* Quick validation indicator stamp */}
            <div className="flex items-center justify-between border-t border-zinc-900 pt-3 mt-4 text-[9px] font-mono text-zinc-500">
              <span className="flex items-center gap-1">
                <Check className="w-3.5 h-3.5 text-neon" />
                DYNAMO COMPATIBLE: REVIT 2022 a 2026+ (IRONPYTHON / CPYTHON3)
              </span>
              <span className="text-white">COPIAR FÁCIL: ACTIVO</span>
            </div>
          </div>

        </div>

      </div>
    </div>
  );
}
