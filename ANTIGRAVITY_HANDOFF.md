# Guía de Continuación y Traspaso para Antigravity — Buhotech Sílabot

> Documento técnico de contexto, arquitectura, contratos de API, bugs conocidos y hoja de ruta para continuar y completar **Buhotech Sílabot** en **Google Antigravity**.

---

## 1. Resumen del Proyecto

**Buhotech Sílabot** es una aplicación web full-stack diseñada para crear, condensar, auditar y exportar sílabos universitarios bajo el modelo normativo de la **USMP (Universidad de San Martín de Porres)** y criterios **SUNEDU**.

Combina:
- **Motor Determinista (Sistema Base)**: valida horas lectivas/no lectivas, créditos, estructura canónica de 8 secciones, condensación estricta en 4 unidades, fórmula de evaluación `40% / 60%` y regla de redondeo `0.5`.
- **Agente IA Multi-Proveedor**: backend proxy en Express que invoca **Google Gemini** (`@google/genai`), **OpenAI**, **Anthropic Claude** y **DeepSeek** para redactar sumillas/competencias, auditar Taxonomía de Bloom, proponer tendencias de mercado 2025–2026 y ejecutar comparativas paralelas entre modelos.

---

## 2. Requisitos y Puesta en Marcha en Antigravity

### 2.1. Entorno requerido
- **Node.js**: `v22 LTS` (alineado con `Dockerfile` y `@types/node@^22.14.0`).
- **Puerto obligatorio**: `3000` (definido en `server.ts` y `Dockerfile`).
- **Gestor de paquetes**: `npm` (existe `bun.lock`, pero `package.json` y `Dockerfile` usan `npm`).

### 2.2. Variables de entorno
Crear un archivo `.env` en la raíz basado en `.env.example`:

```bash
GEMINI_API_KEY="tu_api_key_de_gemini"
APP_URL="http://localhost:3000"

# Opcionales (también pueden ingresarse desde el modal "Motores IA & Cloud" en la UI)
OPENAI_API_KEY=""
ANTHROPIC_API_KEY=""
DEEPSEEK_API_KEY=""
```

> **Nota de seguridad**: Las llamadas a proveedores de IA se ejecutan exclusivamente en `server.ts` (`/api/ai/*`). No exponer claves privadas con prefijo `VITE_`.

### 2.3. Comandos principales (`package.json`)
```bash
# 1. Instalar dependencias
npm install

# 2. Desarrollo full-stack (Express + Vite middlewares en puerto 3000)
npm run dev

# 3. Verificación de tipos TypeScript
npm run lint

# 4. Build de producción (Vite -> /dist y esbuild -> /dist/server.cjs)
npm run build

# 5. Ejecutar build de producción
npm start
```

---

## 3. Arquitectura y Mapa de Archivos

