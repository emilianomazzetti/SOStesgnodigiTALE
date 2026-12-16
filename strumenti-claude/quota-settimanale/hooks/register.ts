import type { Register, SessionRateLimit } from 'claude-code'

const NAMES: Record<string, string> = {
  seven_day: 'Settimana',
  five_hour: '5 ore',
  spend_limit: 'Spesa',
}

function when(iso?: string): string {
  if (!iso) return ''
  const t = Date.parse(iso)
  if (isNaN(t)) return ''
  const d = new Date(t + 3600_000) // ora italiana (inverno)
  const p = (n: number) => String(n).padStart(2, '0')
  return ` (reset ${p(d.getUTCDate())}/${p(d.getUTCMonth() + 1)} ${p(d.getUTCHours())}:${p(d.getUTCMinutes())})`
}

function line(limits: SessionRateLimit[], long: boolean): string | undefined {
  if (limits.length === 0) return undefined
  const order = ['seven_day', 'five_hour']
  const sorted = [...limits].sort(
    (a, b) => (order.indexOf(a.kind) + 99) % 100 - (order.indexOf(b.kind) + 99) % 100,
  )
  return sorted
    .map(l => {
      const left = Math.max(0, Math.round((100 - l.percentUsed) * 10) / 10)
      return `${NAMES[l.kind] ?? l.kind}: resta ${left}%${long ? when(l.resetsAt) : ''}`
    })
    .join(' · ')
}

export const register: Register = on => {
  on('session.start', async ($, e, next) => {
    await $.command.register({
      name: 'quota',
      description: 'Mostra la quota settimanale e delle 5 ore rimasta',
    })
    const { rateLimits } = await $.session.usage()
    $.ui.status(line(rateLimits, false))
    return next(e)
  })

  on('session.measure', ($, e, next) => {
    $.ui.status(line(e.rateLimits, false))
    return next(e)
  })

  on('prompt.submit', async ($, e, next) => {
    if (/^\s*\/?quota\s*$/i.test(e.text)) {
      const { rateLimits } = await $.session.usage()
      const info = line(rateLimits, true) ?? 'nessun dato ancora disponibile'
      return next({ ...e, text: e.text + '\n\n[Dati letti dalla mod quota-settimanale: ' + info + ']' })
    }
    return next(e)
  })

  on('command.run', { command: 'quota' }, async $ => {
    const { rateLimits } = await $.session.usage()
    return {
      text:
        line(rateLimits, true) ??
        'Nessun dato ancora: il valore arriva dopo la prima risposta del modello (e solo con un abbonamento).',
    }
  })
}
