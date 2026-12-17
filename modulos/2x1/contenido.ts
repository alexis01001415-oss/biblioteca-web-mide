export type Promocion = {
  saludo: string
  invitacion: string
  anio: string
  regalo: string
  instruccion: string
  inicio: string
  fin: string
  desde: string
  hasta: string
  url?: string
  boton: string
}

export const promocion: Promocion = {
  saludo: '¡Cierra bien el año y',
  invitacion: 'comienza mejor el',
  anio: '2027!',
  regalo: 'Es nuestro regalo para ti.',
  instruccion: 'Presenta tu boleto digital en la entrada para aplicar tu 2x1',
  inicio: '2026-12-19',
  fin: '2027-01-03',
  desde: '19 de diciembre',
  hasta: '3 de enero de 2027',
  url: 'https://boletos.mide.org.mx/',
  boton: 'Comprar boletos en línea',
}
