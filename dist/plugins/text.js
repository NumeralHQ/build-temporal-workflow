import{readFileSync as i}from"node:fs";var a=[".txt",".md"];function p(t={}){let n=(t.extensions??[...a]).map((e)=>e.replace(/^\./,"").replace(/[.*+?^${}()|[\]\\]/g,"\\$&")),o=new RegExp(`\\.(${n.join("|")})$`);return{name:"temporal-text-loader",setup(e){e.onLoad({filter:o},(s)=>{let r=i(s.path,"utf-8");return{contents:`export default ${JSON.stringify(r)};`,loader:"js"}})}}}var l=p;export{a as DEFAULT_TEXT_EXTENSIONS,l as default,p as textLoader};

//# debugId=EC71A580983DAE7764756E2164756E21