```text
/
├── server.ts                          # Servidor Express (puerto 3000), endpoints /api/* y middleware Vite / estáticos
├── Dockerfile                         # Build multi-stage Node 22 Alpine para Google Cloud Run
├── package.json                       # Scripts dev, build, start, lint
├── tsconfig.json                      # Configuración TypeScript (ES2022, react-jsx, alias @/*)
├── vite.config.ts                     # Vite 8 + @tailwindcss/vite + React
├── metadata.json                      # Identidad de la app y capability SERVER_SIDE_GEMINI_API
├── .env.example                       # Plantilla de variables de entorno
├── README.md                          # Documentación funcional y de usuario
├── ESTADO_DEL_PROYECTO.md             # Reporte de estado v1.0.0
└── src/
    ├── main.tsx                       # Punto de entrada React 19
    ├── App.tsx                        # Estado global (silabo, activeTab, activeProvider, apiConfigs) y llamadas fetch
    ├── index.css                      # Estilos globales Tailwind CSS v4 y reglas de impresión
    ├── types.ts                       # Todas las interfaces TS (SilaboData, AuditoriaPedagogica, etc.)
    ├── data/
    │   └── defaultSyllabus.ts         # Plantilla oficial base SILABO_EJEMPLO_USMP
    ├── utils/
    │   └── hoursAndCredits.ts         # calcularTotalesHoras() y validarCoherenciaHorasYCreditos()
    └── components/
        ├── Navbar.tsx                 # Navegación de 5 pestañas + acciones (Subir, Ejemplo, API, Docs, Imprimir)
        ├── SyllabusCoverSetupView.tsx # Pestaña 1: Portada, logotipo, datos base y arranque IA
        ├── OfficialSyllabusView.tsx   # Pestaña 2: Documento oficial de 8 secciones con edición e impresión
        ├── UniversityHeader.tsx       # Membrete institucional reutilizable en portada/sílabo
        ├── PedagogicalAuditView.tsx   # Pestaña 3: Balance de horas, Bloom y enfoque Siemens/Biggs
        ├── MarketTrendsView.tsx       # Pestaña 4: Tendencias de mercado y actualización APA 7ma
        ├── ModelComparisonView.tsx    # Pestaña 5: Benchmark multi-IA y adopción de propuesta
        ├── CloudAndApiKeyModal.tsx    # Modal de API keys y estado de Cloud Run
        ├── ImportSyllabusModal.tsx    # Modal de importación (.json o texto plano)
        └── ProjectDocumentationModal.tsx # Visor modal de documentación y auditoría in-app
```

---

## 4. Contratos de API Backend (`server.ts`)

| Método y Ruta | Entrada (`req.body`) | Respuesta actual | Uso en Frontend |
| :--- | :--- | :--- | :--- |
| `GET /api/health` | — | `{ status, cloud, geminiDefaultAvailable }` | Verificación de salud Cloud Run |
| `POST /api/ai/generate` | `{ provider, model, apiKey, systemInstruction, prompt, jsonMode }` | `{ success: true, text: string }` | `App.tsx` (edición, parseo, arranque) |
| `POST /api/ai/market-trends` | `{ asignatura, programa, apiKey, provider, model }` | `{ success: true, data: { diagnosticoActualidad, temasEmergentes, competenciasMercado, fuentesActualizadas } }` | `MarketTrendsView.tsx` vía `App.tsx` |
| `POST /api/ai/pedagogical-audit` | `{ silabo, apiKey, provider, model }` | `{ success: true, data: { puntajePedagogico, estado, analisisTaxonomiaBloom, analisisAlineamientoConstructivo, analisisHorasYCreditos, hallazgos, recomendacionesInmediatas } }` | **Pendiente de conectar en `App.tsx`** |
| `POST /api/ai/compare` | `{ modelsToCompare, modelIds, taskType, silaboContext, customInstruction }` | `{ success: true, results, evaluations }` | `ModelComparisonView.tsx` vía `App.tsx` |

---

## 5. Reglas de Negocio Inviolables (Modelo USMP / SUNEDU)

Cualquier cambio futuro en Antigravity debe preservar estas invariantes:

1. **8 Secciones Canónicas** (`SilaboData` en `src/types.ts`):
   - I. Datos Generales
   - II. Sumilla
   - III. Competencias y Capacidades
   - IV. Programación de Contenidos
   - V. Estrategias Metodológicas
   - VI. Recursos Didácticos
   - VII. Evaluación del Aprendizaje
   - VIII. Fuentes de Información
2. **Condensación exacta en 4 Unidades**: `programacionContenidos.unidades` siempre debe mantener 4 unidades modulares (1 a 4).
3. **Coherencia Matemática de Horas y Créditos** (`src/utils/hoursAndCredits.ts`):
   - El total declarado en `datosGenerales.horas` debe coincidir con la suma semanal en `programacionContenidos.unidades[].semanas[]`.
   - `creditos.total === creditos.teoria + creditos.practica` (ejemplo base: `4` créditos = `80` horas).
4. **Fórmula de Evaluación**: `40%` evaluación continua / `60%` tareas y casos aplicados, con `reglaMedioPunto: true` (`0.5` a favor del estudiante).
5. **Impresión Limpia**: Mantener la clase `.no-print` en controles de interfaz para que `window.print()` genere un PDF institucional limpio desde `OfficialSyllabusView`.

