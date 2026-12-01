const {test}=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const vm=require('node:vm');
const ctx=vm.createContext({structuredClone,uid:()=>'filha',task:(name,date)=>({name,date})});
for(const path of ['src/models/opportunity.js','src/services/repurchase.js','period.js']){
 vm.runInContext(fs.readFileSync(path,'utf8'),ctx);
}
test('recompra preserva os itens, observações e vínculo, sem alterar a venda',()=>{
 const original={id:'venda',origin:'Hunter',notes:'Arte aprovada',stage:4,lines:[{kg:36,value:500,newItem:true}],leadEntered:'2026-11-12'};
 const copy=ctx.repurchase(original,'2026-12-20','2027-01-10');
 assert.equal(copy.parent,'venda');
 assert.equal(copy.stage,2);
 assert.equal(copy.notes,original.notes);
 assert.equal(copy.lines[0].value,500);
 assert.equal(copy.lines[0].newItem,undefined);
 copy.lines[0].kg=100;
 assert.equal(original.lines[0].kg,36);
});
test('totalizadores consideram cada oportunidade uma vez',()=>{
 assert.deepEqual({...ctx.totals([{kg:10,value:300},{kg:20,value:700}])},{count:2,kg:30,value:1000});
});
test('semana de virada do ano',()=>{
 assert.deepEqual([...ctx.calendarRange('week','2026-12-31')],['2026-12-28','2027-01-03']);
});
