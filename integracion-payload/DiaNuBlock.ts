import type { Block } from 'payload'

export const DiaNuBlock: Block = {
  slug: 'diaNu',
  interfaceName: 'DiaNuBlock',
  dbName: 'dia_nu',
  labels: { singular: 'Día Nu', plural: 'Módulos Día Nu' },
  fields: [
    { name: 'title', type: 'text', label: 'Título', required: true, defaultValue: 'Día Nu', maxLength: 40 },
    { name: 'venueLine', type: 'text', label: 'Segunda línea del título', required: true, defaultValue: 'en el MIDE', maxLength: 40 },
    { name: 'intro', type: 'textarea', label: 'Introducción', required: true, defaultValue: 'Explora cómo el dinero y la economía forman parte de las decisiones de todos los días.', maxLength: 120 },
    { name: 'admission', type: 'text', label: 'Texto de entrada', required: true, defaultValue: 'Entrada gratis', maxLength: 38 },
    { name: 'sponsorNote', type: 'text', label: 'Mensaje de patrocinio', required: true, defaultValue: 'La entrada va por cuenta de Nu.', maxLength: 100 },
    {
      name: 'dateISO',
      type: 'text',
      label: 'Fecha (AAAA-MM-DD)',
      required: true,
      defaultValue: '2026-12-13',
      validate: (value) => {
        if (/^\d{4}-\d{2}-\d{2}$/.test(value ?? '')) {
          const parsed = new Date(value + 'T00:00:00Z')
          if (!Number.isNaN(parsed.getTime()) && parsed.toISOString().slice(0, 10) === value) return true
        }
        return 'Escribe una fecha válida con el formato AAAA-MM-DD.'
      },
    },
    { name: 'hours', type: 'text', label: 'Horario visible', required: true, defaultValue: '09:00 a 18:00 h', maxLength: 50 },
    { name: 'address', type: 'text', label: 'Dirección', required: true, defaultValue: 'Tacuba 17, Centro Histórico', maxLength: 120 },
    { name: 'city', type: 'text', label: 'Ciudad', required: true, defaultValue: 'Ciudad de México', maxLength: 80 },
    {
      name: 'directionsUrl',
      type: 'text',
      label: 'Enlace Cómo llegar',
      required: true,
      defaultValue: 'https://www.google.com/maps/search/?api=1&query=19.4356584%2C-99.1383332',
      validate: (value) => {
        try {
          if (new URL(value ?? '').protocol === 'https:') return true
        } catch {
          return 'Escribe una URL HTTPS completa.'
        }
        return 'Escribe una URL HTTPS completa.'
      },
    },
  ],
}
