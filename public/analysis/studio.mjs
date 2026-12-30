import { analyze } from './measure.mjs'
const $ = (selector) => document.querySelector(selector)
let report, supplied, revision = 0
function clear() {
  revision++
  report = null
  $('#download').disabled = true
  $('#out').replaceChildren()
  $('details').hidden = $('canvas').hidden = true
  $('#status').textContent = $('#error').textContent = ''
}
function display(result, source) {
  report = { source, ...result }
  $('#status').textContent = source
  for (const [key,v] of Object.entries(result.metrics)) {
    const box = document.createElement('div')
    const value = document.createElement('strong')
    value.textContent = v
    box.append(key, value)
    $('#out').append(box)
  }
  $('details').hidden = false
  $('pre').textContent = JSON.stringify(result.details, null, 2)
  $('#download').disabled = false
}
async function run(example = false) {
  clear()
  const nonce = revision
  try {
    const source = example ? 'Example input' : 'Your input'
    
if(example) $('#data').value='Cables,1.5,180\nMonitor,4,110\nCables,0.5,190'
const result=analyze($('#data').value)
result.details.batch=example ? 'Sample batch' : $('#batch').value

    if (nonce === revision) display(result, source)
  } catch (err) { if (nonce === revision) $('#error').textContent = err.message }
}
$('#run').onclick = () => run()
$('#example').onclick = () => run(true)
$('#download').onclick = () => {
  if (!report) return
  const link = document.createElement('a')
  link.href = URL.createObjectURL(new Blob([JSON.stringify(report,null,2)],{type:'application/json'}))
  link.download = 'analysis.json'
  link.click()
  setTimeout(() => URL.revokeObjectURL(link.href),1500)
}
$('section').oninput = () => { supplied = null; clear() }
window.addEventListener('message', event => {
  if (event.origin !== location.origin || event.source !== parent || event.data?.type !== 'input') return
  supplied = event.data.file
  if (supplied) run()
})
parent.postMessage({ type:'ready' }, location.origin)
