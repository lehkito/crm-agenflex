function totals(rows){
 return {count:rows.length,kg:rows.reduce((n,o)=>n+Number(o.kg||0),0),value:rows.reduce((n,o)=>n+Number(o.value||0),0)};
}
