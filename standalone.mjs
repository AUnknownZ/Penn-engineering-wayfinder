import fs from 'node:fs';
const read=p=>fs.readFileSync(p,'utf8');
const uri=s=>'data:text/javascript;base64,'+Buffer.from(s).toString('base64');
const core=read('dist/vendor/three.core.js');
const three=read('dist/vendor/three.module.js').replaceAll('./three.core.js','three/core');
const orbit=read('dist/vendor/OrbitControls.js');
const data=read('dist/data.js').replace('./scan-routes.js','route-geometry');
const routes=read('dist/scan-routes.js');
const quad=read('dist/quad-geometry.js');
let interiors=read('dist/interiors.js');
const picture='data:image/png;base64,'+fs.readFileSync('dist/assets/levine-north-plan.png').toString('base64');
let app=read('dist/app.js').replace('./vendor/OrbitControls.js','orbit').replace('./data.js','map-data').replace('./quad-geometry.js','scan-data').replace('./interiors.js','interior-data').replaceAll('assets/levine-north-plan.png',picture);
for(const name of ['quad-circulation-2023.png','moore-2009-plan.png','skirkanich-entry-plan.png']){const embedded='data:image/png;base64,'+fs.readFileSync('dist/assets/'+name).toString('base64');app=app.replaceAll('assets/'+name,embedded);interiors=interiors.replaceAll('assets/'+name,embedded);}
const imports={three:uri(three),'three/core':uri(core),orbit:uri(orbit),'map-data':uri(data),'scan-data':uri(quad),'interior-data':uri(interiors),'route-geometry':uri(routes)};
const css=read('dist/style.css').replace(/@import url\([^)]*\);/,'').replaceAll('font-family:Manrope;','font-family:Manrope,system-ui,sans-serif;');
let html=read('dist/index.html').replace('<link rel="stylesheet" href="style.css">','<style>'+css+'</style>').replace(/<script type="importmap">[\s\S]*?<\/script>/,'<script type="importmap">'+JSON.stringify({imports})+'</script>').replace('<script type="module" src="app.js"></script>','<script type="module">'+app.replaceAll('</script>','<\\/script>')+'</script>').replaceAll('src="assets/levine-north-plan.png"','src="'+picture+'"');
// Keep the brand home link inside this portable document rather than its containing folder.
html=html.replace('class="brand" href="./"','class="brand" href="#"');
html+='\n<!-- DungeonAssistant-derived data license:\n'+read('dist/assets/DungeonAssistant-LICENSE.txt')+'\n-->\n';
html+='\n<!-- Three.js license:\n'+read('dist/vendor/LICENSE')+'\n-->\n';
fs.writeFileSync('../../outputs/penn-engineering-map.html',html);
fs.writeFileSync('dist/standalone.html',html);
console.log('Standalone HTML created with all scripts, style and plan imagery embedded.');
