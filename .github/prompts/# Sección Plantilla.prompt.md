---
mode: ask
---
Especificaciones Técnicas: Constructor de Plantillas

Proyecto: AgentDocs
Stack Técnico: Next.js (App Router), React, shadcn/ui, Tailwind CSS
Componente: FormBuilder (Constructor de Plantillas)

1. Objetivo del Componente

Crear una interfaz de usuario (UI) intuitiva y visualmente atractiva que permita a los docentes (usuarios) construir sus propias plantillas de generación de contenido cuando hagan click al botón agregar “nueva plantilla”. El usuario debe poder definir un icono, título, descripción, etiquetas y una serie de campos de formulario (prompts).

2. Estructura General y Layout

El componente principal (FormBuilder) se centrará en un layout de una sola columna (max-w-2xl mx-auto) para mantener la simplicidad y el enfoque.

/app/dashboard/templates/new/page.jsx  <- (Ruta de ejemplo) adaptarlo a la estructura real del proyecto
 components/
   template-builder/
     FormBuilder.jsx       <- (Componente principal orquestador)
     BasicInfoCard.jsx     <- (Componente para Icono, Título, Desc, Tags)
     IconSelectorPopover.jsx <- (Popover para seleccionar icono)
     FormFields.jsx        <- (Componente para gestionar los campos)
     FieldCard.jsx         <- (Componente para un campo individual)


3. Estado Principal (FormBuilder.tsx) nombre ejemplo adaptarlo al proyecto

Este componente orquestador gestionará el estado completo de la plantilla.

import { useState } from 'react';

// ...
const [selectedIcon, setSelectedIcon] = useState(iconList[0]); // iconList definido globalmente
const [title, setTitle] = useState("");
const [description, setDescription] = useState("");
const [tags, setTags] = useState([]);
const [fields, setFields] = useState([]);
// ...


4. Desglose de Componentes

4.1. Cabecera (Header)

Componentes shadcn: Button.

Layout: Un div con flex justify-between items-center.

Botón "Volver a Plantillas": Button con variant="ghost". Usa lucide-react (<ChevronLeftIcon />). Navega de vuelta al dashboard.

Botón "Probar Plantilla": Button con variant="outline". Abre el UseTemplateModal (ver agentdocs_app.jsx para la lógica del modal).

Botón "Guardar Plantilla": Button con variant="default". Ejecuta la lógica de guardado y redirige al dashboard.

4.2. BasicInfoCard.jsx

Este componente es un Card de shadcn/ui que agrupa la información de identificación de la plantilla.

Componentes shadcn: Card, CardContent, CardHeader.

4.2.1. Icono y Título/Descripción

Layout: Un flex con gap-6. A la izquierda el IconSelectorPopover, a la derecha el Título y Descripción.

IconSelectorPopover.jsx:

Trigger: Un Button con variant="ghost" estilizado como un cuadrado (w-20 h-20). Muestra el selectedIcon.emoji o un ImageIcon de lucide-react como placeholder.

Componente shadcn: Popover (<PopoverTrigger> y <PopoverContent>).

Contenido (PopoverContent): Un grid (grid-cols-6) de botones (Button con variant="outline") que renderizan cada emoji de iconList.

Lógica: Al hacer clic en un icono del grid, se llama a onSelect(icon) (pasado por props) y se cierra el popover.

Título (Click-to-Edit):

Estado: const [editingTitle, setEditingTitle] = useState(false).

Lógica:

Si editingTitle es false: Renderizar un div (o h3) estilizado. Si title está vacío, mostrar un span con className="text-muted-foreground" que diga "Título de la Plantilla".

Si editingTitle es true: Renderizar un Input de shadcn/ui.

Eventos: onClick en el div activa setEditingTitle(true). onBlur y onKeyDown("Enter") en el Input activan setEditingTitle(false).

Descripción (Click-to-Edit):

Igual que el Título, pero usando un Textarea de shadcn/ui y el placeholder "Describe brevemente para qué sirve esta plantilla.".

4.2.2. Etiquetas (Tags)

Layout: Un div con className de Input de shadcn/ui para simular un campo de texto que contiene Badges.

Componente shadcn: Badge.

Lógica:

Se mapea el array tags del estado.

Cada tag se renderiza como un <Badge>.

Color Dinámico: Aplicar un className dinámico al Badge usando la función getTagColor(tag) (ver agentdocs_app.jsx para la implementación del hash).

Eliminar Tag: Cada Badge contiene un pequeño botón con XIconSmall (lucide-react) que llama a removeTag(tag).

Añadir Tag: Un <input> transparente (bg-transparent border-0 focus-visible:ring-0) al final del contenedor. onKeyDown("Enter") llama a addTag(tagInput).

