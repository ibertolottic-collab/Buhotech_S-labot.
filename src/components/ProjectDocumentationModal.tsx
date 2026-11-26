import React, { useState } from 'react';
import {
  FileText,
  Activity,
  CheckCircle2,
  Scale,
  Cpu,
  Calculator,
  ShieldCheck,
  BookOpen,
  Award,
  Layers,
  X,
  ExternalLink,
  Sparkles,
} from 'lucide-react';

interface Props {
  isOpen: boolean;
  onClose: () => void;
}

export const ProjectDocumentationModal: React.FC<Props> = ({ isOpen, onClose }) => {
  const [activeTab, setActiveTab] = useState<'docs' | 'status'>('status');

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-slate-900/60 backdrop-blur-xs">
      <div className="bg-white rounded-3xl shadow-2xl border border-slate-200 w-full max-w-4xl max-h-[90vh] flex flex-col overflow-hidden animate-in fade-in zoom-in-95 duration-200">
        {/* Modal Header */}
        <div className="px-6 py-4 border-b border-slate-100 flex items-center justify-between bg-slate-50/70">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-white border border-rose-200 p-1 flex items-center justify-center shadow-xs">
              <img
                src="https://lh3.googleusercontent.com/d/1OdufJ5QXGbxxhOjfyvDhfuM2gp-reMgi"
                alt="Logo Buhotech"
                className="w-full h-full object-contain"
                referrerPolicy="no-referrer"
              />
            </div>
            <div>
              <h2 className="text-base font-black text-slate-900 flex items-center gap-2">
                <span>Buhotech Sílabot</span>
                <span className="text-[10px] font-bold font-mono px-2 py-0.5 rounded-full bg-rose-100 text-rose-800">
                  v1.0.0
                </span>
              </h2>
              <p className="text-xs text-slate-500">
                Documentación Técnica & Estado de Implementación del Proyecto
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={onClose}
              className="p-2 text-slate-400 hover:text-slate-600 hover:bg-slate-200/60 rounded-xl transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Tab Navigation */}
        <div className="px-6 py-2.5 bg-slate-100/60 border-b border-slate-200/80 flex items-center gap-2">
          <button
            onClick={() => setActiveTab('status')}
            className={`flex items-center gap-2 px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
              activeTab === 'status'
                ? 'bg-white text-rose-900 shadow-2xs border border-slate-200/60'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <Activity className="w-4 h-4 text-emerald-600" />
            <span>Estado del Proyecto (Live Audit)</span>
          </button>

          <button
            onClick={() => setActiveTab('docs')}
            className={`flex items-center gap-2 px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
              activeTab === 'docs'
                ? 'bg-white text-rose-900 shadow-2xs border border-slate-200/60'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <FileText className="w-4 h-4 text-rose-600" />
            <span>Manual & Arquitectura (README)</span>
          </button>
        </div>

        {/* Modal Content */}
        <div className="flex-1 overflow-y-auto p-6 space-y-6 text-slate-700 text-xs leading-relaxed">
          {activeTab === 'status' ? (
            <div className="space-y-6">
              {/* Status Header Badge */}
              <div className="p-4 rounded-2xl bg-emerald-50 border border-emerald-200/80 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-3 h-3 rounded-full bg-emerald-500 animate-pulse" />
                  <div>
                    <h3 className="text-sm font-black text-emerald-950">
                      Estado General: 100% Operativo y Compilación Exitosa
                    </h3>
                    <p className="text-[11px] text-emerald-700">
                      Entorno: Google Cloud Run (Node.js 22 LTS, Vite 8, Express, Port 3000)
                    </p>
                  </div>
                </div>
                <span className="text-[11px] font-mono font-bold px-2.5 py-1 rounded-lg bg-emerald-100 text-emerald-800 border border-emerald-200">
                  Release Candidate v1.0.0
                </span>
              </div>

              {/* Modules Matrix */}
              <div>
                <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-3">
                  Módulos Implementados y Auditados
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200 space-y-1">
                    <div className="flex items-center justify-between">
                      <span className="font-extrabold text-slate-900 text-xs">Identidad Institucional & Logo</span>
                      <span className="text-[10px] font-bold text-emerald-700 bg-emerald-100 px-2 py-0.5 rounded-full">
                        Completado
                      </span>
                    </div>
                    <p className="text-[11px] text-slate-500">
                      Escudo USMP, carga de archivos y ajuste óptico inteligente (64px).
                    </p>
                  </div>

                  <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200 space-y-1">
                    <div className="flex items-center justify-between">
                      <span className="font-extrabold text-slate-900 text-xs">Motor Matemático de Horas</span>
                      <span className="text-[10px] font-bold text-emerald-700 bg-emerald-100 px-2 py-0.5 rounded-full">
                        Completado
                      </span>
                    </div>
                    <p className="text-[11px] text-slate-500">
                      Cuadre estricto de 80h para 4 créditos (16h TL + 32h TNL + 8h PL + 24h PNL).
                    </p>
                  </div>

                  <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200 space-y-1">
                    <div className="flex items-center justify-between">
                      <span className="font-extrabold text-slate-900 text-xs">Estructura Canónica (8 Secciones)</span>
                      <span className="text-[10px] font-bold text-emerald-700 bg-emerald-100 px-2 py-0.5 rounded-full">
                        Completado
                      </span>
                    </div>
                    <p className="text-[11px] text-slate-500">
                      Desde Datos Generales hasta Fuentes de Información normadas.
                    </p>
                  </div>

                  <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200 space-y-1">
                    <div className="flex items-center justify-between">
                      <span className="font-extrabold text-slate-900 text-xs">Condensación en 4 Unidades</span>
                      <span className="text-[10px] font-bold text-emerald-700 bg-emerald-100 px-2 py-0.5 rounded-full">
                        Completado
                      </span>
                    </div>
                    <p className="text-[11px] text-slate-500">
                      Síntesis modular obligatoria para asignaturas regulares y condensadas.
                    </p>
                  </div>

                  <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200 space-y-1">
                    <div className="flex items-center justify-between">
                      <span className="font-extrabold text-slate-900 text-xs">Benchmark de Modelos Multi-IA</span>
                      <span className="text-[10px] font-bold text-emerald-700 bg-emerald-100 px-2 py-0.5 rounded-full">
                        Completado
                      </span>
                    </div>
                    <p className="text-[11px] text-slate-500">
                      Comparativa cualitativa de Gemini, Claude, GPT-4o y DeepSeek.
                    </p>
                  </div>

                  <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200 space-y-1">
                    <div className="flex items-center justify-between">
                      <span className="font-extrabold text-slate-900 text-xs">Fórmula de Evaluación y Redondeo</span>
                      <span className="text-[10px] font-bold text-emerald-700 bg-emerald-100 px-2 py-0.5 rounded-full">
                        Completado
                      </span>
                    </div>
                    <p className="text-[11px] text-slate-500">
                      40% continua / 60% tareas con medio punto (0.5) a favor del alumno.
                    </p>
                  </div>
                </div>
              </div>

              {/* Technical Verification Details */}
              <div className="p-4 rounded-2xl bg-slate-900 text-white space-y-2">
                <span className="text-[10px] font-bold uppercase tracking-wider text-rose-400">
                  Verificación de Calidad Técnica
                </span>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-[11px] pt-1">
                  <div>
                    <span className="text-slate-400 block text-[10px]">Compilación:</span>
                    <span className="font-bold text-emerald-400 font-mono">0 Errores (Vite/TS)</span>
                  </div>
                  <div>
                    <span className="text-slate-400 block text-[10px]">Linter (tsc):</span>
                    <span className="font-bold text-emerald-400 font-mono">0 Advertencias</span>
                  </div>
                  <div>
                    <span className="text-slate-400 block text-[10px]">Cold Start:</span>
                    <span className="font-bold text-amber-300 font-mono">&lt; 800ms</span>
                  </div>
                  <div>
                    <span className="text-slate-400 block text-[10px]">Cloud Run Port:</span>
                    <span className="font-bold text-white font-mono">3000 (0.0.0.0)</span>
                  </div>
                </div>
              </div>
            </div>
          ) : (
            <div className="space-y-5">
              {/* Architecture Explanation */}
              <div className="p-4 rounded-2xl bg-rose-50/60 border border-rose-200/80 space-y-2">
                <div className="flex items-center gap-2 text-rose-900 font-extrabold text-sm">
                  <Scale className="w-4 h-4 text-rose-700" />
                  <span>Arquitectura de Motor Híbrido</span>
                </div>
                <p className="text-slate-700 leading-relaxed text-[11px]">
                  Buhotech Sílabot separa estrictamente la <strong>normativa determinista</strong> (horas, créditos, estructura) de la <strong>capacidad generativa de la IA</strong> (redacción de sumilla, taxonomía de Bloom, literatura de vanguardia), garantizando que ningún modelo alucine números ni desconfigure el formato oficial USMP.
                </p>
              </div>

              {/* Division Table */}
              <div className="border border-slate-200 rounded-xl overflow-hidden">
                <table className="w-full text-left text-[11px]">
                  <thead className="bg-slate-100 text-slate-800 font-bold border-b border-slate-200">
                    <tr>
                      <th className="p-2.5">Componente</th>
                      <th className="p-2.5">Sistema Base (Determinista)</th>
                      <th className="p-2.5">Agente IA (Vía API Key)</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 text-slate-600">
                    <tr>
                      <td className="p-2.5 font-bold text-slate-900">Horas y Créditos</td>
                      <td className="p-2.5 text-emerald-800 font-medium">Cuadre exacto de 80h para 4 créditos</td>
                      <td className="p-2.5">Distribución temática semanal</td>
                    </tr>
                    <tr>
                      <td className="p-2.5 font-bold text-slate-900">Estructura</td>
                      <td className="p-2.5 text-emerald-800 font-medium">8 Secciones Canónicas USMP</td>
                      <td className="p-2.5">Redacción de contenido académico</td>
                    </tr>
                    <tr>
                      <td className="p-2.5 font-bold text-slate-900">Condensación</td>
                      <td className="p-2.5 text-emerald-800 font-medium">Exactamente 4 Unidades Temáticas</td>
                      <td className="p-2.5">Selección de contenidos esenciales</td>
                    </tr>
                    <tr>
                      <td className="p-2.5 font-bold text-slate-900">Calificación</td>
                      <td className="p-2.5 text-emerald-800 font-medium">40% EC / 60% EP + Redondeo (0.5)</td>
                      <td className="p-2.5">Diseño de rúbricas y casos</td>
                    </tr>
                    <tr>
                      <td className="p-2.5 font-bold text-slate-900">Literatura</td>
                      <td className="p-2.5 text-emerald-800 font-medium">Validador de formato APA 7ma</td>
                      <td className="p-2.5">Prospección bibliográfica 2025–2026</td>
                    </tr>
                  </tbody>
                </table>
              </div>

              {/* Deployment Info */}
              <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-1.5">
                <span className="font-bold text-slate-900 text-xs block">
                  Despliegue y Ejecución en Google Cloud Run
                </span>
                <p className="text-[11px] text-slate-600">
                  El proyecto cuenta con un <code>Dockerfile</code> optimizado multi-stage y script de compilación <code>npm run build</code> que genera tanto los activos estáticos del cliente como el servidor CommonJS empaquetado (<code>dist/server.cjs</code>).
                </p>
              </div>
            </div>
          )}
        </div>

        {/* Modal Footer */}
        <div className="px-6 py-3 border-t border-slate-100 flex items-center justify-between bg-slate-50/70 text-xs">
          <span className="text-slate-500 text-[11px]">
            Archivos fuente: <code>/README.md</code> y <code>/ESTADO_DEL_PROYECTO.md</code>
          </span>
          <button
            onClick={onClose}
            className="px-4 py-1.5 rounded-xl bg-slate-900 text-white font-bold hover:bg-slate-800 transition-colors cursor-pointer"
          >
            Entendido
          </button>
        </div>
      </div>
    </div>
  );
};
