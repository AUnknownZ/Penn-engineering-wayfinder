import assert from 'node:assert/strict';
import {places,nodes,edges,routeBetween,searchPlaces,walls} from './dist/data.js';
assert.equal(new Set(places.map(p=>p.id)).size,places.length,'unique place IDs');
for(const p of places)if(p.node)assert.ok(nodes[p.node],p.id+' has a valid routing node');
for(const[a,b]of edges){assert.ok(nodes[a]);assert.ok(nodes[b]);}
for(const id of ['copy','recycling','cets','stairs2','t217','t225','s114']){const r=routeBetween('lobby',id);assert.ok(r,'documented route to '+id);assert.equal(r.path[0],'lobby');assert.equal(r.path.at(-1),id);}
const towne=routeBetween('lobby','t225');assert.ok(towne.path.indexOf('l3')<towne.path.indexOf('tjoin'));assert.equal(nodes.l3.pos[1],nodes.tjoin.pos[1]);assert.equal(places.find(p=>p.id==='t225').floor,'2');
assert.ok(routeBetween('lobby','t225',{stepFree:true}));assert.equal(routeBetween('lobby','copy',{stepFree:true}),null);assert.equal(routeBetween('lobby','s114',{stepFree:true}),null);assert.equal(routeBetween('lobby','unmapped'),null);assert.equal(routeBetween('lobby','m216',{stepFree:true}),null);assert.equal(routeBetween('lobby','lobby').path.length,1);
assert.equal(searchPlaces('Towne 217')[0].id,'t217');assert.equal(searchPlaces('166b')[0].id,'copy');assert.ok(searchPlaces('bathroom').length>5);assert.equal(searchPlaces('fishbowl')[0].room,'M62');assert.equal(searchPlaces('nonexistent 99999').length,0);
for(const p of places.filter(p=>p.status==='directory'))assert.equal(p.node,undefined,'no speculative routing to '+p.id);
assert.ok(walls.length>25);
// Every ordered pair among the four building representatives is connected.
const buildingNodes=['lobby','qdsl','qt2','qskmiddle'];
for(const a of buildingNodes)for(const b of buildingNodes){const r=routeBetween(a,b);assert.ok(r,a+' → '+b);assert.equal(r.path[0],a);assert.equal(r.path.at(-1),b);}
assert.equal(places.find(p=>p.id==='moore100A').node,'qdsl');assert.equal(places.find(p=>p.id==='moore100B').node,'qdsl');
assert.equal(edges.filter(e=>e[0]==='qdsl'||e[1]==='qdsl').length,1,'suite has one shared approach; no fabricated doors on main hall');
const mooreSkirk=routeBetween('qmsouth','qskmiddle');assert.ok(mooreSkirk.segments.some(s=>s.edge[2]==='stairs'&&s.edge[4].includes('UP')),'corrected Moore→Skirkanich stairs');
const back=routeBetween('qskmiddle','qmsouth');assert.ok(back.segments.some(s=>s.reverse&&s.edge[5]?.includes('DOWN')),'reverse route descends');
assert.ok(routeBetween('qmeast','mlockers').segments.some(s=>s.edge[2]==='stairs'&&s.edge[4].includes('DOWN')));
assert.ok(routeBetween('qmeast','qmsouth').segments.every(s=>s.edge[2]!=='stairs'),'old Detkin remains on ENIAC level');
assert.ok(routeBetween('lobby','m216').segments.some(s=>s.edge[2]==='stairs'));
for(const target of ['qdsl','qskmiddle','qt2','mlockers','tbasement','t144area'])assert.equal(routeBetween('lobby',target,{stepFree:true}),null,'no accessibility inference for '+target);
assert.ok(routeBetween('sklower','tbasement').segments.some(s=>s.edge[2]==='stairs'));
assert.equal(searchPlaces('100A')[0].id,'moore100A');assert.equal(searchPlaces('DMD')[0].id,'sig');assert.ok(searchPlaces('printer').some(p=>p.id==='eniac'));assert.equal(searchPlaces('Towne 144')[0].id,'t144area');
console.log(`PASS: ${places.length} places, ${edges.length} evidence-linked edges; all four buildings; suite access; corrected stairs in both directions; basement routes; unknown/accessibility exclusions.`);