4.3. FormFields.jsx

Esta sección gestiona la lista de campos de formulario.

4.3.1. Cabecera de Campos

Layout: flex justify-between items-center.

Título: h3 ("Campos del Formulario").

Botón "Añadir Campo": Button de shadcn/ui. Usa lucide-react (<PlusIcon />).

Lógica: onClick llama a addField(), que añade un nuevo objeto al array fields en el estado principal.

4.3.2. Estado Vacío

Lógica: Si fields.length === 0, renderizar un div con border-dashed y un mensaje centrado (ej. "No hay campos aún. Haz clic en 'Añadir Campo' para comenzar.").

4.3.3. FieldCard.jsx (Lista de Campos)

Lógica: Se mapea el array fields y se renderiza un FieldCard por cada field.

Props: field (el objeto), removeField (función), updateField (función).

Componente shadcn: Card.

Layout (Dentro del Card):

Cabecera: Label ("Nombre del Campo") y un Button (variant="ghost", size="icon") con TrashIcon (lucide-react). onClick llama a removeField(field.id).

Input (Nombre): Input de shadcn/ui.

value={field.label}.

onChange={(e) => updateField(field.id, "label", e.target.value)}.

placeholder="Ej. Tema de la lección, Grado".

Indicación (Prompt Oculto):

Label ("Indicación (Prompt Oculto)").

Componente shadcn: Tooltip (<TooltipProvider>, <Tooltip>, <TooltipTrigger>, <TooltipContent>).

Trigger: Un InfoIcon (lucide-react).

Contenido: Texto explicativo (ej. "Proporciona información o instrucciones a la IA...").

Textarea (Prompt): Textarea de shadcn/ui.

value={field.hiddenPrompt}.

onChange={(e) => updateField(field.id, "hiddenPrompt", e.target.value)}.

placeholder="Instrucciones para la IA...".

Estructura actual del proyecto:
.
├── actions
│   └── user.ts
├── app
│   ├── (auth)
│   │   ├── callback
│   │   │   ├── loading.tsx
│   │   │   └── page.tsx
│   │   ├── layout.tsx
│   │   ├── sign-in
│   │   │   └── [[...sign-in]]
│   │   │       └── page.tsx
│   │   └── sign-up
│   │       └── [[...sign-up]]
│   │           └── page.tsx
│   ├── (demo)
│   │   ├── account
│   │   │   └── [[...account]]
│   │   │       └── page.tsx
│   │   ├── dashboard
│   │   │   └── page.tsx
│   │   ├── layout.tsx
│   │   └── templates
│   │       └── page.tsx
│   ├── globals.css
│   ├── icon.ico
│   ├── layout.tsx
│   ├── opengraph-image.png
│   ├── page.tsx
│   └── twitter-image.png
├── components
│   ├── admin-panel
│   │   ├── admin-panel-layout.tsx
│   │   ├── collapse-menu-button.tsx
│   │   ├── content-layout.tsx
│   │   ├── footer.tsx
│   │   ├── menu.tsx
│   │   ├── navbar.tsx
│   │   ├── sheet-menu.tsx
│   │   ├── sidebar-toggle.tsx
│   │   ├── sidebar.tsx
│   │   └── user-nav.tsx
│   ├── demo
│   │   └── placeholder-content.tsx
│   ├── mode-toggle.tsx
│   ├── providers
│   │   └── theme-provider.tsx
│   ├── templates
│   │   ├── create-template-card.tsx
│   │   ├── delete-confirm-dialog.tsx
│   │   ├── search-input.tsx
│   │   ├── tags-filter.tsx
│   │   └── template-card.tsx
│   └── ui
│       ├── alert-dialog.tsx
│       ├── avatar.tsx
│       ├── badge.tsx
│       ├── breadcrumb.tsx
│       ├── button.tsx
│       ├── card.tsx
│       ├── checkbox.tsx
│       ├── collapsible.tsx
│       ├── dropdown-menu.tsx
│       ├── input.tsx
│       ├── label.tsx
│       ├── loading.tsx
│       ├── popover.tsx
│       ├── radio-group.tsx
│       ├── scroll-area.tsx
│       ├── separator.tsx
│       ├── sheet.tsx
│       ├── switch.tsx
│       ├── toast.tsx
│       ├── toaster.tsx
│       └── tooltip.tsx
├── data
│   └── mock-templates.ts
├── hooks
│   ├── use-sidebar.ts
│   ├── use-store.ts
│   ├── use-templates.ts
│   └── use-toast.ts
├── lib
│   ├── menu-list.ts
│   ├── prisma.ts
│   ├── tag-colors.ts
│   └── utils.ts
├── middleware.ts
└── types
    └── template.ts

