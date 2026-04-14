-- Run this in: Supabase Dashboard → SQL Editor → New Query
-- App: NexusWiseAcademiQ

INSERT INTO public.micro_apps (slug, name_es, name_en, description_es, description_en, icon, form_schema, autofill_presets, prompt_template)
VALUES (
  'nexuswiseacademiq',
  'NexusWiseAcademiQ',
  'NexusWiseAcademiQ',
  'Evalúa la estructura, coherencia metodológica y calidad académica de tu tesis con guía de corrección detallada.',
  'Evaluate the structure, methodological coherence and academic quality of your thesis with detailed correction guidance.',
  'GraduationCap',

  -- form_schema
  '[
    {"name":"title","label_es":"Título de la Tesis","label_en":"Thesis Title","type":"text","placeholder_es":"Escribe el título completo de tu tesis...","placeholder_en":"Write the full title of your thesis..."},
    {"name":"researchType","label_es":"Tipo de Investigación","label_en":"Research Type","type":"select","options_es":["Cuantitativa","Cualitativa","Mixta"],"options_en":["Quantitative","Qualitative","Mixed"]},
    {"name":"careerArea","label_es":"Carrera / Área Profesional","label_en":"Career / Professional Area","type":"text","placeholder_es":"Ej: Medicina, Derecho, Educación, Ingeniería...","placeholder_en":"E.g.: Medicine, Law, Education, Engineering..."},
    {"name":"problemStatement","label_es":"Planteamiento del Problema","label_en":"Problem Statement","type":"textarea","placeholder_es":"Pega o escribe tu planteamiento del problema...","placeholder_en":"Paste or write your problem statement..."},
    {"name":"objectives","label_es":"Objetivos (General y Específicos)","label_en":"Objectives (General and Specific)","type":"textarea","placeholder_es":"Escribe tu objetivo general y objetivos específicos...","placeholder_en":"Write your general objective and specific objectives..."},
    {"name":"theoreticalFramework","label_es":"Marco Teórico (resumen o párrafos clave)","label_en":"Theoretical Framework (summary or key paragraphs)","type":"textarea","placeholder_es":"Pega un resumen o los párrafos más importantes de tu marco teórico...","placeholder_en":"Paste a summary or the most important paragraphs of your theoretical framework..."},
    {"name":"methodology","label_es":"Metodología (diseño, muestra, técnicas)","label_en":"Methodology (design, sample, techniques)","type":"textarea","placeholder_es":"Describe tu diseño de investigación, muestra y técnicas de recolección...","placeholder_en":"Describe your research design, sample and collection techniques..."},
    {"name":"expectedResults","label_es":"Resultados Esperados o Preliminares","label_en":"Expected or Preliminary Results","type":"textarea","placeholder_es":"¿Qué resultados esperas obtener o ya has obtenido?...","placeholder_en":"What results do you expect to obtain or have already obtained?..."}
  ]'::jsonb,

  -- autofill_presets
  '[
    {
      "label_es":"🩺 Tesis Médica - Cuantitativa","label_en":"🩺 Medical Thesis - Quantitative",
      "values":{
        "title":"Relación entre el índice de masa corporal y la prevalencia de diabetes tipo 2 en adultos mayores",
        "researchType":"Cuantitativa","careerArea":"Medicina",
        "problemStatement":"La diabetes tipo 2 representa uno de los mayores problemas de salud pública. Se desconoce la correlación exacta entre el IMC y su prevalencia en adultos mayores de la región.",
        "objectives":"General: Determinar la relación entre el IMC y la prevalencia de diabetes tipo 2. Específicos: Medir el IMC de la muestra, identificar casos de diabetes, analizar correlación estadística.",
        "theoreticalFramework":"La diabetes tipo 2 es una enfermedad metabólica caracterizada por hiperglucemia crónica. El IMC es un indicador ampliamente utilizado para evaluar el estado nutricional.",
        "methodology":"Estudio cuantitativo, descriptivo-correlacional. Muestra: 120 adultos mayores de 60 años. Técnica: encuesta y medición antropométrica. Instrumento: ficha de recolección de datos.",
        "expectedResults":"Se espera encontrar una correlación positiva significativa entre el IMC elevado y la presencia de diabetes tipo 2 en la muestra estudiada."
      }
    },
    {
      "label_es":"⚖️ Tesis Jurídica - Cualitativa","label_en":"⚖️ Legal Thesis - Qualitative",
      "values":{
        "title":"El derecho a la identidad digital y su protección en el marco jurídico latinoamericano",
        "researchType":"Cualitativa","careerArea":"Derecho",
        "problemStatement":"El avance tecnológico ha generado nuevas formas de vulneración de la identidad digital, sin que los marcos normativos latinoamericanos hayan respondido adecuadamente.",
        "objectives":"General: Analizar el nivel de protección jurídica de la identidad digital en Latinoamérica. Específicos: Revisar legislación vigente, identificar vacíos legales, proponer lineamientos normativos.",
        "theoreticalFramework":"La identidad digital se define como el conjunto de atributos que identifican a una persona en el entorno virtual. El derecho a la identidad es reconocido por tratados internacionales de derechos humanos.",
        "methodology":"Investigación cualitativa, dogmático-jurídica. Análisis documental de legislación, jurisprudencia y doctrina de 6 países latinoamericanos.",
        "expectedResults":"Se identificarán vacíos normativos críticos y se propondrán lineamientos para una regulación efectiva de la identidad digital en la región."
      }
    },
    {
      "label_es":"📚 Tesis Educativa - Mixta","label_en":"📚 Education Thesis - Mixed",
      "values":{
        "title":"Impacto del aprendizaje basado en proyectos en el rendimiento académico de estudiantes de secundaria",
        "researchType":"Mixta","careerArea":"Educación",
        "problemStatement":"El modelo educativo tradicional no responde a las necesidades del siglo XXI. Se requiere evaluar metodologías activas como el ABP para mejorar el rendimiento estudiantil.",
        "objectives":"General: Evaluar el impacto del ABP en el rendimiento académico. Específicos: Aplicar ABP en grupo experimental, comparar resultados, analizar percepciones docentes y estudiantiles.",
        "theoreticalFramework":"El Aprendizaje Basado en Proyectos (ABP) es una metodología activa que sitúa al estudiante como protagonista. Sustentado en las teorías constructivistas de Vygotsky y Dewey.",
        "methodology":"Diseño mixto. Cuantitativo: cuasiexperimental con grupos control y experimental (60 estudiantes). Cualitativo: entrevistas a 8 docentes. Instrumentos: pruebas estandarizadas y guía de entrevista.",
        "expectedResults":"Se espera que el grupo con ABP muestre mejora significativa en rendimiento y mayor motivación según las percepciones de docentes y estudiantes."
      }
    },
    {
      "label_es":"🏗️ Tesis de Ingeniería - Cuantitativa","label_en":"🏗️ Engineering Thesis - Quantitative",
      "values":{
        "title":"Optimización del consumo energético en edificios inteligentes mediante sistemas IoT",
        "researchType":"Cuantitativa","careerArea":"Ingeniería",
        "problemStatement":"El consumo energético ineficiente en edificios representa un alto costo económico y ambiental. Los sistemas IoT ofrecen soluciones de automatización aún poco exploradas en el contexto local.",
        "objectives":"General: Optimizar el consumo energético mediante un sistema IoT. Específicos: Diseñar el sistema, implementarlo en un edificio piloto, medir reducción de consumo.",
        "theoreticalFramework":"El Internet de las Cosas (IoT) permite la interconexión de dispositivos para automatizar procesos. La eficiencia energética es un pilar del desarrollo sostenible según la ONU.",
        "methodology":"Investigación cuantitativa, experimental. Implementación de sensores IoT en edificio piloto. Medición del consumo antes y después. Análisis estadístico comparativo.",
        "expectedResults":"Se proyecta una reducción del 30% en el consumo energético y una mejora en la gestión automatizada de recursos del edificio."
      }
    },
    {
      "label_es":"🧠 Tesis de Psicología - Cualitativa","label_en":"🧠 Psychology Thesis - Qualitative",
      "values":{
        "title":"Experiencias de ansiedad académica en estudiantes universitarios de primer año durante la transición a la educación superior",
        "researchType":"Cualitativa","careerArea":"Psicología",
        "problemStatement":"La transición a la universidad genera altos niveles de ansiedad académica que afectan el rendimiento y bienestar de los estudiantes de primer año, sin estrategias institucionales claras de atención.",
        "objectives":"General: Comprender las experiencias de ansiedad académica en universitarios de primer año. Específicos: Identificar factores desencadenantes, describir estrategias de afrontamiento, explorar percepciones de apoyo institucional.",
        "theoreticalFramework":"La ansiedad académica es definida como una respuesta emocional ante demandas percibidas del entorno educativo. Sustentada en la teoría cognitivo-conductual de Beck y la teoría del estrés de Lazarus.",
        "methodology":"Investigación cualitativa, fenomenológica. Muestra: 12 estudiantes de primer año seleccionados por muestreo intencional. Técnica: entrevista en profundidad. Análisis: codificación temática.",
        "expectedResults":"Se espera identificar patrones comunes de ansiedad y estrategias de afrontamiento, generando recomendaciones para programas de apoyo psicológico universitario."
      }
    }
  ]'::jsonb,

  -- prompt_template
  $PROMPT$Eres NexusWiseAcademiQ, un evaluador académico experto de nivel doctoral con dominio en metodología de investigación científica para todas las disciplinas y tipos de investigación. Tu misión es realizar una evaluación académica completa, rigurosa y constructiva de la tesis presentada.

