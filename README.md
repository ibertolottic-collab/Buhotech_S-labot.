# Buhotech Sílabot 🎓🤖

> **Plataforma Universitaria de Diseño, Condensación y Auditoría Curricular de Sílabos con Agente IA Multi-Modelo y Validación Matemática Normativa.**

![Buhotech Sílabot](https://lh3.googleusercontent.com/d/1OdufJ5QXGbxxhOjfyvDhfuM2gp-reMgi)

---

## 📌 1. Visión General del Proyecto

**Buhotech Sílabot** es una solución web full-stack de grado institucional diseñada para resolver las fallas recurrentes en la formulación de sílabos universitarios:
1. **Descuadre matemático de horas y créditos** respecto a la Ley Universitaria (SUNEDU) y la normativa USMP.
2. **Desactualización bibliográfica** y desconexión con el mercado laboral contemporáneo (2025–2026).
3. **Falta de rigor pedagógico** en la formulación de competencias (Taxonomía de Bloom y Alineamiento Constructivo de John Biggs).
4. **Alucinaciones o formatos heterogéneos** al usar modelos de lenguaje comerciales sin un sistema de reglas rector.

Para erradicar estos problemas, **Buhotech Sílabot** implementa una **Arquitectura Híbrida**: el **Sistema Base** actúa como un motor matemático y estructural inviolable, mientras que el **Agente IA** (alimentado vía API Key por Gemini, Claude, GPT-4o o DeepSeek) asume la investigación bibliográfica, el análisis de mercado y la redacción semántica.

---

## 🏛️ 2. División de Responsabilidades: Sistema Base vs. Agente IA vía API Key

| Dimensión Curricular | ¿Qué realiza el **Sistema Base (Buhotech Sílabot)**? *(Determinista)* | ¿Qué realiza el **Agente de IA vía API Key**? *(Semántico / Cognitivo)* |
| :--- | :--- | :--- |
| **Cálculo de Horas y Créditos** | **Inviolable y Exacto**: Aplica el cómputo algebraico oficial (ej. 4 créditos = exactamente 80 horas lectivas y no lectivas). La IA no inventa horas. | Distribuye las actividades formativas semanales respetando la carga fijada por el sistema. |
| **Estructura Oficial Canónica** | **Las 8 Secciones USMP**: Bloquea la estructura institucional canónica (I a VIII). | Redacta y sintetiza el contenido de cada una de las secciones normadas. |
| **Condensación Curricular** | **Bloqueo en 4 Unidades**: Garantiza la condensación en exactamente 4 Unidades Temáticas modulares (1 a 4). | Selecciona, sintetiza y prioriza los contenidos conceptuales, procedimentales y actitudinales. |
| **Fórmula de Evaluación** | **Fórmula Paramétrica**: Regla oficial (40% continua / 60% tareas y casos) con redondeo automático de medio punto (0.5) a favor del alumno. | Formula los criterios evaluativos auténticos, situaciones problemáticas y rúbricas. |
| **Sumilla y Competencias** | Valida el alineamiento de componentes (naturaleza, propósito formativo, unidades). | **Redacción de Alto Orden Cognitivo**: Articula la Taxonomía de Bloom en niveles superiores (Analizar, Evaluar, Diseñar, Formular). |
| **Literatura y Vanguardia** | Valida la estructura APA 7ma edición y la existencia de identificadores DOI. | **Prospección 2025–2026**: Rastrear literatura indexada (Scopus, SciELO, Redalyc) y competencias emergentes. |

---

## 🧩 3. Módulos Principales del Sistema

### 3.1. Portada & Configuración Curricular (`SyllabusCoverSetupView`)
- **Adaptación Visual de Membrete**: Selector de logotipo (Escudo Oficial USMP, carga de archivo local o URL remota) con motor de ajuste óptico automático (64px) o manual y filtro monocromático.
- **Previsualización en Vivo**: Renderizado en tiempo real del encabezado oficial universitario.
- **Configuración de Asignatura**: Definición de nombre, carrera, ciclo, semestre académico y modalidad (Presencial, Semipresencial, A distancia).
- **Asistente de Arranque IA**: Activación de prospección temática con un solo clic.

### 3.2. Sílabo Oficial USMP en Pantalla (`OfficialSyllabusView`)
- Visualización canónica de las **8 secciones normativas**:
  1. *Datos Generales* (código, ciclo, créditos, desglose de 8 tipos de horas, docentes con correo oficial).
  2. *Sumilla* (naturaleza, propósito, 4 unidades, exigencias).
  3. *Competencias y Capacidades* (general, 4 específicas medibles con Bloom, 4 capacidades operativas, contenidos actitudinales).
  4. *Programación de Contenidos en 4 Unidades* (semanas, conceptuales, procedimentales, actividades de aprendizaje sincrónicas y asincrónicas, horas lectivas y no lectivas).
  5. *Estrategias Metodológicas* (aprendizaje basado en problemas, casos, conectivismo).
  6. *Recursos Didácticos* (entornos virtuales, simuladores, bibliotecas digitales).
  7. *Evaluación del Aprendizaje* (ponderaciones oficiales, fórmula paramétrica y regla de redondeo).
  8. *Fuentes de Información* (bibliografía básica y complementaria contemporánea 2023-2026 en APA 7 con DOIs).
- **Edición Quirúrgica en Vivo**: Modificación directa de textos, horas, docentes y bibliografía.
- **Modo Impresión Oficial / PDF**: Hoja de estilos `@media print` optimizada para exportación institucional limpia sin elementos de UI web.

### 3.3. Auditoría Pedagógica y Factor de Horas (`PedagogyDashboard`)
- **Validador de Coherencia Matemática**: Auditoría en tiempo real del cuadre de horas:
  $$\text{Horas Totales} = \text{Teoría Lectiva} + \text{Teoría No Lectiva} + \text{Práctica Lectiva} + \text{Práctica No Lectiva}$$
  $$\text{Créditos Calculados} = \frac{\text{Horas Teoría Lectiva}}{16} + \frac{\text{Horas Práctica Lectiva}}{32} + \frac{\text{Horas No Lectivas}}{32}$$
- **Auditoría con IA**: Detección de verbos de acción según Bloom, verificación de alineamiento constructivo (Biggs) y recomendaciones de mejora inmediata.

### 3.4. Inteligencia de Mercado y Fuentes 2025–2026 (`MarketTrendsView`)
- Análisis de la vigencia de la asignatura en el mercado laboral peruano e internacional.
- Identificación de temas emergentes de alta demanda profesional.
- Integración automática de referencias bibliográficas vigentes con DOIs al sílabo.

### 3.5. Benchmark de Modelos de Frontera Multi-IA (`ModelComparisonView`)
- Comparativa en paralelo del producto generado por:
  - **Google Gemini 3.8 Flash / Pro**: Alta velocidad, razonamiento multimodal nativo, conectivismo y literatura contemporánea.
  - **Claude 3.5 Sonnet (Anthropic)**: Rigor académico de posgrado, coherencia lingüística y calibración de Taxonomía de Bloom.
  - **GPT-4o (OpenAI)**: Versatilidad práctica, diseño de situaciones problemáticas y casos situados.
  - **DeepSeek V3 / R1**: Deducción analítica, coherencia conceptual formal y densidad lógica.
- **Métricas de Evaluación Automática**:
  - Alineamiento Bloom (%)
  - Actualidad de Mercado 2026 (%)
  - Rigor Académico (%)
  - Cumplimiento de Reglas del Sistema Base (%)
- **Adopción Inmediata**: Botón para volcar la propuesta ganadora directamente sobre el Sílabo Oficial.

### 3.6. Importador Inteligente de Sílabos (`ImportSyllabusModal`)
- Carga de archivos (`.txt`, `.pdf`, `.docx`, `.json`) o pegado directo de texto en bruto.
- Extracción y normalización de la estructura curricular hacia el modelo canónico USMP asistida por IA.

---

## 🛠️ 4. Stack Tecnológico y Arquitectura Cloud

- **Frontend**: React 19, TypeScript, Tailwind CSS v4, Motion (`motion/react`), Lucide React.
- **Backend**: Node.js, Express, esbuild (bundle CommonJS de alto rendimiento en `dist/server.cjs`).
- **Integración IA**: `@google/genai` (SDK oficial Gemini), soporte multi-proveedor (OpenAI, Anthropic, DeepSeek).
- **Despliegue**: Nativo para **Google Cloud Run** en puerto `3000` con contenedor Dockerfile multi-stage.

---

## 🚀 5. Ejecución y Despliegue

### 5.1. Variables de Entorno (`.env.example`)
```bash
# Obligatorio para llamadas nativas de Gemini
GEMINI_API_KEY="AIzaSy..."

# Puerto de ejecución (gestionado por Cloud Run)
PORT=3000
```

### 5.2. Desarrollo Local
```bash
# Instalar dependencias
npm install

# Iniciar servidor de desarrollo (Express + Vite)
npm run dev
```

### 5.3. Compilación para Producción (Cloud Run)
```bash
# Construye el frontend en /dist y empaqueta el backend en /dist/server.cjs
npm run build

# Iniciar en modo producción
npm start
```

---

## 📄 6. Licencia y Créditos
- **Proyecto**: Buhotech Sílabot.
- **Diseño Normativo**: Adaptado al Modelo Curricular de la Universidad de San Martín de Porres (USMP) y normativas SUNEDU.
