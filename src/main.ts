import './style.css'
import { writeSave } from './core/save'
import { Game, type Mode, type Phase, type Result } from './game'
import { loadModels } from './jet/aircraft'
import { formatTime } from './sim/race'
import { MAP_IDS, MAPS, type MapId } from './world/maps'

const $ = <T extends HTMLElement = HTMLElement>(id: string) => document.getElementById(id) as T
const css = (h: number) => `#${h.toString(16).padStart(6, '0')}`

function broken(title: string, text: string) {
  $('loading').hidden = true
  for (const id of ['menu', 'paused', 'results', 'touch']) $(id).hidden = true
  $<HTMLDialogElement>('settings').close()
  document.body.classList.remove('flying')
  $('broken').hidden = false
  $('broken-title').textContent = title
  $('broken-text').textContent = text
  $('reload').focus()
}
$('reload').onclick = () => location.reload()

async function boot() {
  const probe = document.createElement('canvas').getContext('webgl2')
  if (!probe) {
    broken(
      '3D를 사용할 수 없어요',
      '이 브라우저에서는 게임을 그릴 수 없어요. 최신 Chrome, Edge, Firefox 또는 Safari에서 하드웨어 가속을 켜고 다시 시도해 보세요.',
    )
    return
  }
  probe.getExtension('WEBGL_lose_context')?.loseContext()

  const game = new Game($<HTMLCanvasElement>('view'), $<HTMLCanvasElement>('hud'))
  $('view').addEventListener('webglcontextlost', (e) => {
    e.preventDefault()
    game.halt()
    broken(
      '그래픽 연결이 끊겼어요',
      '그래픽 장치가 응답하지 않아요. 새로고침해도 비행 기록은 그대로 남아요.',
    )
  })
  const { settings } = game.save
  const bar = (n: number) => {
    $('loading-bar').style.scale = `${n} 1`
  }
  let picked: MapId = 'ember'
  const saved = new URLSearchParams(location.search).get('map') as MapId | null
  if (saved && MAPS[saved]) picked = saved

  // --- Menu ---
  const modes: Record<Mode, { name: string; line: string; record: () => string }> = {
    free: {
      name: '자유 비행',
      line: '시간 제한 없이 명소 5곳 탐험.',
      record: () => `${game.save.found[picked]?.length ?? 0} / 5곳 발견`,
    },
    race: {
      name: '게이트 레이스',
      line: '게이트 경주. 저공 비행으로 가속 충전.',
      record: () =>
        game.save.best[picked] ? `최고 ${formatTime(game.save.best[picked]!.time)}` : '기록 없음',
    },
    sortie: {
      name: '공중전',
      line: '적 편대 4차례. 마지막에는 에이스.',
      record: () => (game.save.score[picked] ? `최고 ${game.save.score[picked]}` : '기록 없음'),
    },
  }
  const mapButtons = MAP_IDS.map((id, i) => {
    const b = document.createElement('button')
    b.type = 'button'
    b.setAttribute('role', 'radio')
    b.dataset.map = id
    b.append(MAPS[id].name)
    const hour = document.createElement('span')
    hour.textContent = MAPS[id].hour
    b.append(hour)
    b.onclick = () => {
      game.audio.unlock()
      if (id !== picked) void choose(id)
    }
    b.onkeydown = (e) => {
      const d = { ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1 }[e.key]
      if (!d) return
      e.preventDefault()
      const next = mapButtons[(i + d + MAP_IDS.length) % MAP_IDS.length]
      next.focus()
      next.click()
    }
    $('maps').append(b)
    return b
  })
  const records = new Map<Mode, HTMLElement>()
  for (const [mode, m] of Object.entries(modes) as [Mode, (typeof modes)['free']][]) {
    const b = document.createElement('button')
    b.type = 'button'
    b.dataset.mode = mode
    const name = document.createElement('strong')
    name.textContent = m.name
    const line = document.createElement('span')
    line.textContent = m.line
    const record = document.createElement('span')
    records.set(mode, record)
    b.append(name, line, record)
    b.onclick = () => {
      if (game.phase !== 'menu') return
      game.audio.unlock()
      game.audio.click()
      game.input.lock()
      void game.play(mode)
    }
    $('modes').append(b)
  }
  const describe = () => {
    const def = MAPS[picked]
    $('map-name').textContent = def.name
    $('map-blurb').textContent = def.blurb
    document.documentElement.style.setProperty('--ink', css(def.palette.ink))
    document.documentElement.style.setProperty('--paper', css(def.palette.paper))
    mapButtons.forEach((b, i) => {
      const on = MAP_IDS[i] === picked
      b.setAttribute('aria-checked', String(on))
      b.tabIndex = on ? 0 : -1
    })
    for (const [mode, el] of records) el.textContent = modes[mode].record()
  }
  let queued: MapId | null = null
  let busy = false
  /** Quick changes of mind only load the last place asked for. */
  const choose = async (id: MapId) => {
    picked = id
    queued = id
    describe()
    if (busy) return
    busy = true
    try {
      while (queued) {
        const next: MapId = queued
        queued = null
        await game.toMenu(next)
      }
    } finally {
      busy = false
    }
  }

  // --- Screens follow the game's phase ---
  const show = (phase: Phase, result?: Result) => {
    document.body.classList.toggle('flying', phase === 'flying' || phase === 'crashed')
    $('menu').hidden = !(phase === 'menu' || (phase === 'loading' && busy))
    $('paused').hidden = phase !== 'paused'
    $('results').hidden = phase !== 'results'
    shownAt = performance.now()
    showPads()
    for (const el of document.querySelectorAll<HTMLElement>('.arms'))
      el.hidden = game.mode !== 'sortie'
    if (phase === 'menu') describe()
    if (phase === 'paused') $('resume').focus()
    if (phase === 'results' && result) {
      const race = result.mode === 'race'
      $('result-title').textContent = race
        ? result.record
          ? '최고 기록 갱신'
          : '레이스 완료'
        : result.won
          ? '공중전 승리'
          : '격추당했어요'
      $('result-figure').textContent = race ? formatTime(result.time!) : String(result.score)
      const missed = result.missed ? `${result.missed}개 놓침. ` : ''
      $('result-note').textContent = race
        ? `${missed}${result.record ? '다음 비행에는 이 기록의 고스트가 나타나요.' : `최고 기록: ${formatTime(result.best!)}.`}`
        : `${result.kills}기 격추. ${result.record ? '최고 점수를 갱신했어요.' : `최고 기록: ${result.best}.`}`
      $('retry').focus()
    }
  }
  game.onPhase = show
  $('resume').onclick = () => game.resume()
  $('again').onclick = $('retry').onclick = () => game.restart()
  $('leave').onclick = $('done').onclick = () => void choose(game.map)

  // --- Settings ---
  const dialog = $<HTMLDialogElement>('settings')
  const volume = $<HTMLInputElement>('volume')
  const sensitivity = $<HTMLInputElement>('sensitivity')
  const invert = $<HTMLInputElement>('invert')
  const quality = [...document.querySelectorAll<HTMLInputElement>('[name=quality]')]
  const open = () => {
    game.audio.unlock()
    volume.value = String(settings.muted ? 0 : settings.volume)
    sensitivity.value = String(settings.sensitivity)
    invert.checked = settings.invert
    for (const q of quality) q.checked = q.value === settings.quality
    dialog.showModal()
  }
  $('open-settings').onclick = $('paused-settings').onclick = open
  volume.oninput = () => {
    settings.volume = Number(volume.value)
    settings.muted = false
    game.audio.applyVolume()
  }
  sensitivity.oninput = () => {
    settings.sensitivity = Number(sensitivity.value)
  }
  invert.onchange = () => {
    settings.invert = invert.checked
  }
  for (const q of quality) q.onchange = () => game.setQuality(q.value)
  dialog.onclose = () => writeSave(game.save)

  // --- Touch buttons ---
  for (const b of document.querySelectorAll<HTMLElement>('#touch button')) {
    const { hold, tap, roll } = b.dataset
    b.onpointerdown = (e) => {
      e.preventDefault()
      if (hold) {
        b.setPointerCapture(e.pointerId)
        game.input.press(hold, true)
      }
      if (roll) game.input.requestRoll(game.input.controls.steerX < 0 ? -1 : 1)
      if (tap) game.input.onAction(tap as 'camera' | 'pause')
    }
    if (hold) b.onpointerup = b.onpointercancel = () => game.input.press(hold, false)
  }
  const showPads = () => {
    $('touch').hidden = !(
      game.input.usingTouch &&
      (game.phase === 'flying' || game.phase === 'crashed')
    )
  }
  game.input.onDevice = () => {
    showPads()
    game.measurePads()
  }

  // --- Gamepad on menus ---
  let shownAt = 0
  game.input.onMenu = (move) => {
    // A thumb still working the guns must not press the first button that appears.
    if (performance.now() - shownAt < 600) return
    const root = $<HTMLDialogElement>('settings').open ? $('settings') : $('ui')
    const all = [...root.querySelectorAll<HTMLElement>('button, input')].filter(
      (e) => e.offsetParent && e.tabIndex >= 0,
    )
    const at = all.indexOf(document.activeElement as HTMLElement)
    if (move === 0 && at >= 0) all[at].click()
    else all[at < 0 ? 0 : (at + (move || 1) + all.length) % all.length]?.focus()
  }

  describe()
  try {
    await Promise.all([document.fonts.load('18px Handjet'), loadModels((n) => bar(n * 0.25))])
    game.ready()
    await game.stage.load(picked, (n) => bar(0.25 + n * 0.75))
    game.start()
    await choose(picked)
  } catch (error) {
    console.error(error)
    broken(
      '불러오지 못했어요',
      '일부 데이터를 받지 못했어요. 인터넷 연결을 확인하고 새로고침하세요.',
    )
    return
  }
  $('loading').hidden = true
  // A handle for the automated checks and for poking at the game while developing.
  if (import.meta.env.DEV || new URLSearchParams(location.search).has('test'))
    Object.assign(window, { lowSun: game })
}
void boot()
