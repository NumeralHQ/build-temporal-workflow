import{readFileSync as p}from"node:fs";import{parse as i}from"yaml";var l=[".yaml",".yml"];function m(t={}){let n=(t.extensions??[...l]).map((e)=>e.replace(/^\./,"").replace(/[.*+?^${}()|[\]\\]/g,"\\$&")),o=new RegExp(`\\.(${n.join("|")})$`);return{name:"temporal-yaml-loader",setup(e){e.onLoad({filter:o},(s)=>{let r=p(s.path,"utf-8"),a=i(r);return{contents:`export default ${JSON.stringify(a)};`,loader:"js"}})}}}var f=m;export{l as DEFAULT_YAML_EXTENSIONS,f as default,m as yamlLoader};

//# debugId=46422B605DAC464464756E2164756E21
