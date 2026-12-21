{
const el=id=>document.getElementById(id), mode=()=>document.querySelector('input[name=mode]:checked').value
const info={Exclude:['Column omitted','The five existing fields still answer the weather question. No email or matching key travels with the record.'],Hash:['customer_email = 8cd2… (illustrative hash)','Six fields. Matching hashes can link transactions to one another. Hashing alone does not make the records anonymous.'],Include:['customer_email = sample@example.org','Six fields. Anyone with access to this column can read the address. The original analysis has no use for it.']}
function preview(){
 const m=mode()
 el('heading').textContent='Destination preview'
 el('value').textContent=info[m][0]
 el('effect').textContent=info[m][1]
 el('approval').hidden=true
 el('check').checked=false
 el('apply').disabled=true
 el('log').textContent=''
}
el('choices').onchange=preview
el('review').onclick=()=>{
 const extra=mode()!=='Exclude'
 el('approval').hidden=!extra
 el('check').checked=false
 el('apply').disabled=extra
 el('log').textContent=extra?'Review required. This choice would expand the original scope of the analysis.':'Ready to apply. No additional data would be shared.'
}
el('check').onchange=()=>{el('apply').disabled=!el('check').checked;el('log').textContent=el('check').checked?'Simulated approval recorded.':'Awaiting authorization.'}
el('apply').onclick=()=>{
 el('choices').disabled=el('apply').disabled=el('review').disabled=true
 el('approval').hidden=true
 el('heading').textContent='Simulated destination'
 el('sync').textContent='Approved columns continue syncing. Review complete.'
 el('log').textContent='Simulated decision · customer_email · '+mode()+' · '+(mode()==='Exclude'?'Original purpose retained':'Separate use authorized')+'. No data moved or saved.'
}
el('reset').onclick=()=>{
 el('choices').disabled=el('review').disabled=false
 document.querySelector('input[value=Exclude]').checked=true
 el('sync').textContent='Approved columns continue syncing. The new column is on hold.'
 preview()
}
preview()
}
