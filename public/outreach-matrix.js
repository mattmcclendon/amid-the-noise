// Read the cohorts from the essay so the static and interactive figures agree.
const panel = document.querySelector('#outreach-matrix')
const table = panel.nextElementSibling
const stages = Array.from(table.tBodies[0].rows, row => {
  const [label, ...counts] = Array.from(row.cells, cell => cell.textContent.trim())
  return { label, counts: counts.map(Number) }
})
const questions = [
  'Who qualified for the list? Compare the two groups by role, company size and purchasing authority before comparing callers.',
  'Silence tells us very little about demand. Check the contact details, the timing and the messages each caller left.',
  'Did the work fall to a different department, or had these organizations already solved the problem?',
  'How often did the problem occur? Would a feature in an existing product have been sufficient?',
  'Which requirements prevented a trial? Look for a restriction shared by several organizations before changing the product.',
  'Did the people evaluating the product know who controlled the budget? Could they introduce us?',
  'What kept the remaining buyers from committing to a pilot? Ask about the timing, staffing and terms of the trial.'
]
const groups = ['Founder', 'Embedded operator', 'Both callers']
panel.setAttribute('role','group')
panel.setAttribute('aria-label','Explore the telephone outreach results')
panel.innerHTML = `
  <label>Calls made by <select>${[2,0,1].map(i => '<option value="'+i+'">'+groups[i]+'</option>').join('')}</select></label>
  <div class="om-instruction">Choose a row to see who reached that stage and what to ask next.</div>
  <div class="om-stages"></div>
  <div class="om-detail" role="status" aria-live="polite" aria-atomic="true"></div>`
const select = panel.querySelector('select')
const detail = panel.querySelector('.om-detail')
const list = panel.querySelector('.om-stages')
let stage = 1
const buttons = stages.map(({label},i) => {
  const button = document.createElement('button')
  button.type = 'button'
  button.innerHTML = '<span>'+label+'</span><b></b><span class="om-bar" aria-hidden="true"><i></i></span>'
  button.onclick = () => { stage = i; render() }
  list.append(button)
  return button
})
function render() {
  const group = Number(select.value)
  const counts = stages.map(row => row.counts[group])
  const initial = counts[0]
  buttons.forEach((button,i) => {
    const percentage = counts[i] / initial * 100
    button.setAttribute('aria-pressed', String(i === stage))
    button.querySelector('b').textContent = counts[i] + ' · ' + Math.round(percentage) + '%'
    button.querySelector('i').style.width = percentage + '%'
  })
  const count = counts[stage]
  const last = counts[Math.max(0,stage-1)]
  const delta = last - count
  const summary = stage === 0 ? 'Each caller started with 50 contacts.' :
    stage === 1 ? delta + ' did not return the call.' :
    delta + ' of the ' + last + ' people at the previous stage did not advance.'
  detail.innerHTML = '<strong>'+stages[stage].label+' · '+count+' of '+initial+'</strong><div>'+summary+'</div><div>'+questions[stage]+'</div>'
}
select.onchange = render
render()
const details = document.createElement('details')
const summary = document.createElement('summary')
summary.textContent = 'Compare both callers in the full table'
details.append(summary)
table.before(details)
details.append(table)