---

## 6. Deuda Técnica y Bugs Conocidos (Prioridad Alta para Resolver en Antigravity)

Durante la inspección del código actual (`src/App.tsx`, `server.ts`, `src/components/*`) se identificaron puntos concretos que requieren corrección inmediata antes de añadir nuevas funcionalidades:

### 6.1. Bugs de integración Frontend ↔ Backend
1. **Desajuste `data.text` vs `data.content` en `/api/ai/generate`**:
   - **Dónde**: `server.ts` línea `147` devuelve `{ success: true, text: output }`. Sin embargo, `src/App.tsx` lee `data.content` en:
     - `handleTriggerAIAction` (línea `185`)
     - `handleParseRawTextWithAI` (línea `407`)
     - `handleStartAIGeneration` (línea `509`)
   - **Impacto**: La respuesta real de la IA no se refleja al regenerar secciones, importar texto plano o crear un sílabo nuevo desde portada (cae en fallback).
   - **Solución**: Leer `const generated = data.text ?? data.content;` en `App.tsx` (y opcionalmente devolver `text` y `content` en `server.ts` o estandarizar a `text`), además de usar `jsonMode: true` en `/api/ai/generate` cuando se espera JSON.

2. **Desajuste de anidamiento en `/api/ai/market-trends`**:
   - **Dónde**: `server.ts` línea `221` responde `{ success: true, data: parsed }`. En `src/App.tsx` línea `227`, `handleSearchTrendsOnline` retorna `data` completo sin extraer `data.data`, mientras `MarketTrendsView.tsx` línea `80` espera `res.temasEmergentes`.
   - **Impacto**: Las tendencias devueltas por el backend no actualizan la lista en `MarketTrendsView`.
   - **Solución**: Devolver `data.data` en `handleSearchTrendsOnline` (o leer `res?.data?.temasEmergentes ?? res?.temasEmergentes`) y aprovechar también `competenciasMercado` y `fuentesActualizadas`.

3. **Endpoint `/api/ai/pedagogical-audit` desconectado en la UI**:
   - **Dónde**: `server.ts` línea `229` implementa la auditoría pedagógica estructurada, pero `src/App.tsx` línea `689` (`onRunAiAudit`) solo llama a `handleTriggerAIAction('sumilla', ...)`, y `PedagogicalAuditView.tsx` muestra conteos estáticos de verbos Bloom.
   - **Solución**: Conectar `onRunAiAudit` con `POST /api/ai/pedagogical-audit`, almacenar el resultado en estado y renderizar los `hallazgos`, `puntajePedagogico` y análisis real en `PedagogicalAuditView.tsx`.

4. **`handleTriggerAIAction` solo actualiza `sumilla`**:
   - **Dónde**: `src/App.tsx` líneas `188-199`. Si `sectionKey` es distinto de `'sumilla'` (competencias, unidades, estrategias, etc.), muestra el toast de éxito pero descarta el texto generado.
   - **Solución**: Mapear actualizaciones según `sectionKey` o abrir un modal de vista previa/aplicación.

### 6.2. Brechas funcionales actuales
5. **Modelos de IA y métricas del benchmark**:
   - En `server.ts` (`defaultCatalog`) y `App.tsx` (`availableModels`) figuran IDs como `gemini-3.8-flash` y `gemini-3.1-pro`. Verificar/actualizar contra los modelos vigentes en Google AI Studio / Gemini API (ej. `gemini-2.5-flash`, `gemini-2.5-pro`) y asegurarse de manejar errores de modelo inválido.
   - En `/api/ai/compare` (líneas `482-488`), cuando no hay API key usa plantillas estáticas y puntajes hardcodeados por proveedor (`alineamientoBloom`, `actualidadMercado`, `rigorPedagogico`). Conviene calcular métricas reales o mediante un juez LLM cuando haya API key activa.
