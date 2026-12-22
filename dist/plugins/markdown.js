import{readFileSync as a}from"node:fs";var i=[".md"];function d(t={}){let n=(t.extensions??[...i]).map((e)=>e.replace(/^\./,"").replace(/[.*+?^${}()|[\]\\]/g,"\\$&")),o=new RegExp(`\\.(${n.join("|")})$`);return{name:"temporal-markdown-loader",setup(e){e.onLoad({filter:o},(r)=>{let s=a(r.path,"utf-8");return{contents:`export default ${JSON.stringify(s)};`,loader:"js"}})}}}var u=d;export{i as DEFAULT_MARKDOWN_EXTENSIONS,u as default,d as markdownLoader};

//# debugId=A16310499611A84D64756E2164756E21
