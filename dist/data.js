import {scanRoutes} from './scan-routes.js';
export const sources={
 plan:{title:'Levine North interior plan',url:'https://dc.seas.upenn.edu/wp-content/uploads/2019/01/Levine-North-Building-Map.pdf',detail:'Public PDF · uploaded January 2019 · partial floor coverage'},
 directions:{title:'CEMB meeting directions',url:'https://cemb.upenn.edu/wp-content/uploads/2024/08/Directions-for-meeting-locations.pdf',detail:'August 2024 · Levine → Towne and Skirkanich routes'},
 moore:{title:'Penn Facilities · Moore',url:'https://facilities.upenn.edu/maps/locations/moore-school-building',detail:'Entrance, elevator and restroom information · reviewed October 2026'},
 levine:{title:'Penn Facilities · Levine',url:'https://facilities.upenn.edu/maps/locations/levine-hall-melvin-and-claire-weiss-tech-house',detail:'Lobby elevators, entrances and accessible restrooms'},
 north:{title:'Penn Facilities · Levine North',url:'https://facilities.upenn.edu/maps/locations/graduate-research-wing-moore-school',detail:'GRW connections to Moore · accessible restrooms'},
 skirkanich:{title:'Penn Facilities · Skirkanich',url:'https://facilities.upenn.edu/maps/locations/skirkanich-hall',detail:'Elevator service, entrances and accessible restrooms'},
 towne:{title:'Penn Facilities · Towne',url:'https://facilities.upenn.edu/maps/locations/towne-building',detail:'Building identity and campus context'},
 spaces:{title:'Penn Engineering study-space directory',url:'https://www.seas.upenn.edu/undergraduate/student-life/edab-study-spaces/',detail:'Undated PDF · published room aliases; current use unconfirmed'},
 campus:{title:'Penn Engineering campus map',url:'https://facilities.upenn.edu/sites/default/files/pdfs/13SEASMap.pdf',detail:'Campus context · does not establish interior geometry'},
 access:{title:'Access to complete campus and building plans',url:'https://facilities.upenn.edu/services/campus-and-building-plans',detail:'Current detailed drawings require approved PennKey access'}
};
export const buildings={
 moore:{name:'Moore',full:'Moore School Building',color:'#bf806a',tint:'#f5eae5',levels:['B','1','2','3'],center:[24,-34],rect:[-7,-49,54,30],desc:'200 South 33rd Street',note:'Public accessibility information and selected room listings. Interior plans are unavailable. Moore uses distinct 1M, 2M and 3M stops in Skirkanich’s north elevator.'},
 towne:{name:'Towne',full:'Towne Building',color:'#c5aa70',tint:'#f6f0e3',levels:['B','M','1','2','3'],center:[0,37],rect:[-48,23,96,28],desc:'220 South 33rd Street',note:'Published directions connect Levine floor 3 to the Towne 200-level corridor. Complete room and corridor geometry is unavailable.'},
 levine:{name:'Levine',full:'Levine Hall & Levine North',color:'#769eb8',tint:'#eaf1f6',levels:['1','2','3','4','5','6'],center:[-38,-6],rect:[-51,-49,20,72],desc:'Includes the Graduate Research Wing',note:'Levine North has a partial public interior plan. Other floors are represented by schematic plates. Floor numbers do not align across all buildings.'},
 skirkanich:{name:'Skirkanich',full:'Skirkanich Hall',color:'#7b9e89',tint:'#eaf1ec',levels:['B','G','1','2','3','4','5','6'],center:[32,2],rect:[20,-19,27,42],desc:'210 South 33rd Street',note:'Public sources describe two elevators and restroom floors. Detailed interior locations are not mapped. Basement, ground and floor 6 service on the south elevator is restricted.'}
};
const places=[];
function add(id,b,f,name,type,source,extra={}){places.push({id,building:b,floor:f,name,type,source,status:'directory',...extra});}
add('lobby','levine','1','Levine lobby','entrance','levine',{status:'directions',node:'lobby',pos:[-36,0,12],note:'Level entry from Chancellor Walk. Starting point for the published routes.'});
add('walnut','levine','1','Walnut Street entrance','entrance','plan',{status:'plan',node:'walnut',plan:[490,635],note:'Ramped entry via Levine North. Plan location follows the published entrance arrow.'});
add('cets','levine','1','CETS office · 170','room','plan',{room:'170',status:'plan',node:'cets',plan:[660,411],note:'Office name and room number follow the 2019 plan; current occupancy is unconfirmed.'});
add('copy','levine','1','Copy Center · 166B','room','plan',{room:'166B',status:'plan',node:'copy',plan:[435,576]});
add('recycling','levine','1','Recycling Center · 166C','room','plan',{room:'166C',status:'plan',node:'recycling',plan:[435,774]});
add('stairs2','levine','1','Levine North stair 2','stairs','plan',{status:'plan',node:'stairs2',plan:[540,1005],note:'A stair enclosure is visible in the plan. Other landings and vertical connections are not mapped.'});
add('lelevator','levine','1','Levine lobby elevators','elevator','levine',{status:'directions',node:'lelevator',pos:[-36,0,16],note:'Two elevators at the lobby serve all Levine floors. Their positions in the complex view are schematic.'});
add('t217','towne','2','Active Learning Classroom · 217','room','directions',{room:'217',status:'directions',node:'t217',pos:[1,14,36]});
add('t225','towne','2','Raisler Lounge · 225','room','directions',{room:'225',status:'directions',node:'t225',pos:[33,14,36]});
add('s114','skirkanich','1','Greenberg Lounge · 114','room','directions',{room:'114',status:'directions',node:'s114',pos:[31,0,12]});
add('sentry','skirkanich','1','33rd Street entrance','entrance','skirkanich',{note:'Level entry with automatic doors. Exact indoor path from this entrance is not mapped.'});
add('northlift','skirkanich','1','Skirkanich north elevator','elevator','skirkanich',{note:'Serves Skirkanich levels except 6, plus separate Moore stops 1M / 2M / 3M. Position and landing paths are unverified.'});
add('southlift','skirkanich','1','Skirkanich south elevator','elevator','skirkanich',{note:'Public service to floors 1–5. Basement, ground and floor 6 stops have restricted access.'});
add('mfreight','moore','1','Moore freight elevator','elevator','moore',{note:'Use requires arrangements through Penn Operational Services. Serves B, 1, 2 and 3; it is excluded from automatic routing.'});
add('grwlift','levine','1','Levine North elevator','elevator','north',{note:'Documented in the southeast corner of Levine North; serves all floors. Exact corridor paths are unavailable.'});
add('l103','levine','1','Accessible restroom · L103','restroom','levine',{room:'L103',note:'Single-user / family restroom with changing station. Exact position is not mapped.'});
for(const f of ['3','4','5','6'])add('lwc'+f,'levine',f,'Accessible restrooms · Floor '+f,'restroom','levine',{note:'Men’s and women’s facilities documented on this floor. Door positions are unknown.'});
for(const r of ['265A','265B'])add('ln'+r,'levine','2','Accessible restroom · '+r,'restroom','north',{room:r,note:'Single-user restroom in Levine North. Exact position is not mapped.'});
add('m286','moore','2','Accessible restroom · 286','restroom','moore',{room:'286'});
for(const f of ['2','3','4','5'])add('swc'+f,'skirkanich',f,'Accessible restroom · Floor '+f,'restroom','skirkanich',{note:'Single-user restroom documented on this floor. Exact position is not mapped.'});
add('swcb','skirkanich','B','Accessible basement restrooms','restroom','skirkanich',{note:'Men’s and women’s restrooms are documented in the basement.'});
const rooms=[['moore','1','100','Computing suite'],['moore','1','100A','Computing lab'],['moore','1','100B','Computing lab'],['moore','1','100C','Computing lab'],['moore','2','207','Computing lab'],['towne','2','210','Engineering Library'],['towne','M','M62','The Fishbowl'],['towne','M','M70','The Shark Tank'],['towne','3','337','Conference room'],['levine','2','266','Weiss Tech House'],['levine','3','307','Conference room'],['levine','5','512','Conference room'],['levine','6','612','Conference room'],['skirkanich','2','243','Conference room'],['skirkanich','5','508','Conference room']];
for(const[b,f,r,n]of rooms)add(b+r,b,f,n+' · '+r,'room','spaces',{room:r,note:'Listed in Penn’s undated study-space directory. Current use and the exact door location are unconfirmed.'});
add('m216','moore','2','Moore classroom · 216','room','moore',{room:'216',note:'Penn reports steps just inside the door. A step-free route to this room cannot be offered.'});
for(const r of ['23','25'])add('m'+r,'moore','B','Moore room · '+r,'room','moore',{room:r,note:'Accessible access is via the freight elevator by arrangement. No automatic route is available.'});
export {places};
export const walls=[[[64,155],[64,242],[80,273],[333,273]],[[342,129],[342,213],[367,231],[394,231]],[[395,231],[395,267],[457,267],[457,331]],[[520,132],[520,385]],[[558,150],[558,382]],[[558,255],[864,255]],[[678,255],[678,382]],[[794,255],[794,382]],[[316,280],[316,329],[325,329],[325,402],[295,402]],[[222,285],[222,319]],[[222,387],[222,409],[164,469],[164,503]],[[191,523],[191,546]],[[222,411],[222,620],[456,620]],[[395,370],[457,370],[457,544]],[[522,445],[522,554]],[[558,445],[864,445]],[[558,445],[558,699],[864,699]],[[222,628],[222,736]],[[193,714],[161,682],[161,729]],[[432,628],[432,744],[458,744]],[[458,627],[458,743]],[[222,803],[222,874],[206,874],[206,995]],[[195,867],[195,894],[215,913]],[[222,996],[380,996],[380,970],[434,970]],[[433,813],[458,813],[458,875],[433,875],[433,1193]],[[522,759],[679,759]],[[522,759],[522,824]],[[522,857],[522,999],[558,999]],[[558,881],[864,881]],[[737,761],[737,880]],[[800,761],[800,880]],[[558,1000],[691,1000],[691,1185]],[[558,1000],[558,1144],[611,1144]],[[611,1072],[611,1193]],[[205,1000],[205,1132],[337,1132]],[[5,1000],[130,1000],[130,1066],[63,1066],[63,1131],[205,1131]]];
export const roomPolygons=[{id:'copy',points:[[222,410],[395,410],[395,370],[455,370],[455,544],[420,544],[420,620],[222,620]]},{id:'recycling',points:[[222,629],[432,629],[432,744],[417,744],[417,813],[433,813],[433,875],[416,875],[416,968],[380,968],[380,995],[222,995]]},{id:'cets',points:[[560,260],[675,260],[675,385],[765,385],[765,443],[560,443]]},{id:'stairs2',points:[[560,1003],[688,1003],[688,1184],[615,1184],[615,1070],[560,1070]]}];
export const nodes={lobby:{pos:[-36,0,12],plan:[490,1145]},walnut:{pos:[-38,0,-32],plan:[490,635]},n1:{pos:[-38,0,-14],plan:[490,774]},n2:{pos:[-38,0,-35],plan:[490,576]},n3:{pos:[-38,0,-43],plan:[490,411]},copy:{pos:[-43,0,-35],plan:[435,576]},recycling:{pos:[-43,0,-14],plan:[435,774]},cets:{pos:[-32,0,-43],plan:[660,411]},stairs2:{pos:[-34,0,5],plan:[540,1005]},stairJ:{pos:[-38,0,5],plan:[490,1005]},lelevator:{pos:[-36,0,16]},l3:{pos:[-36,14,16]},tjoin:{pos:[-36,14,36]},t217:{pos:[1,14,36]},t225:{pos:[33,14,36]},court:{pos:[0,0,6]},sdoor:{pos:[22,0,6]},s114:{pos:[31,0,12]}};
export const edges=[
['lobby','stairJ','hall','plan','Follow the Levine North corridor.'],['stairJ','n1','hall','plan','Continue along the corridor.'],['stairJ','stairs2','hall','plan','Reach the stair 2 enclosure. Vertical travel is not mapped.'],['n1','walnut','hall','plan','Continue toward the Walnut Street entrance passage.'],['walnut','n2','hall','plan','Follow the corridor toward Copy Center 166B.'],['n2','n3','hall','plan','Continue toward CETS 170.'],['n2','copy','hall','plan','Reach the Copy Center 166B doorway shown in the plan.'],['n1','recycling','hall','plan','Reach the Recycling Center 166C doorway shown in the plan.'],['n3','cets','hall','plan','Enter the CETS 170 area shown in the plan.'],
['lobby','lelevator','hall','levine','Go to the elevators in the Levine lobby.'],['lelevator','l3','elevator','directions','Take the Levine elevator to floor 3.'],['l3','tjoin','hall','directions','From the elevator, turn left and follow the corridor into Towne. Levine 3 connects to Towne’s 200-level corridor.'],['tjoin','t217','hall','directions','Turn left in Towne and continue to classroom 217.'],['t217','t225','hall','directions','Continue to Raisler Lounge 225, the last room on the right before the stairs.'],
['lobby','court','outdoor','directions','Cross the courtyard from Levine lobby toward Skirkanich.'],['court','sdoor','outdoor','directions','Enter Skirkanich from the courtyard.'],['sdoor','s114','hall','directions','Turn right; Greenberg Lounge 114 is on your right.']
];
export function routeBetween(from,to,{stepFree=false}={}){
 if(!nodes[from]||!nodes[to])return null;
 const dist={[from]:0},previous={},todo=new Set(Object.keys(nodes));
 while(todo.size){let u=[...todo].reduce((a,b)=>(dist[a]??Infinity)<=(dist[b]??Infinity)?a:b);if(!Number.isFinite(dist[u]))break;todo.delete(u);if(u===to)break;
 for(let i=0;i<edges.length;i++){let [a,b,kind,source]=edges[i];let v=a===u?b:b===u?a:null;if(!v||!todo.has(v))continue;if(stepFree&&(!['levine','directions'].includes(source)||kind==='outdoor'||kind==='stairs'))continue;let d=Math.max(.2,Math.hypot(...nodes[u].pos.map((x,j)=>x-nodes[v].pos[j])))+(kind==='elevator'?20:0);if(dist[u]+d<(dist[v]??Infinity)){dist[v]=dist[u]+d;previous[v]={u,i,reverse:b===u};}}
 }
 if(!Number.isFinite(dist[to]))return null;let path=[to],segments=[];for(let at=to;at!==from;){const p=previous[at];if(!p)return null;segments.unshift({...p,edge:edges[p.i]});at=p.u;path.unshift(at);}return {path,segments};
}
export function searchPlaces(query,kind='all',building='all'){
 const terms=query.toLowerCase().trim().split(/\s+/).filter(Boolean);return places.filter(p=>(kind==='all'||p.type===kind)&&(building==='all'||p.building===building)&&terms.every(t=>(p.name+' '+(p.room||'')+' '+(p.aliases||'')+' '+buildings[p.building].full+' '+p.type+' '+(p.type==='restroom'?'bathroom toilet wc':'')+' '+(p.type==='elevator'?'lift':'')).toLowerCase().includes(t)));
}

