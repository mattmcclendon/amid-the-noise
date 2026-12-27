// These illustrations run entirely in the reader’s browser. No purchases or experiments.
function mount(id, number, title, description, content) {
  const host = document.getElementById('kb-' + id)
  host.className = 'kb'
  host.setAttribute('role', 'group')
  host.setAttribute('aria-labelledby', host.id + '-title')
  host.innerHTML = `<div class="kb-index">Figure 0${number} &nbsp; / &nbsp; Interactive</div>
    <div class="kb-heading" id="${host.id}-title">${title}</div>
    <div class="kb-instructions">${description}</div>${content}`
  return host
}

function options(host, label, items, render) {
  const bar = host.querySelector('.kb-controls')
  bar.setAttribute('role','group')
  bar.setAttribute('aria-label',label)
  const buttons = items.map(item => {
    const b = document.createElement('button')
    b.type = 'button'
    b.textContent = item
    bar.append(b)
    b.onclick = () => select(item)
    return b
  })
  function select(item) {
    buttons.forEach(b => b.setAttribute('aria-pressed',String(b.textContent === item)))
    render(item)
  }
  select(items[0])
}

const phone = mount('phone',1,'The 87 Percent Difference',
  'Switch between the two layouts. Only the location of Buy Now changes.',
  `<div class="kb-controls"></div>
   <div class="kb-screen">
    <div class="kb-brand">MOBILE &nbsp; / &nbsp; 01</div>
    <div class="kb-ad"><div>Meet the One.<small>Calls, email and music in your pocket.</small></div>
    <svg aria-hidden="true" width="88" height="124" viewBox="0 0 88 124">
    <rect x="9" y="2" width="70" height="120" rx="12" fill="#202634" stroke="#abb1bc" stroke-width="3"/>
    <path d="M15 17h58v81H15z" fill="#8cc7d5"/><path d="M15 80Q48 24 73 28V98H15" fill="#346880"/>
    <path d="M15 95Q36 57 73 69V98H15" fill="#163856"/><circle cx="44" cy="110" r="6" fill="#626d7b"/><path d="M34 10h20" stroke="white" stroke-width="2"/>
    </svg></div>
    <div class="kb-position"><span>Buy Now</span></div>
   </div>
   <details><summary>What changed in the results?</summary>With the button on the right, 87% more unique individuals entered the purchase funnel. That tells us how many more people started, without telling us how many finished or why they clicked.</details>
   <small>Illustrative reconstruction. The product and copy are fictional.</small>`)
options(phone,'Button position',['Original · Left','Revised · Right'],choice => {
  phone.querySelector('.kb-position').style.justifyContent = choice.endsWith('Right') ? 'flex-end' : 'flex-start'
})

const shelf = mount('shelf',2,'Something You Can Afford',
  'Change the merchandise at the end of the aisle. Watch what happens to the prices.',
  `<div class="kb-controls"></div>
  <div class="kb-aisle">
   <div><div class="kb-sku tires"></div><b>Tires</b>$160</div>
   <div><div class="kb-sku batteries"></div><b>Batteries</b>$145</div>
   <div class="kb-cap"><div class="kb-sku"></div><b></b>$4</div>
  </div>
  <div class="kb-note" role="status"></div>
  <small>Illustrative products and prices. The placement was observed. The shopper’s motivation is a hypothesis.</small>`)
options(shelf,'Endcap assortment',['Automotive','Unrelated'],choice => {
  const auto = choice === 'Automotive'
  shelf.querySelector('.kb-cap b').textContent = auto ? 'Car wax' : 'Candle'
  shelf.querySelector('.kb-cap .kb-sku').className = 'kb-sku ' + (auto ? 'wax' : 'candle')
  shelf.querySelector('.kb-note').textContent = auto ?
    'The $4 tin fits the department. It also looks inexpensive beside a $145 battery.' :
    'The $4 candle has little to do with the car. It offers the same contrast in price.'
})

const tests = [
 ['Price','$24','$23.99','Does pricing just below a whole dollar change how many people add the candle to their cart?'],
 ['Payment','Pay in full','4 payments of $6','Does a smaller installment amount change the number of purchases?'],
 ['Inventory','In stock','Only 18 left','If there really are 18 left, does displaying the count shorten the time to checkout?'],
 ['Shipping','Shipping calculated at checkout','Free shipping at $35','Do shoppers spend more to qualify for free shipping?'],
 ['Placement','Matches below the description','Matches beside the candle','Are more people adding matches when the two products appear together?']
]
const shop = mount('shop',3,'The Experiments You Never See',
 'Choose a test. Compare two versions of the same fictional store.',
 `<div class="kb-controls"></div><div class="kb-pair"></div>
 <div class="kb-note" role="status"></div>
 <small>Each comparison isolates one decision. These examples use invented inventory and pricing. No test is running here.</small>`)
options(shop,'Store experiment',tests.map(t => t[0]),choice => {
  const index = tests.findIndex(t => t[0] === choice)
  shop.querySelector('.kb-pair').innerHTML = [1,2].map(version => {
    const row = i => `<div class="${index === i ? 'kb-highlight' : ''}">${tests[i][index === i ? version : 1]}</div>`
    const matches = '<div class="kb-matches">+ Matches $3</div>'
    const beside = index === 4 && version === 2
    return `<div class="kb-store"><div class="kb-index">Version ${version === 1 ? 'A' : 'B'}</div>
    <div class="kb-product"><div class="kb-sku candle"></div>${beside ? matches : ''}</div>
    <b>Cedar candle</b>${row(0)}${row(1)}${row(2)}${row(3)}
    <div>Amber glass · 8 oz</div>${beside ? '' : matches}</div>`
  }).join('')
  shop.querySelector('.kb-note').textContent = tests[index][3]
})
