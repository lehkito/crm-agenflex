async function request(path, body, token, method){
 const response=await fetch(endpoint+path,{method:method||(body?'POST':'GET'),headers:{apikey:publicKey,'Content-Type':'application/json',...(token?{Authorization:'Bearer '+token}:{})},...(body?{body:JSON.stringify(body)}:{})});
 const text=await response.text();
 const result=text?JSON.parse(text):null;
 if(!response.ok)throw Error(result?.message||result?.msg||result?.error_description||'Falha na conexão.');
 return result;
}
async function fetchRows(table,columns,order,token){
 const rows=[];let page;
 do{page=await request('/rest/v1/'+table+'?select='+columns+'&order='+order+'&limit=500&offset='+rows.length,null,token);rows.push(...page)}while(page.length===500);
 return rows;
}
