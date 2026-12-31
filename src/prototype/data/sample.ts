import { day, uid } from '../services/format'
import { PHASES, type Database } from '../types/records'

type ClientSeed = [
  id: string,
  name: string,
  user: string,
  phone: string,
  notes: string,
  docType?: string,
  doc?: string,
]

type CaseSeed = [
  id: string,
  client: string,
  title: string,
  area: string,
  start: number,
  end: number | null,
  phases: string[],
  notes?: string,
]

type ReminderSeed = [
  id: string,
  title: string,
  caseId: string,
  offset: number,
  time: string,
  notice: number,
  done?: boolean,
]

export function sampleFor(stage: number): Database {
  const clientSeeds: ClientSeed[] = [
    [
      'c1',
      'María Demo',
      'maria',
      '000 000 001',
      'Prefiere que la contactemos por correo electrónico.',
      'DNI',
      'DNI-DEMO',
    ],
    ['c2', 'Javier Demo', 'javier', '000 000 002', 'Disponible por las mañanas.'],
    ['c3', 'Clara Demo', 'clara', '000 000 003', ''],
    ['c4', 'Daniel Demo', 'daniel', '000 000 004', ''],
    ['c5', 'Elena Demo', 'elena', '000 000 005', ''],
    ['c6', 'Pablo Demo', 'pablo', '000 000 006', ''],
  ]
  const clients = clientSeeds.map(([id, name, user, phone, notes, docType = '', doc = '']) => ({
    id,
    name,
    phone,
    notes,
    email: user + '.demo@example.com',
    docType,
    doc,
    active: id !== 'c4',
    createdAt: day(-104),
  }))
  const caseSeeds: CaseSeed[] = [
    [
      'e1',
      'c1',
      'Autorización de residencia',
      'Extranjería',
      -38,
      null,
      [
        'Entrevista inicial',
        'Recogida de documentación',
        'Presentación de la solicitud',
        'Seguimiento de la resolución',
      ],
      'Falta el certificado de empadronamiento. María Demo enviará una copia por correo. Revisar la fecha de expedición antes de presentar la solicitud.',
    ],
    [
      'e2',
      'c2',
      'Reclamación de cantidad',
      'Civil',
      -26,
      null,
      ['Revisión de la documentación', 'Redacción de la demanda', 'Presentación'],
    ],
    [
      'e3',
      'c3',
      'Renovación de residencia',
      'Extranjería',
      -15,
      null,
      ['Preparación de la solicitud', 'Entrega de documentación'],
    ],
    ['e4', 'c4', 'Consulta de arrendamiento', 'Civil', -94, -50, ['Consulta inicial']],
    ['e5', 'c1', 'Consulta de nacionalidad', 'Extranjería', -102, -48, []],
    [
      'e6',
      'c5',
      'Convenio regulador',
      'Familia',
      -21,
      null,
      ['Primera visita', 'Redacción del borrador', 'Revisión con la clienta'],
    ],
    [
      'e7',
      'c6',
      'Revisión de contrato',
      'Laboral',
      -5,
      null,
      ['Revisión de cláusulas', 'Entrega del informe'],
    ],
  ]
  const cases = caseSeeds.map(([id, client, title, area, start, end, phases, notes = ''], i) => ({
    id,
    client,
    title,
    ref: 'DEMO-' + String(i + 1).padStart(3, '0'),
    area,
    openedOn: day(start),
    closedOn: end === null ? '' : day(end),
    notes,
    phases: phases.map((name, j) => ({
      id: uid(),
      name,
      status:
        PHASES[end !== null ? 2 : Math.min(2, Math.max(0, 1 + (i === 0 || i === 5 ? 1 : 0) - j))],
    })),
  }))
  const reminderSeeds: ReminderSeed[] = [
    ['r1', 'Pedir certificado de empadronamiento', 'e1', -2, '', 2],
    ['r2', 'Llamar a Javier Demo para revisar la documentación', 'e2', 0, '10:30', 0],
    ['r3', 'Enviar borrador del convenio', 'e6', 0, '13:00', 1],
    ['r4', 'Comprobar el estado de la solicitud', 'e1', 0, '', 0],
    ['r5', 'Revisar documentación para la renovación', 'e3', 2, '09:30', 3],
    ['r6', 'Confirmar cita con Pablo Demo', 'e7', 5, '12:00', 1],
    ['r7', 'Enviar correo de bienvenida', 'e2', -3, '', 0, true],
    ['r8', 'Preparar la hoja de encargo', 'e7', 0, '09:00', 0, true],
  ]
  const reminders = reminderSeeds.map(
    ([id, title, caseId, offset, time, notice, done = false]) => ({
      id,
      title,
      caseId,
      date: day(offset),
      time,
      notice,
      done,
      doneOn: done ? day(offset) : '',
    }),
  )
  if (stage < 4) reminders.length = 0
  if (stage < 3) cases.forEach((e) => (e.phases = []))
  if (stage < 2) cases.length = 0
  return { version: 1, clients, cases, reminders }
}
