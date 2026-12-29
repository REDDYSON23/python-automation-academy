const fs=require('node:fs');const path=require('node:path');
const files=['index.html','styles.css','advanced.js','curriculum.js','app.js','python-worker.js'];
fs.mkdirSync(path.join(__dirname,'../dist'),{recursive:true});
for(const f of files)fs.copyFileSync(path.join(__dirname,'../public',f),path.join(__dirname,'../dist',f));
console.log('Built '+files.length+' static assets.');
