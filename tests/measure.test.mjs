import test from 'node:test'
import assert from 'node:assert/strict'
import { analyze } from '../public/analysis/measure.mjs'
test('groups items, rounds to paise per line',()=>{
 const r=analyze('Cable,0.5,10.50\ncable,1,11.25')
 assert.equal(r.details.totalPaise,1650)
 assert.equal(r.details.items.length,1)
})
test('invalid weight rejected',()=>assert.throws(()=>analyze('phone,-4,990')))