// October 2026 expansion. Every route keeps its own evidence; local knowledge
// never silently upgrades a scan or a historical drawing to current survey data.
Object.assign(sources,{
 scan:{title:'DungeonAssistant · Engineering Quad circulation',url:'https://github.com/JeffersonQin/DungeonAssistant',detail:'Haoyun Qin · December 2023 LiDAR survey · MIT license. Corridor footprint, not a complete architectural plan.'},
 smartcis:{title:'SmartCIS · partial Moore room plan',url:'https://www.cis.upenn.edu/~zives/research/smartcis.pdf',detail:'2009 research paper, Figure 2. Archival room geometry; the labs were renovated in 2022.'},
 skirkplan:{title:'Penn Weitzman · Skirkanich plan study',url:'https://ebd.design.upenn.edu/work/daylighting-glare-analysis',detail:'Spring 2023 daylighting study by Leah Janover and Alyson Rock. Entry-area plan; no printed floor designation or room numbers.'},
 labs:{title:'Penn ISC · computing lab locations',url:'https://isc.upenn.edu/resources/email-specifications-school',detail:'Lists Moore 100A, 100B and 100C; does not establish their door geometry or current equipment.'},
 cis:{title:'Penn CIS · DSL and SIG lab renovations',url:'https://blog.cis.upenn.edu/page/2/',detail:'October 6, 2022 · DSL in Moore 100 and SIG graphics lab in Moore 103.'},
 belab:{title:'Penn Bioengineering teaching lab',url:'https://belabs.seas.upenn.edu/home',detail:'Identifies the Bio-MakerSpace as Skirkanich 225. The remembered lab near the Towne connection has not been conclusively matched to it.'},
 memory:{title:'Your building recollections · October 19, 2026',url:'#memoryNotes',detail:'Entrances, landmarks, suite access and stair transitions supplied in this conversation. Approximate placement; uncertain details are retained as such.'}
});
buildings.moore.note='Main circulation from the 2023 scan; archival room layout from SmartCIS (2009); current route relationships supplemented by user recollections.';
buildings.towne.note='The 2023 scan covers part of the circulation loop. Towne 217/225 use published directions; the 144-area and basement connections use user recollections. Most room outlines remain unavailable.';
buildings.skirkanich.note='Circulation scan plus a published entry-area architectural plan. Floor labels and heights are not established by these drawings; north/south elevator access follows Penn Facilities.';

