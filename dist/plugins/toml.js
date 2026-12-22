import{readFileSync as p}from"node:fs";import{parse as i}from"smol-toml";var l=[".toml"];function c(t={}){let o=(t.extensions??[...l]).map((e)=>e.replace(/^\./,"").replace(/[.*+?^${}()|[\]\\]/g,"\\$&")),n=new RegExp(`\\.(${o.join("|")})$`);return{name:"temporal-toml-loader",setup(e){e.onLoad({filter:n},(s)=>{let r=p(s.path,"utf-8"),a=i(r);return{contents:`export default ${JSON.stringify(a)};`,loader:"js"}})}}}var f=c;export{l as DEFAULT_TOML_EXTENSIONS,f as default,c as tomlLoader};

//# debugId=6961EBDF7EA8167F64756E2164756E21
