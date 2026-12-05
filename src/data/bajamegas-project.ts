import type { HomeLanguage } from './home-copy';
import type { ProjectBook } from './projects';
const shared = {
  "id": "bajamegas",
  "spineClass": "s3",
  "spineLabel": "Bajamegas",
  "bands": 2,
  "color": "#657249",
  "title": "Bajamegas"
} as const;
const copy = {
  "es": {
    "ariaLabel": "Abrir proyecto: Bajamegas",
    "tag": "Producto propio · web · 2026",
    "subtitle": "archivos grandes, herramientas chicas, menos vueltas",
    "summary": "Una caja de herramientas gratuita para convertir documentos, editar PDF, comprimir videos y preparar ebooks, sin enviar los archivos a un servidor.",
    "sections": {
      "context": "Bajamegas nació de una necesidad cotidiana: resolver tareas con archivos sin pagar una suscripción ni saltar entre herramientas. Empezó como compresor de videos y evolucionó hacia un espacio para documentos, PDF, ebooks y audio.",
      "challenge": "Trabajar con documentos extensos y formatos muy distintos sin backend implica cuidar la memoria, preservar el orden del contenido y comunicar qué puede conservar cada conversión.",
      "role": "Es un producto propio. Definí los flujos, el alcance de las herramientas, las decisiones de experiencia y los criterios de calidad, con foco en resolver necesidades concretas.",
      "decisions": "Procesamiento local en el navegador con bibliotecas JavaScript de versiones fijas y carga de modelos cuando corresponde. Los PDF largos se leen en tandas de 500 páginas; se pueden reunir en un único EPUB. OCR para escaneos, utilidades PDF y guía para Kobo. Las conversiones de texto no reproducen necesariamente el diseño original. Algunas dependencias necesitan conexión.<br><br><a href=\"https://romicaubarrere.github.io/bajamegas/\" target=\"_blank\" rel=\"noopener noreferrer\">Probar Bajamegas ↗</a> · <a href=\"https://github.com/romicaubarrere/bajamegas\" target=\"_blank\" rel=\"noopener noreferrer\">Ver repositorio y documentación ↗</a>",
      "results": "La documentación del proyecto registra una prueba de un PDF de 1.201 páginas convertido a un único EPUB, con el texto en el orden original, y pruebas de OCR, edición y transcripción. La precisión del OCR y la compatibilidad dependen del archivo y del navegador; no se verificó Safari físico."
    }
  },
  "en": {
    "ariaLabel": "Open project: Bajamegas",
    "tag": "Own product · web · 2026",
    "subtitle": "big files, small tools, fewer steps",
    "summary": "A free toolkit for document conversion, PDF editing, video compression and ebook preparation, without uploading user files to a server.",
    "sections": {
      "context": "Bajamegas grew out of an everyday need: handling files without a subscription or switching between tools. It began as a video compressor and expanded to documents, PDFs, ebooks and audio.",
      "challenge": "Processing long documents and varied formats without a backend requires careful memory management, preserving content order and explaining what each conversion can retain.",
      "role": "It is my own product. I defined flows, feature scope, experience decisions and quality criteria around practical needs.",
      "decisions": "Local browser processing with version-pinned JavaScript libraries and on-demand model loading. Long PDFs are read in batches of 500 pages and can become a single EPUB. OCR for scanned pages, PDF utilities and a Kobo guide are included. Text conversions may not preserve original layout. Some dependencies require connectivity.<br><br><a href=\"https://romicaubarrere.github.io/bajamegas/\" target=\"_blank\" rel=\"noopener noreferrer\">Try Bajamegas ↗</a> · <a href=\"https://github.com/romicaubarrere/bajamegas\" target=\"_blank\" rel=\"noopener noreferrer\">View repository and documentation ↗</a>",
      "results": "The project documentation records a 1,201-page PDF converted into one EPUB with text in its original order, alongside OCR, editing and transcription tests. OCR accuracy and compatibility depend on the file and browser; physical Safari testing is not documented."
    }
  },
  "pt": {
    "ariaLabel": "Abrir projeto: Bajamegas",
    "tag": "Produto próprio · web · 2026",
    "subtitle": "arquivos grandes, ferramentas pequenas, menos etapas",
    "summary": "Uma caixa de ferramentas gratuita para converter documentos, editar PDF, comprimir vídeos e preparar ebooks, sem enviar arquivos a um servidor.",
    "sections": {
      "context": "O Bajamegas nasceu de uma necessidade cotidiana: lidar com arquivos sem pagar assinatura ou alternar entre ferramentas. Começou como compressor de vídeos e evoluiu para documentos, PDFs, ebooks e áudio.",
      "challenge": "Processar documentos extensos e formatos variados sem backend exige cuidar da memória, preservar a ordem do conteúdo e explicar o que cada conversão consegue manter.",
      "role": "É um produto próprio. Defini fluxos, escopo, decisões de experiência e critérios de qualidade com foco em necessidades práticas.",
      "decisions": "Processamento local no navegador com bibliotecas JavaScript de versões fixas e carregamento de modelos sob demanda. PDFs longos são lidos em lotes de 500 páginas e podem gerar um único EPUB. Inclui OCR para digitalizações, ferramentas PDF e guia para Kobo. Conversões de texto podem não preservar o layout original. Algumas dependências precisam de conexão.<br><br><a href=\"https://romicaubarrere.github.io/bajamegas/\" target=\"_blank\" rel=\"noopener noreferrer\">Experimentar Bajamegas ↗</a> · <a href=\"https://github.com/romicaubarrere/bajamegas\" target=\"_blank\" rel=\"noopener noreferrer\">Ver repositório e documentação ↗</a>",
      "results": "A documentação registra um PDF de 1.201 páginas convertido em um EPUB único, com texto na ordem original, além de testes de OCR, edição e transcrição. A precisão do OCR e a compatibilidade dependem do arquivo e navegador; testes em Safari físico não foram documentados."
    }
  }
};
export function bajamegasProjectFor(lang: HomeLanguage): ProjectBook { return {...shared,...copy[lang]}; }