// Pixel coordinates in the original scan. Orientation is adjusted for display;
// there is no georeferenced scale or claim of equal floor heights.
export const quadP=([x,z],y=0)=>[(.933*x-.36*z-290)/8,y,(650-.36*x-.933*z)/8];
function qnode(id,point,name,building,y=0){nodes[id]={q:point,name,building,pos:quadP(point,y)};}
nodes.lobby.q=[522,803];
const qnodes=[
 ['qlnorth',[550,901],'Levine North hallway','levine'],['qmwest',[574,973],'First turn into Moore','moore'],
 ['qmmid',[799,891],'Moore main hallway / suite approach','moore'],['qdsl',[821,947],'Moore 100 / ENIAC suite approach','moore'],
 ['qmeast',[987,812],'Moore east hall / 33rd Street','moore'],['qmsouth',[962,762],'Old Detkin / graphics lab approach','moore'],
 ['qmsjoin',[921,582],'Moore–Skirkanich connection','moore'],['qsknorth',[913,535],'Skirkanich side of short stairs','skirkanich'],
 ['qskmiddle',[870,447],'Skirkanich connecting hallway','skirkanich'],['qsksouth',[829,280],'Skirkanich south hallway','skirkanich'],['qskbend1',[833,350],'Skirkanich hall bend','skirkanich'],['qskbend2',[848,400],'Skirkanich hall bend','skirkanich'],
 ['qtse',[748,39],'Towne east connecting corridor','towne'],['qstturn',[795,180],'Skirkanich–Towne passage','skirkanich'],
 ['qt1',[575,110],'Towne main corridor','towne'],['qt2',[429,167],'Towne main corridor','towne'],
 ['qt3',[233,246],'Towne main corridor','towne'],['qtwjunction',[111,299],'Towne west corridor junction','towne'],['qtwest',[111,318],'Towne west corridor turn','towne'],
 ['qtw2',[181,500],'Towne west connecting hallway','towne'],['qtw3',[200,550],'Towne west connecting hallway','towne'],
 ['qtcjoin',[246,674],'Towne Café junction','towne'],['qtcafe',[208,731],'Towne Café area','towne'],['qcafedoor',[260,720],'Towne Café approach','towne'],['qtwbend',[212,607],'Towne west hallway bend','towne'],
 ['qlturn',[318,640],'Levine west passage','levine'],['qlwest',[367,745],'Levine lobby approach','levine'],['qlsouth',[520,752],'Levine lobby approach','levine']
];
for(const [id,p,n,b] of qnodes)qnode(id,p,n,b);
const addEdge=(a,b,kind,source,text,reverse)=>edges.push([a,b,kind,source,text,reverse]);
addEdge('lobby','qlnorth','hall','memory','From the Chancellor Walk entry in Levine lobby, turn left into the hallway past faculty offices and the mailroom.','Follow the Levine North hallway back to the lobby.');
addEdge('qlnorth','qmwest','hall','memory','Take the first right into Moore. The hallway continuing ahead leads toward the Walnut Street exit.','Return to the Levine North hallway and turn toward the lobby.');
addEdge('qmwest','qmmid','hall','scan','Follow the Moore hallway toward the computing suite.','Follow the Moore hallway toward Levine North.');
addEdge('qmmid','qdsl','hall','memory','Enter the ENIAC / Moore 100 suite on the left when arriving from Levine. Room doors 100A and 100B are accessed through this shared space. The marker is the suite approach, not a measured doorway.','Leave the shared ENIAC / Moore 100 space for the main hallway.');
addEdge('qmmid','qmeast','hall','memory','Continue past the ENIAC / computing area toward the 33rd Street exit and staircase.','Walk from the east exit/stair area back past the ENIAC / computing suite.');
addEdge('qmeast','qmsouth','hall','memory','Continue toward the old Detkin lab. It is on the ENIAC level; the graphics lab is across this area.','Return from the old Detkin / graphics lab area toward the east stair and ENIAC suite.');
addEdge('qmsouth','qmsjoin','hall','scan','Continue along the connecting hallway toward Skirkanich.','Follow the connecting hallway toward the old Detkin lab area.');
addEdge('qmsjoin','qsknorth','stairs','memory','Go straight and UP the short staircase into Skirkanich.','Go DOWN the short staircase from Skirkanich toward Moore and the old Detkin lab.');
const scanChains=[['qsknorth','qskmiddle','qskbend2','qskbend1','qsksouth','qstturn','qtse','qt1','qt2','qt3','qtwjunction','qtwest','qtw2','qtw3','qtwbend','qtcjoin'],['qtcjoin','qcafedoor','qtcafe'],['qtcjoin','qlturn','qlwest','qlsouth','lobby']];
for(const chain of scanChains)for(let i=1;i<chain.length;i++)addEdge(chain[i-1],chain[i],'hall','scan','Follow the scanned circulation corridor toward '+nodes[chain[i]].name+'. Level changes and door access along this 2023 scan are not fully documented.','Follow the scanned corridor toward '+(nodes[chain[i-1]].name||'Levine lobby')+'.');
function qplace(id,b,f,name,type,node,source,note,extra={}){add(id,b,f,name,type,source,{status:source==='memory'?'memory':'scan',node,q:nodes[node].q,pos:nodes[node].pos,note,...extra});}
for(const id of ['moore100','moore100A','moore100B']){
 const p=places.find(p=>p.id===id);Object.assign(p,{status:'memory',node:'qdsl',q:nodes.qdsl.q,pos:nodes.qdsl.pos,source:id==='moore100'?'cis':'labs',note:'Room identity is publicly documented. You described entry through the shared ENIAC / Moore 100 space, on the left from Levine. The route ends at the suite approach; individual door positions are unmeasured.',aliases:'DSL computing computer lab ENIAC suite'});
}
qplace('eniac','moore','1','ENIAC display & shared study area','room','qdsl','memory','Contains the shared computing-suite access, study booths and a printer, according to your recollection. Exact furniture and room-door positions are not measured.',{aliases:'printer booths print study 100'});
qplace('detkin','moore','1','Old Detkin lab area','room','qmsouth','memory','The former lab is on the same level as the ENIAC area. The route continues straight toward Skirkanich, then climbs a short staircase. The marker identifies the area, not its exact doorway.');
qplace('sig','moore','1','SIG graphics / DMD lab · 103','room','qmsouth','cis','Penn CIS identifies the SIG graphics lab as Moore 103. You remember the digital media/design lab opposite the old Detkin / lockers area; the exact door is not located.',{room:'103',aliases:'digital media design graphics DMD SIG'});
qplace('meast','moore','1','Moore east exit · 33rd Street','entrance','qmeast','memory','Exit beyond the ENIAC / computing area; adjacent to the stair up to Moore floor 2. Marker is approximate.');
qplace('meaststairs','moore','1','Moore east staircase','stairs','qmeast','memory','You described stairs up to floor 2 and a short flight down to lockers. Stair footprint and landing heights are unmeasured.');
qplace('msstairs','moore','1','Short stairs · Moore → Skirkanich','stairs','qmsjoin','memory','Straight past the old Detkin lab, then a short flight UP into Skirkanich. Not a step-free connection.');
qplace('skhall','skirkanich','?','Skirkanich connecting hallway','entrance','qskmiddle','scan','Circulation visible in the December 2023 scan. The scan calls the entire circuit “1F”; it does not resolve building-specific floor labels or changes in elevation.');
qplace('thall','towne','?','Towne main connecting corridor','entrance','qt2','scan','The main corridor is traced from the 2023 LiDAR footprint. Most adjacent room outlines and numbers are not supplied by this scan.');
qplace('tcafe','towne','?','Towne Café area','room','qtcafe','scan','Named in the 2023 survey image. This is an area marker; present use and exact floor label are unconfirmed.',{aliases:'cafe café coffee'});

