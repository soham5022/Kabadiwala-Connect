export function analyze(text){
 const items=new Map()
 let totalPaise=0,grams=0
 const lines=text.trim().split(/\r?\n/)
 for(const [i,line] of lines.entries()){
   const [item,kg,rate,extra]=line.split(',').map(x=>x.trim())
   if(!item||extra!==undefined||!/^\d{1,4}(\.\d{1,3})?$/.test(kg)||!/^\d{1,6}(\.\d{1,2})?$/.test(rate)||Number(kg)<=0||Number(rate)<=0) throw Error('Check row '+(i+1)+'. Enter item, kg, rate. Use positive numbers.')
   const weight=Math.round(Number(kg)*1000)
   const paid=Math.round(weight*Math.round(Number(rate)*100)/1000)
   const key=item.toLowerCase(), row=items.get(key)||{item,grams:0,paise:0}
   row.grams+=weight;row.paise+=paid;items.set(key,row)
   totalPaise+=paid;grams+=weight
   if(!Number.isSafeInteger(totalPaise)) throw Error('Split this batch.')
 }
 return {metrics:{'Total payout':'₹'+(totalPaise/100).toFixed(2),'Net weight':grams/1000+' kg','Categories':items.size},details:{rows:lines,items:[...items.values()],grams,totalPaise}}
}