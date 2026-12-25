// The essay's comparison table remains available without JavaScript.
const figure = document.querySelector('#customer-runway')
const fallback = figure.nextElementSibling
const revenue = 100000
const number = value => value.toLocaleString('en-US', {maximumFractionDigits: 2})
const dollars = value => '$' + number(value)
const months = value => value === Infinity ? 'No cash burn' : number(value) + (value === 1 ? ' month' : ' months')
const scenarios = ['A', 'B']
figure.setAttribute('role', 'group')
figure.setAttribute('aria-label', 'Compare runway after losing one customer')
figure.innerHTML = `
  <p>Each company starts with $100,000 in monthly revenue. Change the assumptions, then remove the largest account from each.</p>
  <div class="cr-grid">${scenarios.map((id,i) => `
    <fieldset>
      <legend>Company ${id}</legend>
      <label>Paying customers<input type="number" min="1" max="1000000" required value="${i ? 5 : 10000}"></label>
      <label>Largest share (%)<input type="number" min="0" max="100" step="any" required value="${i ? 20 : 0.01}"></label>
      <button type="button" class="cr-even">Split revenue equally</button>
      <label>Monthly expenses ($)<input type="number" min="0" max="10000000" required value="120000"></label>
      <label>Cash available ($)<input type="number" min="0" max="100000000" required value="240000"></label>
    </fieldset>`).join('')}
  </div>
  <div class="cr-actions">
    <button type="button" class="cr-toggle">Remove largest customers</button>
    <button type="button" class="cr-reset">Reset</button>
  </div>
  <div role="status" class="cr-status"></div>
  <div class="cr-grid cr-results"></div>
  <details><summary>How the figures work</summary>
  <p>Monthly cash burn is expenses minus revenue. Runway is cash divided by monthly burn, assuming no other changes. When revenue covers expenses, cash does not run down. Bars compare remaining runway with each company’s starting runway. Figures are rounded for display.</p></details>`
const results = figure.querySelector('.cr-results')
const status = figure.querySelector('.cr-status')
const toggle = figure.querySelector('.cr-toggle')
const fields = Array.from(figure.querySelectorAll('fieldset'))
let removed = false

function update() {
  const reports = []
  const problems = []
  fields.forEach((field,i) => {
    const inputs = Array.from(field.querySelectorAll('input'))
    const [count,share,cost,cash] = inputs.map(input => input.valueAsNumber)
    const company = 'Company ' + scenarios[i]
    inputs[1].setCustomValidity('')
    if (inputs[0].validity.valid && share < 100 / count - 1e-10) {
      inputs[1].setCustomValidity('The largest share must be at least the average. Use “Split revenue equally” to set it.')
    }
    const invalid = inputs.find(input => !input.validity.valid)
    if (invalid) {
      problems.push(company + ', ' + invalid.labels[0].textContent + ': ' + invalid.validationMessage)
      return
    }
    const loss = Math.abs(share - 100 / count) < 1e-10 ? revenue / count : revenue * share / 100
    const sales = removed ? revenue - loss : revenue
    const burn = cost - sales
    const runway = burn > 0 ? cash / burn : Infinity
    const initial = cost > revenue ? cash / (cost - revenue) : Infinity
    const width = initial === Infinity || initial === 0 ? null : 100 * runway / initial
    reports.push({company, count: count - Number(removed), loss, sales, burn, runway, initial, width})
  })
  toggle.disabled = problems.length > 0
  toggle.textContent = removed ? 'Restore both customers' : 'Remove largest customers'
  if (problems.length) {
    status.textContent = problems.join(' ')
    results.replaceChildren()
    return
  }
  status.textContent = (removed ? 'After the loss' : 'Starting runway') + ' · ' +
    reports.map(r => r.company + ' ' + months(r.runway)).join(' · ')
  results.innerHTML = reports.map(r => `
    <div class="cr-card">
      <strong>${r.company}</strong>
      <div class="cr-amount">${months(r.runway)}</div>
      ${r.width === null ? '' : '<div class="cr-track" aria-hidden="true"><div style="width:' + r.width + '%"></div></div>'}
      <dl>
        <dt>Customers</dt><dd>${number(r.count)}</dd>
        <dt>${removed ? 'Revenue lost' : 'Revenue at risk'}</dt><dd>${dollars(r.loss)}</dd>
        <dt>Monthly revenue</dt><dd>${dollars(r.sales)}</dd>
        <dt>${r.burn >= 0 ? 'Monthly burn' : 'Monthly surplus'}</dt><dd>${dollars(Math.abs(r.burn))}</dd>
        <dt>Initial runway</dt><dd>${months(r.initial)}</dd>
      </dl>
    </div>`).join('')
}
fields.forEach(field => {
  const [count, share] = field.querySelectorAll('input')
  function split() {
    if (count.validity.valid) share.value = String(100 / count.valueAsNumber)
    update()
  }
  count.oninput = split
  field.querySelector('.cr-even').onclick = split
})
figure.oninput = update
toggle.onclick = () => { removed = !removed; update() }
figure.querySelector('.cr-reset').onclick = () => {
  figure.querySelectorAll('input').forEach(input => { input.value = input.defaultValue })
  removed = false
  update()
}
update()
fallback.hidden = true