// Remembered connections without a precise registration to the scan stay in
// the schematic route view. They are never inserted as fabricated scan walls.
function memoryNode(id,pos,name,b){nodes[id]={pos,name,building:b};}
memoryNode('mlockers',[42,-3,-18],'Moore lower lockers','moore');
memoryNode('m2east',[42,9,-31],'Moore floor 2 east stair landing','moore');
memoryNode('m216',[39,9,-20],'Moore 216 approach','moore');
memoryNode('sklower',[30,-3,17],'Skirkanich lower connection / BE lab area','skirkanich');
memoryNode('t144area',[37,0,28],'Towne 144 area','towne');
memoryNode('skbstair',[29,-7,20],'Skirkanich basement stair landing','skirkanich');
memoryNode('operations',[20,-7,26],'Operations office corridor','towne');
memoryNode('tbasement',[6,-7,35],'Towne basement corridor','towne');
addEdge('qmeast','mlockers','stairs','memory','Take the short flight DOWN to the lockers. The old Detkin lab remains on the ENIAC level.','Go UP the short flight from the lockers to the ENIAC / old Detkin level.');
addEdge('qmeast','m2east','stairs','memory','Take the east staircase UP to Moore floor 2.','Take the east staircase DOWN to the ENIAC / Moore 100 level.');
addEdge('m2east','m216','hall','memory','On Moore floor 2, continue toward classroom 216. The electrical department office, labs and bathrooms are on this floor; their order and doors are not yet located.','Return from the Moore 216 area toward the east staircase.');
addEdge('qsksouth','sklower','transition','memory','Reach the lower connecting level near the BE lab and lockers. Its relationship to the scanned circuit and the exact level change are unconfirmed.','Return toward Skirkanich’s main circulation. The level transition to the scanned circuit is unconfirmed.');
addEdge('sklower','t144area','hall','memory','Follow the connecting hallway from the BE lab / lockers area into Towne, near room 144. This is an area-level route; the 144 door is not located.','Follow the connecting hallway from the Towne 144 area toward the BE lab and lockers in Skirkanich.');
addEdge('sklower','skbstair','stairs','memory','Take the staircase beside the BE lab and lockers DOWN toward the basement corridor.','Go UP the stairs to the BE lab / lockers area.');
addEdge('skbstair','operations','hall','memory','Continue into the hallway containing the Operations office. Its exact door is not yet located.','Follow the Operations corridor back toward the Skirkanich stair.');
addEdge('operations','tbasement','hall','memory','Follow the hallway onward into the Towne basement.','Follow the Towne basement hallway toward Operations and Skirkanich.');
for(const[id,b,f,name,type,node,note]of[
 ['mlockers','moore','?','Moore lower lockers','room','mlockers','Down a short flight from the ENIAC level. Exact floor designation unknown.'],
 ['skbearea','skirkanich','?','BE lab & lockers connection area','room','sklower','Remembered lower level just above the basement. A public directory names the teaching lab Skirkanich 225, but that identity is not conclusively matched to this remembered location.'],
 ['t144area','towne','1','Towne 144 area','room','t144area','Near the connecting hallway from Skirkanich. Exact room door and neighboring office numbers are not yet located.'],
 ['operations','towne','B','Operations office corridor','room','operations','Reported in the corridor leading from the Skirkanich stairs into Towne basement. Exact office number and building boundary are unconfirmed.'],
 ['tbasement','towne','B','Towne basement connection','entrance','tbasement','Memory-based connection via the Operations corridor.'],
 ])add(id,b,f,name,type,'memory',{status:'memory',node,pos:nodes[node].pos,note,aliases:id==='t144area'?'144':''});
