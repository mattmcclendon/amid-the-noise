// Enhance the published tables in place, keeping the original examples available offline.
function panel(host, title) {
  host.className = 'eir'
  host.setAttribute('role', 'group')
  host.setAttribute('aria-label', title)
  const status = document.createElement('div')
  status.setAttribute('role', 'status')
  const reset = document.createElement('button')
  reset.type = 'button'
  reset.textContent = 'Reset example'
  host.append(status, reset)
  return { status, reset }
}

function review(host) {
  const table = host.nextElementSibling
  const { status, reset } = panel(host, 'Review responsibilities')
  const scenarios = {
    'Enterprise software': [
      'Independent buyers describe the same obstacle.',
      'A pilot team completes its first approved deployment.',
      'A second buyer has begun procurement.',
      'The budget covers the security review and sales cycle.',
      'A team member owns the next implementation.',
      'The founders can document how pilots convert to contracts.'
    ],
    'Consumer subscription': [
      'Returning subscribers can explain why they came back.',
      'New users complete the core task without help.',
      'Paid renewals continue after an introductory offer ends.',
      'The team knows how long it takes to recover acquisition costs.',
      'Support staff can resolve common issues independently.',
      'The founders can show retention by signup month.'
    ]
  }
  const picker = document.createElement('select')
  picker.setAttribute('aria-label', 'Business model')
  for (const name of Object.keys(scenarios)) picker.add(new Option(name, name))
  const hint = document.createElement('div')
  hint.textContent = 'Choose a business model. For each milestone, indicate who can carry the work forward today.'
  host.prepend(hint, picker)
  const areas = Array.from(table.tBodies[0].rows, row => {
    const [name, progress, evidence] = Array.from(row.cells, cell => cell.textContent)
    const title = document.createElement('strong')
    title.textContent = name
    const milestone = document.createElement('div')
    const choice = document.createElement('select')
    choice.setAttribute('aria-label', name)
    for (const item of ['Not assessed', 'Operator needed', 'Team can lead']) choice.add(new Option(item, item))
    const detail = document.createElement('details')
    const summary = document.createElement('summary')
    summary.textContent = 'Evidence to look for'
    detail.append(summary, progress + ' ' + evidence)
    const section = document.createElement('div')
    section.className = 'eir-area'
    section.append(title, milestone, choice, detail)
    status.before(section)
    return { name, milestone, choice }
  })
  table.hidden = true
  const saved = new Map()
  function update() {
    saved.set(picker.value, areas.map(a => a.choice.selectedIndex))
    const pending = areas.filter(a => !a.choice.selectedIndex).length
    const needs = areas.filter(a => a.choice.selectedIndex === 1).map(a => a.name.toLowerCase())
    status.textContent = (needs.length ? 'Still depends on the operator for ' + needs.join(', ') + '.' : 'No dependencies marked.') +
      (pending ? ' Remaining to assess: ' + pending + ' of 6.' : ' Review the evidence with the team before agreeing on a departure date.')
  }
  function show() {
    areas.forEach(({ milestone, choice }, i) => {
      milestone.textContent = scenarios[picker.value][i]
      choice.selectedIndex = saved.get(picker.value)?.[i] ?? 0
    })
    update()
  }
  picker.onchange = show
  areas.forEach(a => a.choice.onchange = update)
  reset.textContent = 'Clear this assessment'
  reset.onclick = () => { saved.delete(picker.value); show() }
  show()
}

function calculator(host) {
  const assumptions = host.nextElementSibling
  const results = assumptions.nextElementSibling
  const { status, reset } = panel(host, 'Engagement cost calculator')
  const dollars = new Intl.NumberFormat('en-US', {style:'currency', currency:'USD', maximumFractionDigits:0})
  const money = n => dollars.format(n)
  const pct = n => n + '%'
  const fields = [
    [100000, 600000, 10000, 300000, money],
    [1, 24, 1, 9, n => n === 1 ? '1 month' : n + ' months'],
    [10, 100, 5, 75, pct],
    [500000, 20000000, 250000, 5000000, money],
    [1, 100, 1, 20, pct]
  ]
  const controls = fields.map(([min,max,step,value,format], i) => {
    const label = document.createElement('label')
    const name = assumptions.tBodies[0].rows[i].cells[0].textContent
    const valueLabel = document.createElement('strong')
    const input = document.createElement('input')
    Object.assign(input, {type:'range', min, max, step, value})
    input.setAttribute('aria-label', name)
    label.append(name, valueLabel, input)
    status.before(label)
    return () => {
      const n = input.valueAsNumber
      valueLabel.textContent = format(n)
      input.setAttribute('aria-valuetext', format(n))
      return n
    }
  })
  const note = document.createElement('div')
  note.textContent = 'Adjust the assumptions. Utilization is the share of paid time spent on assignments across the portfolio.'
  host.prepend(note)
  const rows = Array.from(results.tBodies[0].rows)
  results.tHead.rows[0].cells[1].textContent = 'Estimate'
  status.append(results)
  assumptions.hidden = true
  function calculate() {
    const [annual, months, utilization, investment, ownership] = controls.map(read => read())
    const direct = annual * months / 12
    const allocated = direct * 100 / utilization
    const ratio = (allocated * 100 / investment).toLocaleString('en-US', {maximumFractionDigits:2})
    rows[3].cells[0].textContent = 'Additional company value required to recover the allocated cost at ' + pct(ownership) + ' ownership'
    const values = [money(direct), money(allocated), pct(ratio), money(allocated * 100 / ownership)]
    rows.forEach((row, i) => { row.cells[1].textContent = values[i] })
  }
  host.oninput = calculate
  reset.onclick = () => {
    host.querySelectorAll('input').forEach((input, i) => { input.value = fields[i][3] })
    calculate()
  }
  calculate()
}
review(document.getElementById('operator-review'))
calculator(document.getElementById('operator-cost'))