6. **Importación de `.pdf` y `.docx`**:
   - `ImportSyllabusModal.tsx` usa `FileReader.readAsText(file)`, por lo que archivos binarios `.pdf` o `.docx` no se leen correctamente (solo `.json` y `.txt`). Se requiere integrar `pdfjs-dist` / `mammoth` o un parser en el backend Express.
7. **Persistencia y seguridad de claves**:
   - Actualmente `silabo` se guarda solo en `localStorage` (`syllabus_ai_current`) y `apiConfigs` vive en memoria React (se pierde al recargar).
   - Para uso multiusuario o institucional falta base de datos (**Firestore** o **Cloud SQL PostgreSQL**) y autenticación.

---

## 7. Hoja de Ruta Sugerida para Completar el Proyecto

### Fase 1 — Estabilización del Core (Corto plazo)
- [ ] Corregir contratos JSON en `/api/ai/generate` (`text` vs `content`) y `/api/ai/market-trends` (`data.data`).
- [ ] Conectar `PedagogicalAuditView.tsx` con `POST /api/ai/pedagogical-audit` y hacer dinámico el conteo de verbos de Bloom sobre el texto real de `silabo.competencias` y `unidades`.
- [ ] Ampliar `handleTriggerAIAction` en `OfficialSyllabusView` para aplicar mejoras de IA por sección (competencias, unidades, estrategias, evaluación).
- [ ] Verificar/parametrizar los IDs de modelos Gemini vigentes desde configuración o variables de entorno.
- [ ] Añadir suite básica de pruebas unitarias (por ejemplo con Vitest) para `src/utils/hoursAndCredits.ts` y parsers JSON.

### Fase 2 — Importación/Exportación Profesional (Mediano plazo)
- [ ] Soporte real de lectura para archivos `.pdf` y `.docx` en `ImportSyllabusModal.tsx` (ej. `mammoth` + `pdfjs-dist` o endpoint `/api/import/extract`).
- [ ] Exportación directa a `.docx` institucional (con `docx`) y descarga `.json` estructurada además de `window.print()`.
- [ ] Persistencia opcional de preferencias/claves de sesión cifradas o gestionadas estrictamente en backend.

### Fase 3 — Plataforma Institucional Multi-Usuario (Largo plazo)
- [ ] Persistencia en la nube (Firestore o PostgreSQL/Cloud SQL) para gestionar repositorios de sílabos por Facultad, Carrera y Semestre.
- [ ] Autenticación institucional (Google Workspace / Firebase Auth) con roles (Docente, Coordinador, Director Académico).
- [ ] Versionado de sílabos, historial de auditorías y firma/visado académico.
- [ ] Conector de exportación hacia LMS (Canvas / Moodle).

---

## 8. Prompt Inicial Recomendado para Antigravity

Puedes copiar y pegar este prompt al iniciar tu sesión en Antigravity con este repositorio abierto:

```text
Lee primero `ANTIGRAVITY_HANDOFF.md`, `README.md`, `server.ts`, `src/App.tsx` y `src/types.ts`.
Este proyecto es "Buhotech Sílabot" (React 19 + Vite 8 + Tailwind v4 + Express en puerto 3000 + @google/genai).

Antes de añadir nuevas features, realiza la Fase 1 de estabilización:
1. Corrige el mismatch entre `server.ts` y `src/App.tsx` en `/api/ai/generate` (`data.text` vs `data.content`) y en `/api/ai/market-trends` (`data.data.temasEmergentes`).
2. Conecta `PedagogicalAuditView.tsx` al endpoint real `POST /api/ai/pedagogical-audit` para mostrar hallazgos, puntaje y análisis de Bloom dinámicos.
3. Completa `handleTriggerAIAction` para soportar edición asistida por IA en todas las secciones del sílabo, manteniendo intactas las 8 secciones USMP, 4 unidades y la validación de `src/utils/hoursAndCredits.ts`.
4. Ejecuta `npm run lint` y `npm run build` para verificar cero errores.
```