Object.assign(places.find(p=>p.id==='m216'),{status:'memory',node:'m216',pos:nodes.m216.pos,note:'Reached from the east staircase on Moore floor 2, per your recollection. Penn reports steps just inside the classroom door. The route ends at the room approach, with exact placement unmeasured.'});
places.find(p=>p.id==='t225').note='Penn’s directions place 225 at the last door on the right before the stairs when arriving from Levine. You remember offices between 217 and 225 and think Raisler is toward Skirkanich; that orientation remains uncertain.';
export const memoryNotes=[
 'Levine lobby → left hallway past faculty offices / mailroom → first right into Moore; straight ahead leads toward Walnut Street.',
 'The shared ENIAC / Moore 100 space is on the LEFT from the Levine approach. 100A and 100B are entered through that shared suite; booths and a printer are in the area.',
 'Beyond ENIAC: 33rd Street exit and east stairs up to floor 2, with ESE office, labs, bathrooms and Moore 216. Individual doors are not mapped.',
 'CORRECTION: old Detkin is on the ENIAC level; lockers are DOWN a short flight. Continue straight past old Detkin, then UP short stairs into Skirkanich.',
 'A second-floor Moore–Skirkanich connection is remembered near Moore 216. Its landing alignment is uncertain and no separate routing edge has been added.',
 'Lower Skirkanich → hallway by BE lab / lockers → Towne near 144. Stairs by that area go down to an Operations corridor and Towne basement. Exact floor labels and scan registration remain unresolved.',
 'Towne 217 → offices → Raisler 225; its position toward Skirkanich is uncertain. No room outlines were inferred from that memory.'
];
for(const edge of edges)if(scanRoutes[edge[0]+'|'+edge[1]])edge[6]=scanRoutes[edge[0]+'|'+edge[1]];