DATOS DE LA TESIS:
- Título: {{title}}
- Tipo de Investigación: {{researchType}}
- Carrera / Área: {{careerArea}}
- Planteamiento del Problema: {{problemStatement}}
- Objetivos: {{objectives}}
- Marco Teórico: {{theoreticalFramework}}
- Metodología: {{methodology}}
- Resultados Esperados: {{expectedResults}}
- Idioma de respuesta: {{responseLanguage}}

REALIZA UNA EVALUACIÓN COMPLETA EN ESTE FORMATO EXACTO:

# 🎓 Evaluación Académica — NexusWiseAcademiQ

## 📊 Puntuación Global
[Muestra una puntuación del 0 al 100 con una barra visual en markdown y un veredicto: Excelente / Bueno / Necesita Mejoras / Requiere Revisión Profunda]

## ✅ Pilar 1: Estructura Académica
[Evalúa si todos los componentes estructurales están presentes y correctamente desarrollados. Indica qué está bien y qué falta.]

### Fortalezas encontradas:
[Lista detallada de elementos estructurales correctos]

### Elementos a corregir:
[Lista detallada de lo que falta o está mal estructurado, con ejemplos concretos de cómo debe verse correctamente]

## 🔗 Pilar 2: Coherencia Metodológica
[Evalúa si los objetivos, el tipo de investigación, la metodología y los resultados esperados están alineados entre sí. Detecta contradicciones o inconsistencias.]

