import versions from './versions.json' with { type: 'json' }
export { versions }
export const latest = versions.length - 1
export const scenes = {
  agenda: 'Recordatorios',
  clientes: 'Clientes',
  expedientes: 'Expedientes',
  ficha: 'Ficha',
}
export type Scene = keyof typeof scenes
export type Device = 'pc' | 'movil'
export const devices = { pc: 'Escritorio', movil: 'Móvil' }
export const prefix = (i: number) => String(versions[i].id).padStart(2, '0')
export const demo = (i: number) => (i === latest ? 'demo.html' : 'archive/v' + prefix(i) + '.html')
export const image = (i: number, scene: Scene, device: Device) =>
  'screenshots/' + prefix(i) + '-' + scene + '-' + device + '.png'
export const sprints = [
  { name: 'Clientes', task: 'Busca a María Demo y edita su ficha de contacto.' },
  { name: 'Expedientes', task: 'Abre la ficha de María Demo y consulta sus dos expedientes.' },
  { name: 'Fases', task: 'En Autorización de residencia, cambia el estado de una fase.' },
  { name: 'Recordatorios', task: 'Completa una tarea de hoy y comprueba el progreso del día.' },
]
export const palettes = {
  azul: 'Azul Barcelona',
  grafito: 'Grafito',
  mar: 'Marina',
  piedra: 'Pedrera',
  pino: 'Pino',
  tinta: 'Berenjena',
}
