const board = document.getElementById('prototype-demo')
board.innerHTML = `
  <header><strong>Paper prototype</strong><button type="button">Reset</button></header>
  Move a card with the arrows. Lift a tab to see what’s underneath.
  <ol aria-label="Homepage modules"></ol>
  <div role="status"></div>`
const list = board.querySelector('ol')
const statusLine = board.querySelector('[role=status]')
const cards = [
  ['Weather', 'Sunny · 72°F', 'San Francisco', 'Tomorrow · Fog early, clearing by noon.'],
  ['Mail', '2 unread messages', 'Inbox', 'Sam · Lunch on Friday?','Lee · New sketches'],
  ['News', '1 new headline', 'Local news', 'City library expands weekend hours.']
].map(([name,summary,label,...lines]) => {
  const li = document.createElement('li')
  li.innerHTML = `<div><strong>${name}</strong><span>${summary}</span></div>
    <button type="button" aria-label="Move ${name} up">↑</button>
    <button type="button" aria-label="Move ${name} down">↓</button>
    <details><summary>${label}</summary><div>${lines.join('<br>')}</div></details>`
  li.querySelectorAll('button').forEach((button,i) => {
    button.onclick = () => {
      const other = i ? li.nextElementSibling : li.previousElementSibling
      if (!other) return
      if (i) other.after(li)
      else other.before(li)
      update()
      const buttons = li.querySelectorAll('button')
      ;(button.disabled ? buttons[1-i] : button).focus()
      statusLine.textContent = name + ' moved to position ' + ([...list.children].indexOf(li)+1) + ' of 3.'
    }
  })
  return li
})
function update() {
  for (const card of cards) {
    const [up,down] = card.querySelectorAll('button')
    up.disabled = card === list.firstElementChild
    down.disabled = card === list.lastElementChild
  }
}
list.append(...cards)
update()
board.querySelector('header button').onclick = () => {
  list.append(...cards)
  for (const tab of list.querySelectorAll('details')) tab.open = false
  update()
  statusLine.textContent = 'Original order restored. All tabs closed.'
}