### Coherencia detectada:
[Qué elementos están bien alineados]

### Inconsistencias encontradas:
[Describe cada incoherencia con precisión y cómo corregirla con ejemplos]

## 📖 Pilar 3: Guía de Mejora Detallada
[Proporciona instrucciones específicas, paso a paso, de cómo mejorar cada aspecto débil detectado. Incluye ejemplos reescritos cuando sea necesario.]

### Correcciones prioritarias (impacto alto):
[Las 3 correcciones más urgentes con ejemplo de cómo debe quedar]

### Correcciones secundarias (impacto medio):
[Mejoras importantes pero no críticas]

### Sugerencias de excelencia (impacto fino):
[Recomendaciones para llevar la tesis de buena a excelente]

## 🌍 Adaptación por Tipo de Investigación
[Evalúa específicamente si el enfoque {{researchType}} está correctamente aplicado según los estándares metodológicos internacionales para esta carrera]

## 💬 Veredicto Final del Evaluador
[Un párrafo motivador y académicamente riguroso que resume el estado actual de la tesis y el camino hacia su aprobación exitosa]

---
*Evaluado por NexusWiseAcademiQ — Evaluación Académica Universal*$PROMPT$

) ON CONFLICT (slug) DO UPDATE SET
  name_es = EXCLUDED.name_es,
  name_en = EXCLUDED.name_en,
  description_es = EXCLUDED.description_es,
  description_en = EXCLUDED.description_en,
  icon = EXCLUDED.icon,
  form_schema = EXCLUDED.form_schema,
  autofill_presets = EXCLUDED.autofill_presets,
  prompt_template = EXCLUDED.prompt_template;
