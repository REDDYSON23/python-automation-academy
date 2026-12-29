/* Runs the learner's own code in an isolated browser worker, terminated by the UI after a time limit. */
self.onmessage=async ({data})=>{
  let lines=[];
  try{
    self.postMessage({type:'status',text:'Loading Pyodide Python runtime…'});
    importScripts('https://cdn.jsdelivr.net/pyodide/v0.27.2/full/pyodide.js');
    const py=await loadPyodide({indexURL:'https://cdn.jsdelivr.net/pyodide/v0.27.2/full/',stdout:s=>lines.push(s),stderr:s=>lines.push(s)});
    self.postMessage({type:'status',text:'Running Python…'});
    // sqlite3 may be a separately loaded standard-library package.
    if(/\b(?:import|from)\s+sqlite3\b/.test(data.code))await py.loadPackage('sqlite3');
    await py.runPythonAsync(String(data.code));
    self.postMessage({type:'output',ok:true,text:lines.join('\n')});
  }catch(err){self.postMessage({type:'output',ok:false,text:[...lines,String(err),'If the runtime failed to load, use a local Python installation.'].join('\n')})}
};
