(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))t(e);new MutationObserver(e=>{for(let n of e)if(n.type===`childList`)for(let e of n.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&t(e)}).observe(document,{childList:!0,subtree:!0});function t(e){var t;if(e.ep)return;e.ep=!0;let n=(t={},e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t);fetch(e.href,n).catch(()=>{})}})();var h=`modulepreload`,g={},re={},ie=function(e,t,n){if(t in e)return e[t];let r=n();if(!r){e[t]=void 0;return}let i=r.then(()=>{e[t]=void 0},n=>{throw delete e[t],n});return e[t]=i,i},i=function(e,t,n){let r=Promise.resolve();if(t&&t.length>0){let e,i=document.querySelector(`meta[property=csp-nonce]`),a=i?.nonce||i?.getAttribute(`nonce`);r=function(e){return Promise.all(e.map(e=>Promise.resolve(e).then(e=>({status:`fulfilled`,value:e}),e=>({status:`rejected`,reason:e}))))}(t.map(t=>{var r;t=function(e,t){return new URL(e,t).href}(t,n);let i=(r=t,import.meta.resolve?new URL(import.meta.resolve(r)):new URL(r,import.meta.url)),o=i.pathname.endsWith(`.css`);return ie(g,i.href,()=>{if(e===void 0){e={all:new Set,styles:new Set};let t=document.getElementsByTagName(`link`);for(let n=t.length-1;n>=0;n--){let r=t[n];e.all.add(r.href),r.rel===`stylesheet`&&e.styles.add(r.href)}}let t=o?e.styles:e.all,n=o?re[i.href]:void 0;if(!n&&t.has(i.href))return;let r=document.createElement(`link`);if(r.rel=o?`stylesheet`:h,o||(r.as=`script`),r.crossOrigin=``,r.href=i.href,a&&r.setAttribute(`nonce`,a),n&&delete re[i.href],n?.isConnected?n.replaceWith(r):document.head.appendChild(r),o)return new Promise((e,t)=>{let n=a=>{r.removeEventListener(`load`,n),r.removeEventListener(`error`,n),a.type===`error`?(re[i.href]=r,t(Error(`Unable to preload CSS for ${i}`))):e(a)};r.addEventListener(`load`,n),r.addEventListener(`error`,n)})})}).filter(e=>e!==void 0))}function i(e){let t=new Event(`vite:preloadError`,{cancelable:!0});if(t.payload=e,window.dispatchEvent(t),!t.defaultPrevented)throw e}return r.then(t=>{for(let e of t||[])e.status===`rejected`&&i(e.reason);return e().catch(i)})},a=1/60,o=[{points:0,radius:1},{points:15,radius:1.4},{points:50,radius:2},{points:130,radius:2.8},{points:300,radius:3.8},{points:650,radius:5},{points:1300,radius:6.5},{points:2600,radius:8.5},{points:5500,radius:11},{points:14e3,radius:14}],s=.42,c=.2,l=.8,u=1.5,d=.25,f=.7,p=1800,m=[20,40,65],e={carreta:[`coche`,1.9],diligencia:[`bus`,2.9],carromato:[`camion`,3],cabana:[`casa`,4.8],salon:[`edificio`,9],banco:[`bloque`,13.5],campanario:[`torre`,27],penon:[`monumento`,19],cactus:[`arbol`,3,{hx:.26,hz:.26,need:.8}],rodadora:[`arbusto`,1],barril:[`cono`,.9,{hx:.26,hz:.26,need:.4}],craneo:[`hidrante`,.5],biznaga:[`flor`,.5,{hx:.2,hz:.2}],heno:[`bote`,1],poste:[`farola`,3.2],cartel:[`buzon`,1.7],caballo:[`moto`,1.8],fogata:[`mesa`,1.1,{hx:.6,hz:.6,need:.75}],tranquera:[`parada`,1.3],molino:[`fuente`,9],vaquero:[`persona`,1.7],barca:[`coche`,1.2],velero:[`bus`,5],choza:[`casa`,4.6],taberna:[`edificio`,9],galeon:[`bloque`,15],fuerte:[`torre`,26],calavera:[`monumento`,17],palmera:[`arbol`,4],balas:[`hidrante`,.6],cofre:[`bote`,1.1],antorcha:[`farola`,2.6],ancla:[`bici`,1.5],canon:[`moto`,1.1],tesoro:[`fuente`,2.4],bandera:[`valla`,6],hamaca:[`juegos`,1.8],cangrejo:[`perro`,.5],pirata:[`persona`,1.7],trineo:[`bus`,2.4],quitanieves:[`camion`,2.9],chalet:[`casa`,5],posada:[`edificio`,10.5],hotel:[`bloque`,15.5],castillo:[`torre`,27],abeto:[`monumento`,22],pino:[`arbol`,4],bolanieve:[`arbusto`,.8],regalo:[`cono`,.7],baston:[`flor`,.9],muneco:[`bote`,1.8],farolito:[`farola`,3.4],reno:[`moto`,1.9],esquis:[`bici`,1.7],iglu:[`fuente`,2.4],pinguino:[`perro`,.9],abrigado:[`persona`,1.7],aerocoche:[`coche`,1.5],aerobus:[`bus`,2.6],carguero:[`camion`,3],cupula:[`casa`,4],modulo:[`edificio`,10],colmena:[`bloque`,15],rascaneon:[`torre`,30],nave:[`monumento`,20],arboluz:[`arbol`,3.6],cristal:[`arbusto`,1],celda:[`cono`,.7],dron:[`flor`,1.1],maquina:[`bote`,1.7],laser:[`farola`,4],terminal:[`buzon`,1.4],aeromoto:[`moto`,1.1],portal:[`parada`,3],reactor:[`fuente`,3],holograma:[`valla`,5],perrobot:[`perro`,.8],robot:[`persona`,1.7]},t=(e,t,n,r,i,a,o,s=`llena`)=>({id:e,role:e,radius:t,points:n,height:r,hx:i,hz:a,need:o,round:s===`redonda`,legs:s===`patas`}),_=[t(`cono`,.4,1,.8,.3,.3,.34),t(`flor`,.4,1,.7,.1,.1,.25),t(`hidrante`,.4,1,.9,.22,.22,.3),t(`persona`,.5,2,1.6,.2,.15,.3),t(`banca`,.8,3,.8,.55,.2,.5,`patas`),t(`bote`,.8,3,1.2,.5,.38,.62),t(`arbol`,1.1,5,3.6,.2,.2,.95),t(`farola`,1.1,5,4.2,.26,.26,.65),t(`coche`,1.7,10,1.4,1,.68,.98,`patas`),t(`bus`,2.5,25,2.8,1.5,.92,1.4,`patas`),t(`casa`,3.3,60,5,2.5,2.1,2.5),t(`edificio`,4.4,130,10,3.35,3.35,3.7),t(`bloque`,5.7,300,15,4.4,4.4,4.9),t(`torre`,7.5,700,28,5.6,5.6,6.3),t(`monumento`,9.7,1500,20,9.2,9.2,9.6,`redonda`),t(`arbusto`,.6,2,.8,.42,.42,.6),t(`buzon`,.45,2,1.1,.2,.2,.35),t(`semaforo`,.5,4,3.6,.18,.18,.55),t(`bici`,.8,3,1,.5,.08,.45,`patas`),t(`moto`,.9,5,1.1,.6,.12,.55,`patas`),t(`mesa`,1.1,5,2.3,.35,.35,.95),t(`puesto`,1.6,12,2.4,1,.65,.98,`patas`),t(`parada`,1.9,18,2.5,1.5,.5,1.4,`patas`),t(`fuente`,3,50,2.6,2.6,2.6,2.75,`redonda`),t(`juegos`,2,15,2.4,1.4,.7,1.35,`patas`),t(`camion`,2.9,35,3,1.9,.92,1.9,`patas`),t(`valla`,2,20,5,1.2,.15,1.35,`patas`),t(`perro`,.4,2,.7,.12,.32,.3)],v=[..._,...Object.entries(e).map(([e,[t,n,r]])=>({..._.find(e=>e.id===t),height:n,...r,id:e}))],y=v.map(e=>{let t=new Float32Array(32),n=e.hx*(e.legs?1:.9),r=e.hz*(e.legs?1:.9);for(let i=0;i<16;i++){let a=i/16*Math.PI*2;if(e.round){t[i*2]=Math.cos(a)*n,t[i*2+1]=Math.sin(a)*r;continue}let o=i>>2,s=(i&3)/2-1,[c,l]=[[s,-1],[1,s],[-s,1],[-1,-s]][o];e.legs?(t[i*2]=(o===1||o===2?1:-1)*n,t[i*2+1]=(o>=2?1:-1)*r):(t[i*2]=c*n,t[i*2+1]=l*r)}return t}),b=v.map(e=>e.round?e.hx:Math.hypot(e.hx,e.hz)),x=Math.max(...b),S=Object.fromEntries(v.map((e,t)=>[e.id,t]));function C(e){let t=1;for(let n=1;n<o.length;n++)e>=o[n].points&&(t=n+1);return t}function w(e){let t=Math.min(C(e),o.length-1),n=o[t-1],r=o[t];return Math.min(16,n.radius+(e-n.points)/(r.points-n.points)*(r.radius-n.radius))}function T(e){let t=Math.min(1,Math.max(0,(e-1)/13));return 9+5*Math.sqrt(t)}function E(e){return 13+e*4.6}var D=[60,40,25,15,10,10,10,10];function O(e){return 80+(e-1)*40}var k=[{id:`clasico`,name:`Clásico`,a:`#ff8a3c`,b:`#ff8a3c`,inner:`#3a2458`,pattern:0,price:0},{id:`gatonegro`,name:`Gato negro`,a:`#2b2636`,b:`#2b2636`,inner:`#7a2340`,pattern:0,model:`gato`,voz:`gato`,price:80},{id:`gatonaranja`,name:`Gato naranja`,a:`#ff9b3d`,b:`#d9641c`,inner:`#8a2a3a`,pattern:0,model:`gato`,voz:`gato`,price:80},{id:`perroblanco`,name:`Perro blanco`,a:`#faf6ee`,b:`#c99a6b`,inner:`#8a2a3a`,pattern:0,model:`perro`,voz:`perro`,price:80},{id:`menta`,name:`Menta`,a:`#3fe0b0`,b:`#3fe0b0`,inner:`#0e4a4a`,pattern:0,price:100},{id:`chicle`,name:`Chicle`,a:`#ff6fb5`,b:`#ffd0e8`,inner:`#6a1f52`,pattern:1,price:200},{id:`obra`,name:`En obras`,a:`#ffd23c`,b:`#2a2a33`,inner:`#3d3320`,pattern:1,price:350},{id:`oceano`,name:`Océano`,a:`#38b6ff`,b:`#d8f6ff`,inner:`#0b3a78`,pattern:5,price:500},{id:`tiburon`,name:`Tiburón`,a:`#5f8db3`,b:`#ffffff`,inner:`#8c1c30`,pattern:1,model:`tiburon`,voz:`agua`,price:250},{id:`galaxia`,name:`Galaxia`,a:`#8a4dff`,b:`#4fd0ff`,inner:`#3a1a90`,pattern:4,model:`galaxia`,price:400},{id:`conejo`,name:`Conejo`,a:`#e9ddf2`,b:`#ff9fbd`,inner:`#7a2340`,pattern:0,model:`conejo`,price:300},{id:`panda`,name:`Panda`,a:`#fbfaf6`,b:`#2a2733`,inner:`#7a2340`,pattern:0,model:`panda`,price:300},{id:`rana`,name:`Rana`,a:`#62c353`,b:`#a7e36c`,inner:`#7a2340`,pattern:0,model:`rana`,price:300},{id:`dona`,name:`Dona`,a:`#ff9ecb`,b:`#fff4a8`,inner:`#7a4526`,pattern:4,price:700},{id:`volcan`,name:`Volcán`,a:`#ff3d2e`,b:`#ffc23c`,inner:`#8a1c0c`,pattern:3,price:1e3},{id:`arcoiris`,name:`Arcoíris`,a:`#ffffff`,b:`#ffffff`,inner:`#4a2a6a`,pattern:2,goal:{stat:`wins`,value:5,text:`Gana 5 partidas`}},{id:`titan`,name:`Titán`,a:`#c8d4e0`,b:`#6d7f93`,inner:`#26303c`,pattern:5,goal:{stat:`maxLevel`,value:9,text:`Llega al tamaño 9`}},{id:`cazador`,name:`Cazador`,a:`#4a6f8f`,b:`#ffffff`,inner:`#7c1626`,pattern:1,goal:{stat:`kills`,value:25,text:`Trágate 25 rivales`}},{id:`oro`,name:`Oro puro`,a:`#ffcf33`,b:`#fff6c4`,inner:`#7a5200`,pattern:3,goal:{stat:`stars3`,value:1,text:`3 estrellas en Solo`}}],A=e=>k.find(t=>t.id===e)??k[0],j=[{id:`ciudad`,nombre:`Ciudad`,cambia:{},parques:4,hueco:.12,mixta:.4,torres:.62,extra:{casas:[],parque:[],centro:[],plaza:[]},grandes:[`autobuses`,`camiones`,`casas`,`edificios`,`bloques`,`torres`],mayor:`el monumento`},{id:`oeste`,nombre:`Lejano Oeste`,parques:5,hueco:.3,mixta:.35,torres:.45,cambia:{coche:`carreta`,bus:`diligencia`,camion:`carromato`,casa:`cabana`,edificio:`salon`,bloque:`banco`,torre:`campanario`,monumento:`penon`,arbol:`cactus`,arbusto:`rodadora`,cono:`barril`,hidrante:`craneo`,flor:`biznaga`,bote:`heno`,farola:`poste`,buzon:`cartel`,semaforo:`cartel`,bici:`caballo`,moto:`caballo`,mesa:`fogata`,parada:`tranquera`,juegos:`tranquera`,fuente:`molino`,persona:`vaquero`},extra:{casas:[[`caballo`,2],[`heno`,2]],parque:[[`caballo`,5],[`tranquera`,3]],centro:[[`barril`,4],[`caballo`,2]],plaza:[[`caballo`,3],[`barril`,5]]},grandes:[`diligencias`,`carromatos`,`cabañas`,`salones`,`bancos`,`campanarios`],mayor:`el peñón`},{id:`pirata`,nombre:`Bahía pirata`,parques:5,hueco:.25,mixta:.35,torres:.4,cambia:{coche:`barca`,bus:`velero`,camion:`velero`,casa:`choza`,edificio:`taberna`,bloque:`galeon`,torre:`fuerte`,monumento:`calavera`,arbol:`palmera`,cono:`barril`,hidrante:`balas`,bote:`cofre`,farola:`antorcha`,buzon:`cartel`,semaforo:`antorcha`,bici:`ancla`,moto:`canon`,parada:`hamaca`,juegos:`hamaca`,fuente:`tesoro`,valla:`bandera`,perro:`cangrejo`,persona:`pirata`},extra:{casas:[[`cofre`,2],[`cangrejo`,2]],parque:[[`cofre`,4],[`fogata`,2],[`cangrejo`,4],[`ancla`,2]],centro:[[`canon`,3],[`barril`,4],[`cofre`,2]],plaza:[[`cofre`,6],[`canon`,4]]},grandes:[`veleros`,`todos los veleros`,`chozas`,`tabernas`,`galeones`,`fuertes`],mayor:`la calavera gigante`},{id:`navidad`,nombre:`Navidad`,parques:5,hueco:.15,mixta:.3,torres:.5,cambia:{bus:`trineo`,camion:`quitanieves`,casa:`chalet`,edificio:`posada`,bloque:`hotel`,torre:`castillo`,monumento:`abeto`,arbol:`pino`,arbusto:`bolanieve`,cono:`regalo`,hidrante:`baston`,flor:`baston`,bote:`muneco`,farola:`farolito`,bici:`esquis`,moto:`reno`,mesa:`fogata`,fuente:`iglu`,perro:`pinguino`,persona:`abrigado`},extra:{casas:[[`regalo`,3],[`muneco`,1]],parque:[[`muneco`,4],[`reno`,3],[`pinguino`,4]],centro:[[`regalo`,4],[`muneco`,1]],plaza:[[`regalo`,14],[`reno`,4]]},grandes:[`trineos`,`quitanieves`,`chalés`,`posadas`,`hoteles`,`castillos de hielo`],mayor:`el árbol gigante`},{id:`neon`,nombre:`Ciudad neón`,parques:3,hueco:.1,mixta:.55,torres:.75,cambia:{coche:`aerocoche`,bus:`aerobus`,camion:`carguero`,casa:`cupula`,edificio:`modulo`,bloque:`colmena`,torre:`rascaneon`,monumento:`nave`,arbol:`arboluz`,arbusto:`cristal`,cono:`celda`,hidrante:`celda`,flor:`dron`,bote:`maquina`,farola:`laser`,buzon:`terminal`,bici:`aeromoto`,moto:`aeromoto`,parada:`portal`,juegos:`portal`,fuente:`reactor`,valla:`holograma`,perro:`perrobot`,persona:`robot`},extra:{casas:[[`cristal`,2]],parque:[[`cristal`,6],[`dron`,4]],centro:[[`maquina`,2],[`holograma`,1]],plaza:[[`dron`,6],[`terminal`,4]]},grandes:[`aerobuses`,`cargueros`,`cúpulas`,`módulos`,`colmenas`,`rascacielos`],mayor:`la nave espacial`}],ee=`sorpresa`,M=e=>j.find(t=>t.id===e)??j[0],te=e=>e===`sorpresa`?ee:M(e).id,ne=e=>e===`sorpresa`?j[Math.floor(Math.random()*j.length)].id:e,N={titulo:`Hoyo Voraz`,lema:`Trágatelo todo`,jugar:`Jugar`,clasico:`Clásico`,clasicoInfo:`Contra 7 bots`,caza:`Cacería`,cazaInfo:`Trágate a los 7`,quedan:`Quedan`,queda:`Queda`,cazaInicio:`Trágate a todos para ganar`,cazaGanada:`Te los tragaste a todos en`,cazaTragaste:`Te tragaste a`,cazaDe:`de`,faltaron:`Te faltaron`,falto:`Te faltó`,solo:`Solo`,soloInfo:`Sin rivales`,juntos:`Juntos`,juntosInfo:`Dos teléfonos`,skins:`Skins`,misiones:`Misiones`,ajustes:`Ajustes`,volver:`Volver`,nivel:`Nivel`,tamano:`Tamaño`,monedas:`monedas`,tu:`Tú`,bot:`bot`,pausa:`Pausa`,continuar:`Continuar`,salir:`Salir al menú`,otraVez:`Otra vez`,menu:`Menú`,salirAviso:`Si sales, esta partida no cuenta.`,tutorial:`Desliza el dedo para mover el hoyo`,tutorialPC:`Muévete con WASD, las flechas o el ratón pulsado`,tutorialRegla:`Quítales el suelo por un lado y caerán`,tragado:`Te ha tragado`,vuelves:`Vuelves en`,subes:`¡Más grande!`,volcar:`Ya puedes volcar`,aPlomo:`¡Lo grande cae a plomo!`,cabe:`¡Ya cabe`,maximo:`¡Eres gigante!`,escenario:`Escenario`,escenarios:`Escenarios`,sorpresa:`Sorpresa`,sorpresaInfo:`Uno al azar cada vez`,tragasteA:`Te tragaste a`,puesto:`puesto`,ganaste:`¡Ganaste!`,ciudad:`del mapa`,puntos:`puntos`,record:`¡Nuevo récord!`,mejor:`Récord`,experiencia:`experiencia`,subiste:`¡Subes al nivel`,misionLista:`Misión cumplida`,equipada:`Puesta`,poner:`Poner`,comprar:`Comprar`,faltan:`Te faltan`,musica:`Música`,efectos:`Efectos`,calidad:`Gráficos`,auto:`Automática`,baja:`Baja`,alta:`Alta`,nombre:`Tu nombre`,progreso:`Tu progreso`,progresoInfo:`Se guarda solo en este dispositivo. Con un código puedes llevarlo a otro o a la app instalada.`,joystick:`Joystick`,flotante:`Flotante`,quieto:`Quieto`,izquierda:`Izquierda`,centro:`Centro`,derecha:`Derecha`,joystickInfo:{flotante:`Aparece donde pones el dedo.`,quieto:`No se mueve de su sitio. Puedes tocar en cualquier parte.`},sala:`Jugar juntos`,salaInfo:`Cada quien en su teléfono y desde su casa, en el mismo mapa.`,crearSala:`Crear sala`,o:`o entra en la suya`,codigo:`Código`,entrar:`Entrar`,codigoSala:`Código de la sala`,compartir:`Mandar enlace`,enlaceCopiado:`Enlace copiado`,esperando:`Esperando a que entre…`,esperandoInfo:`Que abra el enlace o escriba el código en “Juntos”. Deja esta pantalla abierta.`,buscando:`Buscando la sala…`,buscandoInfo:`La otra persona debe tener la sala abierta.`,sinRed:`Conectando con internet…`,conectados:`¡Ya están los dos!`,rivales:`Rivales`,rivalesInfo:`Se pueden tragar entre ustedes`,equipo:`Equipo`,equipoInfo:`No se tragan y suman puntos`,empezar:`Empezar`,esperaInicio:`Empezará cuando lo decida`,salirSala:`Salir de la sala`,salaLlena:`Esa sala ya está completa.`,salaCorta:`El código tiene 6 letras o números.`,versiones:`Uno de los dos tiene una versión antigua. Cierren el juego, vuelvan a abrirlo y toquen “Actualizar”.`,jugador:[`Jugador 1`,`Jugador 2`],seFue:`ha salido. Un bot ocupa su lugar.`,seFueSala:`ha salido de la sala.`,pausaDe:`ha puesto pausa`,pausaDos:`La pausa vale para los dos.`,salirDos:`Si sales, la otra persona seguirá con un bot.`,pideOtra:`Le hemos pedido otra a`,juntosPuntos:`Entre los dos`,invita:`Juega conmigo a Hoyo Voraz. Código de la sala:`,copiar:`Copiar código`,copiado:`Código copiado`,copiaManual:`Copia este código:`,importar:`Importar código`,pega:`Pega aquí tu código`,revisar:`Revisar código`,codigoMalo:`Ese código no es válido. Cópialo completo y vuelve a intentarlo.`,reemplazar:`Reemplazar mi progreso`,reemplazarInfo:`Esto sustituye el progreso actual de este dispositivo.`,importado:`Progreso importado`,cancelar:`Cancelar`,instalar:`Instálalo antes de empezar`,instalarProgreso:`Instálalo y lleva tu progreso`,instalarInfo:`La app instalada guarda su progreso aparte de Safari.`,instalarPasos:[`Toca Compartir (si no lo ves, está en ···)`,`Elige “Añadir a pantalla de inicio”`,`Abre Hoyo Voraz desde su icono`],instalarBoton:`Instalar`,instalarApp:`Juega a pantalla completa y sin conexión`,clasificacion:`Clasificación`,skinNueva:`Skin nueva`,ahoraNo:`Ahora no`,yaJugabas:`¿Ya jugabas en Safari?`,importaAqui:`Importa tu progreso`,sinGuardado:`Este navegador no permite guardar. Puedes jugar, pero el progreso se perderá al cerrar.`,danado:`El progreso guardado estaba dañado. Si tienes un código, impórtalo en Ajustes.`,graficos:`Se interrumpieron los gráficos`,graficosInfo:`Tu progreso está guardado.`,recargar:`Recargar`,sinWebgl:`Este dispositivo no puede mostrar gráficos 3D (WebGL 2).`,version:`Hay una versión nueva`,actualizar:`Actualizar`,bots:[`Pozo Loco`,`Doña Fosa`,`Bachecín`,`Sr. Socavón`,`Tragaldabas`,`Pelusa`,`Piwis`,`Queso`,`Tigresa`,`Amiii`,`Gabriel`,`Abner`,`Adilene`,`Carlos`,`Geibriel`,`Agujerito`,`Capitán Vacío`,`Glotona`,`Bocazas`,`La Zanja`,`Don Sumidero`,`Ñam Ñam`,`Cráter`,`Hondonada`]},n=new URL(`agua-AaU8MuBg.mp3`,import.meta.url).href,r=new URL(`bus-CETM6oT1.mp3`,import.meta.url).href,ae=new URL(`chapuzon-D11vT1OL.mp3`,import.meta.url).href,oe=new URL(`cristal-CcEuBCvY.mp3`,import.meta.url).href,se=new URL(`derrape-BlHJZdkG.mp3`,import.meta.url).href,P=new URL(`derrumbe-DmDwECfU.mp3`,import.meta.url).href,ce=new URL(`gato1-D4ZxLBlO.mp3`,import.meta.url).href,le=new URL(`gato2-T3OyNkCG.mp3`,import.meta.url).href,ue=new URL(`hombre1-BU5vjPh7.mp3`,import.meta.url).href,de=new URL(`hombre2-EW2D5Bq4.mp3`,import.meta.url).href,fe=new URL(`hombre3-DjCbeA91.mp3`,import.meta.url).href,pe=new URL(`hombre4-mlP70rjC.mp3`,import.meta.url).href,me=new URL(`hombre5-BQNO4mm4.mp3`,import.meta.url).href,he=new URL(`metal-BM4d3QN1.mp3`,import.meta.url).href,ge=new URL(`mujer1-D1miWu-y.mp3`,import.meta.url).href,_e=new URL(`mujer2-DBKB3uhT.mp3`,import.meta.url).href,ve=new URL(`mujer3-Bxa7RqGP.mp3`,import.meta.url).href,ye=new URL(`mujer4-DkXlLTH_.mp3`,import.meta.url).href,be=new URL(`ramas-BVXBOjas.mp3`,import.meta.url).href,xe=new URL(`tapa-DZF8PwIU.mp3`,import.meta.url).href,Se=Object.fromEntries(Object.entries(Object.assign({"./sonidos/agua.mp3":n,"./sonidos/bus.mp3":r,"./sonidos/chapuzon.mp3":ae,"./sonidos/claxon1.mp3":`data:audio/mpeg;base64,SUQzBAAAAAAAIlRTU0UAAAAOAAADTGF2ZjYzLjEuMTAyAAAAAAAAAAAAAAD/+0jAAAAAAAAAAAAAAAAAAAAAAABJbmZvAAAADwAAAA8AAA/AACAgICAgIDAwMDAwMDBAQEBAQEBQUFBQUFBQYGBgYGBgYHBwcHBwcICAgICAgICQkJCQkJCQoKCgoKCgsLCwsLCwsMDAwMDAwMDQ0NDQ0NDg4ODg4ODg8PDw8PDw8P///////wAAAABMYXZjNjMuMS4AAAAAAAAAAAAAAAAkAsAAAAAAAAAPwHzo7Z8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD/+0jEAAILYIkIDDBwgdyvJRmVlnCtLXfepHwLnCoiKoOmXjYZXjD7zWMxYdh4WzrEBcnD4vgTFkKxAOUaGQiKBgQ00Xq6ElimEUdPSsIrxwii0E5AImux4sZC3q/WbCP//9BM/+ET/R/p27pP///qQIvkA6Nrjxpjtu7LpGLCPHPu29TdKu+R5VcfbqZJqXcisYaMDEEgls5fYAZ57OpN+oZDR3pn7/JZfP+YGqS3L7unV+mfY9/sQVviphlRUS/Y/m7fdfWgQBbBCEPpakaB/uQi6z9////xgE8niYXnPu1OQ0mp3xAqMAABpf9QJtAYS3JyE7DlA1OL1uP/+0jECgEPHWU7LCBVQcufqgGXppCoJIXjSLpHsl9JcfSAUp4Mm45DMHw8wRq01jUNEINCQF48tqgFljDJTDJhjig4XLh4j8RvfXtP/m+q/NiH9Jdxe3dciF6rjuKdwdbupdslQRv9/rZv/36fqCCstrfz9P/K/o//1wPR+p097hBdo/gKtSUS2XqcGWHA16nr2nDMSIBaTNaMSxmhr8nimzaZlTpTkLFnJvmzI2KkG2SfN/h4uydqu+X8dcKiHv3hmoMqFEAGyev6wjDZJn3qZP+c1gAGM/nNcVvq29C4Gzc/DJzr//23v1Ah+I6ez/KtMjqi3NTk9PagIgD/+0jEB4ANsTNYDDT6Qea6rTWJFmJRf+PZ1AGPl7Zg6zNFj4LFP8wtZxgzinu6p7MqFAU3N6/VK1C/vHW5QNFvb/KiAqFPWiZB1EVWlnSpFm0kkqJg5iJOPFtzQVBB8xhSC4lvo/xWnan8u3yjfKM0dmt2m8hs4MFoEJ2relkjhf4WlEW/lesv9YcSS/Ts/q6k+HNlV5qFpQcMZBfU4LKe6JdAmwkhQLDVDWHnWyxKhW6vkf+XD/xpfqb6Ar/C2+o7/+Ar/GP9R35/oFP9P5fxFu8a7b0DNlqdl3hEqP2HJpkt5nTxrRXe0USqefTVnIYEAAAAAMoWVA/RuXb/+0jEBwAOradfp81PUb2/bPT5FmKh7i6Gezza/EwL1DpUZgOKHbQUWnSCBoLgRs8a4Nj5s1qYY1TdPnD3yOEDv5UF70UA4t8r/HPw//Gpf5UUf/yL8p+v/+R//7/v+Y6XaLmvaVzKZ1KVKqc8SVXHyItfaHSw5xw2Wq2y07DQwIRIALuNaMdKcw5xAnSkUlr/nGaqtOb+wWgeVZJvEVBhdRmI4ADYvt1BxW3OHvph53+SLfH/9X+g76in4l+Jt//L+f9f7fUBP19aP9f53UvEn7sNLWjqCMtMm1pfWjET2jCO0jX52sQbI1K2rZSIBgAAAAVKE8o4rniUjQj/+0jECAAO0e9fp8zvkcM67PT4qeL4VSMn38CkBPj8JfWUAIwEaJnDWsNFCtG6h9AogtP1h5V37nvj7EDP5kMn9ETx+Uf5Qt8oKfxD+Cp//8Z/Gr/X9G+gp/b9P7fmOvitO0q1KUIzd67cz/Mmc+q1nsj1UqFj5zUMcxqr0GjwAkQQXcI02Nwrl4kMJ4m6n1T8X4aI3hcdER2Ki6uTIMzdAPbBpTJGucAdkpq+Sq+gPgef1GX4i2+U/KH/UL78gf5Uv//M/Kfr/f8Vv0/R7evtP2pIS16Spau0b09Kt0/qqVqQSExOBmt5oO6p2lVXEFAIAgJIAKuA9KgwWfP/+0jEB4AODftl58hP0ckzLLWJHeoh6k4D9TetfmoN4pwbtR0IHEpmBSTSjoCqtqMyqCNj/rDFbUudf4ipl9Q7fyIv9Tfn/yr+Kb6j//z/nb6/3/C///9/yV8I3sDGpVjgl+fatPWu82Jo8t6O57D2g4kWOc+9ezEI4ASIATtJxyt2Ww4S+UIkiQGUdz/2zqCMxWluJ8FWyT4rAMjqWGcABoRE2ZJoB2JrLvLh/1CKjx9A2/wHfnt9S/0J/jv44X//Uz2iT+z/X9Qmb6/ptWr/Q+fvEp72UVtNrjC84Hkr9W8UlVbEKukPYpiIBgQCAATKiNefZr2qrGki1br/+0jECYAOuedfrEzzGdmzLnz4Heorf7/rhTPaAurW6Aq4eC7JJ/ULwBmOtAi4IinvgNHzLUNz8Ssb3zpBn9xWv4n/KjPyoTfiN+IG//Qj+I35T9W+pD////3dfEX8dPvZ5anRa/9qa1a8fNepKU92geFTaROd982cxUighFtkh3cVayfA/L0hjOHWn9f4K4ek1kMuaCpDYdT4ug0y9BAS0BXJJlNMwwo6Bim6jI8nTcwD8Q+jL8WfURm/f6v9SH6/2//n/PFL/Rv29XCrfX9Wnde9pBj3MZR76yfTLXPf9gwM0KJpKg9IMIz5ijuI1bkKBwgUQAlaJLkMFsj/+0jEBoAOUZdlrEjy0clBq3WKFnK3celiCAWXc5/t7NQOAi/q6SnYbQTUn6oMMDEVoJjGANEm2lCpJMZWRHW3XF+ItflB/7gb+U/Kv9Cv45+K2//Uz8IPz2/LfUl//X+355yveN2Z7zHl6RNa0wtVtO3Ut3S6bZpfIqkIYHAAIAALgYOV0rv4U7oC8RIi5L/f9JoYAVQry/lsICUHvVqP4QFgpB61CRASKFV/BQy8s6yAv8XoZT6YmT+aiKfmTfJV/pjCf5A/XHyf/f8d+H/1/t9QT///t+b8d+M9aC/+vp//UdO94t0xuWX/j6lmMWEYAwbSAc3DtnbIOIL/+0jEB4AOPeVv58izEdi8a3WJnjqSJeEeZd7/PEaxYRYv8EYJ1BalvxdCq6ZcD9wCxV6gRNnNRDH+P4i3yyRRvcU/9f1/Un5P0f/9D/gB+z/RvoHf29qbe37MngzrvcdWtA2nm3+mtW7Ze7qCuMvsKGRx8VIuVDMpBAoABAAJcHnwh2mIZ0jcxNzryuzh/o1Qy3aO/2kBQgcA+YEvhHQM56xQoFtlZHwJZeZ6h1Gnx/C63zAUVvYPw/KKfyV/MBot3kH/Gsh+/1Fz/B3+UfpQt+M/v+n9v9PI/lWpShf/v09K+Y16PyViF3sJrUrpd0JyKAQZEkZfwGtnX2r/+0jEBwANyZt158jy0cm8bD2JHirLceo4AbKq1r8xThMo4f8nuJjCkS3iVCadAvhhAAMk61LgS7MNY62+dGJ8oJf3An+Y/yv6E/zPz2//Uh+En5zfRvlRz9v/9vy6IyY29468t4zORCodan5TWflyl72tq2oRSBBCAAASACZVEZFLX/sU8ADzQ6C5LWf+v4dEKpQ7fy2j6IHPJH8J0FU+NYLWDV/BELU9ZGn/j7C8vpj0/oDOfjzfE/6hr8S/wq/7/Rvxf+v6N+W///7f6+R/HEn1o/tem//az6FrOlSjnyiY8klShllKaDFhGAMEkQHNgQWyYDDw1nsXMIP/+0jECgAMnZdv57SvkY2mrvz1Ce4nd7/PEYxDSFagwBdjEnEJohhW7oCTgSJgvwftXMH+NYavnUPuRf1/X9U/J+T/+j/gT9n+jfGCv7fpv1b6kZfFm+ZqUjLWJutoV6VTvXYT+hDwouZMBCUQCVKKKKogcjPFkQoizDrjyKJIxnnHwLpMh2PhVJOokgNC97OMQKNl5MULPxiF6d8Knwz/lK/Wz8pWf5fhnX/8Mvzt8xvy/QVf9mV4lMTwTdWZOwaUqJiXU/3FftqqborEAAIJTtBrx51MWKMmJiSi5JOX4XyQK5Q0KjQEJ+pURJC3QiEU/h4DUQtqC6Ct6h3/+0jEGQAMeWVdp6ivEZQsqzDyqeYV6jAZhJ8wrt0MnqVvob5Sp6P//o/lL9S68z3zFdLspSL0mqrqx2GDypp9R4sOX1e/rkQymIDKVwCLUyRPmaK+CfBni32xo/hGQNUOlI8DB9vCISBvChAOtyBoHHmfAUa/GIWfucY3UmRfQ1/VH/0shz2VqTjuikK1zFreso/Kpvr2o5s9U1uyrOc1WVjjlh1SNcPbP1eqSIYdJRSKgJZUvGuK1EbGgLW3vdbwOoY6N3xtEqRo0hpCaF7qJwXE8+pMOUbu2sHkLE462THqLxg9KseLdUumv7X6k/b8rq3+/CXdJfvCt+X/+0jEKAALkWVLh7SvsZysp7WFnpj1/7U09v/caHvu//6wCIDg3JK56QwbCSTfL7KQINiD+T+/2+r/a3/3FDnXs63r5QxWTb/sP4yMOaiARS7v6G0nnL+UiNxtzAZnruVXKKf9Xe2x532/OqW+zdHCu1FpOQ000LEFWbdnn3U7/v/r/yoc7///VQWMlJrZq2wA0KrlOz16SCXiY0ds9+yfOGvnsJImxniz0gjSOeataR2EeWrWr4Q4m7/GLYPKNatZWxxpesc4mIxA6oqkjXtmuzNu4ipdUXSk2aWzbV9gXJNVP9zhjS9f/////yIAu6wBBEUcTR8TgAiiIrz/+0jEOYAMfWU5rDzr4VIeJFjEHbA4ovOQRCt/yaUd34PAGf4ccCkIa7xBAAhC01EC1qvqpvysUg5LPU1G+hz0Oehw2f/+aRahpqP0EYBpb+Gv//+Iv//+W/JKAIARHAwqkDWdP0QYwmpsJxNspBnEhnP4dI1Cw1ihqVCpKsRatZH9krJBQ9/9IVM/KmU8n//xYf5X56GgkzyMtrdOpb//JQ+wcBDA6hrDWWkdJgoYGDBOnqGCgwTDIC8CijamrIuijTQqsWAv9QsaCrH4FFgKRBYXM6izX4qAiQ/9jhYi6KinGJbrFQEEg9+hYqJKhYXEZn8sLIpMQU1FMy7/+0jEUIIIvDr4zDxhAVKJUoAxjOAxMDCqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqo=`,"./sonidos/claxon2.mp3":`data:audio/mpeg;base64,SUQzBAAAAAAAIlRTU0UAAAAOAAADTGF2ZjYzLjEuMTAyAAAAAAAAAAAAAAD/+0jAAAAAAAAAAAAAAAAAAAAAAABJbmZvAAAADwAAAA4AAA7EACIiIiIiIiIzMzMzMzMzRERERERERFVVVVVVVVVmZmZmZmZmd3d3d3d3d4iIiIiIiIiZmZmZmZmZmaqqqqqqqqq7u7u7u7u7zMzMzMzMzN3d3d3d3d3u7u7u7u7u/////////wAAAABMYXZjNjMuMS4AAAAAAAAAAAAAAAAkBIAAAAAAAAAOxNFMSrsAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD/+0jEAAILQWzaoYhzwb09IKKMMAEAUQELCKORkZo8UyMiMjnwmP6uzf+qMci9nIqFHFkVPZjpe6aotnY6oxyL86XIrv50KOLIqf///0UyeElyspkRy5PCJ4po8IQ4qBBMAGipo///+QBwmA/+hpkUpLJkyYOkhbEGiIiD9e+7I57uflWT9CPyeCPJ//RXQuFoXTLzsTifuaIiH8RP/T/9ELgiwRIiKBzTr/+bmTnwn6/v6Of16aOf7zL93ef0D/p9ZP6Z09C//Smn/8yuju7/CdEAL/RawHdSSfn0MVnVgMAiEYiEQjIYDLgEIDe9rFO78jFA5BrAFFr4G4v/+0jEDoAQmWlZuZiAEcwtbHew0AQOI/NAjSExRcDjyLgKwmabqGYNRW4CjLdsvkTQTMCGF1W9Bi0X0B3l8nyJk0ZHDjf44C4z1KNDNdb7f/NGst2seWX62rSZv/zEwPOqyBos3Uu/1WV///Tq1GB03LvT3bv//+oyDSQwNcIAQAACSaUtz9c+BsqzhA6DrX+cv5UETIQFox0UzBAaQJ5KmgnROgCOJFBc0RSPF8E2g1aUmpDhN9J9I3P9fZD61pLKFSRilMSeJ2pFzjMtyTQ62upO1tkzNX7nUP/39T/vf//3nlLJJCdkWE6MV9o29aGaUwYQAAKVCSvIkZb/+0jEBgAONcVd7MSxQcU46z2YlqBAcmlDFvpYmCz0In15rXwVKBVMiJyx0jxqIxAZBOpUlkqXieA0hRjVJFE0OE4F4gtlqosylh6Su1jMSEk2brPHCNb+Ft+YaTr4F69Y//J/jf+3//7f//Rv//hMn+/+/+MdZ2e+/1RCqCAAAABoDPxMpi6MqlT3YzS8DuYTVh7HWeF+KEOsG63r9W76hgRjOZ82YFA6YAZwwH55I0DRyJdeuHot2sbkBGEjpay+Jk7fov/WS3+Jf8f/ibfxr/0/5/+3//0bY+kuql0DBX+Qf/ldN6Rje5Wv0FaAgAAAIAAS2bsAYwXAGcr/+0jECAAN+Y1RrUxXAc046rWZHtABIcwNdMKM/zOowuWmSOk0eTX+ZYxdtiEwZ8LD1Ll+cXsUIWix+53LSjgNbjv5xsjwsqP/YxHwO7OmLYvyYX/Gt1PybGz25weW/oG3bqP/gv9H/qn+f//6h2/p/qK//l9oRCAAAGADYiRdnpTGHLpIbTUPHJAfKMfyvymAQJwLDS3LHLPHrJym6D73fxpbUBAi6mx+s1UUQa2Jn1rrRC4h7U+WRnj3S5MjY/ngr/UFQy/5wT9PKf5U7/K/6f8j/mv//8c/2b+VGjN+J276Wb9hz/oom6CYAAAgKMrHOQbSKpMGlbsNSOz/+0jECgEO7cVVrUVWQb+4qvWpnpATahR3q9+neB3xG2HilvDeGc46pIHAIKvresoCswyY0u0G1y56YA1on5t9ZkGq0tT0JwEwg5vgWt/Cgf+Koaf4kP20OM/kIsf0KP/R/8v/o///yP/X/KjE3/b+lvziN3T77v0OpBAKBEqvbup2av1ILTdCTaopbTR2XXYMhowosiMz2PfypIdIAolIluXNLH82JoF+FttE8s6DRIsbaLOsa4WuJ6uEI1GrNfUCAf/UJ/6AvFvXiYSercqR/oW/yf+n+rf53//0Lf//Ul////oW/Z1aapmQoAACWEzI8NqaoKrW8qseMgn/+0jECYEOuY1jrDC2kcQbLDWFiho8L9mJxTscfgYHRYf/4dqOWiL3/3qpuUJJTn/lasLgYh9W3TO00DOUpv0XCQPIH3uvSk0ID1O+op/h33zhQbnduvvzAp+2ow+1XS2smrf7f//T5zvDvVaowMf1NRoykq/o66rWgQSUm5SK9mAaTNUVeOOmTOWLafmvS9yipAGGcf+LQBMPvr9sWKJC3zuNkR2prXV7oGUBO16DqAjf9RLoOpTFKAsW4rwF5b6jOWCXCg5wBirhwNRI9ixKGXlqeMZyh6lBZ6kQZK9n6aUFtKMZvt2qopsAIAAACnNwjFX/N9Uar1diBgH/+0jECYAO6S1PrBhWSdq3rPT2niaIGPxLZVBtjNuQAax+QUf6/C0xhdW6mPf3q60bLWkq7aQC38mks3iTLx21WAXUteraGNRyG+pSjcrqhh233m6t0QxsTo6uXO3bzCinBTzsIW2rFdd8BdMSySnffyWsP7n3f/v8LqwcU4nI5JAFmwPWyE4ySd6pXRxOKX/qXRbiW6isWQwhKqS6JqJ+y7spR04Sy9ZopSw3iambKSY0wIBlTfp/uP7o257bJPQuJDHIr7mJxGucTPRLIptB0ZzKqY05Ohxzq1Dc1tDL87TQPMZr9V/60/rutrLRpNdyMCgEG60hE+f5hRP/+0jEBgAOLWVTjDVNccqsqzD1ns7zqrUU2YbOzT4x6gmAqh6L9RicFFvW5UPY/oGqJ0uAbSRWzGtMQKVH9jw2EITPKtPQv+qFO/q3Xqa3924v0Go/U06a6FTyAdXOWQo9OdONVT3pO3R2LzN7WGYUxIZ3ay+upSn3xIrkBQG7/7g1sJBXhsKzOIRSMvaI6s+LPj6//7czm8GDmu/6Q2cG9veqfucKgTojts0IgNm7n/anlRbelmMT9ZNDnNdjHZd05o8R156m5oCNBUc6VXuUezbzNeeqnqhqUMStyqtX9xODgs6lTu9LdMs3lxY2YHgABy7f8Gv52RqxtSL/+0jEB4ANmb1Lp+FOAeG3qfT4KaosC2eVYUGmbVFUrVtY+ccQEzeYgFE3XNLDcdoc9DSoCRhIdsx5CY7T+UXpqxq2Ijp1i93RuKpL7ucviLNz2XTzhdqbtb6G/9T/RNWnaOgfX5/MNedf2P17JeVu53yRSQPAEhuKWwBZxDdqZ2XBTsA9ghrmdM7PWaAkj1+soFxX1Oc+tZfD9R66rQqHDUVZ5iBgOGmkxJScOp+ydfvsqZwzMv2n9g01NIm1MocgVBCWOOc00en00oe7nT88x2dSN3yZFPPsIwqnHT00odZV++nTWxm13NqRqlKw4A1X10FdmI5qKXvLHKT/+0jECAAMxb1Vh4TqcZksq3T2qa4SMoZhB4HtaziEfGre5hoPjW6uUAgGm/HBcea9kwXtz/O/SfoOdDC7fRFab9vD8x81D2UszoGKtPQqRPqdOrzPp5kzvesoBd7/lD1bV9M/Tq1j2dNXyDtgXBbUlTjII+zc+Xe8XzZr75dxtYjkv0Bjh7/UdE6bS0S8D0fbXkAUo4ruimEYqiHSwsLWSG/uvP84volbkcz/NxN1dVIrnnKQGBdh85hh7HqWS7Wtv1RmZjJ9a+k0qGygL3//8vUEDAAYfAovj3tXPlS4hwdK/hdubklwaGLZpvdnPD6AUogRTS60R2hOGQ7/+0jEFQAMtWU3LDTwwZmsqPWAtUrrhyjBDTuAeY/eOBALldyfdlX7lO3mF/7Ff9+oTNQ9mR/aIS2/7NzTUTSjMutr1/QKiQ73/+nyn7f/t1pRpQAlltOtAeddw5Fp7C5NFs0kLxgKwCAliXrMSRA4M+xkdGYFuQQR9YsEfZaRmG0x5ehUfd7miTVf119L0n/rJF/3V3GFTzp1kkaJqmxdCYm6jCtOo1XoqT979n9/+1h0d7//R5cGDRWkko0BXXqXcwDyJSyaloJsPrezxYCHUvc6OMkgClOIXY2rBLDwf9AFTXOetBdfL9Ht9jHyHSpM36q/9fBuOw26O9T/+0jEIoAMpWU/RqkY0Zesp3TUK8g/IDQvuqjpQt7uL+Of/uO+teYqfbvEgeu99FPbeW1EigIhtIZlkd+QFep9EyTC/Cm6bLrQE9Fe984NQLym1ojtHMHGWo6j5dNwUwg2q6wvSd9WYMrNK6T/0fOep//1Jb7u7qY9gAtNb03C62jIF+lkmGSOra6o6IttzV3Q7XbjINwqzv//6wEDGBPtf7kAY2v8V/kKRO7+f8vTuOL7+sxYRdwHpljZrmahViSOU1LYfXoI8jb/Xv2VAkzK/UbxGZ3yN75SrJVXqmmvfI4ZXWfC/RyqN871As9aol6sdHBcrL7Olb//////+0jEMIAMRWU3p6T4gVEdo6TxlsjJBAIBVQAuSpjVxjMBDwjxlT6zrdE82nTTf+LzExDldb/xGoX0hLjnKo3QEYUsY+gIn/jMoCirI//QzIbqHS9H/yl/X0Drvw7///xL5b//1/kf/UeyqiCWCZBgoAdlbAUAkLR8LVbTzxyVThVXN6y0qrFR2pPhJ/POrLN/rlQr/+gKP+VT///qJHoVkgo/+tPZEYCbywNu//WWTEFNRTMuMTAwqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqr/+0jESIPIgDz6Z5mAgAAANIAAAASqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqo=`,"./sonidos/claxon3.mp3":`data:audio/mpeg;base64,SUQzBAAAAAAAIlRTU0UAAAAOAAADTGF2ZjYzLjEuMTAyAAAAAAAAAAAAAAD/+0jAAAAAAAAAAAAAAAAAAAAAAABJbmZvAAAADwAAAA4AAA7EACIiIiIiIiIzMzMzMzMzRERERERERFVVVVVVVVVmZmZmZmZmd3d3d3d3d4iIiIiIiIiZmZmZmZmZmaqqqqqqqqq7u7u7u7u7zMzMzMzMzN3d3d3d3d3u7u7u7u7u/////////wAAAABMYXZjNjMuMS4AAAAAAAAAAAAAAAAkBIAAAAAAAAAOxKXLwv8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD/+0jEAAGKHJjgIwRxAZ4Q4ZaMYAACMtsTMLJBggnWeyjVjyB9ANgzEmAfR9NFZG00hgPMSR+EaA2FhAo4RNf6DZyXIBFiBYxjtTRtJn4mMA4LbvrIARj4hNgmzoHCYABb+YHNp9MAe9n64DH8mnrGEH+AhBCM0yIZ7P3IbIzxNv++//3d97aIfe+6YZlAQBA5B8+kgCb6hAHziQQOCcPqBcTHNVrhPCInYMOBjB8+Uu6A+4vP1n7Dmp0u8msoGFyFBA/ILezacqBN5M/D6oVEMRmLBkcxiMhiAyAnDganeCqIRsssJflvB8DhqZsnYg/Bde3EUiKJwTAmkS//+0jEFwASnSthuYeAEciYrTefIAB1SnC4RGCa7JE1pUQ47afUx+K9/tkpEuxqNGZvDbd+lqSx6QImdv99Xs+83jTt2YWJad5r0hx908emvh5Evf//WLV9tx731fd7/FNXxrvKd5TX/9ouossxoBX/8oAwfmtF8V////udUAwCG22UA/9wpYNWJXFiVMK3ywgkRVRvWZBl4L6lpS1KFqAX0MZujJpYlIRoy1mCReFyjgMkqJRIoT9BaJwkiPUupNEmCfajcvFEtroOs8T+zugTB/qWWDTSGMWRaHHZDv08DO08Z/mj7kRmkVXodo1td2OVAVIk2UZL2++JP9P/+0jEBwAOTXl17DTr0anALHT5HbpT20KQdRV0P3cWIZ8zJUQ45gaz7dITUC31qQE/fVUEEJz1siUnvnQwm/zwa/xQS+olfkyXyi/j//+eaplDgoR844eftm9aj/nTRn87fy/Vre04tub+X6OcaqSljD1kDF5psfU9EqGQDAIIAJV7JCYrb5NhCSVvP9hQQr7XLAr4jkN8R+LQDBbZjMNmT+Kwn9Zc+sgIw28oidG+M8afUMfga34Nf5Ev+X/Il/lCf5X+/7P9S/5v9/3/lv0/X+n9vxFqW3rdZs9uhtbLyS160lZrYJAAQAAAABHgOJjKfGdA/SsZb/3EhCn/+0jEDAAOqgFb59FNwdI4az2ZFqh9qzgux8AFB3T1pAkQBY0i9OcC5lvUHeGH+UfqE8DabUsjAxCh6JExiPu5QSfqNRR8XhcbaA4d9TvoGCfUUv8xv3/Ivyqfp+r//7fr//r//kWfurt0mP7+tHLJuspShDAEGACAAAFc9xeNfzx4JJNTO5/OvwV+879RWdlIEExv/+6xJERDY+soUwRsfvoC1B5/ye+oMMXvY3BFx9uiG7Hl9VMT8/qEgNX8wEasroECJD8kPyeDPiIc/En+qfnb6hn/9f6fo34h/b8n9vxrGew/v6aLUMAAQABAAAfHcNI2Ji8N5FFI5e7/+0jECoANtf9d6ihcggG8Kv2mluAagFJzVnBujPAVAqfqCRggy9dENob2IGHib576hLh49RiF7DX1iIldXmgWN6BkN/kQF7/CjJfob9Qrm/QUfn/2/L+g3/+3/8E9fP/b8/6N+EWX/rJ61f8bQ0IEgAGAAAAADN/LKez2z5WFVjhu5/5DBonBc7nqCWwjo7O1/43CVghZn+6bs0WvtY/sA/hTI+ol/sMMEZ+sWQBJpL7iYhHbdIqE1/GHGUj1D+F6Ts1MQEp/SHX8eIa3cJDfxFr9C/jPxi/p/b9v0f9v7ft//hPfzUa0TdQ7U/2ovo4AgBBAASqCbcoKlOb/+0jEBwANXf9lp8VL0eLALLWJFiqgVjLn4SAVTTpgKFD+COVP1BowgR9mOiEC/i7V9Zh9YocefkYCT+gTCb8TvxHM+omfjB/qd+Lv5f9P/8j/KDv6/o37/o/539v3//xc7nUdXYy7qj9GavVSjHp2jhl6NQEBRIAKdfqumHc1UqKTTXna3f8kMi1/0kcclTMPm+wcUFYeo3PjOA2As6qofiNhvQLTesREzfzEURvjPGnsNDn4qO+MDu/AZvqO/OO+Jgx/u/7/ij/GBv5PxjftvoIC34rp7fin9vwKS1XWXYbKVGpT+KqVv1l6nIWnA2VJZCk518qQNqDAzGP/+0jECIAOsT2F7DTrsa6nbLDxG16R9Wk4AT7oqLKhu1LTGQAiTRLrJ4FV9lifA2igp83Dkh5OnkcoAWQvsD01H0hCYramg5t1N/ON+g2f1NN+lvqRa9GNZ+md0/q348+oX7vbDrcOti//wqGkLYIpYKaCosxnMINh25iQIIPItgpa0+TuYNTEJNhda9ANYUpzp/zMFq3n/5Trjb49XEXVCf/p6cpOZZt51CVla1xnBMkfF1oYCSnKIfuhn+GDP6GM1sE+hn+szPrMCdSrVDN8z+5W/vVODMc0REsl6ooa0tsO5Kn21QCAAAEoFry2IQu9ExRw8IUSH4YlG33/+0jECwEOfT89LLyzAdygZdWnrpiFByEIOMU/OVJW0g1+Cs+nsX8NIou5N8eV6xk6ILLTfxUuiedxcYxZb/3/oTom2K/eZENe+1P10+jbfQSKdlxMXTeabqrq26jXTqgkb2EwR3oazI6orJezG9alFenWkAgBChxeFp5PE+Ij1G9BP9HbTQqihprlY8Rfqi5TSla5FTfuQX+cgoRgSYfb1W8hdgfy1NbW+LsDWtvVcL5SW+q/Iuy4g61PF2KN37Y1g9kIjbieDptTW8iiatj45uf81ts0+oc6L2WSY+phYuuFQ0o8ZRpJf+kIAQKbAIeV63SVx8wFAOtGXtb/+0jECQMO9SEorbz2gbGkJMW3ntBWxN3ptjBg4eUANu/W7iIAMFBjF72tcgIZBU7rOWVJgo2IyB+a1rWXg0DTvb1q3iG2zv+4QgkmLa8kMKibevbu1bE1c4eBMudqgcDKO7jj37iokZPdxATXY4eHn9R4v+i31ML9PIgQxkzQPTWgx+2lAkFOFWGduMr2TVpKYSarMufawplMAKCSzuv1JE/UTaLtSX6cAxYBShv83lsD4H8tR8+8AXzlfP3gMYjq5x7RAyXDf/6dUMXVqlN+BIgd6Mu00c1u0Nfit7bUm1o/2MJPq5syyYFFlMlLXzeIRNzHS2u3HLgWowv/+0jECoMMZQEiDUS2gYkeJEmaHiAwVVS97d17l0RhDRBVuXf3qaTLaRf581LkPhamvz/VMAK4UsTRedlGAyh9dTokHBwVRZQ+hB6Hy+VPqhNqBVm6C6fYmlCi3qwcH/jv1cuQSAJwGgMBi2usCfogZMiZRmJwmksysSQKxYOp+ZWEnwXRlkuPUkDUCGZZSROswY8IN1Vifxel06ldyeariKhwKn0KACH7IoKnv5U81jJjiOSU53coLttAjLaUTTVR5+Ie3SoEDhFzBgWzF1GxREuiEmFISyVdtxwqoEspbvt2PFgGeww2t/nd6JAKkbWOu50BAJc3XKjMSsX/+0jEGwMMHPEeLUC2gYwgI4mXtljJVoojMGzL1hCh9X8jBZ7L8uldS+pJKYRd18UZOYLe2VX21D9sG9vW/7vaQIAGp4YcBQ9YhyNFQYxH49OOtJ84IR6ZZlTXMqUcGPGuHJXypLgmJwU+ZXxhD+j1+txRcRaX2N1i0T+cb+LhLZ7b5mDuSV5kU22diiuu1BFX099RgbVdjzL9F/z/Vr/+z//XSc0IzalUrR8fxkAyEYr26sgy5gm+RG5bqW8HzNpJf9TuDqL6JroUgAyLxtoHB5hul1N13GNtUkO0ZaHlYZD3xmN12qgv0wk2bR++bt1/Eu39f3af7Pd9H6T/+0jELIILcPEaLLSzAS+U5F2GnPhT/oCWmwpKACFsFJMlp6KGk30XdrjOHCk+iSAEvOJ+Ty+yNdYTVN60EU0ed+C1vQFAa3UcATToIDuqqPb+v+n+7///2o/ro93+yzMbrP3KA8wZj5aM8Ky7jjJVGOMq2dl+7J8bTduDLVTgjDPStPlQh6/zN44LJm16woMJpgOOtwJC6nHgDnbxsW/I9dVfb+jkFfz3LIb9P7NvT/7/tsPesACTf8PgMsETBq9WYsfUor0kCJPjAb6h12zWd/RyXf//9T0/9Z6SST6emt1F3T+nOlue6h7vbu701QgJLfgTAHaTRWrQS47/+0jETAMKMKkQLLznwOKJo0z2FBgaK2v6tf6g8JiF3zwIm2YiERrU/6+3o1I/PaP9n/lv9f/4SPaivPSX/0fnpb8YTEFNRTMuMTAwqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqr/+0jEegPHXED8bCElQAAANIAAAASqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqo=`,"./sonidos/cristal.mp3":oe,"./sonidos/derrape.mp3":se,"./sonidos/derrumbe.mp3":P,"./sonidos/gato1.mp3":ce,"./sonidos/gato2.mp3":le,"./sonidos/hombre1.mp3":ue,"./sonidos/hombre2.mp3":de,"./sonidos/hombre3.mp3":fe,"./sonidos/hombre4.mp3":pe,"./sonidos/hombre5.mp3":me,"./sonidos/metal.mp3":he,"./sonidos/mujer1.mp3":ge,"./sonidos/mujer2.mp3":_e,"./sonidos/mujer3.mp3":ve,"./sonidos/mujer4.mp3":ye,"./sonidos/perro.mp3":`data:audio/mpeg;base64,SUQzBAAAAAAAIlRTU0UAAAAOAAADTGF2ZjYzLjEuMTAyAAAAAAAAAAAAAAD/+0jAAAAAAAAAAAAAAAAAAAAAAABJbmZvAAAADwAAAA8AAA/AACAgICAgIDAwMDAwMDBAQEBAQEBQUFBQUFBQYGBgYGBgYHBwcHBwcICAgICAgICQkJCQkJCQoKCgoKCgsLCwsLCwsMDAwMDAwMDQ0NDQ0NDg4ODg4ODg8PDw8PDw8P///////wAAAABMYXZjNjMuMS4AAAAAAAAAAAAAAAAkAsAAAAAAAAAPwAodgN4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD/+0jEAAALbDD6FPMAAfMc5/ce8AAuCRCHgAcABgD8OdHsBpnW5wHlX7/Z5MBgMBpiAAAgCAILDBc/6vOFAxlwxyjv/wQqOA4GOCETnxGD/D6gQlwfeUd4OAhB8PzhcHy4fgg4EPWD4P/4nKA+//5d7xiUgoFYGd8Fg0EgTABibCDgDtHnjadCwjCiDF1QZhCwkIhuHgSATQ7irj62EoMiIDlwxf/sgJ8ubOTr4v//TqBWMkZgiQo0HG0T///+rFZE1e8SieXbqC9gV/////9H8feGyIyPPj4tiy5fAr/XiA/1FhYd//l2yruWlQ0qbdjkcikbkkkkcjbCQAH/+0jEBwAOcQtDuPaAEcoRbXce8AIYJaY5+k4VgSAFKca5R8EgRUGar0kYonwl5OGFEYL49B4DlKBeKR8Ux6I6z59Fg54wc3Raute1LUz01Kfutbp3VNHLh5NjdD67Ne5xbJKRRWmg6kGepTNs776ExFKiQRejL//3/o22sqNApGb2ub2221toUG1eWJnOVSEyUou6hXy8CbwI8LYd4k2Ky6AlC7F9tJmDqAWpXLEd5r9xb93niR9xH8+dVxqdrn9dQ2qrK+VAJiwuEaQYdEV6Hk2jAHJrUBmeGXbZLRmRv5cmc/UEv6BP/lQJ/xaauEoEnLLES0wIaoNJ19T/+0jEB4AOiN9pnIeAMcsZbrSRpspYAIFI/xBT0x1nYsHIw6hrhEiHiTkvaI8CDCaDfIWhanRzK5RF9+zub/+2b7Y75/hv1Wxv9x7RMv36rtE/xN6Ypqn///piJm+/TGoE3If5Ph/p/y/X6VHFiohAiyLwXKCB4g0Kcu7R2AAApOWSu378+rCRIUX99LQI0bdeLIpeOBcVk+skKAUkTKObnwpTQvisDYq92ZLyQz6iUpOSc0kIrJlcbSnVRrK89qppYAiLDoLPt0VUMFR8RQnZ/aQXp6dZSGFIIB9bwOB6fKD5/zjkPcTcPlBaUcucmQSBAAAINGvCbaGp47L/+0jEB4ANdHtt4zxJgei+rTxsHWkcvh3AaCtzq2Lq1MGWTg7RczTQiRyYVwWJDVU4UzGj5mf7VO4QOECihgYKgqFQTFUkQUKgQJwqIq8HECtv///v49ZZJ0y//ozr5Hzqm6w0K9k0hoLEg656w6NmEX1u7SNqgBBa/24UwyIAiIrJ7xkkbAzXZXFca9LSXaB/npHClEcf3/y7HDXcZTOF//NEURUIW+eaYOTVVD1Zig8cXBwep3M+746eYwiHOrGV/9P/9G/9aL9kU80cFY2Nvffuv/7TG06LHEbM9NP/9E7+9Pj/AsQgYcd/7micwRYgAIAutz+3+VOrbZP/+0jECAAOiNVh5mEQQdC/7P0litGFcCSN3entp2YhsUMclrlz5l9WtKkSAQADCMvzMPEkA0LOLqY+vxcYLX/42qYQQjD1p95i4gSic0WOlUn06MU74p5cV9QOGvE48WHLOJDLv9zFlzsuqoZ/66wmRHhpooRUfKu6ortwztgUcVOu82vRHCdUtqhdjAZBBG6CGYh+QI6IiH2NUkS5agYkXDxMfaeOtJ6x9AF7Gcs+//dkzZMLthj7pYIOWqfwozNVnuRFOJq3/////o3/5v+mX//+9kRhn6t2dU9P7tevtZHR6GqyuGcpxqDsPRy1o/zTQIEPNvX/lsT9PGv/+0jEBwAN/NFth5TW8c2ZK7W0ioonBuDlZdZvDqzwlZSi+X5HQaahz0gPIiIJ6knddNBBhccAQ9lX03KzsxEI5FElFW/7qhjFYYXRx5BJE0ApIfrQAzSRZQuAg7I+DSM7eo8//vg2FSLwEwNIvq9Ip6XqJKW8Oub5AkAAoqSTff52PCEAMHAwaDGgUi1mBRq/ybhxHgsmgkTWi1Z2oGsv4y9R5fLuOVDyIVAGJHzZlLZIHpQJo4YzsyxKf5tC0//eYqXVBQoK41AHkgOU8QlSLj3//Z/YSgqXctylzsq6r+IlnRCRAxYu7KLVd3QKAACjdkG+1Wtu8CEDZDD/+0jECICMALFdrDCu0ZGia3TEFlINuSkKlC8zBIupYnUErI5VXTjcB8NympLi2zeY90bjdlCAkZivyojGf8itTRKzI37lETA14qhoVGpeKPz7VE3VC45oDIDSH//d0bRrHMaZdjAAADlg7Q4BU4DQ5TZAnOzF6hKOkXDiTCeUR5P0NKwV6PZfqItVJpaapuiED4CAntq7hyW5CW03LRKryMc/3Ir2napHdfqqNO2fqdQ+DgYHKoJsMSEoDqAPKCG05/qdt7R5cmqSQAAAK6tJMEJJIBzhmmIkjBJExE0AESCeGExpE4Cj7inrHrZ9u/vavJY4FV2ff+QTbND/+0jEGYAL6b9hgwRaeZyZqvQXjPK5118/3AkqYWp0sVjGdf+rI960da3teX5VfdW7J9Oks3p01//69ss3Z0RYeROIEgAEhExthQ4hhcqnPOlH0WIuDDGGEgIhXxLMcxRpEogkA/JZ0cMGFCic4ZEOQcDFzrpwAABFMWNJXd3efvXOn34iPP70Ogg0HSifhhvfUUsV/+LS7xOH7yf8QOn2B+sWHm1l5QMVACAgAAAaIcmfXKSVCo9sW7aSkAUgVgBgTRGR62zAO0xDjCgYY95FlZWTFQ/9PZabIGPDFXNBYlNCjF/CGbHWF54pFJOCNTH1KS8WmWwiNBQChw3/+0jEKYAM4MNdoD0lwYaPLLQcKSLf////6zjPq1KYcYPYSDblNj5fj2KyWgAQCi24fhEKdZYIOpZz5l/6oaiewk4IRZ2tmeSisE8hf/Vj39WOHxOWfgIDLdkhMS2wEH5vtf9v///xlgFIivyk8KB0zFBAJQTUGwwCwae8IkDoaGCxUuh6mraBQ796V4VBMhACy4kAjC7sTDd6cfAW03rdC60zgwAEif03/UcBrPWFyNvsIEBIbLwYqR/z5CO7u9uEgvxVDkh5FxDGW0r2ppgoKhKP/j4tdL//mmobF+vr3////f9/vFf3c+C7miYUTUQQtx428qdnyoWvTH7/+0jEOIBMCPVx5qUUcYMUrz2HmpZVMq1ziPaW0V79urLr8cjFOI1zTXnHhcZtPjw7bisbGtQ2pwRbMqyaEfKic1jbj094lETQdjfzzx9RKaEsmUB9Waqf/7GO7f////////ol6Hz5MCMAAEqXaZqnUZslUDcwqrwG3LCtsBAFar1Y3iczF9C/JoALkPfBNBJKR5fv7CDkcYLeSzzzBJoUhaPI7EBJuRBkF1O+TAL1ul3aUuDYCrrv/ibqVu2yP+eU5P/ivkt2maQ9SqEAAAAC3f3lP0xu2o3hVEwnIRyaykxXRHJGqNiguCK7ESGO/+pLGk1lVUkVpASlQqP/+0jES4AMhHVl57DSAZEZLDxkiXCvzSs9ggkzm0MrlCo4lf+7BnhFzVlDF+RWPOnGiZ9/d6xUOrIp//+7+l4SPIMV6paCtb9YiACgo2kY3bhr0UcrEiZF4QSxBSTd5UcFVVInEpNyZz5MNURFTqr6zSl/TXVhL1Kz17St96FK6igCkIbZWMh2GsRJrletUUSBRq0pdQVXbMCxncVY/b//o/aRCi2MAh96NGzSPUQAACLnE2P6Q37tztLhWsm2VHqCEdjiJKhF53JwUUJljOL3XQBV89pWYBQgKsqHJ7LSsZQf6pSX1/LZtnrIjCeaj3Vr6Ur7V6O5jBiwp23/+0jEWoAMnQlnp5in8ZKh6jTxipzoIBNREVpIK0ctsalm5BUs8mo9NqU0QAE+1QRCR6jsMde2rmoX1JV3V8EIYFBEjMUOoCEq4f505Y8kSIUYlBcMqYkNv8tqUtz6KkU0EEaDrjhALAA2wQgU0sJ11CY2l403Cg0QKIqGJOa/kUn1tdvjHtH3I+df6/fSpChCmAAIlLIkhPsyGQiNkaSZS4CyZyiWyDMgugz4oN2ZBIJMBoRG2MmxVP4KsUgYUEOGNHLkQofk+pZ0nI/MPZlNQanRxqjyx4Gehe6lZB6kIdSKE5FDg0SJqVn2gMu04ol9vqSkfMJADN1ww/D/+0jEaQAMuHE9I2EjwZeY6PSXjVT6I7TNHzU+L+MsNSiyYiNCkBDShcHAKpWgRtkk8ppAfcx/+Fagtbh0cYc2Z48PIzJydPIj8+sqFaunokInYQFGhoSpHCqGH2MXKkGGx4VVWMH+o8eFyK77hdyv6iTcrcRAIGqoJq1+FauzaWvfqBmjpQYtLjhe4tclsbxR2EoyRci6IkokaVCCYzaq1qkxqVIBAUYtmP7byMq//fz+kh1StKgIkJBRRQ6/yvCrHPN56+IV6G/7Oc3/Ldjc653m/uotxoEqtaji5MCneqU6YuG5XRql2KYtoLahoJFUKOtVVr5pxVa1Wtn/+0jEdoEMyMs2x6RwgXwY5aWDDgma7go51WGmrqTQaLFg6oCw1ATSwMlVvle9Ty3/7P3W7f2U6vv9P+wKEqv6RAZo8clwjgFBYS0a4JQ0F4DSkPwgjiQB7JhserlqaC/fXGaNCCTCXoRoR8q5kZfkaYf/+iNM/6EX8i//8z9EfL/mTX/I/zL/RVRf6WsYoYRu1fxjf6heTEFNRTMuMTAwqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqr/+0jEhwMKSIsiYz0IwVoz3kTAiriqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqo=`,"./sonidos/ramas.mp3":be,"./sonidos/tapa.mp3":xe})).map(([e,t])=>[e.slice(10,-4),t])),Ce=[`mujer1`,`hombre1`,`mujer2`,`hombre4`,`mujer3`,`hombre2`,`mujer4`,`hombre5`,`hombre3`],F=[`claxon1`,`claxon2`,`claxon3`],we={persona:[{n:Ce,vol:.62,end:.82,gap:170}],coche:[{n:F,vol:.6,end:.72,gap:130},{n:`derrape`,vol:.3,end:.8,gap:700}],bus:[{n:`bus`,vol:.75,end:.7,gap:200},{n:`derrape`,vol:.3,rate:.8,end:.6,gap:700}],arbol:[{n:`ramas`,vol:.55,gap:110}],banca:[{n:`ramas`,vol:.5,rate:1.4,gap:110}],farola:[{n:`metal`,vol:.55,gap:120}],bote:[{n:`tapa`,vol:.7,gap:120}],hidrante:[{n:`agua`,vol:.5,rate:1.15,gap:160}],carreta:[{n:`ramas`,vol:.55,rate:.9,gap:110}],diligencia:[{n:`ramas`,vol:.65,rate:.75,gap:110},{n:`tapa`,vol:.5,rate:.8,gap:120}],carromato:[{n:`ramas`,vol:.65,rate:.7,gap:110}],barca:[{n:`chapuzon`,vol:.6,rate:1.15,gap:150},{n:`ramas`,vol:.35,gap:110}],velero:[{n:`chapuzon`,vol:.8,rate:.85,gap:150},{n:`ramas`,vol:.5,rate:.7,gap:110}],trineo:[{n:`ramas`,vol:.55,rate:.85,gap:110},{n:`metal`,vol:.35,rate:1.6,gap:120}],caballo:[{n:`tapa`,vol:.5,rate:.8,gap:140}],reno:[{n:`tapa`,vol:.5,rate:.9,gap:140}],canon:[{n:`metal`,vol:.6,rate:.7,gap:120}],barril:[{n:`tapa`,vol:.45,rate:1.1,gap:120}],cofre:[{n:`tapa`,vol:.6,rate:.9,gap:120},{n:`cristal`,vol:.3,rate:1.6,gap:150}],tesoro:[{n:`cristal`,vol:.6,rate:1.5,gap:150}],cristal:[{n:`cristal`,vol:.4,rate:1.5,gap:150}],iglu:[{n:`cristal`,vol:.5,rate:1.2,gap:150}],castillo:[{n:`cristal`,vol:.9,rate:.7,gap:150},{n:`derrumbe`,vol:.8,rate:.8,gap:150}],galeon:[{n:`ramas`,vol:.9,rate:.55,gap:110},{n:`chapuzon`,vol:.9,rate:.7,gap:150}],craneo:[{n:`tapa`,vol:.4,rate:1.4,gap:120}],balas:[{n:`metal`,vol:.4,rate:.8,gap:120}],baston:[{n:`tapa`,vol:.3,rate:1.7,gap:120}],celda:[{n:`metal`,vol:.3,rate:1.8,gap:120}],muneco:[{n:`ramas`,vol:.3,rate:1.7,gap:110}],heno:[{n:`ramas`,vol:.45,rate:1.2,gap:110}],cangrejo:[{n:`chapuzon`,vol:.35,rate:1.6,gap:200}],pinguino:[{n:`chapuzon`,vol:.35,rate:1.5,gap:200}],perrobot:[{n:`metal`,vol:.4,rate:1.5,gap:120}],robot:[{n:`metal`,vol:.4,rate:1.3,gap:120},{n:Ce,vol:.35,rate:1.25,end:.6,gap:220}],portal:[{n:`cristal`,vol:.5,gap:150}],reactor:[{n:`cristal`,vol:.6,rate:.8,gap:150}],palmera:[{n:`ramas`,vol:.55,rate:.9,gap:110}],hamaca:[{n:`ramas`,vol:.45,gap:110}],fogata:[{n:`ramas`,vol:.5,rate:1.1,gap:110}],tranquera:[{n:`ramas`,vol:.55,rate:1.1,gap:110}],molino:[{n:`metal`,vol:.6,rate:.7,gap:120},{n:`ramas`,vol:.5,rate:.7,gap:110}],poste:[{n:`ramas`,vol:.45,rate:1.1,gap:110}],antorcha:[{n:`ramas`,vol:.45,rate:1.2,gap:110}],cartel:[{n:`ramas`,vol:.4,rate:1.4,gap:110}],esquis:[{n:`ramas`,vol:.4,rate:1.5,gap:110}],bandera:[{n:`ramas`,vol:.55,rate:.9,gap:110}],arbusto:[{n:`ramas`,vol:.4,rate:1.5,gap:110}],buzon:[{n:`tapa`,vol:.6,rate:1.2,gap:120}],semaforo:[{n:`metal`,vol:.5,rate:1.1,gap:120}],bici:[{n:`metal`,vol:.4,rate:1.5,gap:120}],moto:[{n:F,vol:.5,rate:1.35,end:.95,gap:130}],mesa:[{n:`ramas`,vol:.45,rate:1.3,gap:110}],puesto:[{n:`ramas`,vol:.5,rate:1.1,gap:110},{n:`tapa`,vol:.5,gap:120}],parada:[{n:`cristal`,vol:.55,rate:1.1,gap:150},{n:`metal`,vol:.4,gap:120}],fuente:[{n:`agua`,vol:.7,rate:.8,gap:160},{n:`derrumbe`,vol:.5,rate:1.3,gap:150}],juegos:[{n:`metal`,vol:.55,rate:.9,gap:120}],valla:[{n:`metal`,vol:.65,rate:.75,gap:120}],camion:[{n:`bus`,vol:.8,rate:.9,end:.6,gap:200},{n:`derrape`,vol:.3,rate:.7,end:.5,gap:700}],perro:[{n:`perro`,vol:.55,rate:1.15,gap:250}],casa:[{n:`derrumbe`,vol:.7,rate:1.15,gap:150},{n:`ramas`,vol:.5,rate:.8,gap:150}],edificio:[{n:`derrumbe`,vol:.8,gap:150},{n:`cristal`,vol:.6,gap:150}],bloque:[{n:`derrumbe`,vol:.9,rate:.85,gap:150},{n:`cristal`,vol:.7,rate:.9,gap:150}],torre:[{n:`derrumbe`,vol:1,rate:.72,gap:150},{n:`cristal`,vol:.8,rate:.8,gap:150}],monumento:[{n:`derrumbe`,vol:1,rate:.62,gap:150}]},Te={gato:[`gato1`,`gato2`],perro:[`perro`],agua:[`chapuzon`]},Ee=class{music=!0;sfx=!0;ctx=null;stuck=0;fx;mus;lastPlop=0;combo=0;clips=new Map;loading=!1;recent=new Map;voices=0;lastPick=``;played=[];beat=0;nextBeat=0;playing=!1;unlock(e=!0){if(this.ctx&&this.ctx.state!==`running`&&e&&this.stuck&&performance.now()-this.stuck>500&&(this.ctx.close().catch(()=>{}),this.ctx=null,this.voices=0,this.stuck=0,this.nextBeat=0),!this.ctx){let e=window.AudioContext;if(!e)return;this.ctx=new e;let t=this.ctx.createDynamicsCompressor();t.connect(this.ctx.destination),this.fx=this.ctx.createGain(),this.mus=this.ctx.createGain(),this.fx.connect(t),this.mus.connect(t),this.apply()}if(this.load(),this.ctx.state===`running`){this.stuck=0;return}this.stuck||=performance.now();let t=this.ctx;t.resume().then(()=>{this.ctx===t&&(this.stuck=0)}).catch(()=>{})}suspend(){this.stuck=0,this.ctx?.state===`running`&&this.ctx.suspend().catch(()=>{})}apply(){this.ctx&&(this.fx.gain.value=this.sfx?.55:0,this.mus.gain.value=this.music?.13:0)}setMusicPlaying(e){this.playing=e}async load(){!this.loading&&this.ctx&&typeof fetch<`u`&&(this.loading=!0,await Promise.all(Object.entries(Se).map(async([e,t])=>{if(!this.clips.has(e))try{let n=await(await fetch(t)).arrayBuffer();this.clips.set(e,await this.ctx.decodeAudioData(n))}catch{this.loading=!1}})))}clip(e,t){let n=this.ctx;if(!n||n.state!==`running`||!this.sfx||this.voices>=9)return;let r=performance.now();if(r-(this.recent.get(t)??-9999)<(e.gap??0))return;let i=e.n;if(typeof i!=`string`){let e=i.filter(e=>e!==this.lastPick);i=e.length?e[Math.floor(Math.random()*e.length)]:i[0],this.lastPick=i}let a=this.clips.get(i);if(!a)return;this.recent.set(t,r);let o=n.createBufferSource(),s=n.createGain(),c=(e.rate??1)*(.94+Math.random()*.12);o.buffer=a,o.playbackRate.setValueAtTime(c,n.currentTime),e.end&&o.playbackRate.linearRampToValueAtTime(c*e.end,n.currentTime+a.duration),s.gain.value=e.vol,o.connect(s).connect(this.fx),o.start(),this.voices++,o.onended=()=>{this.voices--,s.disconnect()},this.played.push(i),this.played.length>40&&this.played.shift()}eat(e,t){this.plop(t),(we[e]??we[v[S[e]].role])?.forEach((t,n)=>this.clip(t,e+n))}voice(e){e&&this.clip({n:Te[e],vol:.85,gap:300},`voz`)}tone(e,t,n,r,i=`sine`,a=0,o){let s=this.ctx;if(!s||s.state!==`running`)return;let c=Math.max(s.currentTime,a||s.currentTime),l=s.createOscillator(),u=s.createGain();l.type=i,l.frequency.setValueAtTime(e,c),l.frequency.exponentialRampToValueAtTime(Math.max(20,t),c+n),u.gain.setValueAtTime(1e-4,c),u.gain.exponentialRampToValueAtTime(r,c+.008),u.gain.exponentialRampToValueAtTime(1e-4,c+n),l.connect(u).connect(o??this.fx),l.start(c),l.stop(c+n+.02)}plop(e){if(!this.ctx||!this.sfx)return;let t=performance.now(),n=t-this.lastPlop;if(n<45&&e<3)return;this.combo=n<450?Math.min(14,this.combo+1):0,this.lastPlop=t;let r=620/(1+e*.55)*2**(this.combo/12);this.tone(r*1.5,r*.5,.11+e*.03,.34),e>3&&this.tone(95,32,.45,.8,`triangle`)}level(){let e=this.ctx?.currentTime??0;[392,523,659,784].forEach((t,n)=>this.tone(t,t,.18,.35,`triangle`,e+n*.06))}kill(){this.tone(180,720,.25,.5,`square`),this.tone(80,40,.4,.7)}died(){this.tone(500,60,.6,.5,`sawtooth`)}tick(){this.tone(880,880,.06,.35,`square`)}end(){let e=this.ctx?.currentTime??0;[523,659,784,1047].forEach((t,n)=>this.tone(t,t,.35,.35,`triangle`,e+n*.12))}click(){this.tone(600,900,.05,.25)}update(){let e=this.ctx;if(!e||e.state!==`running`||!this.music||!this.playing){this.nextBeat=0;return}(!this.nextBeat||this.nextBeat<e.currentTime-.3)&&(this.nextBeat=e.currentTime+.05);let t=[[0,4,7,11],[9,12,16,19],[5,9,12,16],[7,11,14,17]];for(;this.nextBeat<e.currentTime+.15;){let e=t[Math.floor(this.beat/16)%4],n=this.beat%16,r=e=>261.63*2**(e/12);if([0,3,6,8,11,14].includes(n)){let t=r(e[(n*7+Math.floor(this.beat/16))%4]);this.tone(t,t,.22,.5,`triangle`,this.nextBeat,this.mus)}if(n%8==0||n===6){let t=r(e[0]-24);this.tone(t,t,.3,.9,`sine`,this.nextBeat,this.mus)}n%4==2&&this.tone(3e3,1500,.03,.12,`square`,this.nextBeat,this.mus),this.nextBeat+=.14,this.beat++}}},I=56,et=5,L=class{x=0;z=0;focus={x:0,y:0};fixed=`flotante`;touch=matchMedia(`(pointer: coarse)`).matches;enabled=!1;pointer=-1;mouse=!1;bx=0;by=0;cx=0;cy=0;keys=new Set;base;stick;surface;constructor(e,t,n){this.surface=e,this.base=t,this.stick=t.firstElementChild,e.addEventListener(`pointerdown`,t=>{if(!(!this.enabled||this.pointer!==-1||t.pointerType===`mouse`&&t.button!==0)){this.pointer=t.pointerId,this.mouse=t.pointerType===`mouse`,this.touch=!this.mouse,this.bx=this.cx=t.clientX,this.by=this.cy=t.clientY,this.still&&this.home();try{e.setPointerCapture(t.pointerId)}catch{}this.draw()}}),e.addEventListener(`pointermove`,e=>{if(e.pointerId===this.pointer){if(this.cx=e.clientX,this.cy=e.clientY,!this.mouse&&!this.still){let e=this.cx-this.bx,t=this.cy-this.by,n=Math.hypot(e,t);n>I&&(this.bx+=e*(1-I/n),this.by+=t*(1-I/n))}this.draw()}});let r=e=>{e.pointerId===this.pointer&&this.release()};e.addEventListener(`pointerup`,r),e.addEventListener(`pointercancel`,r),e.addEventListener(`lostpointercapture`,r),addEventListener(`keydown`,e=>{e.code===`Escape`&&!e.repeat?n():e.target.tagName!==`INPUT`&&e.target.tagName!==`TEXTAREA`&&(this.keys.add(e.code),this.enabled&&e.code.startsWith(`Arrow`)&&e.preventDefault())}),addEventListener(`keyup`,e=>this.keys.delete(e.code)),addEventListener(`blur`,()=>this.reset()),addEventListener(`resize`,()=>{this.still&&(this.home(),this.draw())}),addEventListener(`focusout`,()=>scrollTo(0,0)),e.addEventListener(`touchstart`,e=>e.preventDefault(),{passive:!1}),document.addEventListener(`gesturestart`,e=>e.preventDefault()),document.addEventListener(`contextmenu`,e=>{e.target.closest(`input,textarea`)||e.preventDefault()})}get still(){return this.fixed!==`flotante`&&!this.mouse}home(){let e=getComputedStyle(document.querySelector(`#hud`)),t=innerWidth,n=innerHeight,r=parseFloat(e.paddingLeft)||16,i=parseFloat(e.paddingRight)||16,a=parseFloat(e.paddingBottom)||16;this.bx=this.fixed===`izquierda`?r+72:this.fixed===`derecha`?t-i-72:t/2,this.by=n-a-(n<520?this.fixed===`centro`?96:66:124)}setEnabled(e){this.enabled=e,e?this.draw():this.reset()}reset(){this.keys.clear(),this.release()}release(){let e=this.pointer;this.pointer=-1,e!==-1&&this.surface.hasPointerCapture(e)&&this.surface.releasePointerCapture(e),this.draw()}draw(){let e=this.pointer!==-1&&!this.mouse,t=!e&&this.enabled&&this.touch&&this.fixed!==`flotante`;if(this.base.classList.toggle(`on`,e),this.base.classList.toggle(`quieto`,t),t){this.mouse=!1,this.home(),this.base.style.transform=`translate(${this.bx}px,${this.by}px)`,this.stick.style.transform=``;return}if(!e)return;this.base.style.transform=`translate(${this.bx}px,${this.by}px)`;let n=this.cx-this.bx,r=this.cy-this.by,i=Math.min(1,I/(Math.hypot(n,r)||1));this.stick.style.transform=`translate(${n*i}px,${r*i}px)`}update(){if(this.x=this.z=0,!this.enabled)return;let e=this.keys,t=(e.has(`KeyD`)||e.has(`ArrowRight`)?1:0)-(e.has(`KeyA`)||e.has(`ArrowLeft`)?1:0),n=(e.has(`KeyS`)||e.has(`ArrowDown`)?1:0)-(e.has(`KeyW`)||e.has(`ArrowUp`)?1:0);if(t||n){let e=Math.hypot(t,n);this.x=t/e,this.z=n/e;return}if(this.pointer===-1)return;let r=this.mouse?this.focus.x:this.bx,i=this.mouse?this.focus.y:this.by,a=this.cx-r,o=this.cy-i,s=Math.hypot(a,o);if(s<=et)return;let c=Math.min(1,(s-et)/((this.mouse?80:I*.8)-et));this.x=a/s*c,this.z=o/s*c}},R=1e3,tt=1001,nt=1002,rt=1003,it=1004,at=1005,ot=1006,st=1007,ct=1008,lt=1009,ut=1010,dt=1011,ft=1012,pt=1013,mt=1014,ht=1015,gt=1016,_t=1017,vt=1018,yt=1020,bt=35902,xt=35899,St=1021,Ct=1022,wt=1023,Tt=1026,Et=1027,en=1028,tn=1029,nn=1030,rn=1031,an=1033,on=33776,sn=33777,cn=33778,ln=33779,un=35840,dn=35841,fn=35842,pn=35843,mn=36196,hn=37492,gn=37496,_n=37488,vn=37489,yn=37490,bn=37491,xn=37808,Sn=37809,Cn=37810,wn=37811,Tn=37812,En=37813,er=37814,tr=37815,nr=37816,rr=37817,ir=37818,ar=37819,or=37820,sr=37821,cr=36492,lr=36494,ur=36495,dr=36283,fr=36284,pr=36285,mr=36286,hr=2300,gr=2301,_r=2302,vr=2303,yr=2400,br=2401,xr=2402,Sr=3200,Cr=`srgb`,wr=`srgb-linear`,Tr=`linear`,Er=`srgb`,ei=7680,ti=35044,ni=35048,ri=2e3;function ii(e){return document.createElementNS(`http://www.w3.org/1999/xhtml`,e)}var ai={};function oi(...e){let t=`THREE.`+e.shift();console.log(t,...e)}function si(e){let t=e[0];if(typeof t==`string`&&t.startsWith(`TSL:`)){let t=e[1];t&&t.isStackTrace?e[0]+=` `+t.getLocation():e[1]=`Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.`}return e}function z(...e){e=si(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.warn(n.getError(t)):console.warn(t,...e)}}function B(...e){e=si(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.error(n.getError(t)):console.error(t,...e)}}function ci(...e){let t=e.join(` `);t in ai||(ai[t]=!0,z(...e))}var li={0:0,2:6,4:4,3:5,1:1,6:2,7:7,5:3},ui=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n!==void 0&&n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let r=n[e];if(r!==void 0){let e=r.indexOf(t);e!==-1&&r.splice(e,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let t=n.slice(0);for(let n=0,r=t.length;n<r;n++)t[n].call(this,e);e.target=null}}},di=`00.01.02.03.04.05.06.07.08.09.0a.0b.0c.0d.0e.0f.10.11.12.13.14.15.16.17.18.19.1a.1b.1c.1d.1e.1f.20.21.22.23.24.25.26.27.28.29.2a.2b.2c.2d.2e.2f.30.31.32.33.34.35.36.37.38.39.3a.3b.3c.3d.3e.3f.40.41.42.43.44.45.46.47.48.49.4a.4b.4c.4d.4e.4f.50.51.52.53.54.55.56.57.58.59.5a.5b.5c.5d.5e.5f.60.61.62.63.64.65.66.67.68.69.6a.6b.6c.6d.6e.6f.70.71.72.73.74.75.76.77.78.79.7a.7b.7c.7d.7e.7f.80.81.82.83.84.85.86.87.88.89.8a.8b.8c.8d.8e.8f.90.91.92.93.94.95.96.97.98.99.9a.9b.9c.9d.9e.9f.a0.a1.a2.a3.a4.a5.a6.a7.a8.a9.aa.ab.ac.ad.ae.af.b0.b1.b2.b3.b4.b5.b6.b7.b8.b9.ba.bb.bc.bd.be.bf.c0.c1.c2.c3.c4.c5.c6.c7.c8.c9.ca.cb.cc.cd.ce.cf.d0.d1.d2.d3.d4.d5.d6.d7.d8.d9.da.db.dc.dd.de.df.e0.e1.e2.e3.e4.e5.e6.e7.e8.e9.ea.eb.ec.ed.ee.ef.f0.f1.f2.f3.f4.f5.f6.f7.f8.f9.fa.fb.fc.fd.fe.ff`.split(`.`),fi=Math.PI/180,pi=180/Math.PI;function mi(){let e=Math.random()*0xffffffff|0,t=Math.random()*0xffffffff|0,n=Math.random()*0xffffffff|0,r=Math.random()*0xffffffff|0;return(di[e&255]+di[e>>8&255]+di[e>>16&255]+di[e>>24&255]+`-`+di[t&255]+di[t>>8&255]+`-`+di[t>>16&15|64]+di[t>>24&255]+`-`+di[n&63|128]+di[n>>8&255]+`-`+di[n>>16&255]+di[n>>24&255]+di[r&255]+di[r>>8&255]+di[r>>16&255]+di[r>>24&255]).toLowerCase()}function hi(e,t,n){return Math.max(t,Math.min(n,e))}function gi(e,t,n){return(1-n)*e+n*t}function _i(e){return 2**Math.floor(Math.log2(e))}function vi(e){switch(e.constructor){case Uint32Array:return 0xffffffff;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 0x7fffffff;case Int16Array:return 32767;case Int8Array:return 127}}var V=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw Error(`THREE.Vector2: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw Error(`THREE.Vector2: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=hi(this.x,e.x,t.x),this.y=hi(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=hi(this.x,e,t),this.y=hi(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(hi(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(hi(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),i=this.x-e.x,a=this.y-e.y;return this.x=i*n-a*r+e.x,this.y=i*r+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},yi=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,i,a,o){let s=n[r+0],c=n[r+1],l=n[r+2],u=n[r+3],d=i[a+0],f=i[a+1],p=i[a+2],m=i[a+3];if(u!==m||s!==d||c!==f||l!==p){let e=s*d+c*f+l*p+u*m;e<0&&(d=-d,f=-f,p=-p,m=-m,e=-e);let t=1-o;if(e<.9995){let n=Math.acos(e),r=Math.sin(n);t=Math.sin(t*n)/r,o=Math.sin(o*n)/r,s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o}else{s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o;let e=1/Math.sqrt(s*s+c*c+l*l+u*u);s*=e,c*=e,l*=e,u*=e}}e[t]=s,e[t+1]=c,e[t+2]=l,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,r,i,a){let o=n[r],s=n[r+1],c=n[r+2],l=n[r+3],u=i[a],d=i[a+1],f=i[a+2],p=i[a+3];return e[t]=o*p+l*u+s*f-c*d,e[t+1]=s*p+l*d+c*u-o*f,e[t+2]=c*p+l*f+o*d-s*u,e[t+3]=l*p-o*u-s*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,i=e._z,a=e._order,o=Math.cos,s=Math.sin,c=o(n/2),l=o(r/2),u=o(i/2),d=s(n/2),f=s(r/2),p=s(i/2);switch(a){case`XYZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`YXZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`ZXY`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`ZYX`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`YZX`:this._x=d*l*u+c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u-d*f*p;break;case`XZY`:this._x=d*l*u-c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u+d*f*p;break;default:z(`Quaternion: .setFromEuler() encountered an unknown order: `+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],i=t[8],a=t[1],o=t[5],s=t[9],c=t[2],l=t[6],u=t[10],d=n+o+u;if(d>0){let e=.5/Math.sqrt(d+1);this._w=.25/e,this._x=(l-s)*e,this._y=(i-c)*e,this._z=(a-r)*e}else if(n>o&&n>u){let e=2*Math.sqrt(1+n-o-u);this._w=(l-s)/e,this._x=.25*e,this._y=(r+a)/e,this._z=(i+c)/e}else if(o>u){let e=2*Math.sqrt(1+o-n-u);this._w=(i-c)/e,this._x=(r+a)/e,this._y=.25*e,this._z=(s+l)/e}else{let e=2*Math.sqrt(1+u-n-o);this._w=(a-r)/e,this._x=(i+c)/e,this._y=(s+l)/e,this._z=.25*e}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0):(this._x=0,this._y=-e.z,this._z=e.y)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x),this._w=n,this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(hi(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x*=e,this._y*=e,this._z*=e,this._w*=e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=t._x,s=t._y,c=t._z,l=t._w;return this._x=n*l+a*o+r*c-i*s,this._y=r*l+a*s+i*o-n*c,this._z=i*l+a*c+n*s-r*o,this._w=a*l-n*o-r*s-i*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,r=-r,i=-i,a=-a,o=-o);let s=1-t;if(o<.9995){let e=Math.acos(o),c=Math.sin(e);s=Math.sin(s*e)/c,t=Math.sin(t*e)/c,this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this._onChangeCallback()}else this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),i=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),i*Math.sin(t),i*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},H=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw Error(`THREE.Vector3: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error(`THREE.Vector3: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(xi.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(xi.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6]*r,this.y=i[1]*t+i[4]*n+i[7]*r,this.z=i[2]*t+i[5]*n+i[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=e.elements,a=1/(i[3]*t+i[7]*n+i[11]*r+i[15]);return this.x=(i[0]*t+i[4]*n+i[8]*r+i[12])*a,this.y=(i[1]*t+i[5]*n+i[9]*r+i[13])*a,this.z=(i[2]*t+i[6]*n+i[10]*r+i[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,i=e.x,a=e.y,o=e.z,s=e.w,c=2*(a*r-o*n),l=2*(o*t-i*r),u=2*(i*n-a*t);return this.x=t+s*c+a*u-o*l,this.y=n+s*l+o*c-i*u,this.z=r+s*u+i*l-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[4]*n+i[8]*r,this.y=i[1]*t+i[5]*n+i[9]*r,this.z=i[2]*t+i[6]*n+i[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=hi(this.x,e.x,t.x),this.y=hi(this.y,e.y,t.y),this.z=hi(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=hi(this.x,e,t),this.y=hi(this.y,e,t),this.z=hi(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(hi(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,i=e.z,a=t.x,o=t.y,s=t.z;return this.x=r*s-i*o,this.y=i*a-n*s,this.z=n*o-r*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return bi.copy(this).projectOnVector(e),this.sub(bi)}reflect(e){return this.sub(bi.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(hi(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},bi=new H,xi=new yi,U=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,r,i,a,o,s,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c)}set(e,t,n,r,i,a,o,s,c){let l=this.elements;return l[0]=e,l[1]=r,l[2]=o,l[3]=t,l[4]=i,l[5]=s,l[6]=n,l[7]=a,l[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[3],s=n[6],c=n[1],l=n[4],u=n[7],d=n[2],f=n[5],p=n[8],m=r[0],h=r[3],g=r[6],_=r[1],v=r[4],y=r[7],b=r[2],x=r[5],S=r[8];return i[0]=a*m+o*_+s*b,i[3]=a*h+o*v+s*x,i[6]=a*g+o*y+s*S,i[1]=c*m+l*_+u*b,i[4]=c*h+l*v+u*x,i[7]=c*g+l*y+u*S,i[2]=d*m+f*_+p*b,i[5]=d*h+f*v+p*x,i[8]=d*g+f*y+p*S,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8];return t*a*l-t*o*c-n*i*l+n*o*s+r*i*c-r*a*s}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=l*a-o*c,d=o*s-l*i,f=c*i-a*s,p=t*u+n*d+r*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/p;return e[0]=u*m,e[1]=(r*c-l*n)*m,e[2]=(o*n-r*a)*m,e[3]=d*m,e[4]=(l*t-r*s)*m,e[5]=(r*i-o*t)*m,e[6]=f*m,e[7]=(n*s-c*t)*m,e[8]=(a*t-n*i)*m,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,i,a,o){let s=Math.cos(i),c=Math.sin(i);return this.set(n*s,n*c,-n*(s*a+c*o)+a+e,-r*c,r*s,-r*(-c*a+s*o)+o+t,0,0,1),this}scale(e,t){return ci(`Matrix3: .scale() is deprecated. Use .makeScale() instead.`),this.premultiply(Si.makeScale(e,t)),this}rotate(e){return ci(`Matrix3: .rotate() is deprecated. Use .makeRotation() instead.`),this.premultiply(Si.makeRotation(-e)),this}translate(e,t){return ci(`Matrix3: .translate() is deprecated. Use .makeTranslation() instead.`),this.premultiply(Si.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<9;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Si=new U,Ci=new U().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),wi=new U().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715),Ti=function(){let e={enabled:!0,workingColorSpace:wr,spaces:{},convert:function(e,t,n){return this.enabled===!1||t===n||!t||!n||(this.spaces[t].transfer===`srgb`&&(e.r=Ei(e.r),e.g=Ei(e.g),e.b=Ei(e.b)),this.spaces[t].primaries!==this.spaces[n].primaries&&(e.applyMatrix3(this.spaces[t].toXYZ),e.applyMatrix3(this.spaces[n].fromXYZ)),this.spaces[n].transfer===`srgb`&&(e.r=ea(e.r),e.g=ea(e.g),e.b=ea(e.b))),e},workingToColorSpace:function(e,t){return this.convert(e,this.workingColorSpace,t)},colorSpaceToWorking:function(e,t){return this.convert(e,t,this.workingColorSpace)},getPrimaries:function(e){return this.spaces[e].primaries},getTransfer:function(e){return e===``?Tr:this.spaces[e].transfer},getToneMappingMode:function(e){return this.spaces[e].outputColorSpaceConfig.toneMappingMode||`standard`},getLuminanceCoefficients:function(e,t=this.workingColorSpace){return e.fromArray(this.spaces[t].luminanceCoefficients)},define:function(e){Object.assign(this.spaces,e)},_getMatrix:function(e,t,n){return e.copy(this.spaces[n].fromXYZ).multiply(this.spaces[t].toXYZ)},_getDrawingBufferColorSpace:function(e){return this.spaces[e].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(e=this.workingColorSpace){return this.spaces[e].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],r=[.3127,.329];return e.define({[wr]:{primaries:t,whitePoint:r,transfer:Tr,toXYZ:Ci,fromXYZ:wi,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:Cr},outputColorSpaceConfig:{drawingBufferColorSpace:Cr}},[Cr]:{primaries:t,whitePoint:r,transfer:Er,toXYZ:Ci,fromXYZ:wi,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:Cr}}}),e}();function Ei(e){return e<.04045?e*.0773993808:(e*.9478672986+.0521327014)**2.4}function ea(e){return e<.0031308?e*12.92:1.055*e**.41666-.055}var ta,na=class{static getDataURL(e,t=`image/png`){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>`u`)return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{ta===void 0&&(ta=ii(`canvas`)),ta.width=e.width,ta.height=e.height;let t=ta.getContext(`2d`);e instanceof ImageData?t.putImageData(e,0,0):t.drawImage(e,0,0,e.width,e.height),n=ta}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap){let t=ii(`canvas`);t.width=e.width,t.height=e.height;let n=t.getContext(`2d`);n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),i=r.data;for(let e=0;e<i.length;e++)i[e]=Ei(i[e]/255)*255;return n.putImageData(r,0,0),t}if(e.data){let t=e.data.slice(0);for(let e=0;e<t.length;e++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[e]=Math.floor(Ei(t[e]/255)*255):t[e]=Ei(t[e]);return{data:t,width:e.width,height:e.height}}return z(`ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied.`),e}},ra=0,ia=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:ra++}),this.uuid=mi(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<`u`&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<`u`&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t===null?e.set(0,0,0):e.set(t.width||0,t.height||0,t.depth||0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:``},r=this.data;if(r!==null){let e;if(Array.isArray(r)){e=[];for(let t=0,n=r.length;t<n;t++)r[t].isDataTexture?e.push(aa(r[t].image)):e.push(aa(r[t]))}else e=aa(r);n.url=e}return t||(e.images[this.uuid]=n),n}};function aa(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap?na.getDataURL(e):e.data?{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name}:(z(`Texture: Unable to serialize Texture.`),{})}var oa=0,sa=new H,ca=class e extends ui{constructor(t=e.DEFAULT_IMAGE,n=e.DEFAULT_MAPPING,r=tt,i=tt,a=ot,o=ct,s=wt,c=lt,l=e.DEFAULT_ANISOTROPY,u=``){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:oa++}),this.uuid=mi(),this.name=``,this.source=new ia(t),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=r,this.wrapT=i,this.magFilter=a,this.minFilter=o,this.anisotropy=l,this.format=s,this.internalFormat=null,this.type=c,this.offset=new V(0,0),this.repeat=new V(1,1),this.center=new V(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new U,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(sa).x}get height(){return this.source.getSize(sa).y}get depth(){return this.source.getSize(sa).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){z(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?z(`Texture.setValues(): property '${t}' does not exist.`):r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:`Texture`,generator:`Texture.toJSON`},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:`dispose`})}transformUv(e){if(this.mapping!==300)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case R:e.x-=Math.floor(e.x);break;case tt:e.x=e.x<0?0:1;break;case nt:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x-=Math.floor(e.x)}if(e.y<0||e.y>1)switch(this.wrapT){case R:e.y-=Math.floor(e.y);break;case tt:e.y=e.y<0?0:1;break;case nt:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y-=Math.floor(e.y)}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};ca.DEFAULT_IMAGE=null,ca.DEFAULT_MAPPING=300,ca.DEFAULT_ANISOTROPY=1;var la=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,r=1){this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw Error(`THREE.Vector4: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error(`THREE.Vector4: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w===void 0?1:e.w,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*r+a[12]*i,this.y=a[1]*t+a[5]*n+a[9]*r+a[13]*i,this.z=a[2]*t+a[6]*n+a[10]*r+a[14]*i,this.w=a[3]*t+a[7]*n+a[11]*r+a[15]*i,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=hi(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,r,i,a=e.elements,o=a[0],s=a[4],c=a[8],l=a[1],u=a[5],d=a[9],f=a[2],p=a[6],m=a[10];if(Math.abs(s-l)<.01&&Math.abs(c-f)<.01&&Math.abs(d-p)<.01){if(Math.abs(s+l)<.1&&Math.abs(c+f)<.1&&Math.abs(d+p)<.1&&Math.abs(o+u+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let e=(o+1)/2,a=(u+1)/2,h=(m+1)/2,g=(s+l)/4,_=(c+f)/4,v=(d+p)/4;return e>a&&e>h?e<.01?(n=0,i=r=.707106781):(n=Math.sqrt(e),r=g/n,i=_/n):a>h?a<.01?(n=.707106781,r=0,i=.707106781):(r=Math.sqrt(a),n=g/r,i=v/r):h<.01?(r=n=.707106781,i=0):(i=Math.sqrt(h),n=_/i,r=v/i),this.set(n,r,i,t),this}let h=Math.sqrt((p-d)*(p-d)+(c-f)*(c-f)+(l-s)*(l-s));return Math.abs(h)<.001&&(h=1),this.x=(p-d)/h,this.y=(c-f)/h,this.z=(l-s)/h,this.w=Math.acos((o+u+m-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=hi(this.x,e.x,t.x),this.y=hi(this.y,e.y,t.y),this.z=hi(this.z,e.z,t.z),this.w=hi(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=hi(this.x,e,t),this.y=hi(this.y,e,t),this.z=hi(this.z,e,t),this.w=hi(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(hi(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},ua=class extends ui{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:ot,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new la(0,0,e,t),this.scissorTest=!1,this.viewport=new la(0,0,e,t),this.textures=[];let r=n.count;for(let i=0;i<r;i++)this.textures[i]=new ca({width:e,height:t,depth:n.depth}),this.textures[i].isRenderTargetTexture=!0,this.textures[i].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:ot,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let e=0;e<this.textures.length;e++)this.textures[e].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,i=this.textures.length;r<i;r++){let i=this.textures[r],a=i.images?i.images[0]:i.image;a.width=e,a.height=t,a.depth=n,i.isData3DTexture!==!0&&(i.isArrayTexture=a.depth>1)}let r=this._depthTexture;this.textures.length===0&&r!==null&&r.renderTarget===this&&(r.image.width=e,r.image.height=t,r.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let n=Object.assign({},e.textures[t].image);this.textures[t].source=new ia(n)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null){if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture}else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:`dispose`})}},da=class extends ua{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},fa=class extends ca{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=rt,this.minFilter=rt,this.wrapR=tt,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},pa=class extends ca{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=rt,this.minFilter=rt,this.wrapR=tt,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}},ma=class e{static{this.prototype.isMatrix4=!0}constructor(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h)}set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=r,g[1]=i,g[5]=a,g[9]=o,g[13]=s,g[2]=c,g[6]=l,g[10]=u,g[14]=d,g[3]=f,g[7]=p,g[11]=m,g[15]=h,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new e().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1)):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2)),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,r=1/ha.setFromMatrixColumn(e,0).length(),i=1/ha.setFromMatrixColumn(e,1).length(),a=1/ha.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*i,t[5]=n[5]*i,t[6]=n[6]*i,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,i=e.z,a=Math.cos(n),o=Math.sin(n),s=Math.cos(r),c=Math.sin(r),l=Math.cos(i),u=Math.sin(i);if(e.order===`XYZ`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=-s*u,t[8]=c,t[1]=n+r*c,t[5]=e-i*c,t[9]=-o*s,t[2]=i-e*c,t[6]=r+n*c,t[10]=a*s}else if(e.order===`YXZ`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e+i*o,t[4]=r*o-n,t[8]=a*c,t[1]=a*u,t[5]=a*l,t[9]=-o,t[2]=n*o-r,t[6]=i+e*o,t[10]=a*s}else if(e.order===`ZXY`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e-i*o,t[4]=-a*u,t[8]=r+n*o,t[1]=n+r*o,t[5]=a*l,t[9]=i-e*o,t[2]=-a*c,t[6]=o,t[10]=a*s}else if(e.order===`ZYX`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=r*c-n,t[8]=e*c+i,t[1]=s*u,t[5]=i*c+e,t[9]=n*c-r,t[2]=-c,t[6]=o*s,t[10]=a*s}else if(e.order===`YZX`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=i-e*u,t[8]=r*u+n,t[1]=u,t[5]=a*l,t[9]=-o*l,t[2]=-c*l,t[6]=n*u+r,t[10]=e-i*u}else if(e.order===`XZY`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=-u,t[8]=c*l,t[1]=e*u+i,t[5]=a*l,t[9]=n*u-r,t[2]=r*u-n,t[6]=o*l,t[10]=i*u+e}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(_a,e,va)}lookAt(e,t,n){let r=this.elements;return xa.subVectors(e,t),xa.lengthSq()===0&&(xa.z=1),xa.normalize(),ya.crossVectors(n,xa),ya.lengthSq()===0&&(Math.abs(n.z)===1?xa.x+=1e-4:xa.z+=1e-4,xa.normalize(),ya.crossVectors(n,xa)),ya.normalize(),ba.crossVectors(xa,ya),r[0]=ya.x,r[4]=ba.x,r[8]=xa.x,r[1]=ya.y,r[5]=ba.y,r[9]=xa.y,r[2]=ya.z,r[6]=ba.z,r[10]=xa.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[4],s=n[8],c=n[12],l=n[1],u=n[5],d=n[9],f=n[13],p=n[2],m=n[6],h=n[10],g=n[14],_=n[3],v=n[7],y=n[11],b=n[15],x=r[0],S=r[4],C=r[8],w=r[12],T=r[1],E=r[5],D=r[9],O=r[13],k=r[2],A=r[6],j=r[10],ee=r[14],M=r[3],te=r[7],ne=r[11],N=r[15];return i[0]=a*x+o*T+s*k+c*M,i[4]=a*S+o*E+s*A+c*te,i[8]=a*C+o*D+s*j+c*ne,i[12]=a*w+o*O+s*ee+c*N,i[1]=l*x+u*T+d*k+f*M,i[5]=l*S+u*E+d*A+f*te,i[9]=l*C+u*D+d*j+f*ne,i[13]=l*w+u*O+d*ee+f*N,i[2]=p*x+m*T+h*k+g*M,i[6]=p*S+m*E+h*A+g*te,i[10]=p*C+m*D+h*j+g*ne,i[14]=p*w+m*O+h*ee+g*N,i[3]=_*x+v*T+y*k+b*M,i[7]=_*S+v*E+y*A+b*te,i[11]=_*C+v*D+y*j+b*ne,i[15]=_*w+v*O+y*ee+b*N,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[12],a=e[1],o=e[5],s=e[9],c=e[13],l=e[2],u=e[6],d=e[10],f=e[14],p=e[3],m=e[7],h=e[11],g=e[15],_=s*f-c*d,v=o*f-c*u,y=o*d-s*u,b=a*f-c*l,x=a*d-s*l,S=a*u-o*l;return t*(m*_-h*v+g*y)-n*(p*_-h*b+g*x)+r*(p*v-m*b+g*S)-i*(p*y-m*x+h*S)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[1],a=e[5],o=e[9],s=e[2],c=e[6],l=e[10];return t*(a*l-o*c)-n*(i*l-o*s)+r*(i*c-a*s)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=e[9],d=e[10],f=e[11],p=e[12],m=e[13],h=e[14],g=e[15],_=t*o-n*a,v=t*s-r*a,y=t*c-i*a,b=n*s-r*o,x=n*c-i*o,S=r*c-i*s,C=l*m-u*p,w=l*h-d*p,T=l*g-f*p,E=u*h-d*m,D=u*g-f*m,O=d*g-f*h,k=_*O-v*D+y*E+b*T-x*w+S*C;if(k===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let A=1/k;return e[0]=(o*O-s*D+c*E)*A,e[1]=(r*D-n*O-i*E)*A,e[2]=(m*S-h*x+g*b)*A,e[3]=(d*x-u*S-f*b)*A,e[4]=(s*T-a*O-c*w)*A,e[5]=(t*O-r*T+i*w)*A,e[6]=(h*y-p*S-g*v)*A,e[7]=(l*S-d*y+f*v)*A,e[8]=(a*D-o*T+c*C)*A,e[9]=(n*T-t*D-i*C)*A,e[10]=(p*x-m*y+g*_)*A,e[11]=(u*y-l*x-f*_)*A,e[12]=(o*w-a*E-s*C)*A,e[13]=(t*E-n*w+r*C)*A,e[14]=(m*v-p*b-h*_)*A,e[15]=(l*b-u*v+d*_)*A,this}scale(e){let t=this.elements,n=e.x,r=e.y,i=e.z;return t[0]*=n,t[4]*=r,t[8]*=i,t[1]*=n,t[5]*=r,t[9]*=i,t[2]*=n,t[6]*=r,t[10]*=i,t[3]*=n,t[7]*=r,t[11]*=i,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),i=1-n,a=e.x,o=e.y,s=e.z,c=i*a,l=i*o;return this.set(c*a+n,c*o-r*s,c*s+r*o,0,c*o+r*s,l*o+n,l*s-r*a,0,c*s-r*o,l*s+r*a,i*s*s+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,i,a){return this.set(1,n,i,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,i=t._x,a=t._y,o=t._z,s=t._w,c=i+i,l=a+a,u=o+o,d=i*c,f=i*l,p=i*u,m=a*l,h=a*u,g=o*u,_=s*c,v=s*l,y=s*u,b=n.x,x=n.y,S=n.z;return r[0]=(1-(m+g))*b,r[1]=(f+y)*b,r[2]=(p-v)*b,r[3]=0,r[4]=(f-y)*x,r[5]=(1-(d+g))*x,r[6]=(h+_)*x,r[7]=0,r[8]=(p+v)*S,r[9]=(h-_)*S,r[10]=(1-(d+m))*S,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];let i=this.determinantAffine();if(i===0)return n.set(1,1,1),t.identity(),this;let a=ha.set(r[0],r[1],r[2]).length(),o=ha.set(r[4],r[5],r[6]).length(),s=ha.set(r[8],r[9],r[10]).length();i<0&&(a=-a),ga.copy(this);let c=1/a,l=1/o,u=1/s;return ga.elements[0]*=c,ga.elements[1]*=c,ga.elements[2]*=c,ga.elements[4]*=l,ga.elements[5]*=l,ga.elements[6]*=l,ga.elements[8]*=u,ga.elements[9]*=u,ga.elements[10]*=u,t.setFromRotationMatrix(ga),n.x=a,n.y=o,n.z=s,this}makePerspective(e,t,n,r,i,a,o=ri,s=!1){let c=this.elements,l=2*i/(t-e),u=2*i/(n-r),d=(t+e)/(t-e),f=(n+r)/(n-r),p,m;if(s)p=i/(a-i),m=a*i/(a-i);else if(o===2e3)p=-(a+i)/(a-i),m=-2*a*i/(a-i);else if(o===2001)p=-a/(a-i),m=-a*i/(a-i);else throw Error(`THREE.Matrix4.makePerspective(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,r,i,a,o=ri,s=!1){let c=this.elements,l=2/(t-e),u=2/(n-r),d=-(t+e)/(t-e),f=-(n+r)/(n-r),p,m;if(s)p=1/(a-i),m=a/(a-i);else if(o===2e3)p=-2/(a-i),m=-(a+i)/(a-i);else if(o===2001)p=-1/(a-i),m=-i/(a-i);else throw Error(`THREE.Matrix4.makeOrthographic(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<16;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},ha=new H,ga=new ma,_a=new H(0,0,0),va=new H(1,1,1),ya=new H,ba=new H,xa=new H,Sa=new ma,Ca=new yi,wa=class e{constructor(t=0,n=0,r=0,i=e.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=n,this._z=r,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,i=r[0],a=r[4],o=r[8],s=r[1],c=r[5],l=r[9],u=r[2],d=r[6],f=r[10];switch(t){case`XYZ`:this._y=Math.asin(hi(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-l,f),this._z=Math.atan2(-a,i)):(this._x=Math.atan2(d,c),this._z=0);break;case`YXZ`:this._x=Math.asin(-hi(l,-1,1)),Math.abs(l)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(s,c)):(this._y=Math.atan2(-u,i),this._z=0);break;case`ZXY`:this._x=Math.asin(hi(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(s,i));break;case`ZYX`:this._y=Math.asin(-hi(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(s,i)):(this._x=0,this._z=Math.atan2(-a,c));break;case`YZX`:this._z=Math.asin(hi(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(-l,c),this._y=Math.atan2(-u,i)):(this._x=0,this._y=Math.atan2(o,f));break;case`XZY`:this._z=Math.asin(-hi(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,i)):(this._x=Math.atan2(-l,f),this._y=0);break;default:z(`Euler: .setFromRotationMatrix() encountered an unknown order: `+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Sa.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Sa,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Ca.setFromEuler(this),this.setFromQuaternion(Ca,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};wa.DEFAULT_ORDER=`XYZ`;var Ta=class{constructor(){this.mask=1}set(e){this.mask=1<<e>>>0}enable(e){this.mask|=1<<e}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e}disable(e){this.mask&=~(1<<e)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return!!(this.mask&1<<e)}},Ea=0,eo=new H,to=new yi,no=new ma,ro=new H,io=new H,ao=new H,oo=new yi,so=new H(1,0,0),co=new H(0,1,0),lo=new H(0,0,1),uo={type:`added`},fo={type:`removed`},po={type:`childadded`,child:null},mo={type:`childremoved`,child:null},ho=!0,go=!0,_o=class e extends ui{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Ea++}),this.uuid=mi(),this.name=``,this.type=`Object3D`,this.parent=null,this.children=[],this.up=e.DEFAULT_UP.clone();let t=new H,n=new wa,r=new yi,i=new H(1,1,1);n._onChange(function(){r.setFromEuler(n,!1)}),r._onChange(function(){n.setFromQuaternion(r,void 0,!1)}),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new ma},normalMatrix:{value:new U}}),this.matrix=new ma,this.matrixWorld=new ma,this.matrixAutoUpdate=ho,this.matrixWorldAutoUpdate=go,this.matrixWorldNeedsUpdate=!1,this.layers=new Ta,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return to.setFromAxisAngle(e,t),this.quaternion.multiply(to),this}rotateOnWorldAxis(e,t){return to.setFromAxisAngle(e,t),this.quaternion.premultiply(to),this}rotateX(e){return this.rotateOnAxis(so,e)}rotateY(e){return this.rotateOnAxis(co,e)}rotateZ(e){return this.rotateOnAxis(lo,e)}translateOnAxis(e,t){return eo.copy(e).applyQuaternion(this.quaternion),this.position.add(eo.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(so,e)}translateY(e){return this.translateOnAxis(co,e)}translateZ(e){return this.translateOnAxis(lo,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(no.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?ro.copy(e):ro.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),io.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?no.lookAt(io,ro,this.up):no.lookAt(ro,io,this.up),this.quaternion.setFromRotationMatrix(no),r&&(no.extractRotation(r.matrixWorld),to.setFromRotationMatrix(no),this.quaternion.premultiply(to.invert()))}add(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return e===this?B(`Object3D.add: object can't be added as a child of itself.`,e):e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(uo),po.child=e,this.dispatchEvent(po),po.child=null):B(`Object3D.add: object not an instance of THREE.Object3D.`,e),this}remove(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.remove(arguments[e]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(fo),mo.child=e,this.dispatchEvent(mo),mo.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),no.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),no.multiply(e.parent.matrixWorld)),e.applyMatrix4(no),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(uo),po.child=e,this.dispatchEvent(po),po.child=null,this}getObjectById(e){return this.getObjectByProperty(`id`,e)}getObjectByName(e){return this.getObjectByProperty(`name`,e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let i=0,a=r.length;i<a;i++)r[i].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(io,e,ao),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(io,oo,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,r=e.z,i=this.matrix.elements;i[12]+=t-i[0]*t-i[4]*n-i[8]*r,i[13]+=n-i[1]*t-i[5]*n-i[9]*r,i[14]+=r-i[2]*t-i[6]*n-i[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let e=this.children;for(let t=0,r=e.length;t<r;t++)e[t].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e==`string`,n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:`Object`,generator:`Object3D.toJSON`});let r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,r.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(r.count=this.count),this.isInstancedMesh&&(r.type=`InstancedMesh`,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(r.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(r.type=`BatchedMesh`,r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(e=>({...e,boundingBox:e.boundingBox?e.boundingBox.toJSON():void 0,boundingSphere:e.boundingSphere?e.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(e=>({...e})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function i(t,n){return t[n.uuid]===void 0&&(t[n.uuid]=n.toJSON(e)),n.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=i(e.geometries,this.geometry);let t=this.geometry.parameters;if(t!==void 0&&t.shapes!==void 0){let n=t.shapes;if(Array.isArray(n))for(let t=0,r=n.length;t<r;t++){let r=n[t];i(e.shapes,r)}else i(e.shapes,n)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(i(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0){if(Array.isArray(this.material)){let t=[];for(let n=0,r=this.material.length;n<r;n++)t.push(i(e.materials,this.material[n]));r.material=t}else r.material=i(e.materials,this.material)}if(this.children.length>0){r.children=[];for(let t=0;t<this.children.length;t++)r.children.push(this.children[t].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let t=0;t<this.animations.length;t++){let n=this.animations[t];r.animations.push(i(e.animations,n))}}if(t){let t=a(e.geometries),r=a(e.materials),i=a(e.textures),o=a(e.images),s=a(e.shapes),c=a(e.skeletons),l=a(e.animations),u=a(e.nodes);t.length>0&&(n.geometries=t),r.length>0&&(n.materials=r),i.length>0&&(n.textures=i),o.length>0&&(n.images=o),s.length>0&&(n.shapes=s),c.length>0&&(n.skeletons=c),l.length>0&&(n.animations=l),u.length>0&&(n.nodes=u)}return n.object=r,n;function a(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot===null?null:e.pivot.clone(),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let t=0;t<e.children.length;t++){let n=e.children[t];this.add(n.clone())}return this}dispose(){this.dispatchEvent({type:`dispose`})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return ci(`Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.`),ho}static set DEFAULT_MATRIX_AUTO_UPDATE(e){ci(`Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.`),ho=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return ci(`Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.`),go}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){ci(`Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.`),go=e}};_o.DEFAULT_UP=new H(0,1,0);var vo=class extends _o{constructor(){super(),this.isGroup=!0,this.type=`Group`}},yo={type:`move`},bo=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new vo,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new vo,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new H,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new H),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new vo,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new H,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new H,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:`connected`,data:e}),this}disconnect(e){return this.dispatchEvent({type:`disconnected`,data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,i=null,a=null,o=this._targetRay,s=this._grip,c=this._hand;if(e&&t.session.visibilityState!==`visible-blurred`){if(c&&e.hand){a=!0;for(let r of e.hand.values()){let e=t.getJointPose(r,n),i=this._getHandJoint(c,r);e!==null&&(i.matrix.fromArray(e.transform.matrix),i.matrix.decompose(i.position,i.quaternion,i.scale),i.matrixWorldNeedsUpdate=!0,i.jointRadius=e.radius),i.visible=e!==null}let r=c.joints[`index-finger-tip`],i=c.joints[`thumb-tip`],o=r.position.distanceTo(i.position);c.inputState.pinching&&o>.025?(c.inputState.pinching=!1,this.dispatchEvent({type:`pinchend`,handedness:e.handedness,target:this})):!c.inputState.pinching&&o<=.015&&(c.inputState.pinching=!0,this.dispatchEvent({type:`pinchstart`,handedness:e.handedness,target:this}))}else s!==null&&e.gripSpace&&(i=t.getPose(e.gripSpace,n))!==null&&(s.matrix.fromArray(i.transform.matrix),s.matrix.decompose(s.position,s.quaternion,s.scale),s.matrixWorldNeedsUpdate=!0,i.linearVelocity?(s.hasLinearVelocity=!0,s.linearVelocity.copy(i.linearVelocity)):s.hasLinearVelocity=!1,i.angularVelocity?(s.hasAngularVelocity=!0,s.angularVelocity.copy(i.angularVelocity)):s.hasAngularVelocity=!1,s.eventsEnabled&&s.dispatchEvent({type:`gripUpdated`,data:e,target:this}));o!==null&&((r=t.getPose(e.targetRaySpace,n))===null&&i!==null&&(r=i),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(yo)))}return o!==null&&(o.visible=r!==null),s!==null&&(s.visible=i!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new vo;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},xo={aliceblue:0xf0f8ff,antiquewhite:0xfaebd7,aqua:65535,aquamarine:8388564,azure:0xf0ffff,beige:0xf5f5dc,bisque:0xffe4c4,black:0,blanchedalmond:0xffebcd,blue:255,blueviolet:9055202,brown:0xa52a2a,burlywood:0xdeb887,cadetblue:6266528,chartreuse:8388352,chocolate:0xd2691e,coral:0xff7f50,cornflowerblue:6591981,cornsilk:0xfff8dc,crimson:0xdc143c,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:0xb8860b,darkgray:0xa9a9a9,darkgreen:25600,darkgrey:0xa9a9a9,darkkhaki:0xbdb76b,darkmagenta:9109643,darkolivegreen:5597999,darkorange:0xff8c00,darkorchid:0x9932cc,darkred:9109504,darksalmon:0xe9967a,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:0xff1493,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:0xb22222,floralwhite:0xfffaf0,forestgreen:2263842,fuchsia:0xff00ff,gainsboro:0xdcdcdc,ghostwhite:0xf8f8ff,gold:0xffd700,goldenrod:0xdaa520,gray:8421504,green:32768,greenyellow:0xadff2f,grey:8421504,honeydew:0xf0fff0,hotpink:0xff69b4,indianred:0xcd5c5c,indigo:4915330,ivory:0xfffff0,khaki:0xf0e68c,lavender:0xe6e6fa,lavenderblush:0xfff0f5,lawngreen:8190976,lemonchiffon:0xfffacd,lightblue:0xadd8e6,lightcoral:0xf08080,lightcyan:0xe0ffff,lightgoldenrodyellow:0xfafad2,lightgray:0xd3d3d3,lightgreen:9498256,lightgrey:0xd3d3d3,lightpink:0xffb6c1,lightsalmon:0xffa07a,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:0xb0c4de,lightyellow:0xffffe0,lime:65280,limegreen:3329330,linen:0xfaf0e6,magenta:0xff00ff,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:0xba55d3,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:0xc71585,midnightblue:1644912,mintcream:0xf5fffa,mistyrose:0xffe4e1,moccasin:0xffe4b5,navajowhite:0xffdead,navy:128,oldlace:0xfdf5e6,olive:8421376,olivedrab:7048739,orange:0xffa500,orangered:0xff4500,orchid:0xda70d6,palegoldenrod:0xeee8aa,palegreen:0x98fb98,paleturquoise:0xafeeee,palevioletred:0xdb7093,papayawhip:0xffefd5,peachpuff:0xffdab9,peru:0xcd853f,pink:0xffc0cb,plum:0xdda0dd,powderblue:0xb0e0e6,purple:8388736,rebeccapurple:6697881,red:0xff0000,rosybrown:0xbc8f8f,royalblue:4286945,saddlebrown:9127187,salmon:0xfa8072,sandybrown:0xf4a460,seagreen:3050327,seashell:0xfff5ee,sienna:0xa0522d,silver:0xc0c0c0,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:0xfffafa,springgreen:65407,steelblue:4620980,tan:0xd2b48c,teal:32896,thistle:0xd8bfd8,tomato:0xff6347,turquoise:4251856,violet:0xee82ee,wheat:0xf5deb3,white:0xffffff,whitesmoke:0xf5f5f5,yellow:0xffff00,yellowgreen:0x9acd32},So={h:0,s:0,l:0},Co={h:0,s:0,l:0};function wo(e,t,n){return n<0&&(n+=1),n>1&&--n,n<1/6?e+(t-e)*6*n:n<.5?t:n<2/3?e+(t-e)*6*(2/3-n):e}var W=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){return t===void 0&&n===void 0?e&&e.isColor?this.copy(e):typeof e==`number`?this.setHex(e):typeof e==`string`&&this.setStyle(e):this.setRGB(e,t,n),this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Cr){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Ti.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=Ti.workingColorSpace){return this.r=e,this.g=t,this.b=n,Ti.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=Ti.workingColorSpace){if(e=function(e,t){return(e%t+t)%t}(e,1),t=hi(t,0,1),n=hi(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,i=2*n-r;this.r=wo(i,r,e+1/3),this.g=wo(i,r,e),this.b=wo(i,r,e-1/3)}return Ti.colorSpaceToWorking(this,r),this}setStyle(e,t=Cr){function n(t){t!==void 0&&parseFloat(t)<1&&z(`Color: Alpha component of `+e+` will be ignored.`)}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let i,a=r[1],o=r[2];switch(a){case`rgb`:case`rgba`:if(i=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(255,parseInt(i[1],10))/255,Math.min(255,parseInt(i[2],10))/255,Math.min(255,parseInt(i[3],10))/255,t);if(i=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(100,parseFloat(i[1]))/100,Math.min(100,parseFloat(i[2]))/100,Math.min(100,parseFloat(i[3]))/100,t);break;case`hsl`:case`hsla`:if(i=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setHSL(parseFloat(i[1])/360,parseFloat(i[2])/100,parseFloat(i[3])/100,t);break;default:z(`Color: Unknown color model `+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let n=r[1],i=n.length;if(i===3)return this.setRGB(parseInt(n.charAt(0),16)/15,parseInt(n.charAt(1),16)/15,parseInt(n.charAt(2),16)/15,t);if(i===6)return this.setHex(parseInt(n,16),t);z(`Color: Invalid hex color `+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Cr){let n=xo[e.toLowerCase()];return n===void 0?z(`Color: Unknown color `+e):this.setHex(n,t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Ei(e.r),this.g=Ei(e.g),this.b=Ei(e.b),this}copyLinearToSRGB(e){return this.r=ea(e.r),this.g=ea(e.g),this.b=ea(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Cr){return Ti.workingToColorSpace(To.copy(this),e),Math.round(hi(To.r*255,0,255))*65536+Math.round(hi(To.g*255,0,255))*256+Math.round(hi(To.b*255,0,255))}getHexString(e=Cr){return(`000000`+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Ti.workingColorSpace){Ti.workingToColorSpace(To.copy(this),t);let n=To.r,r=To.g,i=To.b,a=Math.max(n,r,i),o=Math.min(n,r,i),s,c,l=(o+a)/2;if(o===a)c=s=0;else{let e=a-o;switch(c=l<=.5?e/(a+o):e/(2-a-o),a){case n:s=(r-i)/e+(r<i?6:0);break;case r:s=(i-n)/e+2;break;case i:s=(n-r)/e+4}s/=6}return e.h=s,e.s=c,e.l=l,e}getRGB(e,t=Ti.workingColorSpace){return Ti.workingToColorSpace(To.copy(this),t),e.r=To.r,e.g=To.g,e.b=To.b,e}getStyle(e=Cr){Ti.workingToColorSpace(To.copy(this),e);let t=To.r,n=To.g,r=To.b;return e===`srgb`?`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`:`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`}offsetHSL(e,t,n){return this.getHSL(So),this.setHSL(So.h+e,So.s+t,So.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(So),e.getHSL(Co),So.s===0&&(So.h=Co.h),Co.s===0&&(Co.h=So.h);let n=gi(So.h,Co.h,t),r=gi(So.s,Co.s,t),i=gi(So.l,Co.l,t);return this.setHSL(n,r,i),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,i=e.elements;return this.r=i[0]*t+i[3]*n+i[6]*r,this.g=i[1]*t+i[4]*n+i[7]*r,this.b=i[2]*t+i[5]*n+i[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},To=new W;W.NAMES=xo;var Eo=class extends _o{constructor(){super(),this.isScene=!0,this.type=`Scene`,this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new wa,this.environmentIntensity=1,this.environmentRotation=new wa,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background===null?null:e.background.clone(),this.environment=e.environment===null?null:e.environment.clone(),this.fog=e.fog===null?null:e.fog.clone(),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial===null?null:e.overrideMaterial.clone(),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},es=new H,ts=new H,ns=new H,rs=new H,is=new H,as=new H,os=new H,ss=new H,cs=new H,ls=new H,us=new la,ds=new la,fs=new la,ps=class e{constructor(e=new H,t=new H,n=new H){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),es.subVectors(e,t),r.cross(es);let i=r.lengthSq();return i>0?r.multiplyScalar(1/Math.sqrt(i)):r.set(0,0,0)}static getBarycoord(e,t,n,r,i){es.subVectors(r,t),ts.subVectors(n,t),ns.subVectors(e,t);let a=es.dot(es),o=es.dot(ts),s=es.dot(ns),c=ts.dot(ts),l=ts.dot(ns),u=a*c-o*o;if(u===0)return i.set(0,0,0),null;let d=1/u,f=(c*s-o*l)*d,p=(a*l-o*s)*d;return i.set(1-f-p,p,f)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,rs)!==null&&rs.x>=0&&rs.y>=0&&rs.x+rs.y<=1}static getInterpolation(e,t,n,r,i,a,o,s){return this.getBarycoord(e,t,n,r,rs)===null?(s.x=0,s.y=0,`z`in s&&(s.z=0),`w`in s&&(s.w=0),null):(s.setScalar(0),s.addScaledVector(i,rs.x),s.addScaledVector(a,rs.y),s.addScaledVector(o,rs.z),s)}static getInterpolatedAttribute(e,t,n,r,i,a){return us.setScalar(0),ds.setScalar(0),fs.setScalar(0),us.fromBufferAttribute(e,t),ds.fromBufferAttribute(e,n),fs.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(us,i.x),a.addScaledVector(ds,i.y),a.addScaledVector(fs,i.z),a}static isFrontFacing(e,t,n,r){return es.subVectors(n,t),ts.subVectors(e,t),es.cross(ts).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return es.subVectors(this.c,this.b),ts.subVectors(this.a,this.b),es.cross(ts).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return e.getNormal(this.a,this.b,this.c,t)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,n){return e.getBarycoord(t,this.a,this.b,this.c,n)}getInterpolation(t,n,r,i,a){return e.getInterpolation(t,this.a,this.b,this.c,n,r,i,a)}containsPoint(t){return e.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return e.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,i=this.c,a,o;is.subVectors(r,n),as.subVectors(i,n),ss.subVectors(e,n);let s=is.dot(ss),c=as.dot(ss);if(s<=0&&c<=0)return t.copy(n);cs.subVectors(e,r);let l=is.dot(cs),u=as.dot(cs);if(l>=0&&u<=l)return t.copy(r);let d=s*u-l*c;if(d<=0&&s>=0&&l<=0&&s-l>0)return a=s/(s-l),t.copy(n).addScaledVector(is,a);ls.subVectors(e,i);let f=is.dot(ls),p=as.dot(ls);if(p>=0&&f<=p)return t.copy(i);let m=f*c-s*p;if(m<=0&&c>=0&&p<=0)return o=c/(c-p),t.copy(n).addScaledVector(as,o);let h=l*p-f*u;if(h<=0&&u-l>=0&&f-p>=0)return os.subVectors(i,r),o=(u-l)/(u-l+(f-p)),t.copy(r).addScaledVector(os,o);let g=1/(h+m+d);return a=m*g,o=d*g,t.copy(n).addScaledVector(is,a).addScaledVector(as,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},ms=class{constructor(e=new H(1/0,1/0,1/0),t=new H(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(gs.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(gs.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=gs.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute(`position`);if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let t=0,n=r.count;t<n;t++)e.isMesh===!0?e.getVertexPosition(t,gs):gs.fromBufferAttribute(r,t),gs.applyMatrix4(e.matrixWorld),this.expandByPoint(gs);else e.boundingBox===void 0?(n.boundingBox===null&&n.computeBoundingBox(),_s.copy(n.boundingBox)):(e.boundingBox===null&&e.computeBoundingBox(),_s.copy(e.boundingBox)),_s.applyMatrix4(e.matrixWorld),this.union(_s)}let r=e.children;for(let e=0,n=r.length;e<n;e++)this.expandByObject(r[e],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return!e.isEmpty()&&(this.clampPoint(e.center,gs),gs.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(ws),Ts.subVectors(this.max,ws),vs.subVectors(e.a,ws),ys.subVectors(e.b,ws),bs.subVectors(e.c,ws),!nc(tc,vs,ys,bs,Ts)))return!1;xs.subVectors(ys,vs),Ss.subVectors(bs,ys),Cs.subVectors(vs,bs);let t=[0,-xs.z,xs.y,0,-Ss.z,Ss.y,0,-Cs.z,Cs.y,xs.z,0,-xs.x,Ss.z,0,-Ss.x,Cs.z,0,-Cs.x,-xs.y,xs.x,0,-Ss.y,Ss.x,0,-Cs.y,Cs.x,0];return nc(t,vs,ys,bs,Ts)?(Es.crossVectors(xs,Ss),t=[Es.x,Es.y,Es.z],nc(t,vs,ys,bs,Ts)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,gs).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(gs).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()||(hs[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),hs[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),hs[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),hs[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),hs[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),hs[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),hs[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),hs[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(hs)),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},hs=[new H,new H,new H,new H,new H,new H,new H,new H],gs=new H,_s=new ms,vs=new H,ys=new H,bs=new H,xs=new H,Ss=new H,Cs=new H,ws=new H,Ts=new H,Es=new H,ec=new H,tc=[1,0,0,0,1,0,0,0,1];function nc(e,t,n,r,i){for(let a=0,o=e.length-3;a<=o;a+=3){ec.fromArray(e,a);let o=i.x*Math.abs(ec.x)+i.y*Math.abs(ec.y)+i.z*Math.abs(ec.z),s=t.dot(ec),c=n.dot(ec),l=r.dot(ec);if(Math.max(-Math.max(s,c,l),Math.min(s,c,l))>o)return!1}return!0}var rc=new H,ic=new V,ac=0,oc=class extends ui{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw TypeError(`THREE.BufferAttribute: array should be a Typed Array.`);this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:ac++}),this.name=``,this.array=e,this.itemSize=t,this.count=e===void 0?0:e.length/t,this.normalized=n,this.usage=ti,this.updateRanges=[],this.gpuType=ht,this.version=0,this._normalizationScale=e===void 0?void 0:vi(e)}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,i=this.itemSize;r<i;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)ic.fromBufferAttribute(this,t),ic.applyMatrix3(e),this.setXY(t,ic.x,ic.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)rc.fromBufferAttribute(this,t),rc.applyMatrix3(e),this.setXYZ(t,rc.x,rc.y,rc.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)rc.fromBufferAttribute(this,t),rc.applyMatrix4(e),this.setXYZ(t,rc.x,rc.y,rc.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)rc.fromBufferAttribute(this,t),rc.applyNormalMatrix(e),this.setXYZ(t,rc.x,rc.y,rc.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)rc.fromBufferAttribute(this,t),rc.transformDirection(e),this.setXYZ(t,rc.x,rc.y,rc.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=i,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:`dispose`})}_denormalize(e){let t=this._normalizationScale;return t===void 0?function(e,t){if(t.constructor===Float32Array||typeof Float16Array<`u`&&t.constructor===Float16Array)return e;let n=vi(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.max(e/n,-1)}(e,this.array):Math.max(e/t,-1)}_normalize(e){let t=this._normalizationScale;return t===void 0?function(e,t){if(t.constructor===Float32Array||typeof Float16Array<`u`&&t.constructor===Float16Array)return e;let n=vi(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.round(e*n)}(e,this.array):Math.round(e*t)}},sc=class extends oc{constructor(e,t,n){super(new Uint16Array(e),t,n)}},cc=class extends oc{constructor(e,t,n){super(new Uint32Array(e),t,n)}},lc=class extends oc{constructor(e,t,n){super(new Float32Array(e),t,n)}},uc=new ms,dc=new H,fc=new H,pc=class{constructor(e=new H,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t===void 0?uc.setFromPoints(e).getCenter(n):n.copy(t);let r=0;for(let t=0,i=e.length;t<i;t++)r=Math.max(r,n.distanceToSquared(e[t]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?e.makeEmpty():(e.set(this.center,this.center),e.expandByScalar(this.radius)),e}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius*=e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;dc.subVectors(e,this.center);let t=dc.lengthSq();if(t>this.radius*this.radius){let e=Math.sqrt(t),n=(e-this.radius)*.5;this.center.addScaledVector(dc,n/e),this.radius+=n}return this}union(e){return e.isEmpty()||(this.isEmpty()?this.copy(e):this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(fc.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(dc.copy(e.center).add(fc)),this.expandByPoint(dc.copy(e.center).sub(fc)))),this}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},mc=0,hc=new ma,gc=new _o,_c=new H,vc=new ms,yc=new ms,bc=new H,xc=new H,Sc=new H,Cc=class e extends ui{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:mc++}),this.uuid=mi(),this.name=``,this.type=`BufferGeometry`,this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return this.index=Array.isArray(e)?new(function(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}(e)?cc:sc)(e,1):e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let t=new U().getNormalMatrix(e);n.applyNormalMatrix(t),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return hc.makeRotationFromQuaternion(e),this.applyMatrix4(hc),this}rotateX(e){return hc.makeRotationX(e),this.applyMatrix4(hc),this}rotateY(e){return hc.makeRotationY(e),this.applyMatrix4(hc),this}rotateZ(e){return hc.makeRotationZ(e),this.applyMatrix4(hc),this}translate(e,t,n){return hc.makeTranslation(e,t,n),this.applyMatrix4(hc),this}scale(e,t,n){return hc.makeScale(e,t,n),this.applyMatrix4(hc),this}lookAt(e){return gc.lookAt(e),gc.updateMatrix(),this.applyMatrix4(gc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(_c).negate(),this.translate(_c.x,_c.y,_c.z),this}setFromPoints(e){let t=this.getAttribute(`position`);if(t===void 0){let t=[];for(let n=0,r=e.length;n<r;n++){let r=e[n];t.push(r.x,r.y,r.z||0)}this.setAttribute(`position`,new lc(t,3))}else{let n=Math.min(e.length,t.count);for(let r=0;r<n;r++){let n=e[r];t.setXYZ(r,n.x,n.y,n.z||0)}e.length>t.count&&z(`BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.`),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ms);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)B(`BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.`,this),this.boundingBox.set(new H(-1/0,-1/0,-1/0),new H(1/0,1/0,1/0));else{if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];vc.setFromBufferAttribute(n),this.morphTargetsRelative?(xc.addVectors(this.boundingBox.min,vc.min),Sc.addVectors(this.boundingBox.max,vc.max),this.boundingBox.expandByPoint(xc),this.boundingBox.expandByPoint(Sc)):(this.boundingBox.expandByPoint(vc.min),this.boundingBox.expandByPoint(vc.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&B(`BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.`,this)}}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new pc);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)B(`BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.`,this),this.boundingSphere.set(new H,1/0);else if(e){let n=this.boundingSphere.center;if(vc.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];yc.setFromBufferAttribute(n),this.morphTargetsRelative?(xc.addVectors(vc.min,yc.min),Sc.addVectors(vc.max,yc.max),vc.expandByPoint(xc),vc.expandByPoint(Sc)):(vc.expandByPoint(yc.min),vc.expandByPoint(yc.max))}vc.getCenter(n);let r=0;for(let t=0,i=e.count;t<i;t++)bc.fromBufferAttribute(e,t),r=Math.max(r,n.distanceToSquared(bc));if(t)for(let i=0,a=t.length;i<a;i++){let a=t[i],o=this.morphTargetsRelative;for(let t=0,i=a.count;t<i;t++)bc.fromBufferAttribute(a,t),o&&(_c.fromBufferAttribute(e,t),bc.add(_c)),r=Math.max(r,n.distanceToSquared(bc))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&B(`BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.`,this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){B(`BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)`);return}let n=t.position,r=t.normal,i=t.uv,a=this.getAttribute(`tangent`);(a===void 0||a.count!==n.count)&&(a=new oc(new Float32Array(4*n.count),4),this.setAttribute(`tangent`,a));let o=[],s=[],c=new Uint8Array(n.count);for(let e=0;e<n.count;e++)o[e]=new H,s[e]=new H;let l=new H,u=new H,d=new H,f=new V,p=new V,m=new V,h=new H,g=new H;function _(e,t,r){c[e]=c[t]=c[r]=1,l.fromBufferAttribute(n,e),u.fromBufferAttribute(n,t),d.fromBufferAttribute(n,r),f.fromBufferAttribute(i,e),p.fromBufferAttribute(i,t),m.fromBufferAttribute(i,r),u.sub(l),d.sub(l),p.sub(f),m.sub(f);let a=1/(p.x*m.y-m.x*p.y);isFinite(a)&&(h.copy(u).multiplyScalar(m.y).addScaledVector(d,-p.y).multiplyScalar(a),g.copy(d).multiplyScalar(p.x).addScaledVector(u,-m.x).multiplyScalar(a),o[e].add(h),o[t].add(h),o[r].add(h),s[e].add(g),s[t].add(g),s[r].add(g))}let v=this.groups;v.length===0&&(v=[{start:0,count:e.count}]);for(let t=0,n=v.length;t<n;++t){let n=v[t],r=n.start,i=n.count;for(let t=r,n=Math.min(e.count,r+i);t<n;t+=3)_(e.getX(t+0),e.getX(t+1),e.getX(t+2))}let y=new H,b=new H,x=new H,S=new H;function C(e){x.fromBufferAttribute(r,e),S.copy(x);let t=o[e];y.copy(t),y.sub(x.multiplyScalar(x.dot(t))).normalize(),y.lengthSq()===0&&(Math.abs(S.x)<.9?y.set(1,0,0):y.set(0,1,0),y.crossVectors(S,y).normalize()),b.crossVectors(S,t);let n=b.dot(s[e])<0?-1:1;a.setXYZW(e,y.x,y.y,y.z,n)}for(let e=0,t=n.count;e<t;++e)c[e]&&C(e);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute(`position`);if(t!==void 0){let n=this.getAttribute(`normal`);if(n===void 0||n.count!==t.count)n=new oc(new Float32Array(t.count*3),3),this.setAttribute(`normal`,n);else for(let e=0,t=n.count;e<t;e++)n.setXYZ(e,0,0,0);let r=new H,i=new H,a=new H,o=new H,s=new H,c=new H,l=new H,u=new H;if(e)for(let d=0,f=e.count;d<f;d+=3){let f=e.getX(d+0),p=e.getX(d+1),m=e.getX(d+2);r.fromBufferAttribute(t,f),i.fromBufferAttribute(t,p),a.fromBufferAttribute(t,m),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),o.fromBufferAttribute(n,f),s.fromBufferAttribute(n,p),c.fromBufferAttribute(n,m),o.add(l),s.add(l),c.add(l),n.setXYZ(f,o.x,o.y,o.z),n.setXYZ(p,s.x,s.y,s.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let e=0,o=t.count;e<o;e+=3)r.fromBufferAttribute(t,e+0),i.fromBufferAttribute(t,e+1),a.fromBufferAttribute(t,e+2),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),n.setXYZ(e+0,l.x,l.y,l.z),n.setXYZ(e+1,l.x,l.y,l.z),n.setXYZ(e+2,l.x,l.y,l.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)bc.fromBufferAttribute(e,t),bc.normalize(),e.setXYZ(t,bc.x,bc.y,bc.z)}toNonIndexed(){function t(e,t){let n=e.array,r=e.itemSize,i=e.normalized,a=new n.constructor(t.length*r),o=0,s=0;for(let i=0,c=t.length;i<c;i++){o=e.isInterleavedBufferAttribute?t[i]*e.data.stride+e.offset:t[i]*r;for(let e=0;e<r;e++)a[s++]=n[o++]}return new oc(a,r,i)}if(this.index===null)return z(`BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed.`),this;let n=new e,r=this.index.array,i=this.attributes;for(let e in i){let a=t(i[e],r);n.setAttribute(e,a)}let a=this.morphAttributes;for(let e in a){let i=[],o=a[e];for(let e=0,n=o.length;e<n;e++){let n=t(o[e],r);i.push(n)}n.morphAttributes[e]=i}n.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let e=0,t=o.length;e<t;e++){let t=o[e];n.addGroup(t.start,t.count,t.materialIndex)}return n}toJSON(){let e={metadata:{version:4.7,type:`BufferGeometry`,generator:`BufferGeometry.toJSON`}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?`BufferGeometry`:this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let t=this.parameters;for(let n in t)t[n]!==void 0&&(e[n]=t[n]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let t in n){let r=n[t];e.data.attributes[t]=r.toJSON(e.data)}let r={},i=!1;for(let t in this.morphAttributes){let n=this.morphAttributes[t],a=[];for(let t=0,r=n.length;t<r;t++){let r=n[t];a.push(r.toJSON(e.data))}a.length>0&&(r[t]=a,i=!0)}i&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let r=e.attributes;for(let e in r){let n=r[e];this.setAttribute(e,n.clone(t))}let i=e.morphAttributes;for(let e in i){let n=[],r=i[e];for(let e=0,i=r.length;e<i;e++)n.push(r[e].clone(t));this.morphAttributes[e]=n}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let e=0,t=a.length;e<t;e++){let t=a[e];this.addGroup(t.start,t.count,t.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let s=e.boundingSphere;return s!==null&&(this.boundingSphere=s.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:`dispose`})}},wc=new H,Tc=new H,Ec=new U,el=class{constructor(e=new H(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=wc.subVectors(n,t).cross(Tc.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let r=e.delta(wc),i=this.normal.dot(r);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/i;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(r,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Ec.getNormalMatrix(e),r=this.coplanarPoint(wc).applyMatrix4(e),i=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(i),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},tl=0,nl=class extends ui{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:tl++}),this.uuid=mi(),this.name=``,this.type=`Material`,this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new W(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ei,this.stencilZFail=ei,this.stencilZPass=ei,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){z(`Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?z(`Material: '${t}' is not a property of THREE.${this.type}.`):r&&r.isColor?r.set(n):r&&r.isVector2&&n&&n.isVector2||r&&r.isEuler&&n&&n.isEuler||r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:`Material`,generator:`Material.toJSON`}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(e=>e.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}if(t){let t=r(e.textures),i=r(e.images);t.length>0&&(n.textures=t),i.length>0&&(n.images=i)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new W().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(e=>new el().fromJSON(e))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(this.vertexColors=typeof e.vertexColors==`number`?e.vertexColors>0:e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let t=e.normalScale;Array.isArray(t)===!1&&(t=[t,t]),this.normalScale=new V().fromArray(t)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new V().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let e=t.length;n=Array(e);for(let r=0;r!==e;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:`dispose`})}set needsUpdate(e){e===!0&&this.version++}},rl=new H,il=new H,al=new H,ol=new H,sl=class{constructor(e=new H,t=new H(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,rl)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=rl.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(rl.copy(this.origin).addScaledVector(this.direction,t),rl.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){il.copy(e).add(t).multiplyScalar(.5),al.copy(t).sub(e).normalize(),ol.copy(this.origin).sub(il);let i=e.distanceTo(t)*.5,a=-this.direction.dot(al),o=ol.dot(this.direction),s=-ol.dot(al),c=ol.lengthSq(),l=Math.abs(1-a*a),u,d,f,p;if(l>0){if(u=a*s-o,d=a*o-s,p=i*l,u>=0){if(d>=-p){if(d<=p){let e=1/l;u*=e,d*=e,f=u*(u+a*d+2*o)+d*(a*u+d+2*s)+c}else d=i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d=-i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d<=-p?(u=Math.max(0,-(-a*i+o)),d=u>0?-i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c):d<=p?(u=0,d=Math.min(Math.max(-i,-s),i),f=d*(d+2*s)+c):(u=Math.max(0,-(a*i+o)),d=u>0?i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c)}else d=a>0?-i:i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(il).addScaledVector(al,d),f}intersectSphere(e,t){if(e.radius<0)return null;rl.subVectors(e.center,this.origin);let n=rl.dot(this.direction),r=rl.dot(rl)-n*n,i=e.radius*e.radius;if(r>i)return null;let a=Math.sqrt(i-r),o=n-a,s=n+a;return s<0?null:o<0?this.at(s,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,i,a,o,s,c=1/this.direction.x,l=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,r=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,r=(e.min.x-d.x)*c),l>=0?(i=(e.min.y-d.y)*l,a=(e.max.y-d.y)*l):(i=(e.max.y-d.y)*l,a=(e.min.y-d.y)*l),n>a||i>r||((i>n||isNaN(n))&&(n=i),(a<r||isNaN(r))&&(r=a),u>=0?(o=(e.min.z-d.z)*u,s=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,s=(e.min.z-d.z)*u),n>s||o>r)||((o>n||n!==n)&&(n=o),(s<r||r!==r)&&(r=s),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,rl)!==null}intersectTriangle(e,t,n,r,i){let a=this.origin,o=this.direction,s=o.x,c=o.y,l=o.z,u=e.x-a.x,d=e.y-a.y,f=e.z-a.z,p=t.x-a.x,m=t.y-a.y,h=t.z-a.z,g=n.x-a.x,_=n.y-a.y,v=n.z-a.z,y=Math.abs(s),b=Math.abs(c),x=Math.abs(l),S,C,w,T,E,D,O,k,A,j,ee,M;if(y>=b&&y>=x?(w=s,D=u,A=p,M=g,s>=0?(S=c,C=l,T=d,E=f,O=m,k=h,j=_,ee=v):(S=l,C=c,T=f,E=d,O=h,k=m,j=v,ee=_)):b>=x?(w=c,D=d,A=m,M=_,c>=0?(S=l,C=s,T=f,E=u,O=h,k=p,j=v,ee=g):(S=s,C=l,T=u,E=f,O=p,k=h,j=g,ee=v)):(w=l,D=f,A=h,M=v,l>=0?(S=s,C=c,T=u,E=d,O=p,k=m,j=g,ee=_):(S=c,C=s,T=d,E=u,O=m,k=p,j=_,ee=g)),w===0)return null;let te=S/w,ne=C/w,N=1/w,re=T-te*D,ie=E-ne*D,ae=O-te*A,oe=k-ne*A,se=j-te*M,P=ee-ne*M,ce=se*oe-P*ae,le=re*P-ie*se,ue=ae*ie-oe*re;if(r){if(ce<0||le<0||ue<0)return null}else if((ce<0||le<0||ue<0)&&(ce>0||le>0||ue>0))return null;let de=ce+le+ue;if(de===0)return null;let fe=N*(ce*D+le*A+ue*M);return(de>0?fe<0:fe>0)?null:this.at(fe/de,i)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},cl=class extends nl{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type=`MeshBasicMaterial`,this.color=new W(0xffffff),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new wa,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},ll=new ma,ul=new sl,dl=new pc,fl=new H,pl=new H,ml=new H,hl=new H,gl=new H,_l=new H,vl=new H,yl=new V,bl=new V,xl=new V,Sl=new la,Cl=new la,wl=new H,Tl=new H,El=class extends _o{constructor(e=new Cc,t=new cl){super(),this.isMesh=!0,this.type=`Mesh`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}getVertexPosition(e,t){return this.getVertexAttribute(`position`,e,t)}getVertexAttribute(e,t,n){let r=this.geometry,i=r.attributes[e],a=r.morphAttributes[e],o=r.morphTargetsRelative;n.fromBufferAttribute(i,t);let s=this.morphTargetInfluences;if(a&&s){Cl.setScalar(0);for(let e=0,r=a.length;e<r;e++){let r=s[e];r!==0&&(Sl.fromBufferAttribute(a[e],t),o?Cl.addScaledVector(Sl,r):Cl.addScaledVector(Sl.sub(n),r))}n.add(Cl)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.material,i=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),dl.copy(n.boundingSphere),dl.applyMatrix4(i),ul.copy(e.ray).recast(e.near),dl.containsPoint(ul.origin)===!1&&(ul.intersectSphere(dl,fl)===null||ul.origin.distanceToSquared(fl)>(e.far-e.near)**2)||(ll.copy(i).invert(),ul.copy(e.ray).applyMatrix4(ll),(n.boundingBox===null||ul.intersectsBox(n.boundingBox)!==!1)&&this._computeIntersections(e,t,ul)))}_computeIntersections(e,t,n){let r,i=this.geometry,a=this.material,o=i.index,s=i.attributes.position,c=i.attributes.uv,l=i.attributes.uv1,u=i.attributes.normal,d=i.groups,f=i.drawRange;if(o!==null){if(Array.isArray(a))for(let i=0,s=d.length;i<s;i++){let s=d[i],p=a[s.materialIndex],m=Math.max(s.start,f.start),h=Math.min(o.count,Math.min(s.start+s.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=o.getX(i),d=o.getX(i+1),f=o.getX(i+2);(r=eu(this,p,e,n,c,l,u,a,d,f))&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=s.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),s=Math.min(o.count,f.start+f.count);for(let d=i,f=s;d<f;d+=3){let i=o.getX(d),s=o.getX(d+1),f=o.getX(d+2);(r=eu(this,a,e,n,c,l,u,i,s,f))&&(r.faceIndex=Math.floor(d/3),t.push(r))}}}else if(s!==void 0){if(Array.isArray(a))for(let i=0,o=d.length;i<o;i++){let o=d[i],p=a[o.materialIndex],m=Math.max(o.start,f.start),h=Math.min(s.count,Math.min(o.start+o.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=i,s=i+1,d=i+2;(r=eu(this,p,e,n,c,l,u,a,s,d))&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=o.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),o=Math.min(s.count,f.start+f.count);for(let s=i,d=o;s<d;s+=3){let i=s,o=s+1,d=s+2;(r=eu(this,a,e,n,c,l,u,i,o,d))&&(r.faceIndex=Math.floor(s/3),t.push(r))}}}}};function eu(e,t,n,r,i,a,o,s,c,l){e.getVertexAttribute(`position`,s,pl),e.getVertexAttribute(`position`,c,ml),e.getVertexAttribute(`position`,l,hl);let u=function(e,t,n,r,i,a,o,s){if((t.side===1?r.intersectTriangle(o,a,i,!0,s):r.intersectTriangle(i,a,o,t.side===0,s))===null)return null;Tl.copy(s),Tl.applyMatrix4(e.matrixWorld);let c=n.ray.origin.distanceTo(Tl);return c<n.near||c>n.far?null:{distance:c,point:Tl.clone(),object:e}}(e,t,n,r,pl,ml,hl,wl);if(u){let t=new H;ps.getBarycoord(wl,pl,ml,hl,t),i&&(e.getVertexAttribute(`uv`,s,yl),e.getVertexAttribute(`uv`,c,bl),e.getVertexAttribute(`uv`,l,xl),u.uv=new V().addScaledVector(yl,t.x).addScaledVector(bl,t.y).addScaledVector(xl,t.z)),a&&(e.getVertexAttribute(`uv1`,s,yl),e.getVertexAttribute(`uv1`,c,bl),e.getVertexAttribute(`uv1`,l,xl),u.uv1=new V().addScaledVector(yl,t.x).addScaledVector(bl,t.y).addScaledVector(xl,t.z)),o&&(e.getVertexAttribute(`normal`,s,gl),e.getVertexAttribute(`normal`,c,_l),e.getVertexAttribute(`normal`,l,vl),u.normal=new H().addScaledVector(gl,t.x).addScaledVector(_l,t.y).addScaledVector(vl,t.z),u.normal.dot(r.direction)>0&&u.normal.multiplyScalar(-1));let n={a:s,b:c,c:l,normal:new H,materialIndex:0};ps.getNormal(pl,ml,hl,n.normal),u.face=n,u.barycoord=t}return u}var tu=class extends ca{constructor(e=null,t=1,n=1,r,i,a,o,s,c=rt,l=rt,u,d){super(null,a,o,s,c,l,r,i,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},nu=class extends oc{constructor(e,t,n,r=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},ru=new ma,iu=new ma,au=[],ou=new ms,su=new ma,cu=new El,lu=new pc,uu=class extends El{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new nu(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let e=0;e<n;e++)this.setMatrixAt(e,su)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new ms),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,ru),ou.copy(e.boundingBox).applyMatrix4(ru),this.boundingBox.union(ou)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new pc),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,ru),lu.copy(e.boundingSphere).applyMatrix4(ru),this.boundingSphere.union(lu)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture===null?null:e.morphTexture.clone(),this.instanceColor=e.instanceColor===null?null:e.instanceColor.clone(),this.count=e.count,this.boundingBox=e.boundingBox===null?null:e.boundingBox.clone(),this.boundingSphere=e.boundingSphere===null?null:e.boundingSphere.clone(),this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,r=this.morphTexture.source.data.data,i=e*(n.length+1)+1;for(let e=0;e<n.length;e++)n[e]=r[i+e]}raycast(e,t){let n=this.matrixWorld,r=this.count;if(cu.geometry=this.geometry,cu.material=this.material,cu.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),lu.copy(this.boundingSphere),lu.applyMatrix4(n),e.ray.intersectsSphere(lu)!==!1))for(let i=0;i<r;i++){this.getMatrixAt(i,ru),iu.multiplyMatrices(n,ru),cu.matrixWorld=iu,cu.raycast(e,au);for(let e=0,n=au.length;e<n;e++){let n=au[e];n.instanceId=i,n.object=this,t.push(n)}au.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new nu(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,r=n.length+1;this.morphTexture===null&&(this.morphTexture=new tu(new Float32Array(r*this.count),r,this.count,en,ht));let i=this.morphTexture.source.data.data,a=0;for(let e=0;e<n.length;e++)a+=n[e];let o=this.geometry.morphTargetsRelative?1:1-a,s=r*e;return i[s]=o,i.set(n,s+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},du=new pc,fu=new V(.5,.5),pu=new H,mu=class{constructor(e=new el,t=new el,n=new el,r=new el,i=new el,a=new el){this.planes=[e,t,n,r,i,a]}set(e,t,n,r,i,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(r),o[4].copy(i),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=ri,n=!1){let r=this.planes,i=e.elements,a=i[0],o=i[1],s=i[2],c=i[3],l=i[4],u=i[5],d=i[6],f=i[7],p=i[8],m=i[9],h=i[10],g=i[11],_=i[12],v=i[13],y=i[14],b=i[15];if(r[0].setComponents(c-a,f-l,g-p,b-_).normalize(),r[1].setComponents(c+a,f+l,g+p,b+_).normalize(),r[2].setComponents(c+o,f+u,g+m,b+v).normalize(),r[3].setComponents(c-o,f-u,g-m,b-v).normalize(),n)r[4].setComponents(s,d,h,y).normalize(),r[5].setComponents(c-s,f-d,g-h,b-y).normalize();else if(r[4].setComponents(c-s,f-d,g-h,b-y).normalize(),t===2e3)r[5].setComponents(c+s,f+d,g+h,b+y).normalize();else if(t===2001)r[5].setComponents(s,d,h,y).normalize();else throw Error(`THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: `+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),du.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),du.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(du)}intersectsSprite(e){return du.center.set(0,0,0),du.radius=.7071067811865476+fu.distanceTo(e.center),du.applyMatrix4(e.matrixWorld),this.intersectsSphere(du)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let e=0;e<6;e++)if(t[e].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(pu.x=r.normal.x>0?e.max.x:e.min.x,pu.y=r.normal.y>0?e.max.y:e.min.y,pu.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(pu)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},hu=new ma,gu=class e{constructor(){this.coordinateSystem=ri,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let e=0;e<t.length;e++){let r=t[e];hu.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[e]===void 0&&(n[e]=new mu),n[e].setFromProjectionMatrix(hu,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let r=0;r<e._count;r++)t[r]===void 0&&(t[r]=new mu),t[r].copy(n[r]);return this._count=e._count,this}clone(){return new e().copy(this)}},_u=class extends nl{constructor(e){super(),this.isPointsMaterial=!0,this.type=`PointsMaterial`,this.color=new W(0xffffff),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},vu=new ma,yu=new sl,bu=new pc,xu=new H,Su=class extends _o{constructor(e=new Cc,t=new _u){super(),this.isPoints=!0,this.type=`Points`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.matrixWorld,i=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),bu.copy(n.boundingSphere),bu.applyMatrix4(r),bu.radius+=i,e.ray.intersectsSphere(bu)===!1)return;vu.copy(r).invert(),yu.copy(e.ray).applyMatrix4(vu);let o=i/r.getMaxScaleOnAxis(),s=o*o,c=n.index,l=n.attributes.position;if(c!==null){let n=Math.max(0,a.start),i=Math.min(c.count,a.start+a.count);for(let a=n,o=i;a<o;a++){let n=c.getX(a);xu.fromBufferAttribute(l,n),Cu(xu,n,s,r,e,t,this)}}else{let n=Math.max(0,a.start),i=Math.min(l.count,a.start+a.count);for(let a=n,o=i;a<o;a++)xu.fromBufferAttribute(l,a),Cu(xu,a,s,r,e,t,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}};function Cu(e,t,n,r,i,a,o){let s=yu.distanceSqToPoint(e);if(s<n){let n=new H;yu.closestPointToPoint(e,n),n.applyMatrix4(r);let c=i.ray.origin.distanceTo(n);if(c<i.near||c>i.far)return;a.push({distance:c,distanceToRay:Math.sqrt(s),point:n,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var wu=class extends ca{constructor(e=[],t=301,n,r,i,a,o,s,c,l){super(e,t,n,r,i,a,o,s,c,l),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Tu=class extends ca{constructor(e,t,n=mt,r,i,a,o=rt,s=rt,c,l=Tt,u=1){if(l!==1026&&l!==1027)throw Error(`THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat`);super({width:e,height:t,depth:u},r,i,a,o,s,l,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new ia(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},Eu=class extends Tu{constructor(e,t=mt,n=301,r,i,a=rt,o=rt,s,c=Tt){let l={width:e,height:e,depth:1},u=[l,l,l,l,l,l];super(e,e,t,n,r,i,a,o,s,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},ed=class extends ca{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},G=class e extends Cc{constructor(e=1,t=1,n=1,r=1,i=1,a=1){super(),this.type=`BoxGeometry`,this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:i,depthSegments:a};let o=this;r=Math.floor(r),i=Math.floor(i),a=Math.floor(a);let s=[],c=[],l=[],u=[],d=0,f=0;p(`z`,`y`,`x`,-1,-1,n,t,e,a,i,0),p(`z`,`y`,`x`,1,-1,n,t,-e,a,i,1),p(`x`,`z`,`y`,1,1,e,n,t,r,a,2),p(`x`,`z`,`y`,1,-1,e,n,-t,r,a,3),p(`x`,`y`,`z`,1,-1,e,t,n,r,i,4),p(`x`,`y`,`z`,-1,-1,e,t,-n,r,i,5),this.setIndex(s),this.setAttribute(`position`,new lc(c,3)),this.setAttribute(`normal`,new lc(l,3)),this.setAttribute(`uv`,new lc(u,2));function p(e,t,n,r,i,a,p,m,h,g,_){let v=a/h,y=p/g,b=a/2,x=p/2,S=m/2,C=h+1,w=g+1,T=0,E=0,D=new H;for(let a=0;a<w;a++){let o=a*y-x;for(let s=0;s<C;s++)D[e]=(s*v-b)*r,D[t]=o*i,D[n]=S,c.push(D.x,D.y,D.z),D[e]=0,D[t]=0,D[n]=m>0?1:-1,l.push(D.x,D.y,D.z),u.push(s/h),u.push(1-a/g),T+=1}for(let e=0;e<g;e++)for(let t=0;t<h;t++){let n=d+t+C*e,r=d+t+C*(e+1),i=d+(t+1)+C*(e+1),a=d+(t+1)+C*e;s.push(n,r,a),s.push(r,i,a),E+=6}o.addGroup(f,E,_),f+=E,d+=T}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},K=class e extends Cc{constructor(e=1,t=1,n=1,r=32,i=1,a=!1,o=0,s=Math.PI*2){super(),this.type=`CylinderGeometry`,this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:r,heightSegments:i,openEnded:a,thetaStart:o,thetaLength:s};let c=this;r=Math.floor(r),i=Math.floor(i);let l=[],u=[],d=[],f=[],p=0,m=[],h=n/2,g=0;(function(){let a=new H,_=new H,v=0,y=(t-e)/n;for(let c=0;c<=i;c++){let l=[],g=c/i,v=g*(t-e)+e;for(let e=0;e<=r;e++){let t=e/r,i=t*s+o,c=Math.sin(i),m=Math.cos(i);_.x=v*c,_.y=-g*n+h,_.z=v*m,u.push(_.x,_.y,_.z),a.set(c,y,m).normalize(),d.push(a.x,a.y,a.z),f.push(t,1-g),l.push(p++)}m.push(l)}for(let n=0;n<r;n++)for(let r=0;r<i;r++){let a=m[r][n],o=m[r+1][n],s=m[r+1][n+1],c=m[r][n+1];(e>0||r!==0)&&(l.push(a,o,c),v+=3),(t>0||r!==i-1)&&(l.push(o,s,c),v+=3)}c.addGroup(g,v,0),g+=v})(),a===!1&&(e>0&&_(!0),t>0&&_(!1)),this.setIndex(l),this.setAttribute(`position`,new lc(u,3)),this.setAttribute(`normal`,new lc(d,3)),this.setAttribute(`uv`,new lc(f,2));function _(n){let i=p,a=new V,m=new H,_=0,v=n===!0?e:t,y=n===!0?1:-1;for(let e=1;e<=r;e++)u.push(0,h*y,0),d.push(0,y,0),f.push(.5,.5),p++;let b=p;for(let e=0;e<=r;e++){let t=e/r*s+o,n=Math.cos(t),i=Math.sin(t);m.x=v*i,m.y=h*y,m.z=v*n,u.push(m.x,m.y,m.z),d.push(0,y,0),a.x=n*.5+.5,a.y=i*.5*y+.5,f.push(a.x,a.y),p++}for(let e=0;e<r;e++){let t=i+e,r=b+e;n===!0?l.push(r,r+1,t):l.push(r+1,r,t),_+=3}c.addGroup(g,_,n===!0?1:2),g+=_}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},td=class e extends K{constructor(e=1,t=1,n=32,r=1,i=!1,a=0,o=Math.PI*2){super(0,e,t,n,r,i,a,o),this.type=`ConeGeometry`,this.parameters={radius:e,height:t,radialSegments:n,heightSegments:r,openEnded:i,thetaStart:a,thetaLength:o}}static fromJSON(t){return new e(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},nd=class e extends Cc{constructor(e=[],t=[],n=1,r=0){super(),this.type=`PolyhedronGeometry`,this.parameters={vertices:e,indices:t,radius:n,detail:r};let i=[],a=[];(function(e){let n=new H,r=new H,i=new H;for(let a=0;a<t.length;a+=3)c(t[a+0],n),c(t[a+1],r),c(t[a+2],i),o(n,r,i,e)})(r),function(e){let t=new H;for(let n=0;n<i.length;n+=3)t.x=i[n+0],t.y=i[n+1],t.z=i[n+2],t.normalize().multiplyScalar(e),i[n+0]=t.x,i[n+1]=t.y,i[n+2]=t.z}(n),function(){let e=new H;for(let t=0;t<i.length;t+=3){e.x=i[t+0],e.y=i[t+1],e.z=i[t+2];let n=u(e)/2/Math.PI+.5,r=d(e)/Math.PI+.5;a.push(n,1-r)}(function(){let e=new H,t=new H,n=new H,r=new H,o=new V,s=new V,c=new V;for(let d=0,f=0;d<i.length;d+=9,f+=6){e.set(i[d+0],i[d+1],i[d+2]),t.set(i[d+3],i[d+4],i[d+5]),n.set(i[d+6],i[d+7],i[d+8]),o.set(a[f+0],a[f+1]),s.set(a[f+2],a[f+3]),c.set(a[f+4],a[f+5]),r.copy(e).add(t).add(n).divideScalar(3);let p=u(r);l(o,f+0,e,p),l(s,f+2,t,p),l(c,f+4,n,p)}})(),function(){for(let e=0;e<a.length;e+=6){let t=a[e+0],n=a[e+2],r=a[e+4];Math.max(t,n,r)>.9&&Math.min(t,n,r)<.1&&(t<.2&&(a[e+0]+=1),n<.2&&(a[e+2]+=1),r<.2&&(a[e+4]+=1))}}()}(),this.setAttribute(`position`,new lc(i,3)),this.setAttribute(`normal`,new lc(i.slice(),3)),this.setAttribute(`uv`,new lc(a,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function o(e,t,n,r){let i=r+1,a=[];for(let r=0;r<=i;r++){a[r]=[];let o=e.clone().lerp(n,r/i),s=t.clone().lerp(n,r/i),c=i-r;for(let e=0;e<=c;e++)e===0&&r===i?a[r][e]=o:a[r][e]=o.clone().lerp(s,e/c)}for(let e=0;e<i;e++)for(let t=0;t<2*(i-e)-1;t++){let n=Math.floor(t/2);t%2==0?(s(a[e][n+1]),s(a[e+1][n]),s(a[e][n])):(s(a[e][n+1]),s(a[e+1][n+1]),s(a[e+1][n]))}}function s(e){i.push(e.x,e.y,e.z)}function c(t,n){let r=t*3;n.x=e[r+0],n.y=e[r+1],n.z=e[r+2]}function l(e,t,n,r){r<0&&e.x===1&&(a[t]=e.x-1),n.x===0&&n.z===0&&(a[t]=r/2/Math.PI+.5)}function u(e){return Math.atan2(e.z,-e.x)}function d(e){return Math.atan2(-e.y,Math.sqrt(e.x*e.x+e.z*e.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.vertices,t.indices,t.radius,t.detail)}},rd=class{constructor(){this.type=`Curve`,this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){z(`Curve: .getPoint() not implemented.`)}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,r=this.getPoint(0),i=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),i+=n.distanceTo(r),t.push(i),r=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),r=0,i=n.length,a;a=t||e*n[i-1];let o=0,s=i-1,c;for(;o<=s;)if(r=Math.floor(o+(s-o)/2),(c=n[r]-a)<0)o=r+1;else if(c>0)s=r-1;else{s=r;break}if(r=s,n[r]===a)return r/(i-1);let l=n[r],u=n[r+1]-l,d=(a-l)/u;return(r+d)/(i-1)}getTangent(e,t){let n=e-1e-4,r=e+1e-4;n<0&&(n=0),r>1&&(r=1);let i=this.getPoint(n),a=this.getPoint(r),o=t||(i.isVector2?new V:new H);return o.copy(a).sub(i).normalize(),o}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new H,r=[],i=[],a=[],o=new H,s=new ma;for(let t=0;t<=e;t++){let n=t/e;r[t]=this.getTangentAt(n,new H)}i[0]=new H,a[0]=new H;let c=Number.MAX_VALUE,l=Math.abs(r[0].x),u=Math.abs(r[0].y),d=Math.abs(r[0].z);l<=c&&(c=l,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),o.crossVectors(r[0],n).normalize(),i[0].crossVectors(r[0],o),a[0].crossVectors(r[0],i[0]);for(let t=1;t<=e;t++){if(i[t]=i[t-1].clone(),a[t]=a[t-1].clone(),o.crossVectors(r[t-1],r[t]),o.length()>2**-52){o.normalize();let e=Math.acos(hi(r[t-1].dot(r[t]),-1,1));i[t].applyMatrix4(s.makeRotationAxis(o,e))}a[t].crossVectors(r[t],i[t])}if(t===!0){let t=Math.acos(hi(i[0].dot(i[e]),-1,1));t/=e,r[0].dot(o.crossVectors(i[0],i[e]))>0&&(t=-t);for(let n=1;n<=e;n++)i[n].applyMatrix4(s.makeRotationAxis(r[n],t*n)),a[n].crossVectors(r[n],i[n])}return{tangents:r,normals:i,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:`Curve`,generator:`Curve.toJSON`}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},id=class extends rd{constructor(e=0,t=0,n=1,r=1,i=0,a=Math.PI*2,o=!1,s=0){super(),this.isEllipseCurve=!0,this.type=`EllipseCurve`,this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=r,this.aStartAngle=i,this.aEndAngle=a,this.aClockwise=o,this.aRotation=s}getPoint(e,t=new V){let n=Math.PI*2,r=this.aEndAngle-this.aStartAngle,i=Math.abs(r)<2**-52;for(;r<0;)r+=n;for(;r>n;)r-=n;r<2**-52&&(r=i?0:n),this.aClockwise===!0&&!i&&(r===n?r=-n:r-=n);let a=this.aStartAngle+e*r,o=this.aX+this.xRadius*Math.cos(a),s=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let e=Math.cos(this.aRotation),t=Math.sin(this.aRotation),n=o-this.aX,r=s-this.aY;o=n*e-r*t+this.aX,s=n*t+r*e+this.aY}return t.set(o,s)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},ad=class extends id{constructor(e,t,n,r,i,a){super(e,t,n,n,r,i,a),this.isArcCurve=!0,this.type=`ArcCurve`}};function od(){let e=0,t=0,n=0,r=0;function i(i,a,o,s){e=i,t=o,n=-3*i+3*a-2*o-s,r=2*i-2*a+o+s}return{initCatmullRom:function(e,t,n,r,a){i(t,n,a*(n-e),a*(r-t))},initNonuniformCatmullRom:function(e,t,n,r,a,o,s){let c=(t-e)/a-(n-e)/(a+o)+(n-t)/o,l=(n-t)/o-(r-t)/(o+s)+(r-n)/s;c*=o,l*=o,i(t,n,c,l)},calc:function(i){let a=i*i,o=a*i;return e+t*i+n*a+r*o}}}var sd=new H,cd=new H,ld=new od,ud=new od,dd=new od,fd=class extends rd{constructor(e=[],t=!1,n=`centripetal`,r=.5){super(),this.isCatmullRomCurve3=!0,this.type=`CatmullRomCurve3`,this.points=e,this.closed=t,this.curveType=n,this.tension=r}getPoint(e,t=new H){let n=this.points,r=n.length,i=(r-+!this.closed)*e,a=Math.floor(i),o=i-a,s,c;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:o===0&&a===r-1&&(a=r-2,o=1),this.closed||a>0?s=n[(a-1)%r]:(cd.subVectors(n[0],n[1]).add(n[0]),s=cd);let l=n[a%r],u=n[(a+1)%r];if(this.closed||a+2<r?c=n[(a+2)%r]:(sd.subVectors(n[r-1],n[r-2]).add(n[r-1]),c=sd),this.curveType===`centripetal`||this.curveType===`chordal`){let e=this.curveType===`chordal`?.5:.25,t=s.distanceToSquared(l)**+e,n=l.distanceToSquared(u)**+e,r=u.distanceToSquared(c)**+e;n<1e-4&&(n=1),t<1e-4&&(t=n),r<1e-4&&(r=n),ld.initNonuniformCatmullRom(s.x,l.x,u.x,c.x,t,n,r),ud.initNonuniformCatmullRom(s.y,l.y,u.y,c.y,t,n,r),dd.initNonuniformCatmullRom(s.z,l.z,u.z,c.z,t,n,r)}else this.curveType===`catmullrom`&&(ld.initCatmullRom(s.x,l.x,u.x,c.x,this.tension),ud.initCatmullRom(s.y,l.y,u.y,c.y,this.tension),dd.initCatmullRom(s.z,l.z,u.z,c.z,this.tension));return t.set(ld.calc(o),ud.calc(o),dd.calc(o)),t}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(n.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let n=this.points[t];e.points.push(n.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(new H().fromArray(n))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function pd(e,t,n,r,i){let a=(r-t)*.5,o=(i-n)*.5,s=e*e,c=e*s;return(2*n-2*r+a+o)*c+(-3*n+3*r-2*a-o)*s+a*e+n}function md(e,t,n,r){return function(e,t){let n=1-e;return n*n*t}(e,t)+2*(1-e)*e*n+e*e*r}function hd(e,t,n,r,i){return function(e,t){let n=1-e;return n*n*n*t}(e,t)+function(e,t){let n=1-e;return 3*n*n*e*t}(e,n)+3*(1-e)*e*e*r+e*e*e*i}var gd=class extends rd{constructor(e=new V,t=new V,n=new V,r=new V){super(),this.isCubicBezierCurve=!0,this.type=`CubicBezierCurve`,this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new V){let n=this.v0,r=this.v1,i=this.v2,a=this.v3;return t.set(hd(e,n.x,r.x,i.x,a.x),hd(e,n.y,r.y,i.y,a.y)),t}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},_d=class extends rd{constructor(e=new H,t=new H,n=new H,r=new H){super(),this.isCubicBezierCurve3=!0,this.type=`CubicBezierCurve3`,this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new H){let n=this.v0,r=this.v1,i=this.v2,a=this.v3;return t.set(hd(e,n.x,r.x,i.x,a.x),hd(e,n.y,r.y,i.y,a.y),hd(e,n.z,r.z,i.z,a.z)),t}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},vd=class extends rd{constructor(e=new V,t=new V){super(),this.isLineCurve=!0,this.type=`LineCurve`,this.v1=e,this.v2=t}getPoint(e,t=new V){return e===1?t.copy(this.v2):(t.copy(this.v2).sub(this.v1),t.multiplyScalar(e).add(this.v1)),t}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new V){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},yd=class extends rd{constructor(e=new H,t=new H){super(),this.isLineCurve3=!0,this.type=`LineCurve3`,this.v1=e,this.v2=t}getPoint(e,t=new H){return e===1?t.copy(this.v2):(t.copy(this.v2).sub(this.v1),t.multiplyScalar(e).add(this.v1)),t}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new H){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},bd=class extends rd{constructor(e=new V,t=new V,n=new V){super(),this.isQuadraticBezierCurve=!0,this.type=`QuadraticBezierCurve`,this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new V){let n=this.v0,r=this.v1,i=this.v2;return t.set(md(e,n.x,r.x,i.x),md(e,n.y,r.y,i.y)),t}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},xd=class extends rd{constructor(e=new H,t=new H,n=new H){super(),this.isQuadraticBezierCurve3=!0,this.type=`QuadraticBezierCurve3`,this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new H){let n=this.v0,r=this.v1,i=this.v2;return t.set(md(e,n.x,r.x,i.x),md(e,n.y,r.y,i.y),md(e,n.z,r.z,i.z)),t}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Sd=class extends rd{constructor(e=[]){super(),this.isSplineCurve=!0,this.type=`SplineCurve`,this.points=e}getPoint(e,t=new V){let n=this.points,r=(n.length-1)*e,i=Math.floor(r),a=r-i,o=n[i===0?i:i-1],s=n[i],c=n[i>n.length-2?n.length-1:i+1],l=n[i>n.length-3?n.length-1:i+2];return t.set(pd(a,o.x,s.x,c.x,l.x),pd(a,o.y,s.y,c.y,l.y)),t}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(n.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let n=this.points[t];e.points.push(n.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(new V().fromArray(n))}return this}},Cd=Object.freeze({__proto__:null,ArcCurve:ad,CatmullRomCurve3:fd,CubicBezierCurve:gd,CubicBezierCurve3:_d,EllipseCurve:id,LineCurve:vd,LineCurve3:yd,QuadraticBezierCurve:bd,QuadraticBezierCurve3:xd,SplineCurve:Sd}),wd=class extends rd{constructor(){super(),this.type=`CurvePath`,this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?`LineCurve`:`LineCurve3`;this.curves.push(new Cd[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),r=this.getCurveLengths(),i=0;for(;i<r.length;){if(r[i]>=n){let e=r[i]-n,a=this.curves[i],o=a.getLength(),s=o===0?0:1-e/o;return a.getPointAt(s,t)}i++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,r=this.curves.length;n<r;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let r=0,i=this.curves;r<i.length;r++){let a=i[r],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,s=a.getPoints(o);for(let e=0;e<s.length;e++){let r=s[e];n&&n.equals(r)||(t.push(r),n=r)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let n=e.curves[t];this.curves.push(n.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let n=this.curves[t];e.curves.push(n.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let n=e.curves[t];this.curves.push(new Cd[n.type]().fromJSON(n))}return this.cacheLengths=null,this}},Td=class extends wd{constructor(e){super(),this.type=`Path`,this.currentPoint=new V,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new vd(this.currentPoint.clone(),new V(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,r){let i=new bd(this.currentPoint.clone(),new V(e,t),new V(n,r));return this.curves.push(i),this.currentPoint.set(n,r),this}bezierCurveTo(e,t,n,r,i,a){let o=new gd(this.currentPoint.clone(),new V(e,t),new V(n,r),new V(i,a));return this.curves.push(o),this.currentPoint.set(i,a),this}splineThru(e){let t=new Sd([this.currentPoint.clone()].concat(e));return this.curves.push(t),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,r,i,a){let o=this.currentPoint.x,s=this.currentPoint.y;return this.absarc(e+o,t+s,n,r,i,a),this}absarc(e,t,n,r,i,a){return this.absellipse(e,t,n,n,r,i,a),this}ellipse(e,t,n,r,i,a,o,s){let c=this.currentPoint.x,l=this.currentPoint.y;return this.absellipse(e+c,t+l,n,r,i,a,o,s),this}absellipse(e,t,n,r,i,a,o,s){let c=new id(e,t,n,r,i,a,o,s);if(this.curves.length>0){let e=c.getPoint(0);e.equals(this.currentPoint)||this.lineTo(e.x,e.y)}this.curves.push(c);let l=c.getPoint(1);return this.currentPoint.copy(l),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Ed=class extends Td{constructor(e){super(e),this.uuid=mi(),this.type=`Shape`,this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,r=this.holes.length;n<r;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let n=e.holes[t];this.holes.push(n.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let n=this.holes[t];e.holes.push(n.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let n=e.holes[t];this.holes.push(new Td().fromJSON(n))}return this}};function ef(e,t,n=2){let r=t&&t.length,i=r?t[0]*n:e.length,a=tf(e,0,i,n,!0),o=[],s,c,l;if(!a||a.next===a.prev)return o;if(r&&(a=function(e,t,n,r){let i=[];for(let n=0,a=t.length;n<a;n++){let o=tf(e,t[n]*r,n<a-1?t[n+1]*r:e.length,r,!1);o===o.next&&(o.steiner=!0),i.push(pf(o))}i.sort(lf);for(let e=0;e<i.length;e++)n=uf(i[e],n);return n}(e,t,a,n)),e.length>80*n){s=e[0],c=e[1];let t=s,r=c;for(let a=n;a<i;a+=n){let n=e[a],i=e[a+1];n<s&&(s=n),i<c&&(c=i),n>t&&(t=n),i>r&&(r=i)}l=Math.max(t-s,r-c),l=l===0?0:32767/l}return rf(a,o,n,s,c,l,0),o}function tf(e,t,n,r,i){let a;if(i===function(e,t,n,r){let i=0;for(let a=t,o=n-r;a<n;a+=r)i+=(e[o]-e[a])*(e[a+1]+e[o+1]),o=a;return i}(e,t,n,r)>0)for(let i=t;i<n;i+=r)a=wf(i/r|0,e[i],e[i+1],a);else for(let i=n-r;i>=t;i-=r)a=wf(i/r|0,e[i],e[i+1],a);return a&&vf(a,a.next)&&(Tf(a),a=a.next),a}function nf(e,t){if(!e)return e;t||=e;let n=e,r;do if(r=!1,!n.steiner&&(vf(n,n.next)||_f(n.prev,n,n.next)===0)){if(Tf(n),(n=t=n.prev)===n.next)break;r=!0}else n=n.next;while(r||n!==t);return t}function rf(e,t,n,r,i,a,o){if(!e)return;!o&&a&&function(e,t,n,r){let i=e;do i.z===0&&(i.z=ff(i.x,i.y,t,n,r)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==e);i.prevZ.nextZ=null,i.prevZ=null,function(e){let t,n=1;do{let r=e,i;e=null;let a=null;for(t=0;r;){t++;let o=r,s=0;for(let e=0;e<n&&(s++,o=o.nextZ);e++);let c=n;for(;s>0||c>0&&o;)s!==0&&(c===0||!o||r.z<=o.z)?(i=r,r=r.nextZ,s--):(i=o,o=o.nextZ,c--),a?a.nextZ=i:e=i,i.prevZ=a,a=i;r=o}a.nextZ=null,n*=2}while(t>1);return e}(i)}(e,r,i,a);let s=e;for(;e.prev!==e.next;){let c=e.prev,l=e.next;if(a?of(e,r,i,a):af(e))t.push(c.i,e.i,l.i),Tf(e),e=l.next,s=l.next;else if((e=l)===s){o?o===1?(e=sf(nf(e),t),rf(e,t,n,r,i,a,2)):o===2&&cf(e,t,n,r,i,a):rf(nf(e),t,n,r,i,a,1);break}}}function af(e){let t=e.prev,n=e.next;if(_f(t,e,n)>=0)return!1;let r=t.x,i=e.x,a=n.x,o=t.y,s=e.y,c=n.y,l=Math.min(r,i,a),u=Math.min(o,s,c),d=Math.max(r,i,a),f=Math.max(o,s,c),p=n.next;for(;p!==t;){if(p.x>=l&&p.x<=d&&p.y>=u&&p.y<=f&&hf(r,o,i,s,a,c,p.x,p.y)&&_f(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function of(e,t,n,r){let i=e.prev,a=e.next;if(_f(i,e,a)>=0)return!1;let o=i.x,s=e.x,c=a.x,l=i.y,u=e.y,d=a.y,f=Math.min(o,s,c),p=Math.min(l,u,d),m=Math.max(o,s,c),h=Math.max(l,u,d),g=ff(f,p,t,n,r),_=ff(m,h,t,n,r),v=e.prevZ,y=e.nextZ;for(;v&&v.z>=g&&y&&y.z<=_;){if(v.x>=f&&v.x<=m&&v.y>=p&&v.y<=h&&v!==i&&v!==a&&hf(o,l,s,u,c,d,v.x,v.y)&&_f(v.prev,v,v.next)>=0||(v=v.prevZ,y.x>=f&&y.x<=m&&y.y>=p&&y.y<=h&&y!==i&&y!==a&&hf(o,l,s,u,c,d,y.x,y.y)&&_f(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;v&&v.z>=g;){if(v.x>=f&&v.x<=m&&v.y>=p&&v.y<=h&&v!==i&&v!==a&&hf(o,l,s,u,c,d,v.x,v.y)&&_f(v.prev,v,v.next)>=0)return!1;v=v.prevZ}for(;y&&y.z<=_;){if(y.x>=f&&y.x<=m&&y.y>=p&&y.y<=h&&y!==i&&y!==a&&hf(o,l,s,u,c,d,y.x,y.y)&&_f(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function sf(e,t){let n=e;do{let r=n.prev,i=n.next.next;!vf(r,i)&&yf(r,n,n.next,i)&&Sf(r,i)&&Sf(i,r)&&(t.push(r.i,n.i,i.i),Tf(n),Tf(n.next),n=e=i),n=n.next}while(n!==e);return nf(n)}function cf(e,t,n,r,i,a){let o=e;do{let e=o.next.next;for(;e!==o.prev;){if(o.i!==e.i&&gf(o,e)){let s=Cf(o,e);o=nf(o,o.next),s=nf(s,s.next),rf(o,t,n,r,i,a,0),rf(s,t,n,r,i,a,0);return}e=e.next}o=o.next}while(o!==e)}function lf(e,t){let n=e.x-t.x;return n===0&&(n=e.y-t.y)===0&&(n=(e.next.y-e.y)/(e.next.x-e.x)-(t.next.y-t.y)/(t.next.x-t.x)),n}function uf(e,t){let n=function(e,t){let n=t,r=e.x,i=e.y,a=-1/0,o;if(vf(e,n))return n;do{if(vf(e,n.next))return n.next;if(i<=n.y&&i>=n.next.y&&n.next.y!==n.y){let e=n.x+(i-n.y)*(n.next.x-n.x)/(n.next.y-n.y);if(e<=r&&e>a&&(a=e,o=n.x<n.next.x?n:n.next,e===r))return o}n=n.next}while(n!==t);if(!o)return null;let s=o,c=o.x,l=o.y,u=1/0;n=o;do{if(r>=n.x&&n.x>=c&&r!==n.x&&mf(i<l?r:a,i,c,l,i<l?a:r,i,n.x,n.y)){let t=Math.abs(i-n.y)/(r-n.x);Sf(n,e)&&(t<u||t===u&&(n.x>o.x||n.x===o.x&&df(o,n)))&&(o=n,u=t)}n=n.next}while(n!==s);return o}(e,t);if(!n)return t;let r=Cf(n,e);return nf(r,r.next),nf(n,n.next)}function df(e,t){return _f(e.prev,e,t.prev)<0&&_f(t.next,e,e.next)<0}function ff(e,t,n,r,i){return e=(e-n)*i|0,t=(t-r)*i|0,e=(e|e<<8)&0xff00ff,e=(e|e<<4)&0xf0f0f0f,e=(e|e<<2)&858993459,e=(e|e<<1)&0x55555555,t=(t|t<<8)&0xff00ff,t=(t|t<<4)&0xf0f0f0f,t=(t|t<<2)&858993459,t=(t|t<<1)&0x55555555,e|t<<1}function pf(e){let t=e,n=e;do(t.x<n.x||t.x===n.x&&t.y<n.y)&&(n=t),t=t.next;while(t!==e);return n}function mf(e,t,n,r,i,a,o,s){return(i-o)*(t-s)>=(e-o)*(a-s)&&(e-o)*(r-s)>=(n-o)*(t-s)&&(n-o)*(a-s)>=(i-o)*(r-s)}function hf(e,t,n,r,i,a,o,s){return(e!==o||t!==s)&&mf(e,t,n,r,i,a,o,s)}function gf(e,t){return e.next.i!==t.i&&e.prev.i!==t.i&&!function(e,t){let n=e;do{if(n.i!==e.i&&n.next.i!==e.i&&n.i!==t.i&&n.next.i!==t.i&&yf(n,n.next,e,t))return!0;n=n.next}while(n!==e);return!1}(e,t)&&(Sf(e,t)&&Sf(t,e)&&function(e,t){let n=e,r=!1,i=(e.x+t.x)/2,a=(e.y+t.y)/2;do n.y>a!=n.next.y>a&&n.next.y!==n.y&&i<(n.next.x-n.x)*(a-n.y)/(n.next.y-n.y)+n.x&&(r=!r),n=n.next;while(n!==e);return r}(e,t)&&(_f(e.prev,e,t.prev)||_f(e,t.prev,t))||vf(e,t)&&_f(e.prev,e,e.next)>0&&_f(t.prev,t,t.next)>0)}function _f(e,t,n){return(t.y-e.y)*(n.x-t.x)-(t.x-e.x)*(n.y-t.y)}function vf(e,t){return e.x===t.x&&e.y===t.y}function yf(e,t,n,r){let i=xf(_f(e,t,n)),a=xf(_f(e,t,r)),o=xf(_f(n,r,e)),s=xf(_f(n,r,t));return!!(i!==a&&o!==s||i===0&&bf(e,n,t)||a===0&&bf(e,r,t)||o===0&&bf(n,e,r)||s===0&&bf(n,t,r))}function bf(e,t,n){return t.x<=Math.max(e.x,n.x)&&t.x>=Math.min(e.x,n.x)&&t.y<=Math.max(e.y,n.y)&&t.y>=Math.min(e.y,n.y)}function xf(e){return e>0?1:e<0?-1:0}function Sf(e,t){return _f(e.prev,e,e.next)<0?_f(e,t,e.next)>=0&&_f(e,e.prev,t)>=0:_f(e,t,e.prev)<0||_f(e,e.next,t)<0}function Cf(e,t){let n=Ef(e.i,e.x,e.y),r=Ef(t.i,t.x,t.y),i=e.next,a=t.prev;return e.next=t,t.prev=e,n.next=i,i.prev=n,r.next=n,n.prev=r,a.next=r,r.prev=a,r}function wf(e,t,n,r){let i=Ef(e,t,n);return r?(i.next=r.next,i.prev=r,r.next.prev=i,r.next=i):(i.prev=i,i.next=i),i}function Tf(e){e.next.prev=e.prev,e.prev.next=e.next,e.prevZ&&(e.prevZ.nextZ=e.nextZ),e.nextZ&&(e.nextZ.prevZ=e.prevZ)}function Ef(e,t,n){return{i:e,x:t,y:n,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}var ep=class{static triangulate(e,t,n=2){return ef(e,t,n)}},tp=class e{static area(e){let t=e.length,n=0;for(let r=t-1,i=0;i<t;r=i++)n+=e[r].x*e[i].y-e[i].x*e[r].y;return n*.5}static isClockWise(t){return e.area(t)<0}static triangulateShape(e,t){let n=[],r=[],i=[];np(e),rp(n,e);let a=e.length;t.forEach(np);for(let e=0;e<t.length;e++)r.push(a),a+=t[e].length,rp(n,t[e]);let o=ep.triangulate(n,r);for(let e=0;e<o.length;e+=3)i.push(o.slice(e,e+3));return i}};function np(e){let t=e.length;t>2&&e[t-1].equals(e[0])&&e.pop()}function rp(e,t){for(let n=0;n<t.length;n++)e.push(t[n].x),e.push(t[n].y)}var ip=class e extends Cc{constructor(e=new Ed([new V(.5,.5),new V(-.5,.5),new V(-.5,-.5),new V(.5,-.5)]),t={}){super(),this.type=`ExtrudeGeometry`,this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,r=[],i=[];for(let t=0,n=e.length;t<n;t++)a(e[t]);this.setAttribute(`position`,new lc(r,3)),this.setAttribute(`uv`,new lc(i,2)),this.computeVertexNormals();function a(e){let a=[],o=t.curveSegments===void 0?12:t.curveSegments,s=t.steps===void 0?1:t.steps,c=t.depth===void 0?1:t.depth,l=t.bevelEnabled===void 0||t.bevelEnabled,u=t.bevelThickness===void 0?.2:t.bevelThickness,d=t.bevelSize===void 0?u-.1:t.bevelSize,f=t.bevelOffset===void 0?0:t.bevelOffset,p=t.bevelSegments===void 0?3:t.bevelSegments,m=t.extrudePath,h=t.UVGenerator===void 0?ap:t.UVGenerator,g,_=!1,v,y,b,x;if(m){g=m.getSpacedPoints(s),_=!0,l=!1;let e=m.isCatmullRomCurve3?m.closed:!1;v=m.computeFrenetFrames(s,e),y=new H,b=new H,x=new H}l||(f=d=u=p=0);let S=e.extractPoints(o),C=S.shape,w=S.holes;tp.isClockWise(C)||(C=C.reverse());for(let e=0,t=w.length;e<t;e++){let t=w[e];tp.isClockWise(t)&&(w[e]=t.reverse())}function T(e){let t=e[0];for(let n=1;n<=e.length;n++){let r=n%e.length,i=e[r],a=i.x-t.x,o=i.y-t.y,s=a*a+o*o,c=Math.max(Math.abs(i.x),Math.abs(i.y),Math.abs(t.x),Math.abs(t.y));s<=10000000000000001e-36*c*c?(e.splice(r,1),n--):t=i}}T(C),w.forEach(T);let E=w.length,D=C;for(let e=0;e<E;e++){let t=w[e];C=C.concat(t)}function O(e,t,n){return t||B(`ExtrudeGeometry: vec does not exist`),e.clone().addScaledVector(t,n)}let k=C.length;function A(e,t,n){let r,i,a,o=e.x-t.x,s=e.y-t.y,c=n.x-e.x,l=n.y-e.y,u=o*o+s*s,d=o*l-s*c;if(Math.abs(d)>2**-52){let d=Math.sqrt(u),f=Math.sqrt(c*c+l*l),p=t.x-s/d,m=t.y+o/d,h=n.x-l/f,g=n.y+c/f,_=((h-p)*l-(g-m)*c)/(o*l-s*c);r=p+o*_-e.x,i=m+s*_-e.y;let v=r*r+i*i;if(v<=2)return new V(r,i);a=Math.sqrt(v/2)}else{let e=!1;o>2**-52?c>2**-52&&(e=!0):o<-(2**-52)?c<-(2**-52)&&(e=!0):Math.sign(s)===Math.sign(l)&&(e=!0),e?(r=-s,i=o,a=Math.sqrt(u)):(r=o,i=s,a=Math.sqrt(u/2))}return new V(r/a,i/a)}let j=[];for(let e=0,t=D.length,n=t-1,r=e+1;e<t;e++,n++,r++)n===t&&(n=0),r===t&&(r=0),j[e]=A(D[e],D[n],D[r]);let ee=[],M,te=j.concat();for(let e=0,t=E;e<t;e++){let t=w[e];M=[];for(let e=0,n=t.length,r=n-1,i=e+1;e<n;e++,r++,i++)r===n&&(r=0),i===n&&(i=0),M[e]=A(t[e],t[r],t[i]);ee.push(M),te=te.concat(M)}let ne;if(p===0)ne=tp.triangulateShape(D,w);else{let e=[],t=[];for(let n=0;n<p;n++){let r=n/p,i=u*Math.cos(r*Math.PI/2),a=d*Math.sin(r*Math.PI/2)+f;for(let t=0,n=D.length;t<n;t++){let n=O(D[t],j[t],a);ae(n.x,n.y,-i),r===0&&e.push(n)}for(let e=0,n=E;e<n;e++){let n=w[e];M=ee[e];let o=[];for(let e=0,t=n.length;e<t;e++){let t=O(n[e],M[e],a);ae(t.x,t.y,-i),r===0&&o.push(t)}r===0&&t.push(o)}}ne=tp.triangulateShape(e,t)}let N=ne.length,re=d+f;for(let e=0;e<k;e++){let t=l?O(C[e],te[e],re):C[e];_?(b.copy(v.normals[0]).multiplyScalar(t.x),y.copy(v.binormals[0]).multiplyScalar(t.y),x.copy(g[0]).add(b).add(y),ae(x.x,x.y,x.z)):ae(t.x,t.y,0)}for(let e=1;e<=s;e++)for(let t=0;t<k;t++){let n=l?O(C[t],te[t],re):C[t];_?(b.copy(v.normals[e]).multiplyScalar(n.x),y.copy(v.binormals[e]).multiplyScalar(n.y),x.copy(g[e]).add(b).add(y),ae(x.x,x.y,x.z)):ae(n.x,n.y,c/s*e)}for(let e=p-1;e>=0;e--){let t=e/p,n=u*Math.cos(t*Math.PI/2),r=d*Math.sin(t*Math.PI/2)+f;for(let e=0,t=D.length;e<t;e++){let t=O(D[e],j[e],r);ae(t.x,t.y,c+n)}for(let e=0,t=w.length;e<t;e++){let t=w[e];M=ee[e];for(let e=0,i=t.length;e<i;e++){let i=O(t[e],M[e],r);_?ae(i.x,i.y+g[s-1].y,g[s-1].x+n):ae(i.x,i.y,c+n)}}}(function(){let e=r.length/3;if(l){let e=0,t=k*e;for(let e=0;e<N;e++){let n=ne[e];oe(n[2]+t,n[1]+t,n[0]+t)}e=s+p*2,t=k*e;for(let e=0;e<N;e++){let n=ne[e];oe(n[0]+t,n[1]+t,n[2]+t)}}else{for(let e=0;e<N;e++){let t=ne[e];oe(t[2],t[1],t[0])}for(let e=0;e<N;e++){let t=ne[e];oe(t[0]+k*s,t[1]+k*s,t[2]+k*s)}}n.addGroup(e,r.length/3-e,0)})(),function(){let e=r.length/3,t=0;ie(D,t),t+=D.length;for(let e=0,n=w.length;e<n;e++){let n=w[e];ie(n,t),t+=n.length}n.addGroup(e,r.length/3-e,1)}();function ie(e,t){let n=e.length;for(;--n>=0;){let r=n,i=n-1;i<0&&(i=e.length-1);for(let e=0,n=s+p*2;e<n;e++){let n=k*e,a=k*(e+1);se(t+r+n,t+i+n,t+i+a,t+r+a)}}}function ae(e,t,n){a.push(e),a.push(t),a.push(n)}function oe(e,t,i){P(e),P(t),P(i);let a=r.length/3,o=h.generateTopUV(n,r,a-3,a-2,a-1);ce(o[0]),ce(o[1]),ce(o[2])}function se(e,t,i,a){P(e),P(t),P(a),P(t),P(i),P(a);let o=r.length/3,s=h.generateSideWallUV(n,r,o-6,o-3,o-2,o-1);ce(s[0]),ce(s[1]),ce(s[3]),ce(s[1]),ce(s[2]),ce(s[3])}function P(e){r.push(a[e*3+0]),r.push(a[e*3+1]),r.push(a[e*3+2])}function ce(e){i.push(e.x),i.push(e.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return function(e,t,n){if(n.shapes=[],Array.isArray(e))for(let t=0,r=e.length;t<r;t++){let r=e[t];n.shapes.push(r.uuid)}else n.shapes.push(e.uuid);return n.options=Object.assign({},t),t.extrudePath!==void 0&&(n.options.extrudePath=t.extrudePath.toJSON()),n}(this.parameters.shapes,this.parameters.options,e)}static fromJSON(t,n){let r=[];for(let e=0,i=t.shapes.length;e<i;e++){let i=n[t.shapes[e]];r.push(i)}let i=t.options.extrudePath;return i!==void 0&&(t.options.extrudePath=new Cd[i.type]().fromJSON(i)),new e(r,t.options)}},ap={generateTopUV:function(e,t,n,r,i){let a=t[n*3],o=t[n*3+1],s=t[r*3],c=t[r*3+1],l=t[i*3],u=t[i*3+1];return[new V(a,o),new V(s,c),new V(l,u)]},generateSideWallUV:function(e,t,n,r,i,a){let o=t[n*3],s=t[n*3+1],c=t[n*3+2],l=t[r*3],u=t[r*3+1],d=t[r*3+2],f=t[i*3],p=t[i*3+1],m=t[i*3+2],h=t[a*3],g=t[a*3+1],_=t[a*3+2];return Math.abs(s-u)<Math.abs(o-l)?[new V(o,1-c),new V(l,1-d),new V(f,1-m),new V(h,1-_)]:[new V(s,1-c),new V(u,1-d),new V(p,1-m),new V(g,1-_)]}},op=class e extends nd{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,r=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1];super(r,[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1],e,t),this.type=`IcosahedronGeometry`,this.parameters={radius:e,detail:t}}static fromJSON(t){return new e(t.radius,t.detail)}},sp=class e extends nd{constructor(e=1,t=0){super([1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2],e,t),this.type=`OctahedronGeometry`,this.parameters={radius:e,detail:t}}static fromJSON(t){return new e(t.radius,t.detail)}},cp=class e extends Cc{constructor(e=1,t=1,n=1,r=1){super(),this.type=`PlaneGeometry`,this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let i=e/2,a=t/2,o=Math.floor(n),s=Math.floor(r),c=o+1,l=s+1,u=e/o,d=t/s,f=[],p=[],m=[],h=[];for(let e=0;e<l;e++){let t=e*d-a;for(let n=0;n<c;n++){let r=n*u-i;p.push(r,-t,0),m.push(0,0,1),h.push(n/o),h.push(1-e/s)}}for(let e=0;e<s;e++)for(let t=0;t<o;t++){let n=t+c*e,r=t+c*(e+1),i=t+1+c*(e+1),a=t+1+c*e;f.push(n,r,a),f.push(r,i,a)}this.setIndex(f),this.setAttribute(`position`,new lc(p,3)),this.setAttribute(`normal`,new lc(m,3)),this.setAttribute(`uv`,new lc(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.widthSegments,t.heightSegments)}},lp=class e extends Cc{constructor(e=.5,t=1,n=32,r=1,i=0,a=Math.PI*2){super(),this.type=`RingGeometry`,this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:r,thetaStart:i,thetaLength:a},n=Math.max(3,n),r=Math.max(1,r);let o=[],s=[],c=[],l=[],u=e,d=(t-e)/r,f=new H,p=new V;for(let e=0;e<=r;e++){for(let e=0;e<=n;e++){let r=i+e/n*a;f.x=u*Math.cos(r),f.y=u*Math.sin(r),s.push(f.x,f.y,f.z),c.push(0,0,1),p.x=(f.x/t+1)/2,p.y=(f.y/t+1)/2,l.push(p.x,p.y)}u+=d}for(let e=0;e<r;e++){let t=e*(n+1);for(let e=0;e<n;e++){let r=e+t,i=r+n+1,a=r+n+2,s=r+1;o.push(r,i,s),o.push(i,a,s)}}this.setIndex(o),this.setAttribute(`position`,new lc(s,3)),this.setAttribute(`normal`,new lc(c,3)),this.setAttribute(`uv`,new lc(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}},up=class e extends Cc{constructor(e=1,t=32,n=16,r=0,i=Math.PI*2,a=0,o=Math.PI){super(),this.type=`SphereGeometry`,this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:r,phiLength:i,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let s=Math.min(a+o,Math.PI),c=0,l=[],u=new H,d=new H,f=[],p=[],m=[],h=[];for(let f=0;f<=n;f++){let g=[],_=f/n,v=a+_*o,y=e*Math.cos(v),b=Math.sqrt(e*e-y*y),x=0;f===0&&a===0?x=.5/t:f===n&&s===Math.PI&&(x=-.5/t);for(let e=0;e<=t;e++){let n=e/t,a=r+n*i;u.x=-b*Math.cos(a),u.y=y,u.z=b*Math.sin(a),p.push(u.x,u.y,u.z),d.copy(u).normalize(),m.push(d.x,d.y,d.z),h.push(n+x,1-_),g.push(c++)}l.push(g)}for(let e=0;e<n;e++)for(let r=0;r<t;r++){let t=l[e][r+1],i=l[e][r],o=l[e+1][r],c=l[e+1][r+1];(e!==0||a>0)&&f.push(t,i,c),(e!==n-1||s<Math.PI)&&f.push(i,o,c)}this.setIndex(f),this.setAttribute(`position`,new lc(p,3)),this.setAttribute(`normal`,new lc(m,3)),this.setAttribute(`uv`,new lc(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}},dp=class e extends Cc{constructor(e=1,t=.4,n=12,r=48,i=Math.PI*2,a=0,o=Math.PI*2){super(),this.type=`TorusGeometry`,this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:r,arc:i,thetaStart:a,thetaLength:o},n=Math.floor(n),r=Math.floor(r);let s=[],c=[],l=[],u=[],d=new H,f=new H,p=new H;for(let s=0;s<=n;s++){let m=a+s/n*o;for(let a=0;a<=r;a++){let o=a/r*i;f.x=(e+t*Math.cos(m))*Math.cos(o),f.y=(e+t*Math.cos(m))*Math.sin(o),f.z=t*Math.sin(m),c.push(f.x,f.y,f.z),d.x=e*Math.cos(o),d.y=e*Math.sin(o),p.subVectors(f,d).normalize(),l.push(p.x,p.y,p.z),u.push(a/r),u.push(s/n)}}for(let e=1;e<=n;e++)for(let t=1;t<=r;t++){let n=(r+1)*e+t-1,i=(r+1)*(e-1)+t-1,a=(r+1)*(e-1)+t,o=(r+1)*e+t;s.push(n,i,o),s.push(i,a,o)}this.setIndex(s),this.setAttribute(`position`,new lc(c,3)),this.setAttribute(`normal`,new lc(l,3)),this.setAttribute(`uv`,new lc(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};function fp(e){let t={};for(let n in e){t[n]={};for(let r in e[n]){let i=e[n][r];if(mp(i))i.isRenderTargetTexture?(z(`UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms().`),t[n][r]=null):t[n][r]=i.clone();else if(Array.isArray(i)){if(mp(i[0])){let e=[];for(let t=0,n=i.length;t<n;t++)e[t]=i[t].clone();t[n][r]=e}else t[n][r]=i.slice()}else t[n][r]=i}}return t}function pp(e){let t={};for(let n=0;n<e.length;n++){let r=fp(e[n]);for(let e in r)t[e]=r[e]}return t}function mp(e){return e&&(e.isColor||e.isMatrix3||e.isMatrix4||e.isVector2||e.isVector3||e.isVector4||e.isTexture||e.isQuaternion)}function hp(e){let t=e.getRenderTarget();return t===null?e.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Ti.workingColorSpace}var gp={clone:fp,merge:pp},_p=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,vp=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,yp=class extends nl{constructor(e){super(),this.isShaderMaterial=!0,this.type=`ShaderMaterial`,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=_p,this.fragmentShader=vp,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=fp(e.uniforms),this.uniformsGroups=function(e){let t=[];for(let n=0;n<e.length;n++)t.push(e[n].clone());return t}(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let n in this.uniforms){let r=this.uniforms[n].value;r&&r.isTexture?t.uniforms[n]={type:`t`,value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[n]={type:`c`,value:r.getHex()}:r&&r.isVector2?t.uniforms[n]={type:`v2`,value:r.toArray()}:r&&r.isVector3?t.uniforms[n]={type:`v3`,value:r.toArray()}:r&&r.isVector4?t.uniforms[n]={type:`v4`,value:r.toArray()}:r&&r.isMatrix3?t.uniforms[n]={type:`m3`,value:r.toArray()}:r&&r.isMatrix4?t.uniforms[n]={type:`m4`,value:r.toArray()}:t.uniforms[n]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let e in this.extensions)this.extensions[e]===!0&&(n[e]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let r=e.uniforms[n];switch(this.uniforms[n]={},r.type){case`t`:this.uniforms[n].value=t[r.value]||null;break;case`c`:this.uniforms[n].value=new W().setHex(r.value);break;case`v2`:this.uniforms[n].value=new V().fromArray(r.value);break;case`v3`:this.uniforms[n].value=new H().fromArray(r.value);break;case`v4`:this.uniforms[n].value=new la().fromArray(r.value);break;case`m3`:this.uniforms[n].value=new U().fromArray(r.value);break;case`m4`:this.uniforms[n].value=new ma().fromArray(r.value);break;default:this.uniforms[n].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let t in e.extensions)this.extensions[t]=e.extensions[t];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},bp=class extends yp{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type=`RawShaderMaterial`}},xp=class extends nl{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type=`MeshDepthMaterial`,this.depthPacking=Sr,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Sp=class extends nl{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type=`MeshDistanceMaterial`,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Cp(e,t){return!e||e.constructor===t?e:typeof t.BYTES_PER_ELEMENT==`number`?new t(e):Array.prototype.slice.call(e)}function wp(e){return e!==void 0&&e.inTangents!==void 0&&e.outTangents!==void 0}var Tp=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r===void 0?new t.constructor(n):r,this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],i=t[n-1];e:{t:{let a;n:{r:if(!(e<r)){for(let a=n+2;;){if(r===void 0){if(e<i)break r;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(i=r,r=t[++n],e<r)break t}a=t.length;break n}if(!(e>=i)){let o=t[1];e<o&&(n=2,i=o);for(let a=n-2;;){if(i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===a)break;if(r=i,i=t[--n-1],e>=i)break t}a=n,n=0;break n}break e}for(;n<a;){let r=n+a>>>1;e<t[r]?a=r:n=r+1}if(r=t[n],(i=t[n-1])===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,i,r)}return this.interpolate_(n,i,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,i=e*r;for(let e=0;e!==r;++e)t[e]=n[i+e];return t}interpolate_(){throw Error(`THREE.Interpolant: Call to abstract method.`)}intervalChanged_(){}},Ep=class extends Tp{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:yr,endingEnd:yr}}intervalChanged_(e,t,n){let r=this.parameterPositions,i=e-2,a=e+1,o=r[i],s=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case br:i=e,o=2*t-n;break;case xr:i=r.length-2,o=t+r[i]-r[i+1];break;default:i=e,o=n}if(s===void 0)switch(this.getSettings_().endingEnd){case br:a=e,s=2*n-t;break;case xr:a=1,s=n+r[1]-r[0];break;default:a=e-1,s=t}let c=(n-t)*.5,l=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(s-n),this._offsetPrev=i*l,this._offsetNext=a*l}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-t)/(r-t),m=p*p,h=m*p,g=-d*h+2*d*m-d*p,_=(1+d)*h+(-1.5-2*d)*m+(-.5+d)*p+1,v=(-1-f)*h+(1.5+f)*m+.5*p,y=f*h-f*m;for(let e=0;e!==o;++e)i[e]=g*a[l+e]+_*a[c+e]+v*a[s+e]+y*a[u+e];return i}},em=class extends Tp{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=(n-t)/(r-t),u=1-l;for(let e=0;e!==o;++e)i[e]=a[c+e]*u+a[s+e]*l;return i}},tm=class extends Tp{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},nm=class extends Tp{interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this.inTangents,u=this.outTangents;if(!l||!u){let e=(n-t)/(r-t),l=1-e;for(let t=0;t!==o;++t)i[t]=a[c+t]*l+a[s+t]*e;return i}let d=o*2,f=e-1;for(let p=0;p!==o;++p){let o=a[c+p],m=a[s+p],h=f*d+p*2,g=u[h],_=u[h+1],v=e*d+p*2,y=l[v],b=l[v+1],x=am(n,t,g,y,r);i[p]=rm(x,o,_,b,m)}return i}};function rm(e,t,n,r,i){let a=1-e;return a*a*a*t+3*a*a*e*n+3*a*e*e*r+e*e*e*i}function im(e,t,n,r,i){let a=1-e;return 3*a*a*(n-t)+6*a*e*(r-n)+3*e*e*(i-r)}function am(e,t,n,r,i){let a=(e-t)/(i-t);for(let o=0;o<8;o++){let o=rm(a,t,n,r,i)-e;if(Math.abs(o)<1e-10)break;let s=im(a,t,n,r,i);if(Math.abs(s)<1e-10)break;a=Math.max(0,Math.min(1,a-o/s))}return a}var om=class{constructor(e,t,n,r){if(e===void 0)throw Error(`THREE.KeyframeTrack: track name is undefined`);if(t===void 0||t.length===0)throw Error(`THREE.KeyframeTrack: no keyframes in track named `+e);this.name=e,this.times=Cp(t,this.TimeBufferType),this.values=Cp(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Cp(e.times,Array),values:Cp(e.values,Array)};let t=e.getInterpolation();t!==e.DefaultInterpolation&&(n.interpolation=t),wp(e.settings)&&(n.settings={inTangents:Cp(e.settings.inTangents,Array),outTangents:Cp(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new tm(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new em(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Ep(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new nm(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case hr:t=this.InterpolantFactoryMethodDiscrete;break;case gr:t=this.InterpolantFactoryMethodLinear;break;case _r:t=this.InterpolantFactoryMethodSmooth;break;case vr:t=this.InterpolantFactoryMethodBezier}if(t===void 0){let t=`unsupported interpolation for `+this.ValueTypeName+` keyframe track named `+this.name;if(this.createInterpolant===void 0){if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error(t)}return z(`KeyframeTrack:`,t),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return hr;case this.InterpolantFactoryMethodLinear:return gr;case this.InterpolantFactoryMethodSmooth:return _r;case this.InterpolantFactoryMethodBezier:return vr}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e;wp(this.settings)&&(sm(this.settings.inTangents,e),sm(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e;wp(this.settings)&&(cm(this.settings.inTangents,e),cm(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,r=n.length,i=0,a=r-1;for(;i!==r&&n[i]<e;)++i;for(;a!==-1&&n[a]>t;)--a;if(++a,i!==0||a!==r){i>=a&&(a=Math.max(a,1),i=a-1);let e=this.getValueSize();this.times=n.slice(i,a),this.values=this.values.slice(i*e,a*e)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(B(`KeyframeTrack: Invalid value size in track.`,this),e=!1);let n=this.times,r=this.values,i=n.length;i===0&&(B(`KeyframeTrack: Track is empty.`,this),e=!1);let a=null;for(let t=0;t!==i;t++){let r=n[t];if(typeof r==`number`&&isNaN(r)){B(`KeyframeTrack: Time is not a valid number.`,this,t,r),e=!1;break}if(a!==null&&a>r){B(`KeyframeTrack: Out of order keys.`,this,t,r,a),e=!1;break}a=r}if(r!==void 0&&ArrayBuffer.isView(r)&&!(r instanceof DataView))for(let t=0,n=r.length;t!==n;++t){let n=r[t];if(isNaN(n)){B(`KeyframeTrack: Value is not a valid number.`,this,t,n),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===_r,i=e.length-1,a=1;for(let o=1;o<i;++o){let i=!1,s=e[o];if(s!==e[o+1]&&(o!==1||s!==e[0])){if(r)i=!0;else{let e=o*n,r=e-n,a=e+n;for(let o=0;o!==n;++o){let n=t[e+o];if(n!==t[r+o]||n!==t[a+o]){i=!0;break}}}}if(i){if(o!==a){e[a]=e[o];let r=o*n,i=a*n;for(let e=0;e!==n;++e)t[i+e]=t[r+e]}++a}}if(i>0){e[a]=e[i];for(let e=i*n,r=a*n,o=0;o!==n;++o)t[r+o]=t[e+o];++a}return a===e.length?(this.times=e,this.values=t):(this.times=e.slice(0,a),this.values=t.slice(0,a*n)),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=new this.constructor(this.name,e,t);return n.createInterpolant=this.createInterpolant,wp(this.settings)&&(n.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),n}};function sm(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]+=t}function cm(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]*=t}om.prototype.ValueTypeName=``,om.prototype.TimeBufferType=Float32Array,om.prototype.ValueBufferType=Float32Array,om.prototype.DefaultInterpolation=gr;var lm=class extends om{constructor(e,t,n){super(e,t,n)}};lm.prototype.ValueTypeName=`bool`,lm.prototype.ValueBufferType=Array,lm.prototype.DefaultInterpolation=hr,lm.prototype.InterpolantFactoryMethodLinear=void 0,lm.prototype.InterpolantFactoryMethodSmooth=void 0;var um=class extends om{constructor(e,t,n,r){super(e,t,n,r)}};um.prototype.ValueTypeName=`color`;var dm=class extends om{constructor(e,t,n,r){super(e,t,n,r)}};dm.prototype.ValueTypeName=`number`;var fm=class extends Tp{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=(n-t)/(r-t),c=e*o;for(let e=c+o;c!==e;c+=4)yi.slerpFlat(i,0,a,c-o,a,c,s);return i}},pm=class extends om{constructor(e,t,n,r){super(e,t,n,r)}InterpolantFactoryMethodLinear(e){return new fm(this.times,this.values,this.getValueSize(),e)}};pm.prototype.ValueTypeName=`quaternion`,pm.prototype.InterpolantFactoryMethodSmooth=void 0;var mm=class extends om{constructor(e,t,n){super(e,t,n)}};mm.prototype.ValueTypeName=`string`,mm.prototype.ValueBufferType=Array,mm.prototype.DefaultInterpolation=hr,mm.prototype.InterpolantFactoryMethodLinear=void 0,mm.prototype.InterpolantFactoryMethodSmooth=void 0;var hm=class extends om{constructor(e,t,n,r){super(e,t,n,r)}};hm.prototype.ValueTypeName=`vector`;var gm=new H,_m=new yi,vm=new H,ym=class extends _o{constructor(){super(),this.isCamera=!0,this.type=`Camera`,this.matrixWorldInverse=new ma,this.projectionMatrix=new ma,this.projectionMatrixInverse=new ma,this.coordinateSystem=ri,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(gm,_m,vm),vm.x===1&&vm.y===1&&vm.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(gm,_m,vm.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let r=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(gm,_m,vm),vm.x===1&&vm.y===1&&vm.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(gm,_m,vm.set(1,1,1)).invert(),r}clone(){return new this.constructor().copy(this)}},bm=new H,xm=new V,Sm=new V,Cm=class extends ym{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type=`PerspectiveCamera`,this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=pi*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(fi*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return pi*2*Math.atan(Math.tan(fi*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){bm.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(bm.x,bm.y).multiplyScalar(-e/bm.z),bm.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(bm.x,bm.y).multiplyScalar(-e/bm.z)}getViewSize(e,t){return this.getViewBounds(e,xm,Sm),t.subVectors(Sm,xm)}setViewOffset(e,t,n,r,i,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(fi*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,i=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let e=a.fullWidth,o=a.fullHeight;i+=a.offsetX*r/e,t-=a.offsetY*n/o,r*=a.width/e,n*=a.height/o}let o=this.filmOffset;o!==0&&(i+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(i,i+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},wm=class extends ym{constructor(e=-1,t=1,n=1,r=-1,i=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type=`OrthographicCamera`,this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=i,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,i,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,i=n-e,a=n+e,o=r+t,s=r-t;if(this.view!==null&&this.view.enabled){let e=(this.right-this.left)/this.view.fullWidth/this.zoom,t=(this.top-this.bottom)/this.view.fullHeight/this.zoom;i+=e*this.view.offsetX,a=i+e*this.view.width,o-=t*this.view.offsetY,s=o-t*this.view.height}this.projectionMatrix.makeOrthographic(i,a,o,s,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Tm=class extends Cc{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type=`InstancedBufferGeometry`,this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}},Em=-90,eh=1,th=class extends _o{constructor(e,t,n){super(),this.type=`CubeCamera`,this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new Cm(Em,eh,e,t);r.layers=this.layers,this.add(r);let i=new Cm(Em,eh,e,t);i.layers=this.layers,this.add(i);let a=new Cm(Em,eh,e,t);a.layers=this.layers,this.add(a);let o=new Cm(Em,eh,e,t);o.layers=this.layers,this.add(o);let s=new Cm(Em,eh,e,t);s.layers=this.layers,this.add(s);let c=new Cm(Em,eh,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,i,a,o,s]=t;for(let e of t)this.remove(e);if(e===2e3)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),i.up.set(0,0,-1),i.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),s.up.set(0,1,0),s.lookAt(0,0,-1);else if(e===2001)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),i.up.set(0,0,1),i.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),s.up.set(0,-1,0),s.lookAt(0,0,-1);else throw Error(`THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: `+e);for(let e of t)this.add(e),e.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[i,a,o,s,c,l]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let m=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let h=!1;h=e.isWebGLRenderer===!0?e.state.buffers.depth.getReversed():e.reversedDepthBuffer,e.setRenderTarget(n,0,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,i),e.setRenderTarget(n,1,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(n,4,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=m,e.setRenderTarget(n,5,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(u,d,f),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},nh=class extends Cm{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},rh=RegExp(`[\\[\\]\\.:\\/]`,`g`),ih=`[^\\[\\]\\.:\\/]`,ah=`((?:WC+[\\/:])*)`.replace(`WC`,ih),oh=`(?:\\.(WC+)(?:\\[(.+)\\])?)?`.replace(`WC`,ih),sh=`\\.(WC+)(?:\\[(.+)\\])?`.replace(`WC`,ih),ch=RegExp(`^`+ah+`([^\\[\\]:\\/]+)?`+oh+sh+`$`),lh=[`material`,`materials`,`bones`,`map`],uh=[`__proto__`,`constructor`,`prototype`],dh=class{constructor(e,t,n){let r=n||fh.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,i=n.length;r!==i;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},fh=class e{constructor(t,n,r){this.path=n,this.parsedPath=r||e.parseTrackName(n),this.node=e.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,n,r){return t&&t.isAnimationObjectGroup?new e.Composite(t,n,r):new e(t,n,r)}static sanitizeNodeName(e){return e.replace(/\s/g,`_`).replace(rh,``)}static parseTrackName(e){let t=ch.exec(e);if(t===null)throw Error(`THREE.PropertyBinding: Cannot parse trackName: `+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(`.`);if(r!==void 0&&r!==-1){let e=n.nodeName.substring(r+1);lh.indexOf(e)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=e)}if(n.propertyName===null||n.propertyName.length===0)throw Error(`THREE.PropertyBinding: can not parse propertyName from trackName: `+e);return n}static findNode(e,t){if(t===void 0||t===``||t===`.`||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(e){for(let r=0;r<e.length;r++){let i=e[r];if(i.name===t||i.uuid===t)return i;let a=n(i.children);if(a)return a}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let t=this.node,n=this.parsedPath,r=n.objectName,i=n.propertyName,a=n.propertyIndex;if(t||(t=e.findNode(this.rootNode,n.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){z(`PropertyBinding: No target node found for track: `+this.path+`.`);return}if(uh.includes(r)||uh.includes(n.objectIndex)||uh.includes(i)||uh.includes(a)){B(`PropertyBinding: Can not bind to unsafe property for track: `+this.path+`.`);return}if(r){let e=n.objectIndex;switch(r){case`materials`:if(!t.material){B(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.materials){B(`PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.`,this);return}t=t.material.materials;break;case`bones`:if(!t.skeleton){B(`PropertyBinding: Can not bind to bones as node does not have a skeleton.`,this);return}t=t.skeleton.bones;for(let n=0;n<t.length;n++)if(t[n].name===e){e=n;break}break;case`map`:if(`map`in t){t=t.map;break}if(!t.material){B(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.map){B(`PropertyBinding: Can not bind to material.map as node.material does not have a map.`,this);return}t=t.material.map;break;default:if(t[r]===void 0){B(`PropertyBinding: Can not bind to objectName of node undefined.`,this);return}t=t[r]}if(e!==void 0){if(t[e]===void 0){B(`PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.`,this,t);return}t=t[e]}}let o=t[i];if(o===void 0){B(`PropertyBinding: Trying to update property for track: `+n.nodeName+`.`+i+` but it wasn't found.`,t);return}let s=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?s=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(s=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(a!==void 0){if(i===`morphTargetInfluences`){if(!t.geometry){B(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.`,this);return}if(!t.geometry.morphAttributes){B(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.`,this);return}t.morphTargetDictionary[a]!==void 0&&(a=t.morphTargetDictionary[a])}if(o[a]===void 0){B(`PropertyBinding: Trying to update property index for track: `+this.path+` but it wasn't found.`,t);return}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=a}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][s]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};function ph(e,t,n,r){let i=function(e){switch(e){case lt:case ut:return{byteLength:1,components:1};case ft:case dt:case gt:return{byteLength:2,components:1};case _t:case vt:return{byteLength:2,components:4};case mt:case pt:case ht:return{byteLength:4,components:1};case bt:case xt:return{byteLength:4,components:3}}throw Error(`THREE.TextureUtils: Unknown texture type ${e}.`)}(r);switch(n){case St:return e*t;case en:case tn:return e*t/i.components*i.byteLength;case nn:case rn:return e*t*2/i.components*i.byteLength;case Ct:return e*t*3/i.components*i.byteLength;case wt:case an:return e*t*4/i.components*i.byteLength;case on:case sn:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case cn:case ln:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case dn:case pn:return Math.max(e,16)*Math.max(t,8)/4;case un:case fn:return Math.max(e,8)*Math.max(t,8)/2;case mn:case hn:case _n:case vn:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case gn:case yn:case bn:case xn:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case Sn:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case Cn:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case wn:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case Tn:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case En:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case er:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case tr:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case nr:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case rr:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case ir:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case ar:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case or:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case sr:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case cr:case lr:case ur:return Math.ceil(e/4)*Math.ceil(t/4)*16;case dr:case fr:return Math.ceil(e/4)*Math.ceil(t/4)*8;case pr:case mr:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw Error(`Unable to determine texture byte length for ${n} format.`)}fh.Composite=dh,fh.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},fh.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},fh.prototype.GetterByBindingType=[fh.prototype._getValue_direct,fh.prototype._getValue_array,fh.prototype._getValue_arrayElement,fh.prototype._getValue_toArray],fh.prototype.SetterByBindingTypeAndVersioning=[[fh.prototype._setValue_direct,fh.prototype._setValue_direct_setNeedsUpdate,fh.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[fh.prototype._setValue_array,fh.prototype._setValue_array_setNeedsUpdate,fh.prototype._setValue_array_setMatrixWorldNeedsUpdate],[fh.prototype._setValue_arrayElement,fh.prototype._setValue_arrayElement_setNeedsUpdate,fh.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[fh.prototype._setValue_fromArray,fh.prototype._setValue_fromArray_setNeedsUpdate,fh.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]],class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,r){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,r)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,r){let i=this.elements;return i[0]=e,i[2]=t,i[1]=n,i[3]=r,this}},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`register`,{detail:{revision:`188`}})),typeof window<`u`&&(window.__THREE__?z(`WARNING: Multiple instances of Three.js being imported.`):window.__THREE__=`188`);function mh(){let e=null,t=!1,n=null,r=null;function i(t,a){r=e.requestAnimationFrame(i),n(t,a)}return{start:function(){t!==!0&&n!==null&&e!==null&&(r=e.requestAnimationFrame(i),t=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(e){n=e},setContext:function(t){e=t}}}function hh(e){let t=new WeakMap;function n(e,t){return e.start-t.start}return{get:function(e){return e.isInterleavedBufferAttribute&&(e=e.data),t.get(e)},remove:function(n){n.isInterleavedBufferAttribute&&(n=n.data);let r=t.get(n);r&&(e.deleteBuffer(r.buffer),t.delete(n))},update:function(r,i){if(r.isInterleavedBufferAttribute&&(r=r.data),r.isGLBufferAttribute){let e=t.get(r);(!e||e.version<r.version)&&t.set(r,{buffer:r.buffer,type:r.type,bytesPerElement:r.elementSize,version:r.version});return}let a=t.get(r);if(a===void 0)t.set(r,function(t,n){let r=t.array,i=t.usage,a=r.byteLength,o=e.createBuffer(),s;if(e.bindBuffer(n,o),e.bufferData(n,r,i),t.onUploadCallback(),r instanceof Float32Array)s=e.FLOAT;else if(typeof Float16Array<`u`&&r instanceof Float16Array)s=e.HALF_FLOAT;else if(r instanceof Uint16Array)s=e.UNSIGNED_SHORT;else if(r instanceof Int16Array)s=e.SHORT;else if(r instanceof Uint32Array)s=e.UNSIGNED_INT;else if(r instanceof Int32Array)s=e.INT;else if(r instanceof Int8Array)s=e.BYTE;else if(r instanceof Uint8Array)s=e.UNSIGNED_BYTE;else if(r instanceof Uint8ClampedArray)s=e.UNSIGNED_BYTE;else throw Error(`THREE.WebGLAttributes: Unsupported buffer data format: `+r);return{buffer:o,type:s,bytesPerElement:r.BYTES_PER_ELEMENT,version:t.version,size:a}}(r,i));else if(a.version<r.version){if(a.size!==r.array.byteLength)throw Error(`THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.`);(function(t,r,i){let a=r.array,o=r.updateRanges;if(e.bindBuffer(i,t),o.length===0)e.bufferSubData(i,0,a);else{o.sort(n);let t=0;for(let e=1;e<o.length;e++){let n=o[t],r=o[e];r.start<=n.start+n.count+1?n.count=Math.max(n.count,r.start+r.count-n.start):(++t,o[t]=r)}o.length=t+1;for(let t=0,n=o.length;t<n;t++){let n=o[t];e.bufferSubData(i,n.start*a.BYTES_PER_ELEMENT,a,n.start,n.count)}r.clearUpdateRanges()}r.onUploadCallback()})(a.buffer,r,i),a.version=r.version}}}}var q={alphahash_fragment:`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,alphahash_pars_fragment:`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,alphamap_fragment:`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,alphamap_pars_fragment:`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,alphatest_fragment:`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,alphatest_pars_fragment:`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,aomap_fragment:`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	#if defined( STANDARD )
		reflectedLight.indirectDiffuse *= computeMultiBounceOcclusion( ambientOcclusion, material.diffuseContribution );
	#else
		reflectedLight.indirectDiffuse *= ambientOcclusion;
	#endif
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= computeSpecularOcclusion( saturate( dot( geometryClearcoatNormal, geometryViewDir ) ), ambientOcclusion, material.clearcoatRoughness );
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		float specularOcclusion = computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
		reflectedLight.indirectSpecular *= computeMultiBounceOcclusion( specularOcclusion, material.specularColorBlended );
	#endif
#endif`,aomap_pars_fragment:`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,batching_pars_vertex:`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,batching_vertex:`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,begin_vertex:`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,beginnormal_vertex:`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,bsdfs:`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,iridescence_fragment:`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,bumpmap_pars_fragment:`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,clipping_planes_fragment:`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,clipping_planes_pars_fragment:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,clipping_planes_pars_vertex:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,clipping_planes_vertex:`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,color_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,color_pars_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,color_pars_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,color_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,common:`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,defaultnormal_vertex:`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
#endif`,displacementmap_pars_vertex:`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,displacementmap_vertex:`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,emissivemap_fragment:`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,emissivemap_pars_fragment:`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,colorspace_fragment:`gl_FragColor = linearToOutputTexel( gl_FragColor );`,colorspace_pars_fragment:`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,envmap_fragment:`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,envmap_common_pars_fragment:`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,envmap_pars_fragment:`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,envmap_pars_vertex:`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,envmap_physical_pars_fragment:`#ifdef USE_ANISOTROPY
	vec3 getAnisotropyBentNormal( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
		vec3 bentNormal = cross( bitangent, viewDir );
		bentNormal = normalize( cross( bentNormal, bitangent ) );
		return normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
	}
#endif
#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				return getIBLRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					return getIBLRetroRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,envmap_vertex:`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,fog_vertex:`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,fog_pars_vertex:`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,fog_fragment:`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,fog_pars_fragment:`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,gradientmap_pars_fragment:`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( textureLod( gradientMap, coord, 0.0 ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,lightmap_pars_fragment:`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,lights_lambert_fragment:`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,lights_lambert_pars_fragment:`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,lights_pars_begin:`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
	vec3 getHemisphereLightRadiance( const in HemisphereLight hemiLight, const in vec3 radianceVec, const in float roughness ) {
		float alpha = pow2( roughness );
		float t = 2.0 * alpha / ( 1.0 + alpha );
		float dotRL = dot( radianceVec, hemiLight.direction );
		float pixelHalfWidth = 0.5 * length( vec2( dFdx( dotRL ), dFdy( dotRL ) ) );
		float lobeWidth2 = pow2( t ) * ( 1.0 - pow2( dotRL ) );
		float upper = sqrt( pow2( dotRL + pixelHalfWidth ) + lobeWidth2 );
		float lower = sqrt( pow2( dotRL - pixelHalfWidth ) + lobeWidth2 );
		float hemiSpecularWeight = saturate( dotRL / max( upper + lower, 2e-4 ) + 0.5 );
		return mix( hemiLight.groundColor, hemiLight.skyColor, hemiSpecularWeight ) * RECIPROCAL_PI;
	}
#endif
vec3 getIndirectLightRadiance( const in vec3 lookupVec, const in vec3 lookupNormal, const in float roughness ) {
	vec3 radiance = getAmbientLightIrradiance( ambientLightColor ) * RECIPROCAL_PI;
	#if ( NUM_HEMI_LIGHTS > 0 )
		vec3 radianceVec = normalize( mix( lookupVec, lookupNormal, pow4( roughness ) ) );
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			radiance += getHemisphereLightRadiance( hemisphereLights[ i ], radianceVec, roughness );
		}
		#pragma unroll_loop_end
	#endif
	return radiance;
}
#include <lightprobes_pars_fragment>`,lights_toon_fragment:`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,lights_toon_pars_fragment:`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,lights_phong_fragment:`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,lights_phong_pars_fragment:`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,lights_physical_fragment:`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,lights_physical_pars_fragment:`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		return 0.5 / max( gv + gl, EPSILON );
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = max( material.clearcoatRoughness, 0.045 );
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = textureLod( dfgLUT, vec2( roughness, dotNV ), 0.0 ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = textureLod( ltc_1, uv, 0.0 );
		vec4 t2 = textureLod( ltc_2, uv, 0.0 );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = textureLod( ltc_1, uvClearcoat, 0.0 );
			vec4 t2Clearcoat = textureLod( ltc_2, uvClearcoat, 0.0 );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 indirectSpecular = radiance * ( singleScattering + multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}
vec3 computeMultiBounceOcclusion( const in float visibility, const in vec3 albedo ) {
	vec3 a = 2.0404 * albedo - 0.3324;
	vec3 b = - 4.7951 * albedo + 0.6417;
	vec3 c = 2.7552 * albedo + 0.6903;
	return max( vec3( visibility ), ( ( visibility * a + b ) * visibility + c ) * visibility );
}`,lights_fragment_begin:`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = textureLod( dfgLUT, vec2( material.roughness, dotNVms ), 0.0 ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal ) * probesIntensity[ i ];
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 radianceNormal = getAnisotropyBentNormal( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 radianceNormal = geometryNormal;
	#endif
	vec3 radiance = getIndirectLightRadiance( reflect( - geometryViewDir, radianceNormal ), radianceNormal, material.roughness );
	#ifdef USE_RETROREFLECTION
		radiance = mix( radiance, getIndirectLightRadiance( geometryViewDir, radianceNormal, material.roughness ), saturate( material.retroreflectivity ) );
	#endif
	vec3 clearcoatRadiance = vec3( 0.0 );
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIndirectLightRadiance( reflect( - geometryViewDir, geometryClearcoatNormal ), geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,lights_fragment_maps:`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			irradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,lights_fragment_end:`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,lightprobes_pars_fragment:`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
uniform float probesIntensity[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5 * step( 1.5, probesResolution );
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ), 0.0 );
	vec4 s1 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s2 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s3 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s4 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s5 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s6 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,logdepthbuf_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,logdepthbuf_pars_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_pars_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,map_fragment:`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,map_pars_fragment:`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,map_particle_fragment:`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,map_particle_pars_fragment:`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,metalnessmap_fragment:`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,metalnessmap_pars_fragment:`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,morphinstance_vertex:`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,morphcolor_vertex:`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,morphnormal_vertex:`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,morphtarget_pars_vertex:`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,morphtarget_vertex:`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,normal_fragment_begin:`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#ifdef DOUBLE_SIDED
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,normal_fragment_maps:`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,normal_pars_fragment:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_pars_vertex:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_vertex:`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,normalmap_pars_fragment:`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,clearcoat_normal_fragment_begin:`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,clearcoat_normal_fragment_maps:`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,clearcoat_pars_fragment:`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,iridescence_pars_fragment:`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,opaque_fragment:`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,packing:`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,premultiplied_alpha_fragment:`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,project_vertex:`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,dithering_fragment:`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,dithering_pars_fragment:`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,roughnessmap_fragment:`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,roughnessmap_pars_fragment:`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,shadowmap_pars_fragment:`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = textureLod( shadowMap, shadowCoord.xy, 0.0 ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = textureLod( shadowMap, shadowCoord.xy, 0.0 ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureLod( shadowMap, bd3D, 0.0 ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,shadowmap_pars_vertex:`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,shadowmap_vertex:`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,shadowmask_pars_fragment:`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,skinbase_vertex:`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,skinning_pars_vertex:`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,skinning_vertex:`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,skinnormal_vertex:`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,specularmap_fragment:`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,specularmap_pars_fragment:`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,tonemapping_fragment:`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,tonemapping_pars_fragment:`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,transmission_fragment:`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,transmission_pars_fragment:`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,uv_pars_fragment:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,uv_pars_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,uv_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,worldpos_vertex:`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,background_vert:`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,background_frag:`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,backgroundCube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,backgroundCube_frag:`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
#ifndef ENVMAP_TYPE_PMREM
vec3 cubeDirection( int axis, float side, vec2 uv ) {
	vec3 d = vec3( 2.0 * uv - 1.0, side );
	return axis == 0 ? d.zxy : axis == 1 ? d.yzx : d;
}
vec4 sampleBlurred( vec3 direction ) {
	vec3 a = abs( direction );
	int axis = a.x > a.z && a.x > a.y ? 0 : a.z > a.y ? 2 : 1;
	vec3 d = direction / max( max( a.x, a.y ), a.z );
	float side = d[ axis ];
	vec2 uv = 0.5 * ( axis == 0 ? d.yz : axis == 1 ? d.zx : d.xy ) + 0.5;
	float size = float( textureSize( envMap, 0 ).x );
	vec2 p = uv * size - 0.5;
	vec2 i = floor( p );
	vec2 f = p - i;
	vec2 s1 = ( 1.0 + f * ( 3.0 + f * ( 3.0 - 2.0 * f ) ) ) / 6.0;
	vec2 s0 = 1.0 - s1;
	vec2 q = 1.0 - f;
	vec2 t0 = ( i + 0.5 - q * q * q / ( 6.0 * s0 ) ) / size;
	vec2 t1 = ( i + 1.5 + f * f * f / ( 6.0 * s1 ) ) / size;
	return mix(
		mix( textureCube( envMap, cubeDirection( axis, side, t0 ) ), textureCube( envMap, cubeDirection( axis, side, vec2( t1.x, t0.y ) ) ), s1.x ),
		mix( textureCube( envMap, cubeDirection( axis, side, vec2( t0.x, t1.y ) ) ), textureCube( envMap, cubeDirection( axis, side, t1 ) ), s1.x ),
		s1.y
	);
}
#endif
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec3 direction = backgroundRotation * vWorldDirection;
		vec4 texColor;
		if ( backgroundBlurriness > 0.0 ) {
			texColor = sampleBlurred( direction );
		} else {
			texColor = textureCube( envMap, direction );
		}
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,cube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,cube_frag:`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,depth_vert:`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,depth_frag:`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,distance_vert:`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,distance_frag:`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,equirect_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,equirect_frag:`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,linedashed_vert:`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,linedashed_frag:`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,meshbasic_vert:`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,meshbasic_frag:`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshlambert_vert:`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshlambert_frag:`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshmatcap_vert:`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,meshmatcap_frag:`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshnormal_vert:`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,meshnormal_frag:`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,meshphong_vert:`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshphong_frag:`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshphysical_vert:`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,meshphysical_frag:`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshtoon_vert:`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshtoon_frag:`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,points_vert:`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,points_frag:`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,shadow_vert:`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,shadow_frag:`uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,sprite_vert:`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,sprite_frag:`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`},gh=class extends da{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new wu(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},r=new G(5,5,5),i=new yp({name:`CubemapFromEquirect`,uniforms:fp(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});i.uniforms.tEquirect.value=t;let a=new El(r,i),o=t.minFilter;return t.minFilter===1008&&(t.minFilter=ot),new th(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let i=e.getRenderTarget();for(let i=0;i<6;i++)e.setRenderTarget(this,i),e.clear(t,n,r);e.setRenderTarget(i)}},_h=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new th(1,10,null),this._boxMesh=new El(new G(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===301||e.mapping===302?(this._cubemapMaterial===null&&(this._cubemapMaterial=xh(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=bh(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let r=this._boxMesh,i=this._cubeCamera;r.material=n,i.renderTarget=e,i.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),i.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=xh(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=bh(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function vh(e,t,n){return new gh(e,{minFilter:ct,generateMipmaps:t,type:gt,colorSpace:wr,depthBuffer:n})}function yh(e,t,n){return new yp({name:e,uniforms:t,vertexShader:q.cube_vert,fragmentShader:n,side:1,blending:0,depthTest:!1,depthWrite:!1})}function bh(e){return yh(e+`EquirectangularToCubemap`,{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function xh(e){return yh(e+`CubemapToCubemap`,{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var Sh=256,Ch=256,wh=512,Th=class{constructor(e){this._cubeMapGenerator=new _h(e,`BackgroundBlur`),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let r=t*9-1,i=(r<0?Math.max(r+1,0):2**r)/64,a=Math.min(Math.max(_i(6/i),16),Sh),o=Math.min(2*a,Ch),s=2/o,c=2/a,l=Math.max(Math.sqrt(Math.max(i*i-c*c/3-s*s/6,0)),.25*c);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=vh(a,!1,!1),n.texture.minFilter=ot);let u=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=yh(`BackgroundBlur`,{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

		#include <common>

		uniform samplerCube envMap;
		uniform float falloff;
		uniform float level;
		uniform int sourceSize;
		uniform int radius;

		varying vec3 vWorldDirection;

		// The texels of a cube map get smaller towards the edges of a face.
		// Taps read a coarser level there, so that they do not skip texels.
		vec3 sampleSource( vec3 tap ) {

			vec3 a = abs( tap );

			float m = max( a.x, max( a.y, a.z ) );

			return textureLod( envMap, tap, m < 1.0 ? level - 2.0 * log2( m ) : level ).rgb;

		}

		void main() {

			vec3 direction = normalize( vWorldDirection );
			float spacing = 2.0 / float( sourceSize );
			vec3 color = vec3( 0.0 );
			float weightSum = 0.0;

			if ( radius > 0 ) {

				vec3 up = abs( direction.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
				vec3 tangent = normalize( cross( up, direction ) );
				vec3 bitangent = cross( direction, tangent );

				// Weight tangent-plane taps by angular Gaussian and solid angle.
				// Uniform bounds prevent loop unrolling.
				int radius2 = radius * radius;

				for ( int i = - radius; i <= radius; i ++ ) {

					int jMax = int( sqrt( float( radius2 - i * i ) + 0.5 ) );
					float ox = float( i ) * spacing;
					vec3 row = direction + ox * tangent;

					for ( int j = 0; j <= jMax; j ++ ) {

						float oy = float( j ) * spacing;
						float r2 = ox * ox + oy * oy;
						float theta = atan( sqrt( r2 ) );
						float invR = inversesqrt( 1.0 + r2 );
						float weight = exp( falloff * theta * theta ) * invR * invR * invR;
						vec3 dy = oy * bitangent;

						color += weight * sampleSource( row + dy );
						weightSum += weight;

						// Mirrored taps share Gaussian and solid angle weights.
						if ( j > 0 ) {

							color += weight * sampleSource( row - dy );
							weightSum += weight;

						}

					}

				}

			} else {

				// Wide blurs pair every texel of the source with its antipode.
				for ( int axis = 0; axis < 3; axis ++ ) {

					for ( int y = 0; y < sourceSize; y ++ ) {

						for ( int x = 0; x < sourceSize; x ++ ) {

							vec2 st = ( vec2( float( x ), float( y ) ) + 0.5 ) * spacing - 1.0;

							vec3 d = axis == 0 ? vec3( 1.0, st ) : axis == 1 ? vec3( st.x, 1.0, st.y ) : vec3( st, 1.0 );
							float r2 = dot( d, d );
							float solidAngle = inversesqrt( r2 * r2 * r2 );
							float theta = acos( clamp( dot( direction, d * inversesqrt( r2 ) ), - 1.0, 1.0 ) );
							float weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, d, level ).rgb;
							weightSum += weight;

							theta = PI - theta;
							weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, - d, level ).rgb;
							weightSum += weight;

						}

					}

				}

			}

			gl_FragColor = vec4( color / weightSum, 1.0 );

		}
	`));let d=this._blurMaterial.uniforms;return d.envMap.value=u.texture,d.falloff.value=-.5/(l*l),d.level.value=Math.log2(u.width/o),d.sourceSize.value=o,d.radius.value=a>16?Math.ceil(4*l/s):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,n=e.mapping===301||e.mapping===302?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(_i(n),Ch),wh);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=vh(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}},J={common:{diffuse:{value:new W(0xffffff)},opacity:{value:1},map:{value:null},mapTransform:{value:new U},alphaMap:{value:null},alphaMapTransform:{value:new U},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new U}},envmap:{envMap:{value:null},envMapRotation:{value:new U},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new U}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new U}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new U},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new U},normalScale:{value:new V(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new U},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new U}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new U}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new U}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new W(0xffffff)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new W(0xffffff)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new U},alphaTest:{value:0},uvTransform:{value:new U}},sprite:{diffuse:{value:new W(0xffffff)},opacity:{value:1},center:{value:new V(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new U},alphaMap:{value:null},alphaMapTransform:{value:new U},alphaTest:{value:0}}},Eh={basic:{uniforms:pp([J.common,J.specularmap,J.envmap,J.aomap,J.lightmap,J.fog]),vertexShader:q.meshbasic_vert,fragmentShader:q.meshbasic_frag},lambert:{uniforms:pp([J.common,J.specularmap,J.envmap,J.aomap,J.lightmap,J.emissivemap,J.bumpmap,J.normalmap,J.displacementmap,J.fog,J.lights,{emissive:{value:new W(0)},envMapIntensity:{value:1}}]),vertexShader:q.meshlambert_vert,fragmentShader:q.meshlambert_frag},phong:{uniforms:pp([J.common,J.specularmap,J.envmap,J.aomap,J.lightmap,J.emissivemap,J.bumpmap,J.normalmap,J.displacementmap,J.fog,J.lights,{emissive:{value:new W(0)},specular:{value:new W(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:q.meshphong_vert,fragmentShader:q.meshphong_frag},standard:{uniforms:pp([J.common,J.envmap,J.aomap,J.lightmap,J.emissivemap,J.bumpmap,J.normalmap,J.displacementmap,J.roughnessmap,J.metalnessmap,J.fog,J.lights,{emissive:{value:new W(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:q.meshphysical_vert,fragmentShader:q.meshphysical_frag},toon:{uniforms:pp([J.common,J.aomap,J.lightmap,J.emissivemap,J.bumpmap,J.normalmap,J.displacementmap,J.gradientmap,J.fog,J.lights,{emissive:{value:new W(0)}}]),vertexShader:q.meshtoon_vert,fragmentShader:q.meshtoon_frag},matcap:{uniforms:pp([J.common,J.bumpmap,J.normalmap,J.displacementmap,J.fog,{matcap:{value:null}}]),vertexShader:q.meshmatcap_vert,fragmentShader:q.meshmatcap_frag},points:{uniforms:pp([J.points,J.fog]),vertexShader:q.points_vert,fragmentShader:q.points_frag},dashed:{uniforms:pp([J.common,J.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:q.linedashed_vert,fragmentShader:q.linedashed_frag},depth:{uniforms:pp([J.common,J.displacementmap]),vertexShader:q.depth_vert,fragmentShader:q.depth_frag},normal:{uniforms:pp([J.common,J.bumpmap,J.normalmap,J.displacementmap,{opacity:{value:1}}]),vertexShader:q.meshnormal_vert,fragmentShader:q.meshnormal_frag},sprite:{uniforms:pp([J.sprite,J.fog]),vertexShader:q.sprite_vert,fragmentShader:q.sprite_frag},background:{uniforms:{uvTransform:{value:new U},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:q.background_vert,fragmentShader:q.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new U}},vertexShader:q.backgroundCube_vert,fragmentShader:q.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:q.cube_vert,fragmentShader:q.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:q.equirect_vert,fragmentShader:q.equirect_frag},distance:{uniforms:pp([J.common,J.displacementmap,{referencePosition:{value:new H},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:q.distance_vert,fragmentShader:q.distance_frag},shadow:{uniforms:pp([J.lights,J.fog,{color:{value:new W(0)},opacity:{value:1}}]),vertexShader:q.shadow_vert,fragmentShader:q.shadow_frag}};Eh.physical={uniforms:pp([Eh.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new U},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new U},clearcoatNormalScale:{value:new V(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new U},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new U},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new U},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new U},sheen:{value:0},sheenColor:{value:new W(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new U},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new U},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new U},transmissionSamplerSize:{value:new V},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new U},attenuationDistance:{value:0},attenuationColor:{value:new W(0)},specularColor:{value:new W(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new U},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new U},anisotropyVector:{value:new V},anisotropyMap:{value:null},anisotropyMapTransform:{value:new U}}]),vertexShader:q.meshphysical_vert,fragmentShader:q.meshphysical_frag};var eg={r:0,b:0,g:0},tg=new ma,ng=new U;ng.set(-1,0,0,0,1,0,0,0,1);function rg(e,t,n,r,i,a){let o=new W(0),s=i===!0?0:1,c,l,u=null,d=0,f=null,p=new WeakMap,m=null;function h(n){let r=n.isScene===!0?n.background:null;if(r&&r.isTexture){let i=r.mapping;r=(i===301||i===302||i===303||i===304)&&n.backgroundBlurriness>0&&r.isPMREMTexture===!1?function(t){let n=t.background,r=p.get(t);r===void 0&&(r={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){r.texture.removeEventListener(`dispose`,r.onTextureDispose),r.texture=null,r.renderTarget.dispose(),r.renderTarget=null}},p.set(t,r));let i=t.backgroundBlurriness;if(r.texture!==n||r.version!==n.pmremVersion||r.blurriness!==i){let t=n.image;if(!(t&&(n.isCubeTexture===!0?t.length===6&&t.includes(void 0)===!1:t.height>0)))return null;m===null&&(m=new Th(e)),r.renderTarget=m.fromTexture(n,i,r.renderTarget),r.texture!==n&&(r.texture!==null&&r.texture.removeEventListener(`dispose`,r.onTextureDispose),n.addEventListener(`dispose`,r.onTextureDispose),r.texture=n),r.version=n.pmremVersion,r.blurriness=i}return r.renderTarget.texture}(n):t.get(r)}return r}function g(t,r){t.getRGB(eg,hp(e)),n.buffers.color.setClear(eg.r,eg.g,eg.b,r,a)}return{getClearColor:function(){return o},setClearColor:function(e,t=1){o.set(e),s=t,g(o,s)},getClearAlpha:function(){return s},setClearAlpha:function(e){s=e,g(o,s)},render:function(t){let r=!1,i=h(t);i===null?g(o,s):i&&i.isColor&&(g(i,1),r=!0);let c=e.xr.getEnvironmentBlendMode();c===`additive`?n.buffers.color.setClear(0,0,0,1,a):c===`alpha-blend`&&n.buffers.color.setClear(0,0,0,0,a),(e.autoClear||r)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))},addToRenderList:function(t,n){let i=h(n);i&&i.isCubeTexture?(l===void 0&&(l=new El(new G(1,1,1),new yp({name:`BackgroundCubeMaterial`,uniforms:fp(Eh.backgroundCube.uniforms),vertexShader:Eh.backgroundCube.vertexShader,fragmentShader:Eh.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute(`normal`),l.geometry.deleteAttribute(`uv`),l.onBeforeRender=function(e,t,n){this.matrixWorld.copyPosition(n.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(l)),l.material.uniforms.envMap.value=i,l.material.uniforms.backgroundBlurriness.value=n.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(tg.makeRotationFromEuler(n.backgroundRotation)).transpose(),i.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(ng),l.material.toneMapped=Ti.getTransfer(i.colorSpace)!==Er,(u!==i||d!==i.version||f!==e.toneMapping)&&(l.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),l.layers.enableAll(),t.unshift(l,l.geometry,l.material,0,0,null)):i&&i.isTexture&&(c===void 0&&(c=new El(new cp(2,2),new yp({name:`BackgroundMaterial`,uniforms:fp(Eh.background.uniforms),vertexShader:Eh.background.vertexShader,fragmentShader:Eh.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute(`normal`),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=i,c.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,c.material.toneMapped=Ti.getTransfer(i.colorSpace)!==Er,i.matrixAutoUpdate===!0&&i.updateMatrix(),c.material.uniforms.uvTransform.value.copy(i.matrix),(u!==i||d!==i.version||f!==e.toneMapping)&&(c.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),c.layers.enableAll(),t.unshift(c,c.geometry,c.material,0,0,null))},dispose:function(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),p=new WeakMap,m!==null&&(m.dispose(),m=null)}}}function ig(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),r={},i=l(null),a=i,o=!1;function s(t){return e.bindVertexArray(t)}function c(t){return e.deleteVertexArray(t)}function l(e){let t=[],r=[],i=[];for(let e=0;e<n;e++)t[e]=0,r[e]=0,i[e]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:t,enabledAttributes:r,attributeDivisors:i,object:e,attributes:{},index:null}}function u(){let e=a.newAttributes;for(let t=0,n=e.length;t<n;t++)e[t]=0}function d(e){f(e,0)}function f(t,n){let r=a.newAttributes,i=a.enabledAttributes,o=a.attributeDivisors;r[t]=1,i[t]===0&&(e.enableVertexAttribArray(t),i[t]=1),o[t]!==n&&(e.vertexAttribDivisor(t,n),o[t]=n)}function p(){let t=a.newAttributes,n=a.enabledAttributes;for(let r=0,i=n.length;r<i;r++)n[r]!==t[r]&&(e.disableVertexAttribArray(r),n[r]=0)}function m(t,n,r,i,a,o,s){s===!0?e.vertexAttribIPointer(t,n,r,a,o):e.vertexAttribPointer(t,n,r,i,a,o)}function h(){g(),o=!0,a!==i&&(a=i,s(a.object))}function g(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:function(n,i,c,h,g){let _=!1,v=function(t,n,i,a){let o=a.wireframe===!0,s=r[n.id];s===void 0&&(s={},r[n.id]=s);let c=t.isInstancedMesh===!0?t.id:0,u=s[c];u===void 0&&(u={},s[c]=u);let d=u[i.id];d===void 0&&(d={},u[i.id]=d);let f=d[o];return f===void 0&&(f=l(e.createVertexArray()),d[o]=f),f}(n,h,c,i);a!==v&&(a=v,s(a.object)),(_=function(e,t,n,r){let i=a.attributes,o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=i[t],r=o[t];if(r===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(r=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(r=e.instanceColor)),n===void 0||n.attribute!==r||r&&n.data!==r.data)return!0;s++}return a.attributesNum!==s||a.index!==r}(n,h,c,g))&&function(e,t,n,r){let i={},o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=o[t];n===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(n=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(n=e.instanceColor));let r={};r.attribute=n,n&&n.data&&(r.data=n.data),i[t]=r,s++}a.attributes=i,a.attributesNum=s,a.index=r}(n,h,c,g),g!==null&&t.update(g,e.ELEMENT_ARRAY_BUFFER),(_||o)&&(o=!1,function(n,r,i,a){u();let o=a.attributes,s=i.getAttributes(),c=r.defaultAttributeValues;for(let r in s){let i=s[r];if(i.location>=0){let s=o[r];if(s===void 0&&(r===`instanceMatrix`&&n.instanceMatrix&&(s=n.instanceMatrix),r===`instanceColor`&&n.instanceColor&&(s=n.instanceColor)),s!==void 0){let r=s.normalized,o=s.itemSize,c=t.get(s);if(c===void 0)continue;let l=c.buffer,u=c.type,p=c.bytesPerElement,h=u===e.INT||u===e.UNSIGNED_INT||s.gpuType===1013;if(s.isInterleavedBufferAttribute){let t=s.data,c=t.isInterleavedBuffer===!0?t.stride:t.itemSize,g=s.offset;if(t.isInstancedInterleavedBuffer||t.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)f(i.location+e,t.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=t.meshPerAttribute*t.count)}else for(let e=0;e<i.locationSize;e++)d(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)m(i.location+e,o/i.locationSize,u,r,c*p,(g+o/i.locationSize*e)*p,h)}else{if(s.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)f(i.location+e,s.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=s.meshPerAttribute*s.count)}else for(let e=0;e<i.locationSize;e++)d(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)m(i.location+e,o/i.locationSize,u,r,o*p,o/i.locationSize*e*p,h)}}else if(c!==void 0){let t=c[r];if(t!==void 0)switch(t.length){case 2:e.vertexAttrib2fv(i.location,t);break;case 3:e.vertexAttrib3fv(i.location,t);break;case 4:e.vertexAttrib4fv(i.location,t);break;default:e.vertexAttrib1fv(i.location,t)}}}}p()}(n,i,c,h),g!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(g).buffer))},reset:h,resetDefaultState:g,dispose:function(){h();for(let e in r){let t=r[e];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e]}},releaseStatesOfGeometry:function(e){if(r[e.id]===void 0)return;let t=r[e.id];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e.id]},releaseStatesOfObject:function(e){for(let t in r){let n=r[t],i=e.isInstancedMesh===!0?e.id:0,a=n[i];if(a!==void 0){for(let e in a){let t=a[e];for(let e in t)c(t[e].object),delete t[e];delete a[e]}delete n[i],Object.keys(n).length===0&&delete r[t]}}},releaseStatesOfProgram:function(e){for(let t in r){let n=r[t];for(let t in n){let r=n[t];if(r[e.id]===void 0)continue;let i=r[e.id];for(let e in i)c(i[e].object),delete i[e];delete r[e.id]}}},initAttributes:u,enableAttribute:d,disableUnusedAttributes:p}}function ag(e,t,n){let r;this.setMode=function(e){r=e},this.render=function(t,i){e.drawArrays(r,t,i),n.update(i,r,1)},this.renderInstances=function(t,i,a){a!==0&&(e.drawArraysInstanced(r,t,i,a),n.update(i,r,a))},this.renderMultiDraw=function(e,i,a){if(a===0)return;t.get(`WEBGL_multi_draw`).multiDrawArraysWEBGL(r,e,0,i,0,a);let o=0;for(let e=0;e<a;e++)o+=i[e];n.update(o,r,1)}}function og(e,t,n,r){let i;function a(t){if(t===`highp`){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return`highp`;t=`mediump`}return t===`mediump`&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?`mediump`:`lowp`}let o=n.precision===void 0?`highp`:n.precision,s=a(o);s!==o&&(z(`WebGLRenderer:`,o,`not supported, using`,s,`instead.`),o=s);let c=n.reversedDepthBuffer===!0&&t.has(`EXT_clip_control`),l=n.logarithmicDepthBuffer===!0&&c===!1;n.reversedDepthBuffer===!0&&c===!1&&z(`WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.`),n.logarithmicDepthBuffer===!0&&c===!0&&z(`WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.`);let u=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),d=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),f=e.getParameter(e.MAX_TEXTURE_SIZE),p=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),m=e.getParameter(e.MAX_VERTEX_ATTRIBS),h=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),g=e.getParameter(e.MAX_VARYING_VECTORS),_=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),v=e.getParameter(e.MAX_SAMPLES),y=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:function(){if(i!==void 0)return i;if(t.has(`EXT_texture_filter_anisotropic`)===!0){let n=t.get(`EXT_texture_filter_anisotropic`);i=e.getParameter(n.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i},getMaxPrecision:a,textureFormatReadable:function(t){return t===1023||r.convert(t)===e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT)},textureTypeReadable:function(n){let i=n===1016&&(t.has(`EXT_color_buffer_half_float`)||t.has(`EXT_color_buffer_float`));return!(n!==1009&&n!==1015&&!i&&r.convert(n)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))},precision:o,logarithmicDepthBuffer:l,reversedDepthBuffer:c,maxTextures:u,maxVertexTextures:d,maxTextureSize:f,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:h,maxVaryings:g,maxFragmentUniforms:_,maxSamples:v,samples:y}}function sg(e){let t=this,n=null,r=0,i=!1,a=!1,o=new el,s=new U,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(e,t){let n=e.length!==0||t||r!==0||i;return i=t,r=e.length,n},this.beginShadows=function(){a=!0,l(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(e,t){n=l(e,t,0)},this.setState=function(o,s,u){let d=o.clippingPlanes,f=o.clipIntersection,p=o.clipShadows,m=e.get(o);if(!i||d===null||d.length===0||a&&!p)a?l(null):(c.value!==n&&(c.value=n,c.needsUpdate=r>0),t.numPlanes=r,t.numIntersection=0);else{let e=a?0:r,t=e*4,i=m.clippingState||null;c.value=i,i=l(d,s,t,u);for(let e=0;e!==t;++e)i[e]=n[e];m.clippingState=i,this.numIntersection=f?this.numPlanes:0,this.numPlanes+=e}};function l(e,n,r,i){let a=e===null?0:e.length,l=null;if(a!==0){if(l=c.value,i!==!0||l===null){let t=r+a*4,i=n.matrixWorldInverse;s.getNormalMatrix(i),(l===null||l.length<t)&&(l=new Float32Array(t));for(let t=0,n=r;t!==a;++t,n+=4)o.copy(e[t]).applyMatrix4(i,s),o.normal.toArray(l,n),l[n+3]=o.constant}c.value=l,c.needsUpdate=!0}return t.numPlanes=a,t.numIntersection=0,l}}var cg=256,lg=3,ug=20,dg=256,fg=16,pg=3,mg=new H,hg=new W,gg=class e{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new _h(e,`PMREM`),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,r=100,i={}){let{size:a=256,position:o=mg}=i,s=this._renderer;this._setSize(a);let c=this._allocateTarget(),l=this._getSourceTarget(!0);t>0&&(l.texture.mipmapsAutoUpdate=!1);let u=s.autoClear,d=s.autoClearColor,f=s.autoClearDepth,p=s.autoClearStencil,m=e.background;s.autoClear=!0,s.autoClearColor=!0,s.autoClearDepth=!0,s.autoClearStencil=!0,m===null&&(e.background=s.getClearColor(hg));let h=new th(n,r,l);return h.position.copy(o),h.update(s,e),s.autoClear=u,s.autoClearColor=d,s.autoClearDepth=f,s.autoClearStencil=p,e.background=m,t>0&&(l.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(cg,_i(e))}_fromTexture(e,t){e.mapping===301||e.mapping===302?this._setSize(e.image.length===0?cg:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=vh(e,!1,!1),n=Math.log2(e)-lg;for(let r=0;r<=n;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name=`PMREM`,t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=vh(t,!0,e)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=yh(`PMREMGGXConvolution`,{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${dg}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`),this._integrationMaterial=yh(`PMREMGGXIntegration`,{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:fg}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`));let n=this._cubeSize,r=t.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let a=this._integrationMaterial.uniforms;a.envMap.value=this._sourceTarget.texture,a.sourceLod.value=Math.log2(n/fg);for(let o=0;o<=r;o++){let s=e.lodToRoughness(o,r);if(o>r-pg)a.roughness.value=s,this._cubeMapGenerator.render(t,o,this._integrationMaterial);else{let e=s>0?Math.log2(n)+.5*Math.log2(6/(dg*s**4))+.5:0;i.roughness.value=s,i.lodBias.value=e,this._cubeMapGenerator.render(t,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=yh(`PMREMSphericalGaussianBlur`,{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${ug}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`));let n=this._blurMaterial,r=n.uniforms,i=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=i.texture,this._cubeMapGenerator.render(e,0,n),r.envMap.value=e.texture,this._cubeMapGenerator.render(i,0,n)}};function _g(e){let t=new WeakMap,n=new WeakMap,r=null;function i(e,t){return t===303?e.mapping=301:t===304&&(e.mapping=302),e}function a(e){let n=e.target;n.removeEventListener(`dispose`,a);let r=t.get(n);r!==void 0&&(t.delete(n),r.dispose())}function o(e){let t=e.target;t.removeEventListener(`dispose`,o);let r=n.get(t);r!==void 0&&(n.delete(t),r.dispose())}return{get:function(s,c=!1){return s==null?null:c?function(t){if(t&&t.isTexture&&t.isPMREMTexture!==!0){let i=t.mapping,a=i===303||i===304,s=i===301||i===302;if(a||s){let i=n.get(t),c=i===void 0?0:i.texture.pmremVersion;if(t.isRenderTargetTexture&&t.pmremVersion!==c)return r===null&&(r=new gg(e)),i=a?r.fromEquirectangular(t,i):r.fromCubemap(t,i),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),i.texture;if(i!==void 0)return i.texture;{let c=t.image;return a&&c&&c.height>0||s&&c&&function(e){let t=0;for(let n=0;n<6;n++)e[n]!==void 0&&t++;return t===6}(c)?(r===null&&(r=new gg(e)),i=a?r.fromEquirectangular(t):r.fromCubemap(t),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),t.addEventListener(`dispose`,o),i.texture):null}}}return t}(s):function(n){if(n&&n.isTexture){let r=n.mapping;if(r===303||r===304){if(t.has(n))return i(t.get(n).texture,n.mapping);{let r=n.image;if(r&&r.height>0){let o=new gh(r.height);return o.fromEquirectangularTexture(e,n),t.set(n,o),n.addEventListener(`dispose`,a),i(o.texture,n.mapping)}return null}}}return n}(s)},dispose:function(){t=new WeakMap,n=new WeakMap,r!==null&&(r.dispose(),r=null)}}}function vg(e){let t={};function n(n){if(t[n]!==void 0)return t[n];let r=e.getExtension(n);return t[n]=r,r}return{has:function(e){return n(e)!==null},init:function(){n(`EXT_color_buffer_float`),n(`WEBGL_clip_cull_distance`),n(`OES_texture_float_linear`),n(`EXT_color_buffer_half_float`),n(`WEBGL_multisampled_render_to_texture`),n(`WEBGL_render_shared_exponent`)},get:function(e){let t=n(e);return t===null&&ci(`WebGLRenderer: `+e+` extension not supported.`),t}}}function yg(e,t,n,r){let i={},a=new WeakMap,o=new FinalizationRegistry(e=>delete i[e]);function s(e){c(e.target)}function c(e){e.index!==null&&t.remove(e.index);for(let n in e.attributes)t.remove(e.attributes[n]);e.removeEventListener(`dispose`,s),delete i[e.id],o.unregister(e);let c=a.get(e);c&&(t.remove(c),a.delete(e)),r.releaseStatesOfGeometry(e),e.isInstancedBufferGeometry===!0&&delete e._maxInstanceCount,n.memory.geometries--}function l(e){let n=e.index,r=e.attributes.position,i=0;if(r===void 0)return;let o=n===null?r.count-1:n.count,s=new(r.count>=65535?cc:sc)(Math.ceil(o/3)*6,1),c=s.array;if(n!==null){let e=n.array;i=n.version;for(let t=0,n=0;t<o;t+=3){let r=e[t+0],i=e[t+1],a=e[t+2];c[n++]=r,c[n++]=i,c[n++]=i,c[n++]=a,c[n++]=a,c[n++]=r}}else{i=r.version;for(let e=0,t=0;e<o;e+=3){let n=e+0,r=e+1,i=e+2;c[t++]=n,c[t++]=r,c[t++]=r,c[t++]=i,c[t++]=i,c[t++]=n}}s.version=i;let l=a.get(e);l&&t.remove(l),a.set(e,s)}return{get:function(e,t){return i[t.id]===void 0&&(t.addEventListener(`dispose`,s),i[t.id]=new WeakRef(t),o.register(t,t.id,t),n.memory.geometries++),t},update:function(n){let r=n.attributes;for(let n in r)t.update(r[n],e.ARRAY_BUFFER)},getWireframeAttribute:function(e){let t=a.get(e);if(t){let n=e.index;n!==null&&t.version<n.version&&l(e)}else l(e);return a.get(e)},dispose:function(){for(let e in i){let t=i[e].deref();t!==void 0&&c(t)}}}}function bg(e,t,n){let r,i,a;this.setMode=function(e){r=e},this.setIndex=function(e){i=e.type,a=e.bytesPerElement},this.render=function(t,o){e.drawElements(r,o,i,t*a),n.update(o,r,1)},this.renderInstances=function(t,o,s){s!==0&&(e.drawElementsInstanced(r,o,i,t*a,s),n.update(o,r,s))},this.renderMultiDraw=function(e,a,o){if(o===0)return;t.get(`WEBGL_multi_draw`).multiDrawElementsWEBGL(r,a,0,i,e,0,o);let s=0;for(let e=0;e<o;e++)s+=a[e];n.update(s,r,1)}}function xg(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};return{memory:t,render:n,programs:null,autoReset:!0,reset:function(){n.calls=0,n.triangles=0,n.points=0,n.lines=0},update:function(t,r,i){switch(n.calls++,r){case e.TRIANGLES:n.triangles+=t/3*i;break;case e.LINES:n.lines+=t/2*i;break;case e.LINE_STRIP:n.lines+=i*(t-1);break;case e.LINE_LOOP:n.lines+=i*t;break;case e.POINTS:n.points+=i*t;break;default:B(`WebGLInfo: Unknown draw mode:`,r)}}}}function Sg(e,t,n){let r=new WeakMap,i=new la;return{update:function(a,o,s){let c=a.morphTargetInfluences,l=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=l===void 0?0:l.length,d=r.get(o);if(d===void 0||d.count!==u){d!==void 0&&d.texture.dispose();let e=o.morphAttributes.position!==void 0,n=o.morphAttributes.normal!==void 0,a=o.morphAttributes.color!==void 0,s=o.morphAttributes.position||[],c=o.morphAttributes.normal||[],l=o.morphAttributes.color||[],f=0;e===!0&&(f=1),n===!0&&(f=2),a===!0&&(f=3);let p=o.attributes.position.count*f,m=1;p>t.maxTextureSize&&(m=Math.ceil(p/t.maxTextureSize),p=t.maxTextureSize);let h=new Float32Array(p*m*4*u),g=new fa(h,p,m,u);g.type=ht,g.needsUpdate=!0;let _=f*4;for(let t=0;t<u;t++){let r=s[t],o=c[t],u=l[t],d=p*m*4*t;for(let t=0;t<r.count;t++){let s=t*_;e===!0&&(i.fromBufferAttribute(r,t),h[d+s+0]=i.x,h[d+s+1]=i.y,h[d+s+2]=i.z,h[d+s+3]=0),n===!0&&(i.fromBufferAttribute(o,t),h[d+s+4]=i.x,h[d+s+5]=i.y,h[d+s+6]=i.z,h[d+s+7]=0),a===!0&&(i.fromBufferAttribute(u,t),h[d+s+8]=i.x,h[d+s+9]=i.y,h[d+s+10]=i.z,h[d+s+11]=u.itemSize===4?i.w:1)}}function v(){g.dispose(),r.delete(o),o.removeEventListener(`dispose`,v)}d={count:u,texture:g,size:new V(p,m)},r.set(o,d),o.addEventListener(`dispose`,v)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)s.getUniforms().setValue(e,`morphTexture`,a.morphTexture,n);else{let t=0;for(let e=0;e<c.length;e++)t+=c[e];let n=o.morphTargetsRelative?1:1-t;s.getUniforms().setValue(e,`morphTargetBaseInfluence`,n),s.getUniforms().setValue(e,`morphTargetInfluences`,c)}s.getUniforms().setValue(e,`morphTargetsTexture`,d.texture,n),s.getUniforms().setValue(e,`morphTargetsTextureSize`,d.size)}}}function Cg(e,t,n,r,i){let a=new WeakMap;function o(e){let t=e.target;t.removeEventListener(`dispose`,o),r.releaseStatesOfObject(t),n.remove(t.instanceMatrix),t.instanceColor!==null&&n.remove(t.instanceColor)}return{update:function(r){let s=i.render.frame,c=r.geometry,l=t.get(r,c);if(a.get(l)!==s&&(t.update(l),a.set(l,s)),r.isInstancedMesh&&(r.hasEventListener(`dispose`,o)===!1&&r.addEventListener(`dispose`,o),a.get(r)!==s&&(n.update(r.instanceMatrix,e.ARRAY_BUFFER),r.instanceColor!==null&&n.update(r.instanceColor,e.ARRAY_BUFFER),a.set(r,s))),r.isSkinnedMesh){let e=r.skeleton;a.get(e)!==s&&(e.update(),a.set(e,s))}return l},dispose:function(){a=new WeakMap}}}var wg={1:`LINEAR_TONE_MAPPING`,2:`REINHARD_TONE_MAPPING`,3:`CINEON_TONE_MAPPING`,4:`ACES_FILMIC_TONE_MAPPING`,6:`AGX_TONE_MAPPING`,7:`NEUTRAL_TONE_MAPPING`,5:`CUSTOM_TONE_MAPPING`};function Tg(e,t,n,r,i,a){let o=new da(t,n,{type:e,depthBuffer:i,stencilBuffer:a,samples:r?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),s=null,c=null,l=null,u=new Cc;u.setAttribute(`position`,new lc([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute(`uv`,new lc([0,2,0,0,2,0],2));let d=new bp({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),f=new El(u,d),p=new wm(-1,1,1,-1,0,1),m=null,h=null,g=!1,_,v=null,y=[],b=!1,x=performance.now();this.setSize=function(e,t){o.setSize(e,t),s!==null&&s.setSize(e,t),c!==null&&c.setSize(e,t);for(let n=0;n<y.length;n++){let r=y[n];r.setSize&&r.setSize(e,t)}},this.setEffects=function(e){y=e,b=y.length>0&&y[0].isRenderPass===!0;let t=o.width,n=o.height;y.length>0&&s===null&&(s=new da(t,n,{type:gt,depthBuffer:!1,stencilBuffer:!1}),c=new da(t,n,{type:gt,depthBuffer:!1,stencilBuffer:!1}));let r=i===!0&&y.some(e=>e.needsDepthTexture===!0);r!==(o.depthTexture!==null)&&(r===!0&&l===null&&(l=new Tu(t,n),a===!0&&(l.format=Et,l.type=yt)),o.dispose(),o.depthTexture=r?l:null,o.resolveDepthBuffer=r,o.storeMultisampledDepthBuffer=r);for(let e=0;e<y.length;e++){let i=y[e];i.setSize&&i.setSize(t,n),r&&i.needsDepthTexture===!0&&i.setDepthTexture&&i.setDepthTexture(l)}},this.begin=function(e,t){if(g||e.toneMapping===0&&y.length===0)return!1;if(v=t,t!==null){let e=t.width,n=t.height;(o.width!==e||o.height!==n)&&this.setSize(e,n)}return b===!1&&e.setRenderTarget(o),_=e.toneMapping,e.toneMapping=0,!0},this.hasRenderPass=function(){return b},this.end=function(e){e.toneMapping=_,g=!0;let t=performance.now(),n=(t-x)/1e3;x=t;let r=o,i=s;for(let t=0;t<y.length;t++){let a=y[t];a.enabled!==!1&&(a.render(e,i,r,n),a.needsSwap!==!1&&(r=i,i=i===s?c:s))}if(m!==e.outputColorSpace||h!==e.toneMapping){m=e.outputColorSpace,h=e.toneMapping,d.defines={},Ti.getTransfer(m)===`srgb`&&(d.defines.SRGB_TRANSFER=``);let t=wg[h];t&&(d.defines[t]=``),d.needsUpdate=!0}d.uniforms.tDiffuse.value=r.texture,e.setRenderTarget(v),e.render(f,p),v=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){o.dispose(),s!==null&&s.dispose(),c!==null&&c.dispose(),l!==null&&l.dispose(),u.dispose(),d.dispose()}}var Eg=new ca,e_=new Tu(1,1),t_=new Eu(1),n_=new fa,r_=new pa,i_=new wu,a_=[],o_=[],s_=new Float32Array(16),c_=new Float32Array(9),l_=new Float32Array(4);function u_(e,t,n){let r=e[0];if(r<=0||r>0)return e;let i=t*n,a=a_[i];if(a===void 0&&(a=new Float32Array(i),a_[i]=a),t!==0){r.toArray(a,0);for(let r=1,i=0;r!==t;++r)i+=n,e[r].toArray(a,i)}return a}function d_(e,t){if(e.length!==t.length)return!1;for(let n=0,r=e.length;n<r;n++)if(e[n]!==t[n])return!1;return!0}function f_(e,t){for(let n=0,r=t.length;n<r;n++)e[n]=t[n]}function p_(e,t){let n=o_[t];n===void 0&&(n=new Int32Array(t),o_[t]=n);for(let r=0;r!==t;++r)n[r]=e.allocateTextureUnit();return n}function m_(e,t){let n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function h_(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(d_(n,t))return;e.uniform2fv(this.addr,t),f_(n,t)}}function g_(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(d_(n,t))return;e.uniform3fv(this.addr,t),f_(n,t)}}function __(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(d_(n,t))return;e.uniform4fv(this.addr,t),f_(n,t)}}function v_(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(d_(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),f_(n,t)}else{if(d_(n,r))return;l_.set(r),e.uniformMatrix2fv(this.addr,!1,l_),f_(n,r)}}function y_(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(d_(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),f_(n,t)}else{if(d_(n,r))return;c_.set(r),e.uniformMatrix3fv(this.addr,!1,c_),f_(n,r)}}function b_(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(d_(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),f_(n,t)}else{if(d_(n,r))return;s_.set(r),e.uniformMatrix4fv(this.addr,!1,s_),f_(n,r)}}function x_(e,t){let n=this.cache;t=Number(t),n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function S_(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(d_(n,t))return;e.uniform2iv(this.addr,t),f_(n,t)}}function C_(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(d_(n,t))return;e.uniform3iv(this.addr,t),f_(n,t)}}function w_(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(d_(n,t))return;e.uniform4iv(this.addr,t),f_(n,t)}}function T_(e,t){let n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function E_(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(d_(n,t))return;e.uniform2uiv(this.addr,t),f_(n,t)}}function e1(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(d_(n,t))return;e.uniform3uiv(this.addr,t),f_(n,t)}}function t1(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(d_(n,t))return;e.uniform4uiv(this.addr,t),f_(n,t)}}function n1(e){return e.version===0&&(e.compareFunction=519,e.needsUpdate=!0),e}function r1(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),a=this.type===e.SAMPLER_2D_SHADOW?n1(e_):Eg,n.setTexture2D(t||a,i)}function i1(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture3D(t||r_,i)}function a1(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),a=this.type===e.SAMPLER_CUBE_SHADOW?n1(t_):i_,n.setTextureCube(t||a,i)}function o1(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture2DArray(t||n_,i)}function s1(e,t){e.uniform1fv(this.addr,t)}function c1(e,t){let n=u_(t,this.size,2);e.uniform2fv(this.addr,n)}function l1(e,t){let n=u_(t,this.size,3);e.uniform3fv(this.addr,n)}function u1(e,t){let n=u_(t,this.size,4);e.uniform4fv(this.addr,n)}function d1(e,t){let n=u_(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function f1(e,t){let n=u_(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function p1(e,t){let n=u_(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function m1(e,t){e.uniform1iv(this.addr,t)}function h1(e,t){e.uniform2iv(this.addr,t)}function g1(e,t){e.uniform3iv(this.addr,t)}function _1(e,t){e.uniform4iv(this.addr,t)}function v1(e,t){e.uniform1uiv(this.addr,t)}function y1(e,t){e.uniform2uiv(this.addr,t)}function b1(e,t){e.uniform3uiv(this.addr,t)}function x1(e,t){e.uniform4uiv(this.addr,t)}function S1(e,t,n){let r=this.cache,i=t.length,a=p_(n,i),o;d_(r,a)||(e.uniform1iv(this.addr,a),f_(r,a)),o=this.type===e.SAMPLER_2D_SHADOW?n1(e_):Eg;for(let e=0;e!==i;++e)n.setTexture2D(t[e]||o,a[e])}function C1(e,t,n){let r=this.cache,i=t.length,a=p_(n,i);d_(r,a)||(e.uniform1iv(this.addr,a),f_(r,a));for(let e=0;e!==i;++e)n.setTexture3D(t[e]||r_,a[e])}function w1(e,t,n){let r=this.cache,i=t.length,a=p_(n,i),o;d_(r,a)||(e.uniform1iv(this.addr,a),f_(r,a)),o=this.type===e.SAMPLER_CUBE_SHADOW?n1(t_):i_;for(let e=0;e!==i;++e)n.setTextureCube(t[e]||o,a[e])}function T1(e,t,n){let r=this.cache,i=t.length,a=p_(n,i);d_(r,a)||(e.uniform1iv(this.addr,a),f_(r,a));for(let e=0;e!==i;++e)n.setTexture2DArray(t[e]||n_,a[e])}var E1=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=function(e){switch(e){case 5126:return m_;case 35664:return h_;case 35665:return g_;case 35666:return __;case 35674:return v_;case 35675:return y_;case 35676:return b_;case 5124:case 35670:return x_;case 35667:case 35671:return S_;case 35668:case 35672:return C_;case 35669:case 35673:return w_;case 5125:return T_;case 36294:return E_;case 36295:return e1;case 36296:return t1;case 35678:case 36198:case 36298:case 36306:case 35682:return r1;case 35679:case 36299:case 36307:return i1;case 35680:case 36300:case 36308:case 36293:return a1;case 36289:case 36303:case 36311:case 36292:return o1}}(t.type)}},e0=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=function(e){switch(e){case 5126:return s1;case 35664:return c1;case 35665:return l1;case 35666:return u1;case 35674:return d1;case 35675:return f1;case 35676:return p1;case 5124:case 35670:return m1;case 35667:case 35671:return h1;case 35668:case 35672:return g1;case 35669:case 35673:return _1;case 5125:return v1;case 36294:return y1;case 36295:return b1;case 36296:return x1;case 35678:case 36198:case 36298:case 36306:case 35682:return S1;case 35679:case 36299:case 36307:return C1;case 35680:case 36300:case 36308:case 36293:return w1;case 36289:case 36303:case 36311:case 36292:return T1}}(t.type)}},t0=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let i=0,a=r.length;i!==a;++i){let a=r[i];a.setValue(e,t[a.id],n)}}},n0=/(\w+)(\])?(\[|\.)?/g;function r0(e,t){e.seq.push(t),e.map[t.id]=t}function i0(e,t,n){let r=e.name,i=r.length;for(n0.lastIndex=0;;){let a=n0.exec(r),o=n0.lastIndex,s=a[1],c=a[2]===`]`,l=a[3];if(c&&(s|=0),l===void 0||l===`[`&&o+2===i){r0(n,l===void 0?new E1(s,e,t):new e0(s,e,t));break}{let e=n.map[s];e===void 0&&(e=new t0(s),r0(n,e)),n=e}}}var a0=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let n=e.getActiveUniform(t,r);i0(n,e.getUniformLocation(t,n.name),this)}let r=[],i=[];for(let t of this.seq)t.type===e.SAMPLER_2D_SHADOW||t.type===e.SAMPLER_CUBE_SHADOW||t.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(t):i.push(t);r.length>0&&(this.seq=r.concat(i))}setValue(e,t,n,r){let i=this.map[t];i!==void 0&&i.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let i=0,a=t.length;i!==a;++i){let a=t[i],o=n[a.id];o.needsUpdate!==!1&&a.setValue(e,o.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,i=e.length;r!==i;++r){let i=e[r];i.id in t&&n.push(i)}return n}};function o0(e,t,n){let r=e.createShader(t);return e.shaderSource(r,n),e.compileShader(r),r}var s0=37297,c0=0,l0=new U;function u0(e,t,n){let r=e.getShaderParameter(t,e.COMPILE_STATUS),i=(e.getShaderInfoLog(t)||``).trim();if(r&&i===``)return``;let a=/ERROR: 0:(\d+)/.exec(i);if(a){let r=parseInt(a[1]);return n.toUpperCase()+`

`+i+`

`+function(e,t){let n=e.split(`
`),r=[],i=Math.max(t-6,0),a=Math.min(t+6,n.length);for(let e=i;e<a;e++){let i=e+1;r.push(`${i===t?`>`:` `} ${i}: ${n[e]}`)}return r.join(`
`)}(e.getShaderSource(t),r)}return i}var d0={1:`Linear`,2:`Reinhard`,3:`Cineon`,4:`ACESFilmic`,6:`AgX`,7:`Neutral`,5:`Custom`},f0=new H;function p0(e){return e!==``}function m0(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function h0(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var g0=/^[ \t]*#include +<([\w\d./]+)>/gm;function _0(e){return e.replace(g0,v0)}function v0(e,t){let n=q[t];if(n===void 0)throw Error(`THREE.WebGLProgram: Can not resolve #include <`+t+`>`);return _0(n)}var y0=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function b0(e){return e.replace(y0,x0)}function x0(e,t,n,r){let i=``;for(let e=parseInt(t);e<parseInt(n);e++)i+=r.replace(/\[\s*i\s*\]/g,`[ `+e+` ]`).replace(/UNROLLED_LOOP_INDEX/g,e);return i}function S0(e){let t=`precision ${e.precision} float;
	precision ${e.precision} int;
	precision ${e.precision} sampler2D;
	precision ${e.precision} samplerCube;
	precision ${e.precision} sampler3D;
	precision ${e.precision} sampler2DArray;
	precision ${e.precision} sampler2DShadow;
	precision ${e.precision} samplerCubeShadow;
	precision ${e.precision} sampler2DArrayShadow;
	precision ${e.precision} isampler2D;
	precision ${e.precision} isampler3D;
	precision ${e.precision} isamplerCube;
	precision ${e.precision} isampler2DArray;
	precision ${e.precision} usampler2D;
	precision ${e.precision} usampler3D;
	precision ${e.precision} usamplerCube;
	precision ${e.precision} usampler2DArray;
	`;return e.precision===`highp`?t+=`
#define HIGH_PRECISION`:e.precision===`mediump`?t+=`
#define MEDIUM_PRECISION`:e.precision===`lowp`&&(t+=`
#define LOW_PRECISION`),t}var C0={1:`SHADOWMAP_TYPE_PCF`,3:`SHADOWMAP_TYPE_VSM`},w0={302:`ENVMAP_MODE_REFRACTION`},T0={0:`ENVMAP_BLENDING_MULTIPLY`,1:`ENVMAP_BLENDING_MIX`,2:`ENVMAP_BLENDING_ADD`};function E0(e,t,n,r){let i=e.getContext(),a=n.defines,o=n.vertexShader,s=n.fragmentShader,c=function(e){return C0[e.shadowMapType]||`SHADOWMAP_TYPE_BASIC`}(n),l=n.envMapPMREM===!0?`ENVMAP_TYPE_PMREM`:`ENVMAP_TYPE_CUBE`,u=n.envMap===!1?`ENVMAP_MODE_REFLECTION`:w0[n.envMapMode]||`ENVMAP_MODE_REFLECTION`,d=n.envMap===!1?`ENVMAP_BLENDING_NONE`:T0[n.combine]||`ENVMAP_BLENDING_NONE`,f=[n.extensionClipCullDistance?`#extension GL_ANGLE_clip_cull_distance : require`:``,n.extensionMultiDraw?`#extension GL_ANGLE_multi_draw : require`:``].filter(p0).join(`
`),p=function(e){let t=[];for(let n in e){let r=e[n];r!==!1&&t.push(`#define `+n+` `+r)}return t.join(`
`)}(a),m=i.createProgram(),h,g,_=n.glslVersion?`#version `+n.glslVersion+`
`:``;n.isRawShaderMaterial?((h=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(p0).join(`
`)).length>0&&(h+=`
`),(g=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(p0).join(`
`)).length>0&&(g+=`
`)):(h=[S0(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.extensionClipCullDistance?`#define USE_CLIP_DISTANCE`:``,n.batching?`#define USE_BATCHING`:``,n.batchingColor?`#define USE_BATCHING_COLOR`:``,n.instancing?`#define USE_INSTANCING`:``,n.instancingColor?`#define USE_INSTANCING_COLOR`:``,n.instancingMorph?`#define USE_INSTANCING_MORPH`:``,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.map?`#define USE_MAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+u:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.displacementMap?`#define USE_DISPLACEMENTMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.mapUv?`#define MAP_UV `+n.mapUv:``,n.alphaMapUv?`#define ALPHAMAP_UV `+n.alphaMapUv:``,n.lightMapUv?`#define LIGHTMAP_UV `+n.lightMapUv:``,n.aoMapUv?`#define AOMAP_UV `+n.aoMapUv:``,n.emissiveMapUv?`#define EMISSIVEMAP_UV `+n.emissiveMapUv:``,n.bumpMapUv?`#define BUMPMAP_UV `+n.bumpMapUv:``,n.normalMapUv?`#define NORMALMAP_UV `+n.normalMapUv:``,n.displacementMapUv?`#define DISPLACEMENTMAP_UV `+n.displacementMapUv:``,n.metalnessMapUv?`#define METALNESSMAP_UV `+n.metalnessMapUv:``,n.roughnessMapUv?`#define ROUGHNESSMAP_UV `+n.roughnessMapUv:``,n.anisotropyMapUv?`#define ANISOTROPYMAP_UV `+n.anisotropyMapUv:``,n.clearcoatMapUv?`#define CLEARCOATMAP_UV `+n.clearcoatMapUv:``,n.clearcoatNormalMapUv?`#define CLEARCOAT_NORMALMAP_UV `+n.clearcoatNormalMapUv:``,n.clearcoatRoughnessMapUv?`#define CLEARCOAT_ROUGHNESSMAP_UV `+n.clearcoatRoughnessMapUv:``,n.diffuseRoughnessMapUv?`#define DIFFUSE_ROUGHNESSMAP_UV `+n.diffuseRoughnessMapUv:``,n.iridescenceMapUv?`#define IRIDESCENCEMAP_UV `+n.iridescenceMapUv:``,n.iridescenceThicknessMapUv?`#define IRIDESCENCE_THICKNESSMAP_UV `+n.iridescenceThicknessMapUv:``,n.sheenColorMapUv?`#define SHEEN_COLORMAP_UV `+n.sheenColorMapUv:``,n.sheenRoughnessMapUv?`#define SHEEN_ROUGHNESSMAP_UV `+n.sheenRoughnessMapUv:``,n.specularMapUv?`#define SPECULARMAP_UV `+n.specularMapUv:``,n.specularColorMapUv?`#define SPECULAR_COLORMAP_UV `+n.specularColorMapUv:``,n.specularIntensityMapUv?`#define SPECULAR_INTENSITYMAP_UV `+n.specularIntensityMapUv:``,n.transmissionMapUv?`#define TRANSMISSIONMAP_UV `+n.transmissionMapUv:``,n.thicknessMapUv?`#define THICKNESSMAP_UV `+n.thicknessMapUv:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexNormals?`#define HAS_NORMAL`:``,n.vertexColors?`#define USE_COLOR`:``,n.vertexAlphas?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.flatShading?`#define FLAT_SHADED`:``,n.skinning?`#define USE_SKINNING`:``,n.morphTargets?`#define USE_MORPHTARGETS`:``,n.morphNormals&&n.flatShading===!1?`#define USE_MORPHNORMALS`:``,n.morphColors?`#define USE_MORPHCOLORS`:``,n.morphTargetsCount>0?`#define MORPHTARGETS_TEXTURE_STRIDE `+n.morphTextureStride:``,n.morphTargetsCount>0?`#define MORPHTARGETS_COUNT `+n.morphTargetsCount:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.sizeAttenuation?`#define USE_SIZEATTENUATION`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 modelMatrix;`,`uniform mat4 modelViewMatrix;`,`uniform mat4 projectionMatrix;`,`uniform mat4 viewMatrix;`,`uniform mat3 normalMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,`#ifdef USE_INSTANCING`,`	attribute mat4 instanceMatrix;`,`#endif`,`#ifdef USE_INSTANCING_COLOR`,`	attribute vec3 instanceColor;`,`#endif`,`#ifdef USE_INSTANCING_MORPH`,`	uniform sampler2D morphTexture;`,`#endif`,`attribute vec3 position;`,`attribute vec3 normal;`,`attribute vec2 uv;`,`#ifdef USE_UV1`,`	attribute vec2 uv1;`,`#endif`,`#ifdef USE_UV2`,`	attribute vec2 uv2;`,`#endif`,`#ifdef USE_UV3`,`	attribute vec2 uv3;`,`#endif`,`#ifdef USE_TANGENT`,`	attribute vec4 tangent;`,`#endif`,`#if defined( USE_COLOR_ALPHA )`,`	attribute vec4 color;`,`#elif defined( USE_COLOR )`,`	attribute vec3 color;`,`#endif`,`#ifdef USE_SKINNING`,`	attribute vec4 skinIndex;`,`	attribute vec4 skinWeight;`,`#endif`,`
`].filter(p0).join(`
`),g=[S0(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.alphaToCoverage?`#define ALPHA_TO_COVERAGE`:``,n.map?`#define USE_MAP`:``,n.matcap?`#define USE_MATCAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+l:``,n.envMap?`#define `+u:``,n.envMap?`#define `+d:``,n.envMapPMREM?`#define ENVMAP_MAX_LOD `+n.envMapMaxLod+`.0`:``,n.envMapPMREM?`#define ENVMAP_SIZE `+n.envMapSize+`.0`:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.packedNormalMap?`#define USE_PACKED_NORMALMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoat?`#define USE_CLEARCOAT`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughness?`#define USE_DIFFUSE_ROUGHNESS`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.dispersion?`#define USE_DISPERSION`:``,n.retroreflection?`#define USE_RETROREFLECTION`:``,n.iridescence?`#define USE_IRIDESCENCE`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaTest?`#define USE_ALPHATEST`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.sheen?`#define USE_SHEEN`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexColors||n.instancingColor?`#define USE_COLOR`:``,n.vertexAlphas||n.batchingColor?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.gradientMap?`#define USE_GRADIENTMAP`:``,n.flatShading?`#define FLAT_SHADED`:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.premultipliedAlpha?`#define PREMULTIPLIED_ALPHA`:``,n.decodeVideoTexture?`#define DECODE_VIDEO_TEXTURE`:``,n.decodeVideoTextureEmissive?`#define DECODE_VIDEO_TEXTURE_EMISSIVE`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 viewMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,n.toneMapping===0?``:`#define TONE_MAPPING`,n.toneMapping===0?``:q.tonemapping_pars_fragment,n.toneMapping===0?``:function(e,t){let n=d0[t];return n===void 0?(z(`WebGLProgram: Unsupported toneMapping:`,t),`vec3 toneMapping( vec3 color ) { return LinearToneMapping( color ); }`):`vec3 toneMapping( vec3 color ) { return `+n+`ToneMapping( color ); }`}(`toneMapping`,n.toneMapping),n.dithering?`#define DITHERING`:``,n.opaque?`#define OPAQUE`:``,q.colorspace_pars_fragment,function(e,t){let n=function(e){Ti._getMatrix(l0,Ti.workingColorSpace,e);let t=`mat3( ${l0.elements.map(e=>e.toFixed(4))} )`;switch(Ti.getTransfer(e)){case Tr:return[t,`LinearTransferOETF`];case Er:return[t,`sRGBTransferOETF`];default:return z(`WebGLProgram: Unsupported color space: `,e),[t,`LinearTransferOETF`]}}(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,`}`].join(`
`)}(`linearToOutputTexel`,n.outputColorSpace),(Ti.getLuminanceCoefficients(f0),[`float luminance( const in vec3 rgb ) {`,`	const vec3 weights = vec3( ${f0.x.toFixed(4)}, ${f0.y.toFixed(4)}, ${f0.z.toFixed(4)} );`,`	return dot( weights, rgb );`,`}`].join(`
`)),n.useDepthPacking?`#define DEPTH_PACKING `+n.depthPacking:``,`
`].filter(p0).join(`
`)),o=_0(o),o=m0(o,n),o=h0(o,n),s=_0(s),s=m0(s,n),s=h0(s,n),o=b0(o),s=b0(s),n.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,h=[f,`#define attribute in`,`#define varying out`,`#define texture2D texture`].join(`
`)+`
`+h,g=[`#define varying in`,n.glslVersion===`300 es`?``:`layout(location = 0) out highp vec4 pc_fragColor;`,n.glslVersion===`300 es`?``:`#define gl_FragColor pc_fragColor`,`#define gl_FragDepthEXT gl_FragDepth`,`#define texture2D texture`,`#define textureCube texture`,`#define texture2DProj textureProj`,`#define texture2DLodEXT textureLod`,`#define texture2DProjLodEXT textureProjLod`,`#define textureCubeLodEXT textureLod`,`#define texture2DGradEXT textureGrad`,`#define texture2DProjGradEXT textureProjGrad`,`#define textureCubeGradEXT textureGrad`].join(`
`)+`
`+g);let v=_+h+o,y=_+g+s,b=o0(i,i.VERTEX_SHADER,v),x=o0(i,i.FRAGMENT_SHADER,y);i.attachShader(m,b),i.attachShader(m,x),n.index0AttributeName===void 0?n.hasPositionAttribute===!0&&i.bindAttribLocation(m,0,`position`):i.bindAttribLocation(m,0,n.index0AttributeName),i.linkProgram(m);function S(t){if(e.debug.checkShaderErrors){let n=i.getProgramInfoLog(m)||``,r=i.getShaderInfoLog(b)||``,a=i.getShaderInfoLog(x)||``,o=n.trim(),s=r.trim(),c=a.trim(),l=!0,u=!0;if(i.getProgramParameter(m,i.LINK_STATUS)===!1){if(l=!1,typeof e.debug.onShaderError==`function`)e.debug.onShaderError(i,m,b,x);else{let e=u0(i,b,`vertex`),n=u0(i,x,`fragment`);B(`WebGLProgram: Shader Error `+i.getError()+` - VALIDATE_STATUS `+i.getProgramParameter(m,i.VALIDATE_STATUS)+`

Material Name: `+t.name+`
Material Type: `+t.type+`

Program Info Log: `+o+`
`+e+`
`+n)}}else o===``?(s===``||c===``)&&(u=!1):z(`WebGLProgram: Program Info Log:`,o);u&&(t.diagnostics={runnable:l,programLog:o,vertexShader:{log:s,prefix:h},fragmentShader:{log:c,prefix:g}})}i.deleteShader(b),i.deleteShader(x),C=new a0(i,m),w=function(e,t){let n={},r=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let i=0;i<r;i++){let r=e.getActiveAttrib(t,i),a=r.name,o=1;r.type===e.FLOAT_MAT2&&(o=2),r.type===e.FLOAT_MAT3&&(o=3),r.type===e.FLOAT_MAT4&&(o=4),n[a]={type:r.type,location:e.getAttribLocation(t,a),locationSize:o}}return n}(i,m)}let C;this.getUniforms=function(){return C===void 0&&S(this),C};let w;this.getAttributes=function(){return w===void 0&&S(this),w};let T=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return T===!1&&(T=i.getProgramParameter(m,s0)),T},this.destroy=function(){r.releaseStatesOfProgram(this),i.deleteProgram(m),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=c0++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=b,this.fragmentShader=x,this}var ev=0,tv=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let e of t)e.usedTimes--,e.usedTimes===0&&this.shaderCache.delete(e.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new nv(e),t.set(e,n)),n}},nv=class{constructor(e){this.id=ev++,this.code=e,this.usedTimes=0}};function rv(e,t,n,r,i,a){let o=new Ta,s=new tv,c=new Set,l=[],u=new Map,d=r.logarithmicDepthBuffer,f={MeshDepthMaterial:`depth`,MeshDistanceMaterial:`distance`,MeshNormalMaterial:`normal`,MeshBasicMaterial:`basic`,MeshLambertMaterial:`lambert`,MeshPhongMaterial:`phong`,MeshToonMaterial:`toon`,MeshStandardMaterial:`physical`,MeshPhysicalMaterial:`physical`,MeshMatcapMaterial:`matcap`,LineBasicMaterial:`basic`,LineDashedMaterial:`dashed`,PointsMaterial:`points`,ShadowMaterial:`shadow`,SpriteMaterial:`sprite`};function p(e){return c.add(e),e===0?`uv`:`uv${e}`}return{getParameters:function(i,o,l,u,m,h){var g;let _=u.fog,v=m.geometry,y=i.isMeshStandardMaterial||i.isMeshLambertMaterial||i.isMeshPhongMaterial?u.environment:null,b=i.isMeshStandardMaterial||i.isMeshLambertMaterial&&!i.envMap||i.isMeshPhongMaterial&&!i.envMap,x=t.get(i.envMap||y,b),S=f[i.type],C=r.precision;i.precision!==null&&(C=r.getMaxPrecision(i.precision))!==i.precision&&z(`WebGLProgram.getParameters:`,i.precision,`not supported, using`,C,`instead.`);let w=v.morphAttributes.position||v.morphAttributes.normal||v.morphAttributes.color,T=w===void 0?0:w.length,E=0,D,O,k,A;if(v.morphAttributes.position!==void 0&&(E=1),v.morphAttributes.normal!==void 0&&(E=2),v.morphAttributes.color!==void 0&&(E=3),S){let e=Eh[S];D=e.vertexShader,O=e.fragmentShader}else{D=i.vertexShader,O=i.fragmentShader;let e=s.getVertexShaderStage(i),t=s.getFragmentShaderStage(i);s.update(i,e,t),k=e.id,A=t.id}let j=e.getRenderTarget(),ee=e.state.buffers.depth.getReversed(),M=m.isInstancedMesh===!0,te=m.isBatchedMesh===!0,ne=!!i.map,N=!!i.matcap,re=!!x,ie=re&&x.isPMREMTexture===!0,ae=!!i.aoMap,oe=!!i.lightMap,se=!!i.bumpMap&&i.wireframe===!1,P=!!i.normalMap,ce=!!i.displacementMap,le=!!i.emissiveMap,ue=!!i.metalnessMap,de=!!i.roughnessMap,fe=i.anisotropy>0,pe=i.clearcoat>0,me=i.diffuseRoughness>0,he=i.dispersion>0,ge=i.retroreflectivity>0,_e=i.iridescence>0,ve=i.sheen>0,ye=i.transmission>0,be=fe&&!!i.anisotropyMap,xe=pe&&!!i.clearcoatMap,Se=pe&&!!i.clearcoatNormalMap,Ce=pe&&!!i.clearcoatRoughnessMap,F=me&&!!i.diffuseRoughnessMap,we=_e&&!!i.iridescenceMap,Te=_e&&!!i.iridescenceThicknessMap,Ee=ve&&!!i.sheenColorMap,I=ve&&!!i.sheenRoughnessMap,et=!!i.specularMap,L=!!i.specularColorMap,R=!!i.specularIntensityMap,tt=ye&&!!i.transmissionMap,nt=ye&&!!i.thicknessMap,rt=!!i.gradientMap,it=!!i.alphaMap,at=i.alphaTest>0,ot=!!i.alphaHash,st=!!i.extensions,ct=0;i.toneMapped&&(j===null||j.isXRRenderTarget===!0)&&(ct=e.toneMapping);let lt=ie?x.isCompressedCubeTexture?x.image[0].mipmaps:x.mipmaps:null,ut={shaderID:S,shaderType:i.type,shaderName:i.name,vertexShader:D,fragmentShader:O,defines:i.defines,customVertexShaderID:k,customFragmentShaderID:A,isRawShaderMaterial:i.isRawShaderMaterial===!0,glslVersion:i.glslVersion,precision:C,batching:te,batchingColor:te&&m._colorsTexture!==null,instancing:M,instancingColor:M&&m.instanceColor!==null,instancingMorph:M&&m.morphTexture!==null,outputColorSpace:j===null?e.outputColorSpace:j.isXRRenderTarget===!0?j.texture.colorSpace:Ti.workingColorSpace,alphaToCoverage:!!i.alphaToCoverage,map:ne,matcap:N,envMap:re,envMapMode:re&&x.mapping,envMapPMREM:ie,envMapMaxLod:ie?lt.length-1:null,envMapSize:ie?lt[0].width:null,aoMap:ae,lightMap:oe,bumpMap:se,normalMap:P,displacementMap:ce,emissiveMap:le,normalMapObjectSpace:P&&i.normalMapType===1,normalMapTangentSpace:P&&i.normalMapType===0,packedNormalMap:P&&i.normalMapType===0&&((g=i.normalMap.format)===1030||g===37490||g===36285),metalnessMap:ue,roughnessMap:de,anisotropy:fe,anisotropyMap:be,clearcoat:pe,clearcoatMap:xe,clearcoatNormalMap:Se,clearcoatRoughnessMap:Ce,diffuseRoughness:me,diffuseRoughnessMap:F,dispersion:he,retroreflection:ge,iridescence:_e,iridescenceMap:we,iridescenceThicknessMap:Te,sheen:ve,sheenColorMap:Ee,sheenRoughnessMap:I,specularMap:et,specularColorMap:L,specularIntensityMap:R,transmission:ye,transmissionMap:tt,thicknessMap:nt,gradientMap:rt,opaque:i.transparent===!1&&i.blending===1&&i.alphaToCoverage===!1,alphaMap:it,alphaTest:at,alphaHash:ot,combine:i.combine,mapUv:ne&&p(i.map.channel),aoMapUv:ae&&p(i.aoMap.channel),lightMapUv:oe&&p(i.lightMap.channel),bumpMapUv:se&&p(i.bumpMap.channel),normalMapUv:P&&p(i.normalMap.channel),displacementMapUv:ce&&p(i.displacementMap.channel),emissiveMapUv:le&&p(i.emissiveMap.channel),metalnessMapUv:ue&&p(i.metalnessMap.channel),roughnessMapUv:de&&p(i.roughnessMap.channel),anisotropyMapUv:be&&p(i.anisotropyMap.channel),clearcoatMapUv:xe&&p(i.clearcoatMap.channel),clearcoatNormalMapUv:Se&&p(i.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Ce&&p(i.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:F&&p(i.diffuseRoughnessMap.channel),iridescenceMapUv:we&&p(i.iridescenceMap.channel),iridescenceThicknessMapUv:Te&&p(i.iridescenceThicknessMap.channel),sheenColorMapUv:Ee&&p(i.sheenColorMap.channel),sheenRoughnessMapUv:I&&p(i.sheenRoughnessMap.channel),specularMapUv:et&&p(i.specularMap.channel),specularColorMapUv:L&&p(i.specularColorMap.channel),specularIntensityMapUv:R&&p(i.specularIntensityMap.channel),transmissionMapUv:tt&&p(i.transmissionMap.channel),thicknessMapUv:nt&&p(i.thicknessMap.channel),alphaMapUv:it&&p(i.alphaMap.channel),vertexTangents:!!v.attributes.tangent&&(P||fe),vertexNormals:!!v.attributes.normal,vertexColors:i.vertexColors,vertexAlphas:i.vertexColors===!0&&!!v.attributes.color&&v.attributes.color.itemSize===4,pointsUvs:m.isPoints===!0&&!!v.attributes.uv&&(ne||it),fog:!!_,useFog:i.fog===!0,fogExp2:!!_&&_.isFogExp2,flatShading:i.wireframe===!1&&(i.flatShading===!0||v.attributes.normal===void 0&&P===!1&&(i.isMeshLambertMaterial||i.isMeshPhongMaterial||i.isMeshStandardMaterial||i.isMeshPhysicalMaterial)),sizeAttenuation:i.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:ee,skinning:m.isSkinnedMesh===!0,hasPositionAttribute:v.attributes.position!==void 0,morphTargets:v.morphAttributes.position!==void 0,morphNormals:v.morphAttributes.normal!==void 0,morphColors:v.morphAttributes.color!==void 0,morphTargetsCount:T,morphTextureStride:E,numSunLights:o.sun.length,numDirLights:o.directional.length,numPointLights:o.point.length,numSpotLights:o.spot.length,numSpotLightMaps:o.spotLightMap.length,numRectAreaLights:o.rectArea.length,numHemiLights:o.hemi.length,numSunLightShadows:o.sunShadowMap.length,numDirLightShadows:o.directionalShadowMap.length,numPointLightShadows:o.pointShadowMap.length,numSpotLightShadows:o.spotShadowMap.length,numSpotLightShadowsWithMaps:o.numSpotLightShadowsWithMaps,numLightProbeGrids:h.filter(e=>e.texture!==null).length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:i.dithering,shadowMapEnabled:e.shadowMap.enabled&&l.length>0,shadowMapType:e.shadowMap.type,toneMapping:ct,decodeVideoTexture:ne&&i.map.isVideoTexture===!0&&Ti.getTransfer(i.map.colorSpace)===`srgb`,decodeVideoTextureEmissive:le&&i.emissiveMap.isVideoTexture===!0&&Ti.getTransfer(i.emissiveMap.colorSpace)===`srgb`,premultipliedAlpha:i.premultipliedAlpha,doubleSided:i.side===2,flipSided:i.side===1,useDepthPacking:i.depthPacking>=0,depthPacking:i.depthPacking||0,index0AttributeName:i.index0AttributeName,extensionClipCullDistance:st&&i.extensions.clipCullDistance===!0&&n.has(`WEBGL_clip_cull_distance`),extensionMultiDraw:(st&&i.extensions.multiDraw===!0||te)&&n.has(`WEBGL_multi_draw`),rendererExtensionParallelShaderCompile:n.has(`KHR_parallel_shader_compile`),customProgramCacheKey:i.customProgramCacheKey()};return ut.vertexUv1s=c.has(1),ut.vertexUv2s=c.has(2),ut.vertexUv3s=c.has(3),c.clear(),ut},getProgramCacheKey:function(e){let t=[];if(e.shaderID?t.push(e.shaderID):(t.push(e.customVertexShaderID),t.push(e.customFragmentShaderID)),e.defines!==void 0)for(let n in e.defines)t.push(n),t.push(e.defines[n]);return e.isRawShaderMaterial===!1&&(t.push(e.precision),t.push(e.outputColorSpace),t.push(e.envMapMode),t.push(e.envMapPMREM),t.push(e.envMapMaxLod),t.push(e.envMapSize),t.push(e.mapUv),t.push(e.alphaMapUv),t.push(e.lightMapUv),t.push(e.aoMapUv),t.push(e.bumpMapUv),t.push(e.normalMapUv),t.push(e.displacementMapUv),t.push(e.emissiveMapUv),t.push(e.metalnessMapUv),t.push(e.roughnessMapUv),t.push(e.anisotropyMapUv),t.push(e.clearcoatMapUv),t.push(e.clearcoatNormalMapUv),t.push(e.clearcoatRoughnessMapUv),t.push(e.diffuseRoughnessMapUv),t.push(e.iridescenceMapUv),t.push(e.iridescenceThicknessMapUv),t.push(e.sheenColorMapUv),t.push(e.sheenRoughnessMapUv),t.push(e.specularMapUv),t.push(e.specularColorMapUv),t.push(e.specularIntensityMapUv),t.push(e.transmissionMapUv),t.push(e.thicknessMapUv),t.push(e.combine),t.push(e.fogExp2),t.push(e.sizeAttenuation),t.push(e.morphTargetsCount),t.push(e.numSunLights),t.push(e.numDirLights),t.push(e.numPointLights),t.push(e.numSpotLights),t.push(e.numSpotLightMaps),t.push(e.numHemiLights),t.push(e.numRectAreaLights),t.push(e.numSunLightShadows),t.push(e.numDirLightShadows),t.push(e.numPointLightShadows),t.push(e.numSpotLightShadows),t.push(e.numSpotLightShadowsWithMaps),t.push(e.numLightProbeGrids),t.push(e.shadowMapType),t.push(e.toneMapping),t.push(e.numClippingPlanes),t.push(e.numClipIntersection),t.push(e.depthPacking),o.disableAll(),e.instancing&&o.enable(0),e.instancingColor&&o.enable(1),e.instancingMorph&&o.enable(2),e.matcap&&o.enable(3),e.envMap&&o.enable(4),e.normalMapObjectSpace&&o.enable(5),e.normalMapTangentSpace&&o.enable(6),e.clearcoat&&o.enable(7),e.iridescence&&o.enable(8),e.alphaTest&&o.enable(9),e.vertexColors&&o.enable(10),e.vertexAlphas&&o.enable(11),e.vertexUv1s&&o.enable(12),e.vertexUv2s&&o.enable(13),e.vertexUv3s&&o.enable(14),e.vertexTangents&&o.enable(15),e.anisotropy&&o.enable(16),e.alphaHash&&o.enable(17),e.batching&&o.enable(18),e.dispersion&&o.enable(19),e.retroreflection&&o.enable(24),e.diffuseRoughness&&o.enable(25),e.batchingColor&&o.enable(20),e.gradientMap&&o.enable(21),e.packedNormalMap&&o.enable(22),e.vertexNormals&&o.enable(23),t.push(o.mask),o.disableAll(),e.fog&&o.enable(0),e.useFog&&o.enable(1),e.flatShading&&o.enable(2),e.logarithmicDepthBuffer&&o.enable(3),e.reversedDepthBuffer&&o.enable(4),e.skinning&&o.enable(5),e.morphTargets&&o.enable(6),e.morphNormals&&o.enable(7),e.morphColors&&o.enable(8),e.premultipliedAlpha&&o.enable(9),e.shadowMapEnabled&&o.enable(10),e.doubleSided&&o.enable(11),e.flipSided&&o.enable(12),e.useDepthPacking&&o.enable(13),e.dithering&&o.enable(14),e.transmission&&o.enable(15),e.sheen&&o.enable(16),e.opaque&&o.enable(17),e.pointsUvs&&o.enable(18),e.decodeVideoTexture&&o.enable(19),e.decodeVideoTextureEmissive&&o.enable(20),e.alphaToCoverage&&o.enable(21),e.numLightProbeGrids>0&&o.enable(22),e.hasPositionAttribute&&o.enable(23),t.push(o.mask)),t.push(e.customProgramCacheKey),t.join()},getUniforms:function(e){let t=f[e.type],n;if(t){let e=Eh[t];n=gp.clone(e.uniforms)}else n=e.uniforms;return n},acquireProgram:function(t,n){let r=u.get(n);return r===void 0?(r=new E0(e,n,t,i),l.push(r),u.set(n,r)):++r.usedTimes,r},releaseProgram:function(e){if(--e.usedTimes===0){let t=l.indexOf(e);l[t]=l[l.length-1],l.pop(),u.delete(e.cacheKey),e.destroy()}},releaseShaderCache:function(e){s.remove(e)},programs:l,dispose:function(){s.dispose()}}}function iv(){let e=new WeakMap;return{has:function(t){return e.has(t)},get:function(t){let n=e.get(t);return n===void 0&&(n={},e.set(t,n)),n},remove:function(t){e.delete(t)},update:function(t,n,r){e.get(t)[n]=r},dispose:function(){e=new WeakMap}}}function av(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.material.id===t.material.id?e.materialVariant===t.materialVariant?e.z===t.z?e.id-t.id:e.z-t.z:e.materialVariant-t.materialVariant:e.material.id-t.material.id:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function ov(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.z===t.z?e.id-t.id:t.z-e.z:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function sv(){let e=[],t=0,n=[],r=[],i=[];function a(e){let t=0;return e.isInstancedMesh&&(t+=2),e.isSkinnedMesh&&(t+=1),t}function o(n,r,i,o,s,c){let l=e[t];return l===void 0?(l={id:n.id,object:n,geometry:r,material:i,materialVariant:a(n),groupOrder:o,renderOrder:n.renderOrder,z:s,group:c},e[t]=l):(l.id=n.id,l.object=n,l.geometry=r,l.material=i,l.materialVariant=a(n),l.groupOrder=o,l.renderOrder=n.renderOrder,l.z=s,l.group=c),t++,l}return{opaque:n,transmissive:r,transparent:i,init:function(){t=0,n.length=0,r.length=0,i.length=0},push:function(e,t,a,s,c,l,u){u.reversedDepth===!0&&(c=-c);let d=o(e,t,a,s,c,l);a.transmission>0?r.push(d):a.transparent===!0?i.push(d):n.push(d)},unshift:function(e,t,a,s,c,l){let u=o(e,t,a,s,c,l);a.transmission>0?r.unshift(u):a.transparent===!0?i.unshift(u):n.unshift(u)},finish:function(){for(let n=t,r=e.length;n<r;n++){let t=e[n];if(t.id===null)break;t.id=null,t.object=null,t.geometry=null,t.material=null,t.group=null}},sort:function(e,t){n.length>1&&n.sort(e||av),r.length>1&&r.sort(t||ov),i.length>1&&i.sort(t||ov)}}}function cv(){let e=new WeakMap;return{get:function(t,n){let r=e.get(t),i;return r===void 0?(i=new sv,e.set(t,[i])):n>=r.length?(i=new sv,r.push(i)):i=r[n],i},dispose:function(){e=new WeakMap}}}function lv(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:n={direction:new H,color:new W};break;case`SpotLight`:n={position:new H,direction:new H,color:new W,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case`PointLight`:n={position:new H,color:new W,distance:0,decay:0};break;case`HemisphereLight`:n={direction:new H,skyColor:new W,groundColor:new W};break;case`RectAreaLight`:n={color:new W,position:new H,halfWidth:new H,halfHeight:new H}}return e[t.id]=n,n}}}var uv=0;function dv(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+ +!!t.map-!!e.map}function fv(e){let t=new lv,n=function(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:case`SpotLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new V};break;case`PointLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new V,shadowCameraNear:1,shadowCameraFar:1e3}}return e[t.id]=n,n}}}(),r={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},i=new H,a=new ma,o=new ma;return{setup:function(i){let a=0,o=0,s=0,c=0,l=0,u=0,d=0,f=0,p=0,m=0,h=0,g=0,_=0,v=0,y=0,b=0;i.sort(dv);for(let e=0,x=i.length;e<x;e++){let x=i[e],S=x.color,C=x.intensity,w=x.distance,T=null;if(x.shadow&&x.shadow.map&&(T=x.shadow.map.texture.format===1030?x.shadow.map.texture:x.shadow.map.depthTexture||x.shadow.map.texture),x.isAmbientLight)a+=S.r*C,o+=S.g*C,s+=S.b*C;else if(x.isSunLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize.copy(e.mapSize).multiply(e.getFrameExtents()),r.sunShadow[l]=t,r.sunShadowMap[l]=T;let i=e.getViewportCount();for(let t=0;t<i;t++)r.sunShadowMatrix[u+t]=e.getMatrix(t),r.sunShadowCascade[u+t]=e._cascadeData[t];u+=i,l++}r.sun[c]=e,c++}else if(x.isDirectionalLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,r.directionalShadow[d]=t,r.directionalShadowMap[d]=T,r.directionalShadowMatrix[d]=x.shadow.matrix,g++}r.directional[d]=e,d++}else if(x.isSpotLight){let e=t.get(x);e.position.setFromMatrixPosition(x.matrixWorld),e.color.copy(S).multiplyScalar(C),e.distance=w,e.coneCos=Math.cos(x.angle),e.penumbraCos=Math.cos(x.angle*(1-x.penumbra)),e.decay=x.decay,r.spot[p]=e;let i=x.shadow;if(x.map&&(r.spotLightMap[y]=x.map,y++,i.updateMatrices(x),x.castShadow&&b++),r.spotLightMatrix[p]=i.matrix,x.castShadow){let e=n.get(x);e.shadowIntensity=i.intensity,e.shadowBias=i.bias,e.shadowNormalBias=i.normalBias,e.shadowRadius=i.radius,e.shadowMapSize=i.mapSize,r.spotShadow[p]=e,r.spotShadowMap[p]=T,v++}p++}else if(x.isRectAreaLight){let e=t.get(x);e.color.copy(S).multiplyScalar(C),e.halfWidth.set(x.width*.5,0,0),e.halfHeight.set(0,x.height*.5,0),r.rectArea[m]=e,m++}else if(x.isPointLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),e.distance=x.distance,e.decay=x.decay,x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,t.shadowCameraNear=e.camera.near,t.shadowCameraFar=e.camera.far,r.pointShadow[f]=t,r.pointShadowMap[f]=T,r.pointShadowMatrix[f]=x.shadow.matrix,_++}r.point[f]=e,f++}else if(x.isHemisphereLight){let e=t.get(x);e.skyColor.copy(x.color).multiplyScalar(C),e.groundColor.copy(x.groundColor).multiplyScalar(C),r.hemi[h]=e,h++}}m>0&&(e.has(`OES_texture_float_linear`)===!0?(r.rectAreaLTC1=J.LTC_FLOAT_1,r.rectAreaLTC2=J.LTC_FLOAT_2):(r.rectAreaLTC1=J.LTC_HALF_1,r.rectAreaLTC2=J.LTC_HALF_2)),r.ambient[0]=a,r.ambient[1]=o,r.ambient[2]=s;let x=r.hash;(x.sunLength!==c||x.directionalLength!==d||x.pointLength!==f||x.spotLength!==p||x.rectAreaLength!==m||x.hemiLength!==h||x.numSunShadows!==l||x.numDirectionalShadows!==g||x.numPointShadows!==_||x.numSpotShadows!==v||x.numSpotMaps!==y)&&(r.sun.length=c,r.directional.length=d,r.spot.length=p,r.rectArea.length=m,r.point.length=f,r.hemi.length=h,r.sunShadow.length=l,r.sunShadowMap.length=l,r.sunShadowMatrix.length=u,r.sunShadowCascade.length=u,r.directionalShadow.length=g,r.directionalShadowMap.length=g,r.directionalShadowMatrix.length=g,r.pointShadow.length=_,r.pointShadowMap.length=_,r.pointShadowMatrix.length=_,r.spotShadow.length=v,r.spotShadowMap.length=v,r.spotLightMatrix.length=v+y-b,r.spotLightMap.length=y,r.numSpotLightShadowsWithMaps=b,x.sunLength=c,x.directionalLength=d,x.pointLength=f,x.spotLength=p,x.rectAreaLength=m,x.hemiLength=h,x.numSunShadows=l,x.numDirectionalShadows=g,x.numPointShadows=_,x.numSpotShadows=v,x.numSpotMaps=y,r.version=uv++)},setupView:function(e,t){let n=0,s=0,c=0,l=0,u=0,d=0,f=t.matrixWorldInverse;for(let t=0,p=e.length;t<p;t++){let p=e[t];if(p.isSunLight){let e=r.sun[n];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),n++}else if(p.isDirectionalLight){let e=r.directional[s];e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),s++}else if(p.isSpotLight){let e=r.spot[l];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),l++}else if(p.isRectAreaLight){let e=r.rectArea[u];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),o.identity(),a.copy(p.matrixWorld),a.premultiply(f),o.extractRotation(a),e.halfWidth.set(p.width*.5,0,0),e.halfHeight.set(0,p.height*.5,0),e.halfWidth.applyMatrix4(o),e.halfHeight.applyMatrix4(o),u++}else if(p.isPointLight){let e=r.point[c];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),c++}else if(p.isHemisphereLight){let e=r.hemi[d];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),d++}}},state:r}}function pv(e){let t=new fv(e),n=[],r=[],i=[],a={lightsArray:n,shadowsArray:r,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:function(e){a.camera=e,n.length=0,r.length=0,i.length=0},state:a,setupLights:function(){t.setup(n),i.sort((e,t)=>e.priority-t.priority||e.id-t.id)},setupLightsView:function(e){t.setupView(n,e)},pushLight:function(e){e.isLightProbeGrid?i.push(e):n.push(e)},pushShadow:function(e){r.push(e)}}}function mv(e){let t=new WeakMap;return{get:function(n,r=0){let i=t.get(n),a;return i===void 0?(a=new pv(e),t.set(n,[a])):r>=i.length?(a=new pv(e),i.push(a)):a=i[r],a},dispose:function(){t=new WeakMap}}}var hv=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,gv=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution, 0.0 ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution, 0.0 ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,_v=[new H(1,0,0),new H(-1,0,0),new H(0,1,0),new H(0,-1,0),new H(0,0,1),new H(0,0,-1)],vv=[new H(0,-1,0),new H(0,-1,0),new H(0,0,1),new H(0,0,-1),new H(0,-1,0),new H(0,-1,0)],yv=new ma,bv=new H,xv=new H;function Sv(e,t,n){let r=new mu,i=new V,a=new V,o=new la,s=new xp,c=new Sp,l={},u=n.maxTextureSize,d={0:1,1:0,2:2},f=new yp({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new V},radius:{value:4}},vertexShader:hv,fragmentShader:gv}),p=f.clone();p.defines.HORIZONTAL_PASS=1;let m=new Cc;m.setAttribute(`position`,new oc(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let h=new El(m,f),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let _=this.type;this.render=function(t,n,s){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||t.length===0)return;this.type===2&&(z(`WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead.`),this.type=1);let c=e.getRenderTarget(),l=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),f=e.state;f.setBlending(0),f.buffers.depth.getReversed()===!0?f.buffers.color.setClear(0,0,0,0):f.buffers.color.setClear(1,1,1,1),f.buffers.depth.setTest(!0),f.setScissorTest(!1);let p=_!==this.type;p&&n.traverse(function(e){e.material&&(Array.isArray(e.material)?e.material.forEach(e=>e.needsUpdate=!0):e.material.needsUpdate=!0)});for(let c=0,l=t.length;c<l;c++){let l=t[c],d=l.shadow;if(d===void 0){z(`WebGLShadowMap:`,l,`has no shadow.`);continue}if(d.autoUpdate===!1&&d.needsUpdate===!1)continue;i.copy(d.mapSize);let m=d.getFrameExtents();i.multiply(m),a.copy(d.mapSize),(i.x>u||i.y>u)&&(i.x>u&&(a.x=Math.floor(u/m.x),i.x=a.x*m.x,d.mapSize.x=a.x),i.y>u&&(a.y=Math.floor(u/m.y),i.y=a.y*m.y,d.mapSize.y=a.y));let h=e.state.buffers.depth.getReversed();if(d.camera._reversedDepth=h,d.map===null||p===!0){if(d.map!==null&&(d.map.depthTexture!==null&&(d.map.depthTexture.dispose(),d.map.depthTexture=null),d.map.dispose()),this.type===3){if(l.isPointLight){z(`WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.`);continue}d.map=new da(i.x,i.y,{format:nn,type:gt,minFilter:ot,magFilter:ot,generateMipmaps:!1}),d.map.texture.name=l.name+`.shadowMap`,d.map.depthTexture=new Tu(i.x,i.y,ht),d.map.depthTexture.name=l.name+`.shadowMapDepth`,d.map.depthTexture.format=Tt,d.map.depthTexture.compareFunction=null,d.map.depthTexture.minFilter=rt,d.map.depthTexture.magFilter=rt}else l.isPointLight?(d.map=new gh(i.x),d.map.depthTexture=new Eu(i.x,mt)):(d.map=new da(i.x,i.y),d.map.depthTexture=new Tu(i.x,i.y,mt)),d.map.depthTexture.name=l.name+`.shadowMap`,d.map.depthTexture.format=Tt,this.type===1?(d.map.depthTexture.compareFunction=h?518:515,d.map.depthTexture.minFilter=ot,d.map.depthTexture.magFilter=ot):(d.map.depthTexture.compareFunction=null,d.map.depthTexture.minFilter=rt,d.map.depthTexture.magFilter=rt);d.camera.updateProjectionMatrix()}d.map.isWebGLCubeRenderTarget!==!0&&(d.map.width!==i.x||d.map.height!==i.y)&&d.map.setSize(i.x,i.y);let g=d.map.isWebGLCubeRenderTarget?6:d.getViewportCount();l.isPointLight!==!0&&d.updateMatrices(l,s);let _=d.camera.layers.mask&0xfffffffe?d.camera.layers:s.layers;for(let t=0;t<g;t++){let i=d.getCamera(t);if(l.isPointLight){let e=d.camera,n=d.matrix,r=l.distance||e.far;r!==e.far&&(e.far=r,e.updateProjectionMatrix()),bv.setFromMatrixPosition(l.matrixWorld),e.position.copy(bv),xv.copy(e.position),xv.add(_v[t]),e.up.copy(vv[t]),e.lookAt(xv),e.updateMatrixWorld(),n.makeTranslation(-bv.x,-bv.y,-bv.z),yv.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),d._frustum.setFromProjectionMatrix(yv,e.coordinateSystem,e.reversedDepth)}if(d.map.isWebGLCubeRenderTarget)e.setRenderTarget(d.map,t),e.clear();else{t===0&&(e.setRenderTarget(d.map),e.clear());let n=d.getViewport(t);o.set(a.x*n.x,a.y*n.y,a.x*n.z,a.y*n.w),f.viewport(o)}r=d.getFrustum(t),b(n,s,i,l,_,this.type)}d.isPointLightShadow!==!0&&this.type===3&&v(d,s),d.needsUpdate=!1}_=this.type,g.needsUpdate=!1,e.setRenderTarget(c,l,d)};function v(n,r){let a=t.update(h);f.defines.VSM_SAMPLES!==n.blurSamples&&(f.defines.VSM_SAMPLES=n.blurSamples,p.defines.VSM_SAMPLES=n.blurSamples,f.needsUpdate=!0,p.needsUpdate=!0),n.mapPass===null?n.mapPass=new da(i.x,i.y,{format:nn,type:gt}):(n.mapPass.width!==n.map.width||n.mapPass.height!==n.map.height)&&n.mapPass.setSize(n.map.width,n.map.height),f.uniforms.shadow_pass.value=n.map.depthTexture,f.uniforms.resolution.value.set(n.map.width,n.map.height),f.uniforms.radius.value=n.radius,e.setRenderTarget(n.mapPass),e.clear(),e.renderBufferDirect(r,null,a,f,h,null),p.uniforms.shadow_pass.value=n.mapPass.texture,p.uniforms.resolution.value.set(n.map.width,n.map.height),p.uniforms.radius.value=n.radius,e.setRenderTarget(n.map),e.clear(),e.renderBufferDirect(r,null,a,p,h,null)}function y(t,n,r,i){let a=null,o=r.isPointLight===!0?t.customDistanceMaterial:t.customDepthMaterial;if(o!==void 0)a=o;else if(a=r.isPointLight===!0?c:s,e.localClippingEnabled&&n.clipShadows===!0&&Array.isArray(n.clippingPlanes)&&n.clippingPlanes.length!==0||n.displacementMap&&n.displacementScale!==0||n.alphaMap&&n.alphaTest>0||n.map&&n.alphaTest>0||n.alphaToCoverage===!0){let e=a.uuid,t=n.uuid,r=l[e];r===void 0&&(r={},l[e]=r);let i=r[t];i===void 0&&(i=a.clone(),r[t]=i,n.addEventListener(`dispose`,x)),a=i}if(a.visible=n.visible,a.wireframe=n.wireframe,i===3?a.side=n.shadowSide===null?n.side:n.shadowSide:a.side=n.shadowSide===null?d[n.side]:n.shadowSide,a.alphaMap=n.alphaMap,a.alphaTest=n.alphaToCoverage===!0?.5:n.alphaTest,a.map=n.map,a.clipShadows=n.clipShadows,a.clippingPlanes=n.clippingPlanes,a.clipIntersection=n.clipIntersection,a.displacementMap=n.displacementMap,a.displacementScale=n.displacementScale,a.displacementBias=n.displacementBias,a.wireframeLinewidth=n.wireframeLinewidth,a.linewidth=n.linewidth,r.isPointLight===!0&&a.isMeshDistanceMaterial===!0){let t=e.properties.get(a);t.light=r}return a}function b(n,i,a,o,s,c){if(n.visible===!1)return;if(n.layers.test(s)&&(n.isMesh||n.isLine||n.isPoints)&&(n.castShadow||n.receiveShadow&&c===3)&&(!n.frustumCulled||n.intersectsFrustum(r))){n.modelViewMatrix.multiplyMatrices(a.matrixWorldInverse,n.matrixWorld);let r=t.update(n),s=n.material;if(Array.isArray(s)){let t=r.groups;for(let l=0,u=t.length;l<u;l++){let u=t[l],d=s[u.materialIndex];if(d&&d.visible){let t=y(n,d,o,c);n.onBeforeShadow(e,n,i,a,r,t,u),e.renderBufferDirect(a,null,r,t,n,u),n.onAfterShadow(e,n,i,a,r,t,u)}}}else if(s.visible){let t=y(n,s,o,c);n.onBeforeShadow(e,n,i,a,r,t,null),e.renderBufferDirect(a,null,r,t,n,null),n.onAfterShadow(e,n,i,a,r,t,null)}}let l=n.children;for(let e=0,t=l.length;e<t;e++)b(l[e],i,a,o,s,c)}function x(e){e.target.removeEventListener(`dispose`,x);for(let t in l){let n=l[t],r=e.target.uuid;r in n&&(n[r].dispose(),delete n[r])}}}function Cv(e,t){let n=new function(){let t=!1,n=new la,r=null,i=new la(0,0,0,0);return{setMask:function(n){r!==n&&!t&&(e.colorMask(n,n,n,n),r=n)},setLocked:function(e){t=e},setClear:function(t,r,a,o,s){s===!0&&(t*=o,r*=o,a*=o),n.set(t,r,a,o),i.equals(n)===!1&&(e.clearColor(t,r,a,o),i.copy(n))},reset:function(){t=!1,r=null,i.set(-1,0,0,0)}}},r=new function(){let n=!1,r=!1,i=null,a=null,o=null;return{setReversed:function(e){if(r!==e){let n=t.get(`EXT_clip_control`);e?n.clipControlEXT(n.LOWER_LEFT_EXT,n.ZERO_TO_ONE_EXT):n.clipControlEXT(n.LOWER_LEFT_EXT,n.NEGATIVE_ONE_TO_ONE_EXT),r=e;let i=o;o=null,this.setClear(i)}},getReversed:function(){return r},setTest:function(t){t?se(e.DEPTH_TEST):P(e.DEPTH_TEST)},setMask:function(t){i!==t&&!n&&(e.depthMask(t),i=t)},setFunc:function(t){if(r&&(t=li[t]),a!==t){switch(t){case 0:e.depthFunc(e.NEVER);break;case 1:e.depthFunc(e.ALWAYS);break;case 2:e.depthFunc(e.LESS);break;case 3:e.depthFunc(e.LEQUAL);break;case 4:e.depthFunc(e.EQUAL);break;case 5:e.depthFunc(e.GEQUAL);break;case 6:e.depthFunc(e.GREATER);break;case 7:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}a=t}},setLocked:function(e){n=e},setClear:function(t){o!==t&&(o=t,r&&(t=1-t),e.clearDepth(t))},reset:function(){n=!1,i=null,a=null,o=null,r=!1}}},i=new function(){let t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null;return{setTest:function(n){t||(n?se(e.STENCIL_TEST):P(e.STENCIL_TEST))},setMask:function(r){n!==r&&!t&&(e.stencilMask(r),n=r)},setFunc:function(t,n,o){(r!==t||i!==n||a!==o)&&(e.stencilFunc(t,n,o),r=t,i=n,a=o)},setOp:function(t,n,r){(o!==t||s!==n||c!==r)&&(e.stencilOp(t,n,r),o=t,s=n,c=r)},setLocked:function(e){t=e},setClear:function(t){l!==t&&(e.clearStencil(t),l=t)},reset:function(){t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null}}},a={},o=new WeakMap,s={},c={},l={},u=new WeakMap,d=[],f=null,p=!1,m=null,h=null,g=null,_=null,v=null,y=null,b=null,x=new W(0,0,0),S=0,C=!1,w=null,T=null,E=null,D=null,O=null,k=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),A=!1,j=0,ee=e.getParameter(e.VERSION);ee.indexOf(`WebGL`)===-1?ee.indexOf(`OpenGL ES`)!==-1&&(j=parseFloat(/^OpenGL ES (\d)/.exec(ee)[1]),A=j>=2):(j=parseFloat(/^WebGL (\d)/.exec(ee)[1]),A=j>=1);let M=null,te={},ne=e.getParameter(e.SCISSOR_BOX),N=e.getParameter(e.VIEWPORT),re=new la().fromArray(ne),ie=new la().fromArray(N);function ae(t,n,r,i){let a=new Uint8Array(4),o=e.createTexture();e.bindTexture(t,o),e.texParameteri(t,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(t,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let o=0;o<r;o++)t===e.TEXTURE_3D||t===e.TEXTURE_2D_ARRAY?e.texImage3D(n,0,e.RGBA,1,1,i,0,e.RGBA,e.UNSIGNED_BYTE,a):e.texImage2D(n+o,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,a);return o}let oe={};oe[e.TEXTURE_2D]=ae(e.TEXTURE_2D,e.TEXTURE_2D,1),oe[e.TEXTURE_CUBE_MAP]=ae(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),oe[e.TEXTURE_2D_ARRAY]=ae(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),oe[e.TEXTURE_3D]=ae(e.TEXTURE_3D,e.TEXTURE_3D,1,1),n.setClear(0,0,0,1),r.setClear(1),i.setClear(0),se(e.DEPTH_TEST),r.setFunc(3),de(!1),fe(1),se(e.CULL_FACE),ue(0);function se(t){s[t]!==!0&&(e.enable(t),s[t]=!0)}function P(t){s[t]!==!1&&(e.disable(t),s[t]=!1)}let ce={100:e.FUNC_ADD,101:e.FUNC_SUBTRACT,102:e.FUNC_REVERSE_SUBTRACT};ce[103]=e.MIN,ce[104]=e.MAX;let le={200:e.ZERO,201:e.ONE,202:e.SRC_COLOR,204:e.SRC_ALPHA,210:e.SRC_ALPHA_SATURATE,208:e.DST_COLOR,206:e.DST_ALPHA,203:e.ONE_MINUS_SRC_COLOR,205:e.ONE_MINUS_SRC_ALPHA,209:e.ONE_MINUS_DST_COLOR,207:e.ONE_MINUS_DST_ALPHA,211:e.CONSTANT_COLOR,212:e.ONE_MINUS_CONSTANT_COLOR,213:e.CONSTANT_ALPHA,214:e.ONE_MINUS_CONSTANT_ALPHA};function ue(t,n,r,i,a,o,s,c,l,u){if(t===0)p===!0&&(P(e.BLEND),p=!1);else if(p===!1&&(se(e.BLEND),p=!0),t!==5){if(t!==m||u!==C){if((h!==100||v!==100)&&(e.blendEquation(e.FUNC_ADD),h=100,v=100),u)switch(t){case 1:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFunc(e.ONE,e.ONE);break;case 3:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case 4:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:B(`WebGLState: Invalid blending: `,t)}else switch(t){case 1:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case 3:B(`WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true`);break;case 4:B(`WebGLState: MultiplyBlending requires material.premultipliedAlpha = true`);break;default:B(`WebGLState: Invalid blending: `,t)}g=null,_=null,y=null,b=null,x.set(0,0,0),S=0,m=t,C=u}}else a||=n,o||=r,s||=i,(n!==h||a!==v)&&(e.blendEquationSeparate(ce[n],ce[a]),h=n,v=a),(r!==g||i!==_||o!==y||s!==b)&&(e.blendFuncSeparate(le[r],le[i],le[o],le[s]),g=r,_=i,y=o,b=s),(c.equals(x)===!1||l!==S)&&(e.blendColor(c.r,c.g,c.b,l),x.copy(c),S=l),m=t,C=!1}function de(t){w!==t&&(t?e.frontFace(e.CW):e.frontFace(e.CCW),w=t)}function fe(t){t===0?P(e.CULL_FACE):(se(e.CULL_FACE),t!==T&&(t===1?e.cullFace(e.BACK):t===2?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))),T=t}function pe(t,n,i){t?(se(e.POLYGON_OFFSET_FILL),(D!==n||O!==i)&&(D=n,O=i,r.getReversed()&&(n=-n,i=-i),e.polygonOffset(n,i))):P(e.POLYGON_OFFSET_FILL)}return{buffers:{color:n,depth:r,stencil:i},enable:se,disable:P,bindFramebuffer:function(t,n){return t===e.FRAMEBUFFER?l[e.DRAW_FRAMEBUFFER]===n&&l[e.READ_FRAMEBUFFER]===n?!1:(e.bindFramebuffer(e.FRAMEBUFFER,n),l[e.DRAW_FRAMEBUFFER]=n,l[e.READ_FRAMEBUFFER]=n,!0):l[t]!==n&&(e.bindFramebuffer(t,n),l[t]=n,!0)},getBoundFramebuffer:function(t){return t===e.FRAMEBUFFER&&(t=e.DRAW_FRAMEBUFFER),l[t]||null},drawBuffers:function(t,n){let r=d,i=!1;if(t){(r=u.get(n))===void 0&&(r=[],u.set(n,r));let a=t.textures;if(r.length!==a.length||r[0]!==e.COLOR_ATTACHMENT0){for(let t=0,n=a.length;t<n;t++)r[t]=e.COLOR_ATTACHMENT0+t;r.length=a.length,i=!0}}else r[0]!==e.BACK&&(r[0]=e.BACK,i=!0);i&&e.drawBuffers(r)},useProgram:function(t){return f!==t&&(e.useProgram(t),f=t,!0)},setBlending:ue,setMaterial:function(t,a){t.side===2?P(e.CULL_FACE):se(e.CULL_FACE);let o=t.side===1;a&&(o=!o),de(o),t.blending===1&&t.transparent===!1?ue(0):ue(t.blending,t.blendEquation,t.blendSrc,t.blendDst,t.blendEquationAlpha,t.blendSrcAlpha,t.blendDstAlpha,t.blendColor,t.blendAlpha,t.premultipliedAlpha),r.setFunc(t.depthFunc),r.setTest(t.depthTest),r.setMask(t.depthWrite),n.setMask(t.colorWrite);let s=t.stencilWrite;i.setTest(s),s&&(i.setMask(t.stencilWriteMask),i.setFunc(t.stencilFunc,t.stencilRef,t.stencilFuncMask),i.setOp(t.stencilFail,t.stencilZFail,t.stencilZPass)),pe(t.polygonOffset,t.polygonOffsetFactor,t.polygonOffsetUnits),t.alphaToCoverage===!0?se(e.SAMPLE_ALPHA_TO_COVERAGE):P(e.SAMPLE_ALPHA_TO_COVERAGE)},setFlipSided:de,setCullFace:fe,setLineWidth:function(t){t!==E&&(A&&e.lineWidth(t),E=t)},setPolygonOffset:pe,setScissorTest:function(t){t?se(e.SCISSOR_TEST):P(e.SCISSOR_TEST)},activeTexture:function(t){t===void 0&&(t=e.TEXTURE0+k-1),M!==t&&(e.activeTexture(t),M=t)},bindTexture:function(t,n,r){r===void 0&&(r=M===null?e.TEXTURE0+k-1:M);let i=te[r];i===void 0&&(i={type:void 0,texture:void 0},te[r]=i),(i.type!==t||i.texture!==n)&&(M!==r&&(e.activeTexture(r),M=r),e.bindTexture(t,n||oe[t]),i.type=t,i.texture=n)},unbindTexture:function(){let t=te[M];t!==void 0&&t.type!==void 0&&(e.bindTexture(t.type,null),t.type=void 0,t.texture=void 0)},compressedTexImage2D:function(){try{e.compressedTexImage2D(...arguments)}catch(e){B(`WebGLState:`,e)}},compressedTexImage3D:function(){try{e.compressedTexImage3D(...arguments)}catch(e){B(`WebGLState:`,e)}},texImage2D:function(){try{e.texImage2D(...arguments)}catch(e){B(`WebGLState:`,e)}},texImage3D:function(){try{e.texImage3D(...arguments)}catch(e){B(`WebGLState:`,e)}},pixelStorei:function(t,n){c[t]!==n&&(e.pixelStorei(t,n),c[t]=n)},getParameter:function(t){return c[t]===void 0?e.getParameter(t):c[t]},updateUBOMapping:function(t,n){let r=o.get(n);r===void 0&&(r=new WeakMap,o.set(n,r));let i=r.get(t);i===void 0&&(i=e.getUniformBlockIndex(n,t.name),e.uniformBlockBinding(n,i,i),r.set(t,i))},uniformBlockBinding:function(t,n,r){let i=o.get(n).get(t);a[i]!==r&&(e.bindBufferBase(e.UNIFORM_BUFFER,i,r),a[i]=r)},texStorage2D:function(){try{e.texStorage2D(...arguments)}catch(e){B(`WebGLState:`,e)}},texStorage3D:function(){try{e.texStorage3D(...arguments)}catch(e){B(`WebGLState:`,e)}},texSubImage2D:function(){try{e.texSubImage2D(...arguments)}catch(e){B(`WebGLState:`,e)}},texSubImage3D:function(){try{e.texSubImage3D(...arguments)}catch(e){B(`WebGLState:`,e)}},compressedTexSubImage2D:function(){try{e.compressedTexSubImage2D(...arguments)}catch(e){B(`WebGLState:`,e)}},compressedTexSubImage3D:function(){try{e.compressedTexSubImage3D(...arguments)}catch(e){B(`WebGLState:`,e)}},scissor:function(t){re.equals(t)===!1&&(e.scissor(t.x,t.y,t.z,t.w),re.copy(t))},viewport:function(t){ie.equals(t)===!1&&(e.viewport(t.x,t.y,t.z,t.w),ie.copy(t))},reset:function(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),r.setReversed(!1),e.clearDepth(1),e.stencilMask(0xffffffff),e.stencilFunc(e.ALWAYS,0,0xffffffff),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),s={},c={},M=null,te={},l={},a={},u=new WeakMap,d=[],f=null,p=!1,m=null,h=null,g=null,_=null,v=null,y=null,b=null,x=new W(0,0,0),S=0,C=!1,w=null,T=null,E=null,D=null,O=null,re.set(0,0,e.canvas.width,e.canvas.height),ie.set(0,0,e.canvas.width,e.canvas.height),n.reset(),r.reset(),i.reset()}}}function wv(e,t,n,r,i,a,o){let s=t.has(`WEBGL_multisampled_render_to_texture`)?t.get(`WEBGL_multisampled_render_to_texture`):null,c=typeof navigator>`u`?!1:/OculusBrowser/g.test(navigator.userAgent),l=new V,u=new WeakMap,d=new Set,f,p=new WeakMap,m=new Set,h=new FinalizationRegistry(e=>m.delete(e)),g=!1;try{g=typeof OffscreenCanvas<`u`&&new OffscreenCanvas(1,1).getContext(`2d`)!==null}catch{}function _(e,t){return g?new OffscreenCanvas(e,t):ii(`canvas`)}function v(e,t,n){let r=1,i=he(e);if((i.width>n||i.height>n)&&(r=n/Math.max(i.width,i.height)),r<1){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap||typeof VideoFrame<`u`&&e instanceof VideoFrame){let n=Math.floor(r*i.width),a=Math.floor(r*i.height);f===void 0&&(f=_(n,a));let o=t?_(n,a):f;return o.width=n,o.height=a,o.getContext(`2d`).drawImage(e,0,0,n,a),z(`WebGLRenderer: Texture has been resized from (`+i.width+`x`+i.height+`) to (`+n+`x`+a+`).`),o}return`data`in e&&z(`WebGLRenderer: Image in DataTexture is too big (`+i.width+`x`+i.height+`).`),e}return e}function y(e){return e.type===1015&&(t.has(`OES_texture_float_linear`)===!1||t.has(`EXT_color_buffer_float`)===!1)?!1:e.generateMipmaps}function b(t){e.generateMipmap(t)}function x(t){return t.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:t.isWebGL3DRenderTarget?e.TEXTURE_3D:t.isWebGLArrayRenderTarget||t.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function S(n,r,i,a,o,s=!1){if(n!==null){if(e[n]!==void 0)return e[n];z(`WebGLRenderer: Attempt to use non-existing WebGL internal format '`+n+`'`)}let c;a&&((c=t.get(`EXT_texture_norm16`))||z(`WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension`));let l=r;if(r===e.RED&&(i===e.FLOAT&&(l=e.R32F),i===e.HALF_FLOAT&&(l=e.R16F),i===e.UNSIGNED_BYTE&&(l=e.R8),i===e.UNSIGNED_SHORT&&c&&(l=c.R16_EXT),i===e.SHORT&&c&&(l=c.R16_SNORM_EXT)),r===e.RED_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.R8UI),i===e.UNSIGNED_SHORT&&(l=e.R16UI),i===e.UNSIGNED_INT&&(l=e.R32UI),i===e.BYTE&&(l=e.R8I),i===e.SHORT&&(l=e.R16I),i===e.INT&&(l=e.R32I)),r===e.RG&&(i===e.FLOAT&&(l=e.RG32F),i===e.HALF_FLOAT&&(l=e.RG16F),i===e.UNSIGNED_BYTE&&(l=e.RG8),i===e.UNSIGNED_SHORT&&c&&(l=c.RG16_EXT),i===e.SHORT&&c&&(l=c.RG16_SNORM_EXT)),r===e.RG_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RG8UI),i===e.UNSIGNED_SHORT&&(l=e.RG16UI),i===e.UNSIGNED_INT&&(l=e.RG32UI),i===e.BYTE&&(l=e.RG8I),i===e.SHORT&&(l=e.RG16I),i===e.INT&&(l=e.RG32I)),r===e.RGB_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGB8UI),i===e.UNSIGNED_SHORT&&(l=e.RGB16UI),i===e.UNSIGNED_INT&&(l=e.RGB32UI),i===e.BYTE&&(l=e.RGB8I),i===e.SHORT&&(l=e.RGB16I),i===e.INT&&(l=e.RGB32I)),r===e.RGBA_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGBA8UI),i===e.UNSIGNED_SHORT&&(l=e.RGBA16UI),i===e.UNSIGNED_INT&&(l=e.RGBA32UI),i===e.BYTE&&(l=e.RGBA8I),i===e.SHORT&&(l=e.RGBA16I),i===e.INT&&(l=e.RGBA32I)),r===e.RGB&&(i===e.UNSIGNED_SHORT&&c&&(l=c.RGB16_EXT),i===e.SHORT&&c&&(l=c.RGB16_SNORM_EXT),i===e.UNSIGNED_INT_5_9_9_9_REV&&(l=e.RGB9_E5),i===e.UNSIGNED_INT_10F_11F_11F_REV&&(l=e.R11F_G11F_B10F)),r===e.RGBA){let t=s?Tr:Ti.getTransfer(o);i===e.FLOAT&&(l=e.RGBA32F),i===e.HALF_FLOAT&&(l=e.RGBA16F),i===e.UNSIGNED_BYTE&&(l=t===`srgb`?e.SRGB8_ALPHA8:e.RGBA8),i===e.UNSIGNED_SHORT&&c&&(l=c.RGBA16_EXT),i===e.SHORT&&c&&(l=c.RGBA16_SNORM_EXT),i===e.UNSIGNED_SHORT_4_4_4_4&&(l=e.RGBA4),i===e.UNSIGNED_SHORT_5_5_5_1&&(l=e.RGB5_A1)}return(l===e.R16F||l===e.R32F||l===e.RG16F||l===e.RG32F||l===e.RGBA16F||l===e.RGBA32F)&&t.get(`EXT_color_buffer_float`),l}function C(t,n){let r;return t?n===null||n===1014||n===1020?r=e.DEPTH24_STENCIL8:n===1015?r=e.DEPTH32F_STENCIL8:n===1012&&(r=e.DEPTH24_STENCIL8,z(`DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.`)):n===null||n===1014||n===1020?r=e.DEPTH_COMPONENT24:n===1015?r=e.DEPTH_COMPONENT32F:n===1012&&(r=e.DEPTH_COMPONENT16),r}function w(e,t){return y(e)===!0||e.isFramebufferTexture&&e.minFilter!==1003&&e.minFilter!==1006?Math.log2(Math.max(t.width,t.height))+1:e.mipmaps.length>0?e.mipmaps.length:e.isCompressedTexture&&Array.isArray(e.image)?t.mipmaps.length:1}function T(e){let t=new WeakRef(e);r.get(e).__ref=t,m.add(t),h.register(e,t,t)}function E(e){let t=r.get(e).__ref;t!==void 0&&(m.delete(t),h.unregister(t))}function D(e){k(e.target)}function O(e){A(e.target)}function k(e){e.removeEventListener(`dispose`,D),E(e),function(e){let t=r.get(e);if(t.__webglInit===void 0)return;let n=e.source,i=p.get(n);if(i){let r=i[t.__cacheKey];r.usedTimes--,r.usedTimes===0&&j(e),Object.keys(i).length===0&&p.delete(n)}r.remove(e)}(e),e.isVideoTexture&&u.delete(e),e.isHTMLTexture&&d.delete(e)}function A(t){t.removeEventListener(`dispose`,O),E(t),function(t){let n=r.get(t);n.__depthDisposeCallback&&n.__depthDisposeCallback();let i=t.depthTexture;if(i&&i.renderTarget===t&&k(i),t.isWebGLCubeRenderTarget)for(let t=0;t<6;t++){if(Array.isArray(n.__webglFramebuffer[t]))for(let r=0;r<n.__webglFramebuffer[t].length;r++)e.deleteFramebuffer(n.__webglFramebuffer[t][r]);else e.deleteFramebuffer(n.__webglFramebuffer[t]);n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer[t])}else{if(Array.isArray(n.__webglFramebuffer))for(let t=0;t<n.__webglFramebuffer.length;t++)e.deleteFramebuffer(n.__webglFramebuffer[t]);else e.deleteFramebuffer(n.__webglFramebuffer);if(n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer),n.__webglMultisampledFramebuffer&&e.deleteFramebuffer(n.__webglMultisampledFramebuffer),n.__webglColorRenderbuffer)for(let t=0;t<n.__webglColorRenderbuffer.length;t++)n.__webglColorRenderbuffer[t]&&e.deleteRenderbuffer(n.__webglColorRenderbuffer[t]);n.__webglDepthRenderbuffer&&e.deleteRenderbuffer(n.__webglDepthRenderbuffer)}let a=t.textures;for(let t=0,n=a.length;t<n;t++){let n=r.get(a[t]);n.__webglTexture&&(e.deleteTexture(n.__webglTexture),o.memory.textures--),r.remove(a[t])}r.remove(t)}(t)}function j(t){let n=r.get(t);e.deleteTexture(n.__webglTexture);let i=t.source,a=p.get(i);delete a[n.__cacheKey],o.memory.textures--}let ee=0;function M(t,i){let a=r.get(t);if(t.isVideoTexture&&function(e){let t=o.render.frame;u.get(e)!==t&&(u.set(e,t),e.update())}(t),t.isRenderTargetTexture===!1&&t.isExternalTexture!==!0&&t.version>0&&a.__version!==t.version){let e=t.image;if(e===null)z(`WebGLRenderer: Texture marked for update but no image data found.`);else if(e.complete===!1)z(`WebGLRenderer: Texture marked for update but image is incomplete`);else{se(a,t,i);return}}else t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null);n.bindTexture(e.TEXTURE_2D,a.__webglTexture,e.TEXTURE0+i)}function te(t,o){let s=r.get(t);t.version>0&&s.__version!==t.version?function(t,o,s){if(o.image.length!==6)return;let c=ae(t,o),l=o.source;n.bindTexture(e.TEXTURE_CUBE_MAP,t.__webglTexture,e.TEXTURE0+s);let u=r.get(l);if(l.version!==u.__version||c===!0){n.activeTexture(e.TEXTURE0+s);let t=Ti.getPrimaries(Ti.workingColorSpace),r=o.colorSpace===``?null:Ti.getPrimaries(o.colorSpace),d=o.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,o.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,o.premultiplyAlpha),n.pixelStorei(e.UNPACK_ALIGNMENT,o.unpackAlignment),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,d);let f=o.isCompressedTexture||o.image[0].isCompressedTexture,p=o.image[0]&&o.image[0].isDataTexture,m=[];for(let e=0;e<6;e++)!f&&!p?m[e]=v(o.image[e],!0,i.maxCubemapSize):m[e]=p?o.image[e].image:o.image[e],m[e]=me(o,m[e]);let h=m[0],g=a.convert(o.format,o.colorSpace),_=a.convert(o.type),x=S(o.internalFormat,g,_,o.normalized,o.colorSpace),T=o.isVideoTexture!==!0,E=u.__version===void 0||c===!0,D=l.dataReady,O=w(o,h),k;if(ie(e.TEXTURE_CUBE_MAP,o),o.isDepthTexture){if(x=C(o.format===Et,o.type),E){if(T)n.texStorage2D(e.TEXTURE_CUBE_MAP,1,x,h.width,h.height);else for(let t=0;t<6;t++)n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,x,h.width,h.height,0,g,_,null)}}else if(f){T&&E&&n.texStorage2D(e.TEXTURE_CUBE_MAP,O,x,h.width,h.height);for(let t=0;t<6;t++){k=m[t].mipmaps;for(let r=0;r<k.length;r++){let i=k[r];o.format===1023?T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,g,_,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,x,i.width,i.height,0,g,_,i.data):g===null?z(`WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()`):T?D&&n.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,g,i.data):n.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,x,i.width,i.height,0,i.data)}}}else{if(k=o.mipmaps,T&&E){k.length>0&&O++;let t=he(m[0]);n.texStorage2D(e.TEXTURE_CUBE_MAP,O,x,t.width,t.height)}for(let t=0;t<6;t++)if(p){T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,m[t].width,m[t].height,g,_,m[t].data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,x,m[t].width,m[t].height,0,g,_,m[t].data);for(let r=0;r<k.length;r++){let i=k[r].image[t].image;T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,i.width,i.height,g,_,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,x,i.width,i.height,0,g,_,i.data)}}else{T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,g,_,m[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,x,g,_,m[t]);for(let r=0;r<k.length;r++){let i=k[r];T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,g,_,i.image[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,x,g,_,i.image[t])}}}y(o)&&o.mipmapsAutoUpdate===!0&&b(e.TEXTURE_CUBE_MAP),u.__version=l.version,o.onUpdate&&o.onUpdate(o)}t.__version=o.version}(s,t,o):n.bindTexture(e.TEXTURE_CUBE_MAP,s.__webglTexture,e.TEXTURE0+o)}let ne={[R]:e.REPEAT,[tt]:e.CLAMP_TO_EDGE,[nt]:e.MIRRORED_REPEAT},N={[rt]:e.NEAREST,[it]:e.NEAREST_MIPMAP_NEAREST,[at]:e.NEAREST_MIPMAP_LINEAR,[ot]:e.LINEAR,[st]:e.LINEAR_MIPMAP_NEAREST,[ct]:e.LINEAR_MIPMAP_LINEAR},re={512:e.NEVER,519:e.ALWAYS,513:e.LESS,515:e.LEQUAL,514:e.EQUAL,518:e.GEQUAL,516:e.GREATER,517:e.NOTEQUAL};function ie(n,a){let o=a.magFilter,s=a.minFilter;if(a.type===1015&&a.format!==1026&&a.format!==1027&&t.has(`OES_texture_float_linear`)===!1&&((o!==1003||s!==1003&&s!==1004)&&ci(`WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering.`),o=rt,s=s!==1003&&s!==1006&&a.mipmaps.length>0?it:rt),e.texParameteri(n,e.TEXTURE_WRAP_S,ne[a.wrapS]),e.texParameteri(n,e.TEXTURE_WRAP_T,ne[a.wrapT]),(n===e.TEXTURE_3D||n===e.TEXTURE_2D_ARRAY)&&e.texParameteri(n,e.TEXTURE_WRAP_R,ne[a.wrapR]),e.texParameteri(n,e.TEXTURE_MAG_FILTER,N[o]),e.texParameteri(n,e.TEXTURE_MIN_FILTER,N[s]),a.compareFunction&&(e.texParameteri(n,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(n,e.TEXTURE_COMPARE_FUNC,re[a.compareFunction])),t.has(`EXT_texture_filter_anisotropic`)===!0){if(a.magFilter===1003||a.minFilter!==1005&&a.minFilter!==1008||a.type===1015&&t.has(`OES_texture_float_linear`)===!1)return;if(a.anisotropy>1||r.get(a).__currentAnisotropy){let o=t.get(`EXT_texture_filter_anisotropic`);e.texParameterf(n,o.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(a.anisotropy,i.getMaxAnisotropy())),r.get(a).__currentAnisotropy=a.anisotropy}}}function ae(t,n){let r=!1;t.__webglInit===void 0&&(t.__webglInit=!0,n.addEventListener(`dispose`,D),T(n));let i=n.source,a=p.get(i);a===void 0&&(a={},p.set(i,a));let s=function(e){let t=[];return t.push(e.wrapS),t.push(e.wrapT),t.push(e.wrapR||0),t.push(e.magFilter),t.push(e.minFilter),t.push(e.anisotropy),t.push(e.internalFormat),t.push(e.format),t.push(e.type),t.push(e.generateMipmaps),t.push(e.mipmapsAutoUpdate),t.push(e.premultiplyAlpha),t.push(e.flipY),t.push(e.unpackAlignment),t.push(e.colorSpace),t.join()}(n);if(s!==t.__cacheKey){a[s]===void 0&&(a[s]={texture:e.createTexture(),usedTimes:0},o.memory.textures++,r=!0),a[s].usedTimes++;let i=a[t.__cacheKey];i!==void 0&&(a[t.__cacheKey].usedTimes--,i.usedTimes===0&&j(n)),t.__cacheKey=s,t.__webglTexture=a[s].texture}return r}function oe(e,t,n){return Math.floor(Math.floor(e/n)/t)}function se(t,o,s){let c=e.TEXTURE_2D;(o.isDataArrayTexture||o.isCompressedArrayTexture)&&(c=e.TEXTURE_2D_ARRAY),o.isData3DTexture&&(c=e.TEXTURE_3D);let l=ae(t,o),u=o.source;n.bindTexture(c,t.__webglTexture,e.TEXTURE0+s);let f=r.get(u);if(u.version!==f.__version||l===!0){if(n.activeTexture(e.TEXTURE0+s),!(typeof ImageBitmap<`u`&&o.image instanceof ImageBitmap)){let t=Ti.getPrimaries(Ti.workingColorSpace),r=o.colorSpace===``?null:Ti.getPrimaries(o.colorSpace),i=o.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,o.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,o.premultiplyAlpha),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,i)}n.pixelStorei(e.UNPACK_ALIGNMENT,o.unpackAlignment);let r=v(o.image,!1,i.maxTextureSize);r=me(o,r);let p=a.convert(o.format,o.colorSpace),m=a.convert(o.type),h=S(o.internalFormat,p,m,o.normalized,o.colorSpace,o.isVideoTexture);ie(c,o);let g,_=o.mipmaps,x=o.isVideoTexture!==!0,T=f.__version===void 0||l===!0,E=u.dataReady,D=w(o,r);if(o.isDepthTexture)h=C(o.format===Et,o.type),T&&(x?n.texStorage2D(e.TEXTURE_2D,1,h,r.width,r.height):n.texImage2D(e.TEXTURE_2D,0,h,r.width,r.height,0,p,m,null));else if(o.isDataTexture){if(_.length>0){x&&T&&n.texStorage2D(e.TEXTURE_2D,D,h,_[0].width,_[0].height);for(let t=0,r=_.length;t<r;t++)g=_[t],x?E&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,g.width,g.height,p,m,g.data):n.texImage2D(e.TEXTURE_2D,t,h,g.width,g.height,0,p,m,g.data);o.generateMipmaps=!1}else x?(T&&n.texStorage2D(e.TEXTURE_2D,D,h,r.width,r.height),E&&function(t,r,i,a){let o=t.updateRanges;if(o.length===0)n.texSubImage2D(e.TEXTURE_2D,0,0,0,r.width,r.height,i,a,r.data);else{o.sort((e,t)=>e.start-t.start);let s=0;for(let e=1;e<o.length;e++){let t=o[s],n=o[e],i=t.start+t.count,a=oe(n.start,r.width,4),c=oe(t.start,r.width,4);n.start<=i+1&&a===c&&oe(n.start+n.count-1,r.width,4)===a?t.count=Math.max(t.count,n.start+n.count-t.start):(++s,o[s]=n)}o.length=s+1;let c=n.getParameter(e.UNPACK_ROW_LENGTH),l=n.getParameter(e.UNPACK_SKIP_PIXELS),u=n.getParameter(e.UNPACK_SKIP_ROWS);n.pixelStorei(e.UNPACK_ROW_LENGTH,r.width);for(let t=0,s=o.length;t<s;t++){let s=o[t],c=Math.floor(s.start/4),l=Math.ceil(s.count/4),u=c%r.width,d=Math.floor(c/r.width);n.pixelStorei(e.UNPACK_SKIP_PIXELS,u),n.pixelStorei(e.UNPACK_SKIP_ROWS,d),n.texSubImage2D(e.TEXTURE_2D,0,u,d,l,1,i,a,r.data)}t.clearUpdateRanges(),n.pixelStorei(e.UNPACK_ROW_LENGTH,c),n.pixelStorei(e.UNPACK_SKIP_PIXELS,l),n.pixelStorei(e.UNPACK_SKIP_ROWS,u)}}(o,r,p,m)):n.texImage2D(e.TEXTURE_2D,0,h,r.width,r.height,0,p,m,r.data)}else if(o.isCompressedTexture){if(o.isCompressedArrayTexture){x&&T&&n.texStorage3D(e.TEXTURE_2D_ARRAY,D,h,_[0].width,_[0].height,r.depth);for(let t=0,i=_.length;t<i;t++)if(g=_[t],o.format!==1023){if(p!==null){if(x){if(E){if(o.layerUpdates.size>0){let r=ph(g.width,g.height,o.format,o.type);for(let i of o.layerUpdates){let a=g.data.subarray(i*r/g.data.BYTES_PER_ELEMENT,(i+1)*r/g.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,i,g.width,g.height,1,p,a)}}else n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,0,g.width,g.height,r.depth,p,g.data)}}else n.compressedTexImage3D(e.TEXTURE_2D_ARRAY,t,h,g.width,g.height,r.depth,0,g.data,0,0)}else z(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`)}else x?E&&n.texSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,0,g.width,g.height,r.depth,p,m,g.data):n.texImage3D(e.TEXTURE_2D_ARRAY,t,h,g.width,g.height,r.depth,0,p,m,g.data);o.layerUpdates.size>0&&o.clearLayerUpdates()}else{x&&T&&n.texStorage2D(e.TEXTURE_2D,D,h,_[0].width,_[0].height);for(let t=0,r=_.length;t<r;t++)g=_[t],o.format===1023?x?E&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,g.width,g.height,p,m,g.data):n.texImage2D(e.TEXTURE_2D,t,h,g.width,g.height,0,p,m,g.data):p===null?z(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`):x?E&&n.compressedTexSubImage2D(e.TEXTURE_2D,t,0,0,g.width,g.height,p,g.data):n.compressedTexImage2D(e.TEXTURE_2D,t,h,g.width,g.height,0,g.data)}}else if(o.isDataArrayTexture){if(x){if(T&&n.texStorage3D(e.TEXTURE_2D_ARRAY,D,h,r.width,r.height,r.depth),E){if(o.layerUpdates.size>0){let t=ph(r.width,r.height,o.format,o.type);for(let i of o.layerUpdates){let a=r.data.subarray(i*t/r.data.BYTES_PER_ELEMENT,(i+1)*t/r.data.BYTES_PER_ELEMENT);n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,i,r.width,r.height,1,p,m,a)}o.clearLayerUpdates()}else n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,r.width,r.height,r.depth,p,m,r.data)}}else n.texImage3D(e.TEXTURE_2D_ARRAY,0,h,r.width,r.height,r.depth,0,p,m,r.data)}else if(o.isData3DTexture)x?(T&&n.texStorage3D(e.TEXTURE_3D,D,h,r.width,r.height,r.depth),E&&n.texSubImage3D(e.TEXTURE_3D,0,0,0,0,r.width,r.height,r.depth,p,m,r.data)):n.texImage3D(e.TEXTURE_3D,0,h,r.width,r.height,r.depth,0,p,m,r.data);else if(o.isFramebufferTexture){if(T){if(x)n.texStorage2D(e.TEXTURE_2D,D,h,r.width,r.height);else{let t=r.width,i=r.height;for(let r=0;r<D;r++)n.texImage2D(e.TEXTURE_2D,r,h,t,i,0,p,m,null),t>>=1,i>>=1}}}else if(o.isHTMLTexture){if(typeof e.texElementSubImage2D==`function`){let i=e.canvas,a;if(i.getAttribute(`content`)!==`drawable`&&i.setAttribute(`content`,`drawable`),r.hasAttribute(`drawable`)||r.setAttribute(`drawable`,``),r.parentNode!==i){i.appendChild(r),d.add(o),i.onpaint=e=>{let t=e.changedElements;for(let e of d)t.includes(e.image)&&(e.needsUpdate=!0)},i.requestPaint();return}try{a=i.getElementImageDefaultSize(r)}catch(e){if(e.name!==`InvalidStateError`)throw e;i.requestPaint();return}let s=Math.ceil(a.width),c=Math.ceil(a.height);if(s===0||c===0)return;(T||t.__width!==s||t.__height!==c)&&(n.texImage2D(e.TEXTURE_2D,0,e.RGBA8,s,c,0,e.RGBA,e.UNSIGNED_BYTE,null),t.__width=s,t.__height=c),e.texElementSubImage2D(e.TEXTURE_2D,0,0,0,r,{width:s,height:c}),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}}else if(_.length>0){if(x&&T){let t=he(_[0]);n.texStorage2D(e.TEXTURE_2D,D,h,t.width,t.height)}for(let t=0,r=_.length;t<r;t++)g=_[t],x?E&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,p,m,g):n.texImage2D(e.TEXTURE_2D,t,h,p,m,g);o.generateMipmaps=!1}else if(x){if(T){let t=he(r);n.texStorage2D(e.TEXTURE_2D,D,h,t.width,t.height)}E&&n.texSubImage2D(e.TEXTURE_2D,0,0,0,p,m,r)}else n.texImage2D(e.TEXTURE_2D,0,h,p,m,r);y(o)&&o.mipmapsAutoUpdate===!0&&b(c),f.__version=u.version,o.onUpdate&&o.onUpdate(o)}t.__version=o.version}function P(t,i,o,c,l,u){let d=a.convert(o.format,o.colorSpace),f=a.convert(o.type),p=S(o.internalFormat,d,f,o.normalized,o.colorSpace),m=r.get(i),h=r.get(o);if(h.__renderTarget=i,!m.__hasExternalTextures){let t=Math.max(1,i.width>>u),r=Math.max(1,i.height>>u);l===e.TEXTURE_3D||l===e.TEXTURE_2D_ARRAY?n.texImage3D(l,u,p,t,r,i.depth,0,d,f,null):n.texImage2D(l,u,p,t,r,0,d,f,null)}n.bindFramebuffer(e.FRAMEBUFFER,t),pe(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,c,l,h.__webglTexture,0,fe(i)):(l===e.TEXTURE_2D||l>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&l<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,c,l,h.__webglTexture,u),n.bindFramebuffer(e.FRAMEBUFFER,null)}function ce(t,n,r){if(e.bindRenderbuffer(e.RENDERBUFFER,t),n.depthBuffer){let i=n.depthTexture,a=i&&i.isDepthTexture?i.type:null,o=C(n.stencilBuffer,a),c=n.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;pe(n)?s.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,fe(n),o,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,fe(n),o,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,o,n.width,n.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,c,e.RENDERBUFFER,t)}else{let t=n.textures;for(let i=0;i<t.length;i++){let o=t[i],c=a.convert(o.format,o.colorSpace),l=a.convert(o.type),u=S(o.internalFormat,c,l,o.normalized,o.colorSpace);pe(n)?s.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,fe(n),u,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,fe(n),u,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,u,n.width,n.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function le(t,i,a){let o=i.isWebGLCubeRenderTarget===!0;if(n.bindFramebuffer(e.FRAMEBUFFER,t),!(i.depthTexture&&i.depthTexture.isDepthTexture))throw Error(`THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.`);let c=r.get(i.depthTexture);c.__renderTarget=i;let l=o?i.depthTexture.image[0]:i.depthTexture.image;c.__webglTexture&&l.width===i.width&&l.height===i.height||(l.width=i.width,l.height=i.height,i.depthTexture.needsUpdate=!0),o?te(i.depthTexture,0):M(i.depthTexture,0);let u=c.__webglTexture,d=fe(i),f=o?e.TEXTURE_CUBE_MAP_POSITIVE_X+a:e.TEXTURE_2D,p=i.depthTexture.format===1027?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(i.depthTexture.format===1026)pe(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,f,u,0,d):e.framebufferTexture2D(e.FRAMEBUFFER,p,f,u,0);else if(i.depthTexture.format===1027)pe(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,f,u,0,d):e.framebufferTexture2D(e.FRAMEBUFFER,p,f,u,0);else throw Error(`THREE.WebGLTextures: Unknown depthTexture format.`)}function ue(t){let i=r.get(t),a=t.isWebGLCubeRenderTarget===!0;if(i.__boundDepthTexture!==t.depthTexture){let e=t.depthTexture;if(i.__depthDisposeCallback&&i.__depthDisposeCallback(),e){let t=()=>{delete i.__boundDepthTexture,delete i.__depthDisposeCallback,e.removeEventListener(`dispose`,t)};e.addEventListener(`dispose`,t),i.__depthDisposeCallback=t}i.__boundDepthTexture=e}if(t.depthTexture&&!i.__autoAllocateDepthBuffer){if(a)for(let e=0;e<6;e++)le(i.__webglFramebuffer[e],t,e);else t.texture.mipmaps.length>0?le(i.__webglFramebuffer[0],t,0):le(i.__webglFramebuffer,t,0)}else if(a){i.__webglDepthbuffer=[];for(let r=0;r<6;r++)if(n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[r]),i.__webglDepthbuffer[r]===void 0)i.__webglDepthbuffer[r]=e.createRenderbuffer(),ce(i.__webglDepthbuffer[r],t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,a=i.__webglDepthbuffer[r];e.bindRenderbuffer(e.RENDERBUFFER,a),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,a)}}else if(t.texture.mipmaps.length>0?n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[0]):n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer),i.__webglDepthbuffer===void 0)i.__webglDepthbuffer=e.createRenderbuffer(),ce(i.__webglDepthbuffer,t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,r=i.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,r),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,r)}n.bindFramebuffer(e.FRAMEBUFFER,null)}let de=[];function fe(e){return Math.min(i.maxSamples,e.samples)}function pe(e){let n=r.get(e);return e.samples>0&&t.has(`WEBGL_multisampled_render_to_texture`)===!0&&n.__useRenderToTexture!==!1}function me(e,t){let n=e.colorSpace,r=e.format,i=e.type;return e.isCompressedTexture===!0||e.isVideoTexture===!0||n!==`srgb-linear`&&n!==``&&(Ti.getTransfer(n)===`srgb`?(r!==1023||i!==1009)&&z(`WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.`):B(`WebGLTextures: Unsupported texture color space:`,n)),t}function he(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement?(l.width=e.naturalWidth||e.width,l.height=e.naturalHeight||e.height):typeof VideoFrame<`u`&&e instanceof VideoFrame?(l.width=e.displayWidth,l.height=e.displayHeight):(l.width=e.width,l.height=e.height),l}this.allocateTextureUnit=function(){let e=ee;return e>=i.maxTextures&&z(`WebGLTextures: Trying to use `+(e+1)+` texture units while this GPU supports only `+i.maxTextures),ee+=1,e},this.resetTextureUnits=function(){ee=0},this.getTextureUnits=function(){return ee},this.setTextureUnits=function(e){ee=e},this.setTexture2D=M,this.setTexture2DArray=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?se(a,t,i):(t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null),n.bindTexture(e.TEXTURE_2D_ARRAY,a.__webglTexture,e.TEXTURE0+i))},this.setTexture3D=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?se(a,t,i):n.bindTexture(e.TEXTURE_3D,a.__webglTexture,e.TEXTURE0+i)},this.setTextureCube=te,this.rebindTextures=function(t,n,i){let a=r.get(t);n!==void 0&&P(a.__webglFramebuffer,t,t.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),i!==void 0&&ue(t)},this.setupRenderTarget=function(t){let i=t.texture,s=r.get(t),c=r.get(i);t.addEventListener(`dispose`,O),T(t);let l=t.textures,u=t.isWebGLCubeRenderTarget===!0,d=l.length>1;if(d||(c.__webglTexture===void 0&&(c.__webglTexture=e.createTexture()),c.__version=i.version,o.memory.textures++),u){s.__webglFramebuffer=[];for(let t=0;t<6;t++)if(i.mipmaps.length>0){s.__webglFramebuffer[t]=[];for(let n=0;n<i.mipmaps.length;n++)s.__webglFramebuffer[t][n]=e.createFramebuffer()}else s.__webglFramebuffer[t]=e.createFramebuffer()}else{if(i.mipmaps.length>0){s.__webglFramebuffer=[];for(let t=0;t<i.mipmaps.length;t++)s.__webglFramebuffer[t]=e.createFramebuffer()}else s.__webglFramebuffer=e.createFramebuffer();if(d)for(let t=0,n=l.length;t<n;t++){let n=r.get(l[t]);n.__webglTexture===void 0&&(n.__webglTexture=e.createTexture(),o.memory.textures++)}if(t.samples>0&&pe(t)===!1){s.__webglMultisampledFramebuffer=e.createFramebuffer(),s.__webglColorRenderbuffer=[],n.bindFramebuffer(e.FRAMEBUFFER,s.__webglMultisampledFramebuffer);for(let n=0;n<l.length;n++){let r=l[n];s.__webglColorRenderbuffer[n]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,s.__webglColorRenderbuffer[n]);let i=a.convert(r.format,r.colorSpace),o=a.convert(r.type),c=S(r.internalFormat,i,o,r.normalized,r.colorSpace,t.isXRRenderTarget===!0),u=fe(t);e.renderbufferStorageMultisample(e.RENDERBUFFER,u,c,t.width,t.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+n,e.RENDERBUFFER,s.__webglColorRenderbuffer[n])}e.bindRenderbuffer(e.RENDERBUFFER,null),t.depthBuffer&&(s.__webglDepthRenderbuffer=e.createRenderbuffer(),ce(s.__webglDepthRenderbuffer,t,!0)),n.bindFramebuffer(e.FRAMEBUFFER,null)}}if(u){n.bindTexture(e.TEXTURE_CUBE_MAP,c.__webglTexture),ie(e.TEXTURE_CUBE_MAP,i);for(let n=0;n<6;n++)if(i.mipmaps.length>0)for(let r=0;r<i.mipmaps.length;r++)P(s.__webglFramebuffer[n][r],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,r);else P(s.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,0);y(i)?b(e.TEXTURE_CUBE_MAP):i.mipmaps.length>0&&e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}else if(d){for(let i=0,a=l.length;i<a;i++){let a=l[i],o=r.get(a),c=e.TEXTURE_2D;(t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(c=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(c,o.__webglTexture),ie(c,a),P(s.__webglFramebuffer,t,a,e.COLOR_ATTACHMENT0+i,c,0),y(a)&&b(c)}n.unbindTexture()}else{let r=e.TEXTURE_2D;if((t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(r=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(r,c.__webglTexture),ie(r,i),i.mipmaps.length>0)for(let n=0;n<i.mipmaps.length;n++)P(s.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,r,n);else P(s.__webglFramebuffer,t,i,e.COLOR_ATTACHMENT0,r,0);y(i)?b(r):i.mipmaps.length>0&&e.texParameteri(r,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}t.depthBuffer&&ue(t)},this.updateRenderTargetMipmap=function(e){let t=e.textures;for(let i=0,a=t.length;i<a;i++){let a=t[i];if(y(a)&&a.mipmapsAutoUpdate===!0){let t=x(e),i=r.get(a).__webglTexture;n.bindTexture(t,i),b(t),n.unbindTexture()}}},this.updateMultisampleRenderTarget=function(t){if(t.samples>0){if(pe(t)===!1){let i=t.textures,a=t.width,o=t.height,s=e.COLOR_BUFFER_BIT,l=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,u=r.get(t),d=i.length>1;if(d)for(let t=0;t<i.length;t++)n.bindFramebuffer(e.FRAMEBUFFER,u.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,null),n.bindFramebuffer(e.FRAMEBUFFER,u.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,null,0);n.bindFramebuffer(e.READ_FRAMEBUFFER,u.__webglMultisampledFramebuffer),t.texture.mipmaps.length>0?n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglFramebuffer[0]):n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglFramebuffer);for(let n=0;n<i.length;n++){if(t.resolveDepthBuffer&&(t.depthBuffer&&(s|=e.DEPTH_BUFFER_BIT),t.stencilBuffer&&t.resolveStencilBuffer&&(s|=e.STENCIL_BUFFER_BIT)),d){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,u.__webglColorRenderbuffer[n]);let t=r.get(i[n]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,t,0)}e.blitFramebuffer(0,0,a,o,0,0,a,o,s,e.NEAREST),c===!0&&(de.length=0,de.push(e.COLOR_ATTACHMENT0+n),t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&de.push(l),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,de))}if(n.bindFramebuffer(e.READ_FRAMEBUFFER,null),n.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),d)for(let t=0;t<i.length;t++){n.bindFramebuffer(e.FRAMEBUFFER,u.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,u.__webglColorRenderbuffer[t]);let a=r.get(i[t]).__webglTexture;n.bindFramebuffer(e.FRAMEBUFFER,u.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,a,0)}n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglMultisampledFramebuffer)}else if(t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&c){let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[n])}}},this.setupDepthRenderbuffer=ue,this.setupFrameBufferTexture=P,this.useMultisampledRTT=pe,this.dispose=function(){for(let e of m){let t=e.deref();t!==void 0&&(t.isRenderTarget===!0?A(t):k(t))}m.clear(),d.clear()}}function Tv(e,t){return{convert:function(n,r=``){let i,a=Ti.getTransfer(r);if(n===1009)return e.UNSIGNED_BYTE;if(n===1017)return e.UNSIGNED_SHORT_4_4_4_4;if(n===1018)return e.UNSIGNED_SHORT_5_5_5_1;if(n===35902)return e.UNSIGNED_INT_5_9_9_9_REV;if(n===35899)return e.UNSIGNED_INT_10F_11F_11F_REV;if(n===1010)return e.BYTE;if(n===1011)return e.SHORT;if(n===1012)return e.UNSIGNED_SHORT;if(n===1013)return e.INT;if(n===1014)return e.UNSIGNED_INT;if(n===1015)return e.FLOAT;if(n===1016)return e.HALF_FLOAT;if(n===1021)return e.ALPHA;if(n===1022)return e.RGB;if(n===1023)return e.RGBA;if(n===1026)return e.DEPTH_COMPONENT;if(n===1027)return e.DEPTH_STENCIL;if(n===1028)return e.RED;if(n===1029)return e.RED_INTEGER;if(n===1030)return e.RG;if(n===1031)return e.RG_INTEGER;if(n===1033)return e.RGBA_INTEGER;if(n===33776||n===33777||n===33778||n===33779){if(a===`srgb`){if((i=t.get(`WEBGL_compressed_texture_s3tc_srgb`))!==null){if(n===33776)return i.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null}else if((i=t.get(`WEBGL_compressed_texture_s3tc`))!==null){if(n===33776)return i.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null}if(n===35840||n===35841||n===35842||n===35843){if((i=t.get(`WEBGL_compressed_texture_pvrtc`))!==null){if(n===35840)return i.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===35841)return i.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===35842)return i.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===35843)return i.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null}if(n===36196||n===37492||n===37496||n===37488||n===37489||n===37490||n===37491){if((i=t.get(`WEBGL_compressed_texture_etc`))!==null){if(n===36196||n===37492)return a===`srgb`?i.COMPRESSED_SRGB8_ETC2:i.COMPRESSED_RGB8_ETC2;if(n===37496)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:i.COMPRESSED_RGBA8_ETC2_EAC;if(n===37488)return i.COMPRESSED_R11_EAC;if(n===37489)return i.COMPRESSED_SIGNED_R11_EAC;if(n===37490)return i.COMPRESSED_RG11_EAC;if(n===37491)return i.COMPRESSED_SIGNED_RG11_EAC}else return null}if(n===37808||n===37809||n===37810||n===37811||n===37812||n===37813||n===37814||n===37815||n===37816||n===37817||n===37818||n===37819||n===37820||n===37821){if((i=t.get(`WEBGL_compressed_texture_astc`))!==null){if(n===37808)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:i.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===37809)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:i.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===37810)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:i.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===37811)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:i.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===37812)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:i.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===37813)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:i.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===37814)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:i.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===37815)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:i.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===37816)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:i.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===37817)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:i.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===37818)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:i.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===37819)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:i.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===37820)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:i.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===37821)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:i.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null}if(n===36492||n===36494||n===36495){if((i=t.get(`EXT_texture_compression_bptc`))!==null){if(n===36492)return a===`srgb`?i.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:i.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===36494)return i.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===36495)return i.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null}if(n===36283||n===36284||n===36285||n===36286){if((i=t.get(`EXT_texture_compression_rgtc`))!==null){if(n===36283)return i.COMPRESSED_RED_RGTC1_EXT;if(n===36284)return i.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===36285)return i.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===36286)return i.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null}return n===1020?e.UNSIGNED_INT_24_8:e[n]===void 0?null:e[n]}}}var Ev=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,ey=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,ty=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new ed(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new yp({vertexShader:Ev,fragmentShader:ey,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new El(new cp(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},ny=class extends ui{constructor(e,t){super();let n=this,r=null,i=1,a=null,o=`local-floor`,s=1,c=null,l=null,u=null,d=null,f=null,p=null,m=typeof XRWebGLBinding<`u`,h=new ty,g={},_=t.getContextAttributes(),v=null,y=null,b=[],x=[],S=new V,C=null,w=null,T=new Cm;T.viewport=new la;let E=new Cm;E.viewport=new la;let D=[T,E],O=new nh,k=null,A=null;function j(e){let t=x.indexOf(e.inputSource);if(t===-1)return;let n=b[t];n!==void 0&&(n.update(e.inputSource,e.frame,c||a),n.dispatchEvent({type:e.type,data:e.inputSource}))}function ee(){r.removeEventListener(`select`,j),r.removeEventListener(`selectstart`,j),r.removeEventListener(`selectend`,j),r.removeEventListener(`squeeze`,j),r.removeEventListener(`squeezestart`,j),r.removeEventListener(`squeezeend`,j),r.removeEventListener(`end`,ee),r.removeEventListener(`inputsourceschange`,M);for(let e=0;e<b.length;e++){let t=x[e];t!==null&&(x[e]=null,b[e].disconnect(t))}k=null,A=null,h.reset();for(let e in g)delete g[e];if(e.setRenderTarget(v),f=null,d=null,u=null,r=null,y=null,N.stop(),n.isPresenting=!1,e.setPixelRatio(C),e.setSize(S.width,S.height,!1),w!==null){let e=w.camera;e.fov=w.fov,e.zoom=w.zoom,e.updateProjectionMatrix(),w=null}n.dispatchEvent({type:`sessionend`})}function M(e){for(let t=0;t<e.removed.length;t++){let n=e.removed[t],r=x.indexOf(n);r>=0&&(x[r]=null,b[r].disconnect(n))}for(let t=0;t<e.added.length;t++){let n=e.added[t],r=x.indexOf(n);if(r===-1){for(let e=0;e<b.length;e++)if(e>=x.length){x.push(n),r=e;break}else if(x[e]===null){x[e]=n,r=e;break}if(r===-1)break}let i=b[r];i&&i.connect(n)}}function te(e,t){t===null?e.matrixWorld.copy(e.matrix):e.matrixWorld.multiplyMatrices(t.matrixWorld,e.matrix),e.matrixWorldInverse.copy(e.matrixWorld).invert()}this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(e){let t=b[e];return t===void 0&&(t=new bo,b[e]=t),t.getTargetRaySpace()},this.getControllerGrip=function(e){let t=b[e];return t===void 0&&(t=new bo,b[e]=t),t.getGripSpace()},this.getHand=function(e){let t=b[e];return t===void 0&&(t=new bo,b[e]=t),t.getHandSpace()},this.setFramebufferScaleFactor=function(e){i=e,n.isPresenting===!0&&z(`WebXRManager: Cannot change framebuffer scale while presenting.`)},this.setReferenceSpaceType=function(e){o=e,n.isPresenting===!0&&z(`WebXRManager: Cannot change reference space type while presenting.`)},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(e){c=e},this.getBaseLayer=function(){return d===null?f:d},this.getBinding=function(){return u===null&&m&&(u=new XRWebGLBinding(r,t)),u},this.getFrame=function(){return p},this.getSession=function(){return r},this.setSession=async function(l){if((r=l)!==null){if(v=e.getRenderTarget(),r.addEventListener(`select`,j),r.addEventListener(`selectstart`,j),r.addEventListener(`selectend`,j),r.addEventListener(`squeeze`,j),r.addEventListener(`squeezestart`,j),r.addEventListener(`squeezeend`,j),r.addEventListener(`end`,ee),r.addEventListener(`inputsourceschange`,M),_.xrCompatible!==!0&&await t.makeXRCompatible(),C=e.getPixelRatio(),e.getSize(S),m&&`createProjectionLayer`in XRWebGLBinding.prototype){let n=null,a=null,o=null;_.depth&&(o=_.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,n=_.stencil?Et:Tt,a=_.stencil?yt:mt);let s={colorFormat:t.RGBA8,depthFormat:o,scaleFactor:i};u=this.getBinding(),d=u.createProjectionLayer(s),r.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),y=new da(d.textureWidth,d.textureHeight,{format:wt,type:lt,depthTexture:new Tu(d.textureWidth,d.textureHeight,a,void 0,void 0,void 0,void 0,void 0,void 0,n),stencilBuffer:_.stencil,colorSpace:e.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let n={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:i};f=new XRWebGLLayer(r,t,n),r.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),y=new da(f.framebufferWidth,f.framebufferHeight,{format:wt,type:lt,colorSpace:e.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(s),c=null,a=await r.requestReferenceSpace(o),N.setContext(r),N.start(),n.isPresenting=!0,n.dispatchEvent({type:`sessionstart`})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return h.getDepthTexture()},this.updateCamera=function(e){if(r===null)return;let t=e.near,n=e.far;h.texture!==null&&(h.depthNear>0&&(t=h.depthNear),h.depthFar>0&&(n=h.depthFar)),O.near=E.near=T.near=t,O.far=E.far=T.far=n,(k!==O.near||A!==O.far)&&(r.updateRenderState({depthNear:O.near,depthFar:O.far}),k=O.near,A=O.far),O.layers.mask=e.layers.mask|6,T.layers.mask=O.layers.mask&-5,E.layers.mask=O.layers.mask&-3;let i=e.parent,a=O.cameras;te(O,i);for(let e=0;e<a.length;e++)te(a[e],i);O.projectionMatrix.copy(T.projectionMatrix),O.projectionMatrixInverse.copy(T.projectionMatrixInverse),w===null&&e.isPerspectiveCamera&&(w={camera:e,fov:e.fov,zoom:e.zoom}),function(e,t,n){n===null?e.matrix.copy(t.matrixWorld):(e.matrix.copy(n.matrixWorld),e.matrix.invert(),e.matrix.multiply(t.matrixWorld)),e.matrix.decompose(e.position,e.quaternion,e.scale),e.updateMatrixWorld(!0),e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse),e.isPerspectiveCamera&&(e.fov=pi*2*Math.atan(1/e.projectionMatrix.elements[5]),e.zoom=1)}(e,O,i)},this.getCamera=function(){return O},this.getFoveation=function(){if(d!==null||f!==null)return s},this.setFoveation=function(e){s=e,d!==null&&(d.fixedFoveation=e),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=e)},this.hasDepthSensing=function(){return h.texture!==null},this.getDepthSensingMesh=function(){return h.getMesh(O)},this.getCameraTexture=function(e){return g[e]};let ne=null,N=new mh;N.setAnimationLoop(function(t,i){if(l=i.getViewerPose(c||a),p=i,l!==null){let t=l.views;f!==null&&(e.setRenderTargetFramebuffer(y,f.framebuffer),e.setRenderTarget(y));let i=!1;t.length!==O.cameras.length&&(O.cameras.length=0,i=!0);for(let n=0;n<t.length;n++){let r=t[n],a=null;if(f!==null)a=f.getViewport(r);else{let t=u.getViewSubImage(d,r);a=t.viewport,n===0&&(e.setRenderTargetTextures(y,t.colorTexture,t.depthStencilTexture),e.setRenderTarget(y))}let o=D[n];o===void 0&&(o=new Cm,o.layers.enable(n),o.viewport=new la,D[n]=o),o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.projectionMatrix.fromArray(r.projectionMatrix),o.projectionMatrixInverse.copy(o.projectionMatrix).invert(),o.viewport.set(a.x,a.y,a.width,a.height),n===0&&(O.matrix.copy(o.matrix),O.matrix.decompose(O.position,O.quaternion,O.scale)),i===!0&&O.cameras.push(o)}let a=r.enabledFeatures;if(a&&a.includes(`depth-sensing`)&&r.depthUsage==`gpu-optimized`&&m){u=n.getBinding();let e=u.getDepthInformation(t[0]);e&&e.isValid&&e.texture&&h.init(e,r.renderState)}if(a&&a.includes(`camera-access`)&&m){e.state.unbindTexture(),u=n.getBinding();for(let e=0;e<t.length;e++){let n=t[e].camera;if(n){let e=g[n];e||(e=new ed,g[n]=e);let t=u.getCameraImage(n);e.sourceTexture=t}}}}for(let e=0;e<b.length;e++){let t=x[e],n=b[e];t!==null&&n!==void 0&&n.update(t,i,c||a)}ne&&ne(t,i),i.detectedPlanes&&n.dispatchEvent({type:`planesdetected`,data:i}),p=null}),this.setAnimationLoop=function(e){ne=e},this.dispose=function(){}}},ry=new ma,iy=new U;iy.set(-1,0,0,0,1,0,0,0,1);function ay(e,t){function n(e,t){e.matrixAutoUpdate===!0&&e.updateMatrix(),t.value.copy(e.matrix)}function r(e,r){e.opacity.value=r.opacity,r.color&&e.diffuse.value.copy(r.color),r.emissive&&e.emissive.value.copy(r.emissive).multiplyScalar(r.emissiveIntensity),r.map&&(e.map.value=r.map,n(r.map,e.mapTransform)),r.alphaMap&&(e.alphaMap.value=r.alphaMap,n(r.alphaMap,e.alphaMapTransform)),r.bumpMap&&(e.bumpMap.value=r.bumpMap,n(r.bumpMap,e.bumpMapTransform),e.bumpScale.value=r.bumpScale,r.side===1&&(e.bumpScale.value*=-1)),r.normalMap&&(e.normalMap.value=r.normalMap,n(r.normalMap,e.normalMapTransform),e.normalScale.value.copy(r.normalScale),r.side===1&&e.normalScale.value.negate()),r.displacementMap&&(e.displacementMap.value=r.displacementMap,n(r.displacementMap,e.displacementMapTransform),e.displacementScale.value=r.displacementScale,e.displacementBias.value=r.displacementBias),r.emissiveMap&&(e.emissiveMap.value=r.emissiveMap,n(r.emissiveMap,e.emissiveMapTransform)),r.specularMap&&(e.specularMap.value=r.specularMap,n(r.specularMap,e.specularMapTransform)),r.alphaTest>0&&(e.alphaTest.value=r.alphaTest);let i=t.get(r),a=i.envMap,o=i.envMapRotation;a&&(e.envMap.value=a,e.envMapRotation.value.setFromMatrix4(ry.makeRotationFromEuler(o)).transpose(),a.isCubeTexture&&a.isRenderTargetTexture===!1&&e.envMapRotation.value.premultiply(iy),e.reflectivity.value=r.reflectivity,e.ior.value=r.ior,e.refractionRatio.value=r.refractionRatio),r.lightMap&&(e.lightMap.value=r.lightMap,e.lightMapIntensity.value=r.lightMapIntensity,n(r.lightMap,e.lightMapTransform)),r.aoMap&&(e.aoMap.value=r.aoMap,e.aoMapIntensity.value=r.aoMapIntensity,n(r.aoMap,e.aoMapTransform))}return{refreshFogUniforms:function(t,n){n.color.getRGB(t.fogColor.value,hp(e)),n.isFog?(t.fogNear.value=n.near,t.fogFar.value=n.far):n.isFogExp2&&(t.fogDensity.value=n.density)},refreshMaterialUniforms:function(e,i,a,o,s){i.isNodeMaterial?i.uniformsNeedUpdate=!1:i.isMeshBasicMaterial?r(e,i):i.isMeshLambertMaterial?(r(e,i),i.envMap&&(e.envMapIntensity.value=i.envMapIntensity)):i.isMeshToonMaterial?(r(e,i),function(e,t){t.gradientMap&&(e.gradientMap.value=t.gradientMap)}(e,i)):i.isMeshPhongMaterial?(r(e,i),function(e,t){e.specular.value.copy(t.specular),e.shininess.value=Math.max(t.shininess,1e-4)}(e,i),i.envMap&&(e.envMapIntensity.value=i.envMapIntensity)):i.isMeshStandardMaterial?(r(e,i),function(e,t){e.metalness.value=t.metalness,t.metalnessMap&&(e.metalnessMap.value=t.metalnessMap,n(t.metalnessMap,e.metalnessMapTransform)),e.roughness.value=t.roughness,t.roughnessMap&&(e.roughnessMap.value=t.roughnessMap,n(t.roughnessMap,e.roughnessMapTransform)),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)}(e,i),i.isMeshPhysicalMaterial&&function(e,t,r){e.ior.value=t.ior,t.diffuseRoughness>0&&(e.diffuseRoughness.value=t.diffuseRoughness,t.diffuseRoughnessMap&&(e.diffuseRoughnessMap.value=t.diffuseRoughnessMap,n(t.diffuseRoughnessMap,e.diffuseRoughnessMapTransform))),t.sheen>0&&(e.sheenColor.value.copy(t.sheenColor).multiplyScalar(t.sheen),e.sheenRoughness.value=t.sheenRoughness,t.sheenColorMap&&(e.sheenColorMap.value=t.sheenColorMap,n(t.sheenColorMap,e.sheenColorMapTransform)),t.sheenRoughnessMap&&(e.sheenRoughnessMap.value=t.sheenRoughnessMap,n(t.sheenRoughnessMap,e.sheenRoughnessMapTransform))),t.clearcoat>0&&(e.clearcoat.value=t.clearcoat,e.clearcoatRoughness.value=t.clearcoatRoughness,t.clearcoatMap&&(e.clearcoatMap.value=t.clearcoatMap,n(t.clearcoatMap,e.clearcoatMapTransform)),t.clearcoatRoughnessMap&&(e.clearcoatRoughnessMap.value=t.clearcoatRoughnessMap,n(t.clearcoatRoughnessMap,e.clearcoatRoughnessMapTransform)),t.clearcoatNormalMap&&(e.clearcoatNormalMap.value=t.clearcoatNormalMap,n(t.clearcoatNormalMap,e.clearcoatNormalMapTransform),e.clearcoatNormalScale.value.copy(t.clearcoatNormalScale),t.side===1&&e.clearcoatNormalScale.value.negate())),t.dispersion>0&&(e.dispersion.value=t.dispersion),t.retroreflectivity>0&&(e.retroreflectivity.value=t.retroreflectivity),t.iridescence>0&&(e.iridescence.value=t.iridescence,e.iridescenceIOR.value=t.iridescenceIOR,e.iridescenceThicknessMinimum.value=t.iridescenceThicknessMinimum,e.iridescenceThicknessMaximum.value=t.iridescenceThicknessMaximum,t.iridescenceMap&&(e.iridescenceMap.value=t.iridescenceMap,n(t.iridescenceMap,e.iridescenceMapTransform)),t.iridescenceThicknessMap&&(e.iridescenceThicknessMap.value=t.iridescenceThicknessMap,n(t.iridescenceThicknessMap,e.iridescenceThicknessMapTransform))),t.transmission>0&&(e.transmission.value=t.transmission,e.transmissionSamplerMap.value=r.texture,e.transmissionSamplerSize.value.set(r.width,r.height),t.transmissionMap&&(e.transmissionMap.value=t.transmissionMap,n(t.transmissionMap,e.transmissionMapTransform)),e.thickness.value=t.thickness,t.thicknessMap&&(e.thicknessMap.value=t.thicknessMap,n(t.thicknessMap,e.thicknessMapTransform)),e.attenuationDistance.value=t.attenuationDistance,e.attenuationColor.value.copy(t.attenuationColor)),t.anisotropy>0&&(e.anisotropyVector.value.set(t.anisotropy*Math.cos(t.anisotropyRotation),t.anisotropy*Math.sin(t.anisotropyRotation)),t.anisotropyMap&&(e.anisotropyMap.value=t.anisotropyMap,n(t.anisotropyMap,e.anisotropyMapTransform))),e.specularIntensity.value=t.specularIntensity,e.specularColor.value.copy(t.specularColor),t.specularColorMap&&(e.specularColorMap.value=t.specularColorMap,n(t.specularColorMap,e.specularColorMapTransform)),t.specularIntensityMap&&(e.specularIntensityMap.value=t.specularIntensityMap,n(t.specularIntensityMap,e.specularIntensityMapTransform))}(e,i,s)):i.isMeshMatcapMaterial?(r(e,i),function(e,t){t.matcap&&(e.matcap.value=t.matcap)}(e,i)):i.isMeshDepthMaterial?r(e,i):i.isMeshDistanceMaterial?(r(e,i),function(e,n){let r=t.get(n).light;e.referencePosition.value.setFromMatrixPosition(r.matrixWorld),e.nearDistance.value=r.shadow.camera.near,e.farDistance.value=r.shadow.camera.far}(e,i)):i.isMeshNormalMaterial?r(e,i):i.isLineBasicMaterial?(function(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform))}(e,i),i.isLineDashedMaterial&&function(e,t){e.dashSize.value=t.dashSize,e.totalSize.value=t.dashSize+t.gapSize,e.scale.value=t.scale}(e,i)):i.isPointsMaterial?function(e,t,r,i){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.size.value=t.size*r,e.scale.value=i*.5,t.map&&(e.map.value=t.map,n(t.map,e.uvTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}(e,i,a,o):i.isSpriteMaterial?function(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.rotation.value=t.rotation,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}(e,i):i.isShadowMaterial?(e.color.value.copy(i.color),e.opacity.value=i.opacity):i.isShaderMaterial&&(i.uniformsNeedUpdate=!1)}}}function oy(e,t,n,r){let i={},a={};function o(t,n,r,i){if(function(e,t,n,r){let i=e.value,a=t+`_`+n;if(Array.isArray(i)){r[a]===void 0&&(r[a]=[]);let e=r[a],t=!1;for(let n=0;n<i.length;n++)c(i[n],e,n)===!0&&(t=!0);return t}return c(i,r,a)}(t,n,r,i)===!0){let n=t.__offset,r=t.value;if(Array.isArray(r)){let e=0;for(let n=0;n<r.length;n++){let i=r[n],a=l(i,!0);s(i,t.__data,e),e+=a.storage/Float32Array.BYTES_PER_ELEMENT}}else s(r,t.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,n,t.__data)}}function s(e,t,n){typeof e==`number`||typeof e==`boolean`?t[n]=e:e.isMatrix3?(t[n]=e.elements[0],t[n+1]=e.elements[1],t[n+2]=e.elements[2],t[n+3]=0,t[n+4]=e.elements[3],t[n+5]=e.elements[4],t[n+6]=e.elements[5],t[n+7]=0,t[n+8]=e.elements[6],t[n+9]=e.elements[7],t[n+10]=e.elements[8],t[n+11]=0):ArrayBuffer.isView(e)?t.set(e.subarray(0,t.length-n),n):e.toArray(t,n)}function c(e,t,n){if(t[n]===void 0)return t[n]=typeof e==`number`||typeof e==`boolean`?e:ArrayBuffer.isView(e)?e.slice():e.clone(),!0;{let r=t[n];if(typeof e==`number`||typeof e==`boolean`){if(r!==e)return t[n]=e,!0}else if(ArrayBuffer.isView(e))return!0;else if(r.equals(e)===!1)return r.copy(e),!0}return!1}function l(e,t){let n={boundary:0,storage:0};return typeof e==`number`||typeof e==`boolean`?(n.boundary=4,n.storage=4):e.isVector2?(n.boundary=8,n.storage=8):e.isVector3||e.isColor?(n.boundary=16,n.storage=12):e.isVector4?(n.boundary=16,n.storage=16):e.isMatrix3?(n.boundary=16,n.storage=48):e.isMatrix4?(n.boundary=16,n.storage=64):e.isTexture?z(`WebGLRenderer: Texture samplers can not be part of an uniforms group.`):ArrayBuffer.isView(e)?(n.boundary=16,n.storage=e.byteLength):z(`WebGLRenderer: Unsupported uniform value type.`,e),t===!0&&(n.boundary=16,n.storage=Math.ceil(n.storage/16)*16),n}function u(t){let n=t.target;n.removeEventListener(`dispose`,u),e.deleteBuffer(i[n.id]),delete i[n.id],delete a[n.id]}return{bind:function(e,t){let n=t.program;r.uniformBlockBinding(e,n,i[e.id])},update:function(n,s){let c=i[n.id];c===void 0&&(function(e){let t=e.uniforms,n=0;for(let e=0,r=t.length;e<r;e++){let r=Array.isArray(t[e])?t[e]:[t[e]];for(let i=0,a=r.length;i<a;i++){let a=r[i],o=Array.isArray(a.value)?a.value:[a.value],s=Array.isArray(t[e])||Array.isArray(a.value),c=n;for(let e=0,t=o.length;e<t;e++){let t=l(o[e],s),r=n%16,i=r%t.boundary,a=r+i;n+=i,a!==0&&16-a<t.storage&&(n+=16-a),e===0&&(c=n),n+=t.storage}a.__data=new(a.type===`int`?Int32Array:a.type===`uint`?Uint32Array:Float32Array)((n-c)/Float32Array.BYTES_PER_ELEMENT),a.__offset=c}}let r=n%16;return r>0&&(n+=16-r),e.__size=n,e.__cache={},this}(n),c=function(t){let n=e.createBuffer(),r=t.__size,i=t.usage;return e.bindBuffer(e.UNIFORM_BUFFER,n),e.bufferData(e.UNIFORM_BUFFER,r,i),e.bindBuffer(e.UNIFORM_BUFFER,null),n}(n),i[n.id]=c,n.addEventListener(`dispose`,u));let d=s.program;r.updateUBOMapping(n,d);let f=t.render.frame;a[n.id]!==f&&(function(t){let n=i[t.id],r=t.uniforms,a=t.__cache;e.bindBuffer(e.UNIFORM_BUFFER,n);for(let e=0,t=r.length;e<t;e++){let t=r[e];if(Array.isArray(t))for(let n=0,r=t.length;n<r;n++)o(t[n],e,n,a);else o(t,e,0,a)}e.bindBuffer(e.UNIFORM_BUFFER,null)}(n),a[n.id]=f)},dispose:function(){for(let t in i)e.deleteBuffer(i[t]);i={},a={}}}}var sy=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),cy=null,ly=class{constructor(e={}){let{canvas:t=function(){let e=ii(`canvas`);return e.style.display=`block`,e}(),context:n=null,depth:r=!0,stencil:i=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:s=!0,preserveDrawingBuffer:c=!1,powerPreference:l=`default`,failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1,outputBufferType:f=lt}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<`u`&&n instanceof WebGLRenderingContext)throw Error(`THREE.WebGLRenderer: WebGL 1 is not supported since r163.`);p=n.getContextAttributes().alpha}else p=a;let m=f,h=new Set([an,rn,tn]),g=new Set([lt,mt,ft,yt,_t,vt]),_=new Uint32Array(4),v=new Int32Array(4),y={textures:[],min:[],max:[],resolution:[],intensity:[]},b=null,x=null,S=[],C=[],w=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=0,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let T=this,E=!1,D=null,O=null,k=null,A=null;this._outputColorSpace=Cr;let j=0,ee=0,M=null,te=-1,ne=null,N=new la,re=new la,ie=null,ae=new W(0),oe=0,se=t.width,P=t.height,ce=1,le=null,ue=null,de=new la(0,0,se,P),fe=new la(0,0,se,P),pe=!1,me=new mu,he=new gu,ge=!1,_e=!1,ve=new ma,ye=new H,be=new la,xe={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Se=!1;function Ce(){return M===null?ce:1}let F=n;function we(e,n){return t.getContext(e,n)}let Te,Ee,I,et,L,R,nt,rt,it,at,st,ut,dt,pt,ht,bt,xt,St,Ct,wt,Tt,Et,en;try{let e={alpha:!0,depth:r,stencil:i,antialias:o,premultipliedAlpha:s,preserveDrawingBuffer:c,powerPreference:l,failIfMajorPerformanceCaveat:u};if(`setAttribute`in t&&t.setAttribute(`data-engine`,`three.js r188`),t.addEventListener(`webglcontextlost`,cn,!1),t.addEventListener(`webglcontextrestored`,ln,!1),t.addEventListener(`webglcontextcreationerror`,un,!1),F===null){let t=`webgl2`;if((F=we(t,e))===null)throw we(t)?Error(`THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.`):Error(`THREE.WebGLRenderer: Error creating WebGL context.`)}on()}catch(e){throw t.removeEventListener(`webglcontextlost`,cn,!1),t.removeEventListener(`webglcontextrestored`,ln,!1),t.removeEventListener(`webglcontextcreationerror`,un,!1),B(`WebGLRenderer: `+e.message),e}function on(){Te=new vg(F),Te.init(),Tt=new Tv(F,Te),Ee=new og(F,Te,e,Tt),I=new Cv(F,Te),Ee.reversedDepthBuffer&&d&&I.buffers.depth.setReversed(!0),O=F.createFramebuffer(),k=F.createFramebuffer(),A=F.createFramebuffer(),et=new xg(F),L=new iv,R=new wv(F,Te,I,L,Ee,Tt,et),nt=new _g(T),rt=new hh(F),Et=new ig(F,rt),it=new yg(F,rt,et,Et),at=new Cg(F,it,rt,Et,et),St=new Sg(F,Ee,R),ht=new sg(L),st=new rv(T,nt,Te,Ee,Et,ht),ut=new ay(T,L),dt=new cv,pt=new mv(Te),xt=new rg(T,nt,I,at,p,s),bt=new Sv(T,at,Ee),en=new oy(F,et,Ee,I),Ct=new ag(F,Te,et),wt=new bg(F,Te,et),et.programs=st.programs,T.capabilities=Ee,T.extensions=Te,T.properties=L,T.renderLists=dt,T.shadowMap=bt,T.state=I,T.info=et}m!==1009&&(w=new Tg(m,t.width,t.height,o,r,i));let sn=new ny(T,F);function cn(e){e.preventDefault(),oi(`WebGLRenderer: Context Lost.`),E=!0}function ln(){oi(`WebGLRenderer: Context Restored.`),E=!1;let e=et.autoReset,t=bt.enabled,n=bt.autoUpdate,r=bt.needsUpdate,i=bt.type;on(),et.autoReset=e,bt.enabled=t,bt.autoUpdate=n,bt.needsUpdate=r,bt.type=i}function un(e){B(`WebGLRenderer: A WebGL context could not be created. Reason: `,e.statusMessage)}function dn(e){let t=e.target;t.removeEventListener(`dispose`,dn),function(e){(function(e){let t=L.get(e).programs;t!==void 0&&(t.forEach(function(e){st.releaseProgram(e)}),e.isShaderMaterial||e.isNodeMaterial)&&st.releaseShaderCache(e)})(e),L.remove(e)}(t)}function fn(e,t,n,r){D!==null&&e.isNodeMaterial&&D.setObject(r,e),ge===!0&&ht.setState(e,n,!1),e.transparent===!0&&e.side===2&&e.forceSinglePass===!1?(e.side=1,e.needsUpdate=!0,Cn(e,t,r),e.side=0,e.needsUpdate=!0,Cn(e,t,r),e.side=2):Cn(e,t,r)}this.xr=sn,this.getContext=function(){return F},this.getContextAttributes=function(){return F.getContextAttributes()},this.forceContextLoss=function(){let e=Te.get(`WEBGL_lose_context`);e&&e.loseContext()},this.forceContextRestore=function(){let e=Te.get(`WEBGL_lose_context`);e&&e.restoreContext()},this.getPixelRatio=function(){return ce},this.setPixelRatio=function(e){e!==void 0&&e!==ce&&(ce=e,this.setSize(se,P,!1))},this.getSize=function(e){return e.set(se,P)},this.setSize=function(e,n,r=!0){sn.isPresenting?z(`WebGLRenderer: Can't change size while VR device is presenting.`):(se=e,P=n,t.width=Math.floor(e*ce),t.height=Math.floor(n*ce),r===!0&&(t.style.width=e+`px`,t.style.height=n+`px`),w!==null&&w.setSize(t.width,t.height),this.setViewport(0,0,e,n))},this.getDrawingBufferSize=function(e){return e.set(se*ce,P*ce).floor()},this.setDrawingBufferSize=function(e,n,r){se=e,P=n,ce=r,t.width=Math.floor(e*r),t.height=Math.floor(n*r),w!==null&&w.setSize(t.width,t.height),this.setViewport(0,0,e,n)},this.setEffects=function(e){if(m===1009)B(`WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.`);else{if(e){for(let t=0;t<e.length;t++)if(e[t].isOutputPass===!0){z(`WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.`);break}}w.setEffects(e||[])}},this.getCurrentViewport=function(e){return e.copy(N)},this.getViewport=function(e){return e.copy(de)},this.setViewport=function(e,t,n,r){e.isVector4?de.set(e.x,e.y,e.z,e.w):de.set(e,t,n,r),I.viewport(N.copy(de).multiplyScalar(Ce()).round())},this.getScissor=function(e){return e.copy(fe)},this.setScissor=function(e,t,n,r){e.isVector4?fe.set(e.x,e.y,e.z,e.w):fe.set(e,t,n,r),I.scissor(re.copy(fe).multiplyScalar(Ce()).round())},this.getScissorTest=function(){return pe},this.setScissorTest=function(e){I.setScissorTest(pe=e)},this.setOpaqueSort=function(e){le=e},this.setTransparentSort=function(e){ue=e},this.getClearColor=function(e){return e.copy(xt.getClearColor())},this.setClearColor=function(){xt.setClearColor(...arguments)},this.getClearAlpha=function(){return xt.getClearAlpha()},this.setClearAlpha=function(){xt.setClearAlpha(...arguments)},this.clear=function(e=!0,t=!0,n=!0){let r=0;if(e){let e=!1;if(M!==null){let t=M.texture.format;e=h.has(t)}if(e){let e=M.texture.type,t=g.has(e),n=xt.getClearColor(),r=xt.getClearAlpha(),i=n.r,a=n.g,o=n.b;t?(_[0]=i,_[1]=a,_[2]=o,_[3]=r,F.clearBufferuiv(F.COLOR,0,_)):(v[0]=i,v[1]=a,v[2]=o,v[3]=r,F.clearBufferiv(F.COLOR,0,v))}else r|=F.COLOR_BUFFER_BIT}t&&(r|=F.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),n&&(r|=F.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(0xffffffff)),r!==0&&F.clear(r)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(e){e.setRenderer(this),D=e},this.dispose=function(){t.removeEventListener(`webglcontextlost`,cn,!1),t.removeEventListener(`webglcontextrestored`,ln,!1),t.removeEventListener(`webglcontextcreationerror`,un,!1),w!==null&&w.dispose(),xt.dispose(),dt.dispose(),pt.dispose(),R.dispose(),L.dispose(),nt.dispose(),at.dispose(),it.dispose(),Et.dispose(),en.dispose(),st.dispose(),sn.dispose(),sn.removeEventListener(`sessionstart`,mn),sn.removeEventListener(`sessionend`,hn),gn.stop()},this.renderBufferDirect=function(e,t,n,r,i,a){t===null&&(t=xe);let o=i.isMesh&&i.matrixWorld.determinantAffine()<0,s=function(e,t,n,r,i){t.isScene!==!0&&(t=xe),R.resetTextureUnits();let a=t.fog,o=r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial?t.environment:null,s=M===null?T.outputColorSpace:M.isXRRenderTarget===!0?M.texture.colorSpace:Ti.workingColorSpace,c=r.isMeshStandardMaterial||r.isMeshLambertMaterial&&!r.envMap||r.isMeshPhongMaterial&&!r.envMap,l=nt.get(r.envMap||o,c),u=r.vertexColors===!0&&!!n.attributes.color&&n.attributes.color.itemSize===4,d=!!n.attributes.tangent&&(!!r.normalMap||r.anisotropy>0),f=!!n.morphAttributes.position,p=!!n.morphAttributes.normal,m=!!n.morphAttributes.color,h=0;r.toneMapped&&(M===null||M.isXRRenderTarget===!0)&&(h=T.toneMapping);let g=n.morphAttributes.position||n.morphAttributes.normal||n.morphAttributes.color,_=g===void 0?0:g.length,v=L.get(r),b=x.state.lights;if(ge===!0&&(_e===!0||e!==ne)){let t=e===ne&&r.id===te;ht.setState(r,e,t)}let S=!1,C=!1;r.version===v.__version?v.needsLights&&v.lightsStateVersion!==b.state.version||i.isBatchedMesh&&v.batching===!1||!i.isBatchedMesh&&v.batching===!0||i.isBatchedMesh&&v.batchingColor===!0&&i._colorsTexture===null||i.isBatchedMesh&&v.batchingColor===!1&&i._colorsTexture!==null||i.isInstancedMesh&&v.instancing===!1||!i.isInstancedMesh&&v.instancing===!0||i.isSkinnedMesh&&v.skinning===!1||!i.isSkinnedMesh&&v.skinning===!0||i.isInstancedMesh&&v.instancingColor===!0&&i.instanceColor===null||i.isInstancedMesh&&v.instancingColor===!1&&i.instanceColor!==null||i.isInstancedMesh&&v.instancingMorph===!0&&i.morphTexture===null||i.isInstancedMesh&&v.instancingMorph===!1&&i.morphTexture!==null?S=!0:v.envMap===l?r.fog===!0&&v.fog!==a||v.numClippingPlanes!==void 0&&(v.numClippingPlanes!==ht.numPlanes||v.numIntersection!==ht.numIntersection)?S=!0:v.vertexAlphas===u&&v.vertexTangents===d&&v.morphTargets===f&&v.morphNormals===p&&v.morphColors===m&&v.morphTargetsCount===_&&v.numLightProbeGrids===Sn(x.state.lightProbeGridArray)?(v.outputColorSpace!==s||v.toneMapping!==h)&&(C=!0):S=!0:S=!0:(S=!0,v.__version=r.version);let w=v.currentProgram;(S===!0||C===!0)&&(w=C===!0?function(e,t,n,r,i){let a=L.get(e),o=a.currentProgram.id+`,`+r+`,`+i,s=a.programVariants.get(o);return s===void 0?(s=Cn(e,t,n),a.programVariants.set(o,s)):(a.currentProgram=s,a.uniformsList=null,a.outputColorSpace=r,a.toneMapping=i),s}(r,t,i,s,h):Cn(r,t,i),D&&r.isNodeMaterial&&D.onUpdateProgram(r,w,v));let E=!1,O=!1,k=!1,A=w.getUniforms(),j=v.uniforms;if(I.useProgram(w.program)&&(k=O=E=!0),r.id!==te&&(te=r.id,O=!0),E||ne!==e){I.buffers.depth.getReversed()&&e.reversedDepth!==!0&&(e._reversedDepth=!0,e.updateProjectionMatrix()),A.setValue(F,`projectionMatrix`,e.projectionMatrix),A.setValue(F,`viewMatrix`,e.matrixWorldInverse);let t=A.map.cameraPosition;t!==void 0&&t.setValue(F,ye.setFromMatrixPosition(e.matrixWorld)),Ee.logarithmicDepthBuffer&&A.setValue(F,`logDepthBufFC`,2/(Math.log(e.far+1)/Math.LN2)),(r.isMeshPhongMaterial||r.isMeshToonMaterial||r.isMeshLambertMaterial||r.isMeshBasicMaterial||r.isMeshStandardMaterial||r.isShaderMaterial)&&A.setValue(F,`isOrthographic`,e.isOrthographicCamera===!0),ne!==e&&(ne=e,k=O=!0)}if(v.needsLights&&(b.state.sunShadowMap.length>0&&A.setValue(F,`sunShadowMap`,b.state.sunShadowMap,R),b.state.directionalShadowMap.length>0&&A.setValue(F,`directionalShadowMap`,b.state.directionalShadowMap,R),b.state.spotShadowMap.length>0&&A.setValue(F,`spotShadowMap`,b.state.spotShadowMap,R),b.state.pointShadowMap.length>0&&A.setValue(F,`pointShadowMap`,b.state.pointShadowMap,R)),i.isSkinnedMesh){A.setOptional(F,i,`bindMatrix`),A.setOptional(F,i,`bindMatrixInverse`);let e=i.skeleton;e&&(e.boneTexture===null&&e.computeBoneTexture(),A.setValue(F,`boneTexture`,e.boneTexture,R))}i.isBatchedMesh&&(A.setOptional(F,i,`batchingTexture`),A.setValue(F,`batchingTexture`,i._matricesTexture,R),A.setOptional(F,i,`batchingIdTexture`),A.setValue(F,`batchingIdTexture`,i._indirectTexture,R),A.setOptional(F,i,`batchingColorTexture`),i._colorsTexture!==null&&A.setValue(F,`batchingColorTexture`,i._colorsTexture,R));let ee=n.morphAttributes;if((ee.position!==void 0||ee.normal!==void 0||ee.color!==void 0)&&St.update(i,n,w),(O||v.receiveShadow!==i.receiveShadow)&&(v.receiveShadow=i.receiveShadow,A.setValue(F,`receiveShadow`,i.receiveShadow)),(r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial)&&r.envMap===null&&t.environment!==null&&(j.envMapIntensity.value=t.environmentIntensity),j.dfgLUT!==void 0&&(j.dfgLUT.value=(cy===null&&(cy=new tu(sy,16,16,nn,gt),cy.name=`DFG_LUT`,cy.minFilter=ot,cy.magFilter=ot,cy.wrapS=tt,cy.wrapT=tt,cy.generateMipmaps=!1,cy.needsUpdate=!0),cy)),O){if(A.setValue(F,`toneMappingExposure`,T.toneMappingExposure),v.needsLights&&function(e,t){e.ambientLightColor.needsUpdate=t,e.sunLights.needsUpdate=t,e.sunLightShadows.needsUpdate=t,e.directionalLights.needsUpdate=t,e.directionalLightShadows.needsUpdate=t,e.pointLights.needsUpdate=t,e.pointLightShadows.needsUpdate=t,e.spotLights.needsUpdate=t,e.spotLightShadows.needsUpdate=t,e.rectAreaLights.needsUpdate=t,e.hemisphereLights.needsUpdate=t}(j,k),a&&r.fog===!0&&ut.refreshFogUniforms(j,a),ut.refreshMaterialUniforms(j,r,ce,P,x.state.transmissionRenderTarget[e.id]),v.needsLights&&v.numLightProbeGrids>0){let e=y,t=0;for(let n of x.state.lightProbeGridArray)n.texture!==null&&(e.textures[t]=n.texture,e.min[t]=n.boundingBox.min,e.max[t]=n.boundingBox.max,e.resolution[t]=n.resolution,e.intensity[t]=n.intensity,t++);for(let n in e)e[n].length=t;j.probesSH.value=e.textures,j.probesMin.value=e.min,j.probesMax.value=e.max,j.probesResolution.value=e.resolution,j.probesIntensity.value=e.intensity}a0.upload(F,wn(v),j,R)}if(r.isShaderMaterial&&r.uniformsNeedUpdate===!0&&(a0.upload(F,wn(v),j,R),r.uniformsNeedUpdate=!1),r.isSpriteMaterial&&A.setValue(F,`center`,i.center),A.setValue(F,`modelViewMatrix`,i.modelViewMatrix),A.setValue(F,`normalMatrix`,i.normalMatrix),A.setValue(F,`modelMatrix`,i.matrixWorld),r.uniformsGroups!==void 0){let e=r.uniformsGroups;for(let t=0,n=e.length;t<n;t++){let n=e[t];en.update(n,w),en.bind(n,w)}}return w}(e,t,n,r,i);I.setMaterial(r,o);let c=n.index,l=1;if(r.wireframe===!0){if((c=it.getWireframeAttribute(n))===void 0)return;l=2}let u=n.drawRange,d=n.attributes.position,f=u.start*l,p=(u.start+u.count)*l;a!==null&&(f=Math.max(f,a.start*l),p=Math.min(p,(a.start+a.count)*l)),c===null?d!=null&&(f=Math.max(f,0),p=Math.min(p,d.count)):(f=Math.max(f,0),p=Math.min(p,c.count));let m=p-f;if(m<0||m===1/0)return;Et.setup(i,r,s,n,c);let h,g=Ct;if(c!==null&&(h=rt.get(c),(g=wt).setIndex(h)),i.isMesh)r.wireframe===!0?(I.setLineWidth(r.wireframeLinewidth*Ce()),g.setMode(F.LINES)):g.setMode(F.TRIANGLES);else if(i.isLine){let e=r.linewidth;e===void 0&&(e=1),I.setLineWidth(e*Ce()),i.isLineSegments?g.setMode(F.LINES):i.isLineLoop?g.setMode(F.LINE_LOOP):g.setMode(F.LINE_STRIP)}else i.isPoints?g.setMode(F.POINTS):i.isSprite&&g.setMode(F.TRIANGLES);if(i.isBatchedMesh){if(Te.get(`WEBGL_multi_draw`))g.renderMultiDraw(i._multiDrawStarts,i._multiDrawCounts,i._multiDrawCount);else{let e=i._multiDrawStarts,t=i._multiDrawCounts,n=i._multiDrawCount,a=c?rt.get(c).bytesPerElement:1,o=L.get(r).currentProgram.getUniforms();for(let r=0;r<n;r++)o.setValue(F,`_gl_DrawID`,r),g.render(e[r]/a,t[r])}}else if(i.isInstancedMesh)g.renderInstances(f,m,i.count);else if(n.isInstancedBufferGeometry){let e=n._maxInstanceCount===void 0?1/0:n._maxInstanceCount,t=Math.min(n.instanceCount,e);g.renderInstances(f,m,t)}else g.render(f,m)},this.compile=function(e,t,n=null){n===null&&(n=e),D!==null&&D.renderStart(e,t,n),x=pt.get(n),x.init(t),C.push(x),n.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(x.pushLight(e),e.castShadow&&x.pushShadow(e))}),e!==n&&e.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(x.pushLight(e),e.castShadow&&x.pushShadow(e))}),x.setupLights(),D!==null&&D.updateLights(x.state.lightsArray),_e=this.localClippingEnabled,(ge=ht.init(this.clippingPlanes,_e))===!0&&ht.setGlobalState(this.clippingPlanes,t),D!==null&&bt.render(x.state.shadowsArray,n,t);let r=new Set;return e.traverse(function(e){if(!(e.isMesh||e.isPoints||e.isLine||e.isSprite))return;let i=e.material;if(i){if(Array.isArray(i))for(let a=0;a<i.length;a++){let o=i[a];fn(o,n,t,e),r.add(o)}else fn(i,n,t,e),r.add(i)}}),x=C.pop(),D!==null&&D.renderEnd(),r},this.compileAsync=function(e,t,n=null){let r=this.compile(e,t,n);return new Promise(t=>{function n(){r.forEach(function(e){let t=L.get(e).currentProgram;(t===void 0||t.isReady())&&r.delete(e)}),r.size===0?t(e):setTimeout(n,10)}Te.get(`KHR_parallel_shader_compile`)===null?setTimeout(n,10):n()})};let pn=null;function mn(){gn.stop()}function hn(){gn.start()}let gn=new mh;function _n(e,t,n,r){if(e.visible===!1)return;if(e.layers.test(t.layers)){if(e.isGroup)n=e.renderOrder;else if(e.isLOD)e.autoUpdate===!0&&e.update(t);else if(e.isLight)x.pushLight(e),e.castShadow&&x.pushShadow(e);else if(e.isSprite){let i=t.isArrayCamera?he:me;if(!e.frustumCulled||e.intersectsFrustum(i)){r&&be.setFromMatrixPosition(e.matrixWorld).applyMatrix4(ve);let i=at.update(e),a=e.material;a.visible&&b.push(e,i,a,n,be.z,null,t)}}else if(e.isMesh||e.isLine||e.isPoints){let i=t.isArrayCamera?he:me;if(!e.frustumCulled||e.intersectsFrustum(i)){let i=at.update(e),a=e.material;if(r&&(e.boundingSphere===void 0?(i.boundingSphere===null&&i.computeBoundingSphere(),be.copy(i.boundingSphere.center)):(e.boundingSphere===null&&e.computeBoundingSphere(),be.copy(e.boundingSphere.center)),be.applyMatrix4(e.matrixWorld).applyMatrix4(ve)),Array.isArray(a)){let r=i.groups;for(let o=0,s=r.length;o<s;o++){let s=r[o],c=a[s.materialIndex];c&&c.visible&&b.push(e,i,c,n,be.z,s,t)}}else a.visible&&b.push(e,i,a,n,be.z,null,t)}}}let i=e.children;for(let e=0,a=i.length;e<a;e++)_n(i[e],t,n,r)}function vn(e,t,n,r){let{opaque:i,transmissive:a,transparent:o}=e;x.setupLightsView(n),ge===!0&&ht.setGlobalState(T.clippingPlanes,n),r&&I.viewport(N.copy(r)),i.length>0&&bn(i,t,n),a.length>0&&bn(a,t,n),o.length>0&&bn(o,t,n),I.buffers.depth.setTest(!0),I.buffers.depth.setMask(!0),I.buffers.color.setMask(!0),I.setPolygonOffset(!1)}function yn(e,t,n,r){if((n.isScene===!0?n.overrideMaterial:null)!==null)return;if(x.state.transmissionRenderTarget[r.id]===void 0){let e=Te.has(`EXT_color_buffer_half_float`)||Te.has(`EXT_color_buffer_float`);x.state.transmissionRenderTarget[r.id]=new da(1,1,{generateMipmaps:!0,type:e?gt:lt,minFilter:ct,samples:Math.max(4,Ee.samples),stencilBuffer:i,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Ti.workingColorSpace})}let a=x.state.transmissionRenderTarget[r.id],o=r.viewport||N;a.setSize(o.z*T.transmissionResolutionScale,o.w*T.transmissionResolutionScale);let s=T.getRenderTarget(),c=T.getActiveCubeFace(),l=T.getActiveMipmapLevel();T.setRenderTarget(a),T.getClearColor(ae),(oe=T.getClearAlpha())<1&&T.setClearColor(0xffffff,.5),T.clear(),Se&&xt.render(n);let u=T.toneMapping;T.toneMapping=0;let d=r.viewport;if(r.viewport!==void 0&&(r.viewport=void 0),x.setupLightsView(r),ge===!0&&ht.setGlobalState(T.clippingPlanes,r),bn(e,n,r),R.updateMultisampleRenderTarget(a),R.updateRenderTargetMipmap(a),Te.has(`WEBGL_multisampled_render_to_texture`)===!1){let e=!1;for(let i=0,a=t.length;i<a;i++){let{object:a,geometry:o,material:s,group:c}=t[i];if(s.side===2&&a.layers.test(r.layers)){let t=s.side;s.side=1,s.needsUpdate=!0,xn(a,n,r,o,s,c),s.side=t,s.needsUpdate=!0,e=!0}}e===!0&&(R.updateMultisampleRenderTarget(a),R.updateRenderTargetMipmap(a))}T.setRenderTarget(s,c,l),T.setClearColor(ae,oe),d!==void 0&&(r.viewport=d),T.toneMapping=u}function bn(e,t,n){let r=t.isScene===!0?t.overrideMaterial:null;for(let i=0,a=e.length;i<a;i++){let a=e[i],{object:o,geometry:s,group:c}=a,l=a.material;l.allowOverride===!0&&r!==null&&(l=r),o.layers.test(n.layers)&&xn(o,t,n,s,l,c)}}function xn(e,t,n,r,i,a){D!==null&&i.isNodeMaterial&&D.setObject(e,i),e.onBeforeRender(T,t,n,r,i,a),e.modelViewMatrix.multiplyMatrices(n.matrixWorldInverse,e.matrixWorld),e.normalMatrix.getNormalMatrix(e.modelViewMatrix),i.onBeforeRender(T,t,n,r,e,a),i.transparent===!0&&i.side===2&&i.forceSinglePass===!1?(i.side=1,i.needsUpdate=!0,T.renderBufferDirect(n,t,r,i,e,a),i.side=0,i.needsUpdate=!0,T.renderBufferDirect(n,t,r,i,e,a),i.side=2):T.renderBufferDirect(n,t,r,i,e,a),e.onAfterRender(T,t,n,r,i,a)}function Sn(e){let t=0;for(let n of e)n.texture!==null&&t++;return t}function Cn(e,t,n){t.isScene!==!0&&(t=xe);let r=L.get(e),i=x.state.lights,a=x.state.shadowsArray,o=i.state.version,s=st.getParameters(e,i.state,a,t,n,x.state.lightProbeGridArray),c=st.getProgramCacheKey(s),l=r.programs;r.environment=e.isMeshStandardMaterial||e.isMeshLambertMaterial||e.isMeshPhongMaterial?t.environment:null,r.fog=t.fog;let u=e.isMeshStandardMaterial||e.isMeshLambertMaterial&&!e.envMap||e.isMeshPhongMaterial&&!e.envMap;r.envMap=nt.get(e.envMap||r.environment,u),r.envMapRotation=r.environment!==null&&e.envMap===null?t.environmentRotation:e.envMapRotation,l===void 0&&(e.addEventListener(`dispose`,dn),l=new Map,r.programs=l,r.programVariants=new Map);let d=l.get(c);if(d!==void 0){if(r.currentProgram===d&&r.lightsStateVersion===o)return Tn(e,s),d}else s.uniforms=st.getUniforms(e),D!==null&&e.isNodeMaterial&&D.build(e,n,s),e.onBeforeCompile(s,T),d=st.acquireProgram(s,c),l.set(c,d),r.uniforms=s.uniforms;let f=r.uniforms;return(!e.isShaderMaterial&&!e.isRawShaderMaterial||e.clipping===!0)&&(f.clippingPlanes=ht.uniform),Tn(e,s),r.needsLights=e.isMeshLambertMaterial||e.isMeshToonMaterial||e.isMeshPhongMaterial||e.isMeshStandardMaterial||e.isShadowMaterial||e.isShaderMaterial&&e.lights===!0,r.lightsStateVersion=o,r.needsLights&&(f.ambientLightColor.value=i.state.ambient,f.sunLights.value=i.state.sun,f.sunLightShadows.value=i.state.sunShadow,f.directionalLights.value=i.state.directional,f.directionalLightShadows.value=i.state.directionalShadow,f.spotLights.value=i.state.spot,f.spotLightShadows.value=i.state.spotShadow,f.rectAreaLights.value=i.state.rectArea,f.ltc_1.value=i.state.rectAreaLTC1,f.ltc_2.value=i.state.rectAreaLTC2,f.pointLights.value=i.state.point,f.pointLightShadows.value=i.state.pointShadow,f.hemisphereLights.value=i.state.hemi,f.sunShadowMatrix.value=i.state.sunShadowMatrix,f.sunShadowCascade.value=i.state.sunShadowCascade,f.directionalShadowMatrix.value=i.state.directionalShadowMatrix,f.spotLightMatrix.value=i.state.spotLightMatrix,f.spotLightMap.value=i.state.spotLightMap,f.pointShadowMatrix.value=i.state.pointShadowMatrix),r.numLightProbeGrids=Sn(x.state.lightProbeGridArray),r.currentProgram=d,r.uniformsList=null,d}function wn(e){if(e.uniformsList===null){let t=e.currentProgram.getUniforms();e.uniformsList=a0.seqWithValue(t.seq,e.uniforms)}return e.uniformsList}function Tn(e,t){let n=L.get(e);n.outputColorSpace=t.outputColorSpace,n.batching=t.batching,n.batchingColor=t.batchingColor,n.instancing=t.instancing,n.instancingColor=t.instancingColor,n.instancingMorph=t.instancingMorph,n.skinning=t.skinning,n.morphTargets=t.morphTargets,n.morphNormals=t.morphNormals,n.morphColors=t.morphColors,n.morphTargetsCount=t.morphTargetsCount,n.numClippingPlanes=t.numClippingPlanes,n.numIntersection=t.numClipIntersection,n.vertexAlphas=t.vertexAlphas,n.vertexTangents=t.vertexTangents,n.toneMapping=t.toneMapping}function En(e){let t=L.get(e);return(t.__readFormat!==e.format||t.__readType!==e.type)&&(t.__readFormat=e.format,t.__readType=e.type,t.__formatReadable=Ee.textureFormatReadable(e.format),t.__typeReadable=Ee.textureTypeReadable(e.type)),t}gn.setAnimationLoop(function(e){pn&&pn(e)}),typeof self<`u`&&gn.setContext(self),this.setAnimationLoop=function(e){pn=e,sn.setAnimationLoop(e),e===null?gn.stop():gn.start()},sn.addEventListener(`sessionstart`,mn),sn.addEventListener(`sessionend`,hn),this.render=function(e,t){if(t!==void 0&&t.isCamera!==!0){B(`WebGLRenderer.render: camera is not an instance of THREE.Camera.`);return}if(E===!0)return;D!==null&&D.renderStart(e,t);let n=sn.enabled===!0&&sn.isPresenting===!0,r=w!==null&&(M===null||n)&&w.begin(T,M);if(e.matrixWorldAutoUpdate===!0&&e.updateMatrixWorld(),t.parent===null&&t.matrixWorldAutoUpdate===!0&&t.updateMatrixWorld(),sn.enabled===!0&&sn.isPresenting===!0&&(w===null||w.isCompositing()===!1)&&(sn.cameraAutoUpdate===!0&&sn.updateCamera(t),t=sn.getCamera()),e.isScene===!0&&e.onBeforeRender(T,e,t,M),x=pt.get(e,C.length),x.init(t),x.state.textureUnits=R.getTextureUnits(),C.push(x),ve.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),t.isArrayCamera?he.setFromArrayCamera(t):me.setFromProjectionMatrix(ve,ri,t.reversedDepth),_e=this.localClippingEnabled,ge=ht.init(this.clippingPlanes,_e),b=dt.get(e,S.length),b.init(),S.push(b),this.info.render.frame++,sn.enabled===!0&&sn.isPresenting===!0){let e=T.xr.getDepthSensingMesh();e!==null&&_n(e,t,-1/0,T.sortObjects)}_n(e,t,0,T.sortObjects),b.finish(),D!==null&&D.updateLights(x.state.lightsArray),T.sortObjects===!0&&b.sort(le,ue),(Se=sn.enabled===!1||sn.isPresenting===!1||sn.hasDepthSensing()===!1)&&xt.addToRenderList(b,e),this.info.autoReset===!0&&this.info.reset(),ge===!0&&ht.beginShadows();let i=x.state.shadowsArray;if(bt.render(i,e,t),ge===!0&&ht.endShadows(),(r&&w.hasRenderPass())===!1){let n=b.opaque,r=b.transmissive;if(x.setupLights(),t.isArrayCamera){let i=t.cameras;if(r.length>0)for(let t=0,a=i.length;t<a;t++)yn(n,r,e,i[t]);Se&&xt.render(e);for(let t=0,n=i.length;t<n;t++){let n=i[t];vn(b,e,n,n.viewport)}}else r.length>0&&yn(n,r,e,t),Se&&xt.render(e),vn(b,e,t)}M!==null&&ee===0&&(R.updateMultisampleRenderTarget(M),R.updateRenderTargetMipmap(M)),r&&w.end(T),e.isScene===!0&&e.onAfterRender(T,e,t),Et.resetDefaultState(),te=-1,ne=null,C.pop(),C.length>0?(x=C[C.length-1],R.setTextureUnits(x.state.textureUnits),ge===!0&&ht.setGlobalState(T.clippingPlanes,x.state.camera)):x=null,S.pop(),b=S.length>0?S[S.length-1]:null,D!==null&&D.renderEnd()},this.getActiveCubeFace=function(){return j},this.getActiveMipmapLevel=function(){return ee},this.getRenderTarget=function(){return M},this.setRenderTargetTextures=function(e,t,n){let r=L.get(e);r.__autoAllocateDepthBuffer=e.resolveDepthBuffer===!1,r.__autoAllocateDepthBuffer===!1&&(r.__useRenderToTexture=!1),L.get(e.texture).__webglTexture=t,L.get(e.depthTexture).__webglTexture=r.__autoAllocateDepthBuffer?void 0:n,r.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(e,t){let n=L.get(e);n.__webglFramebuffer=t,n.__useDefaultFramebuffer=t===void 0},this.setRenderTarget=function(e,t=0,n=0){M=e,j=t,ee=n;let r=null,i=!1,a=!1;if(e){let o=L.get(e);if(o.__useDefaultFramebuffer!==void 0){I.bindFramebuffer(F.FRAMEBUFFER,o.__webglFramebuffer),N.copy(e.viewport),re.copy(e.scissor),ie=e.scissorTest,I.viewport(N),I.scissor(re),I.setScissorTest(ie),te=-1;return}if(o.__webglFramebuffer===void 0)R.setupRenderTarget(e);else if(o.__hasExternalTextures)R.rebindTextures(e,L.get(e.texture).__webglTexture,L.get(e.depthTexture).__webglTexture);else if(e.depthBuffer){let t=e.depthTexture;if(o.__boundDepthTexture!==t){if(t!==null&&L.has(t)&&(e.width!==t.image.width||e.height!==t.image.height))throw Error(`THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.`);R.setupDepthRenderbuffer(e)}}let s=e.texture;(s.isData3DTexture||s.isDataArrayTexture||s.isCompressedArrayTexture)&&(a=!0);let c=L.get(e).__webglFramebuffer;e.isWebGLCubeRenderTarget?(r=Array.isArray(c[t])?c[t][n]:c[t],i=!0):r=e.samples>0&&R.useMultisampledRTT(e)===!1?L.get(e).__webglMultisampledFramebuffer:Array.isArray(c)?c[n]:c,N.copy(e.viewport),re.copy(e.scissor),ie=e.scissorTest}else N.copy(de).multiplyScalar(ce).round(),re.copy(fe).multiplyScalar(ce).round(),ie=pe;if(n!==0&&(r=O),I.bindFramebuffer(F.FRAMEBUFFER,r)&&I.drawBuffers(e,r),I.viewport(N),I.scissor(re),I.setScissorTest(ie),i){let r=L.get(e.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_CUBE_MAP_POSITIVE_X+t,r.__webglTexture,n)}else if(a)for(let r=0;r<e.textures.length;r++){let i=L.get(e.textures[r]);F.framebufferTextureLayer(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0+r,i.__webglTexture,n,t)}else if(e!==null&&n!==0){let t=L.get(e.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,t.__webglTexture,n)}te=-1},this.readRenderTargetPixels=function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget)){B(`WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);return}let c=L.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),Array.isArray(c)&&(c=c[0]),c){let o=I.getBoundFramebuffer(F.READ_FRAMEBUFFER);I.bindFramebuffer(F.READ_FRAMEBUFFER,c);try{let o=e.textures[s],c=o.format,l=o.type;e.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+s);let u=En(o);if(u.__formatReadable===!1){B(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.`);return}if(u.__typeReadable===!1){B(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.`);return}t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i&&F.readPixels(t,n,r,i,Tt.convert(c),Tt.convert(l),a)}finally{I.bindFramebuffer(F.READ_FRAMEBUFFER,o)}}},this.readRenderTargetPixelsAsync=async function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget))throw Error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);let c=L.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),Array.isArray(c)&&(c=c[0]),c){if(t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i){let o=I.getBoundFramebuffer(F.READ_FRAMEBUFFER);I.bindFramebuffer(F.READ_FRAMEBUFFER,c);let l=e.textures[s],u=l.format,d=l.type;e.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+s);let f=En(l);if(f.__formatReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.`);if(f.__typeReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.`);let p=F.createBuffer();F.bindBuffer(F.PIXEL_PACK_BUFFER,p),F.bufferData(F.PIXEL_PACK_BUFFER,a.byteLength,F.STREAM_READ),F.readPixels(t,n,r,i,Tt.convert(u),Tt.convert(d),0),F.bindBuffer(F.PIXEL_PACK_BUFFER,null),I.bindFramebuffer(F.READ_FRAMEBUFFER,o);let m=F.fenceSync(F.SYNC_GPU_COMMANDS_COMPLETE,0);return F.flush(),await function(e,t,n){return new Promise(function(r,i){function a(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:i();break;case e.TIMEOUT_EXPIRED:setTimeout(a,n);break;default:r()}}setTimeout(a,n)})}(F,m,4),F.bindBuffer(F.PIXEL_PACK_BUFFER,p),F.getBufferSubData(F.PIXEL_PACK_BUFFER,0,a),F.bindBuffer(F.PIXEL_PACK_BUFFER,null),F.deleteBuffer(p),F.deleteSync(m),a}throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.`)}},this.copyFramebufferToTexture=function(e,t=null,n=0){let r=2**-n,i=Math.floor(e.image.width*r),a=Math.floor(e.image.height*r),o=t===null?0:t.x,s=t===null?0:t.y;R.setTexture2D(e,0),I.activeTexture(F.TEXTURE0),F.copyTexSubImage2D(F.TEXTURE_2D,n,0,0,o,s,i,a),I.unbindTexture()},this.copyTextureToTexture=function(e,t,n=null,r=null,i=0,a=0){let o,s,c,l,u,d,f,p,m,h=e.isCompressedTexture?e.mipmaps[a]:e.image;if(n!==null)o=n.max.x-n.min.x,s=n.max.y-n.min.y,c=n.isBox3?n.max.z-n.min.z:1,l=n.min.x,u=n.min.y,d=n.isBox3?n.min.z:0;else{let t=2**-i;o=Math.floor(e.width*t),s=Math.floor(e.height*t),c=e.isDataArrayTexture?h.depth:e.isData3DTexture?Math.floor(h.depth*t):1,d=u=l=0}r===null?m=p=f=0:(f=r.x,p=r.y,m=r.z);let g=Tt.convert(t.format),_=Tt.convert(t.type),v;t.isData3DTexture?(R.setTexture3D(t,0),v=F.TEXTURE_3D):t.isDataArrayTexture||t.isCompressedArrayTexture?(R.setTexture2DArray(t,0),v=F.TEXTURE_2D_ARRAY):(R.setTexture2D(t,0),v=F.TEXTURE_2D),I.activeTexture(F.TEXTURE0),I.pixelStorei(F.UNPACK_FLIP_Y_WEBGL,t.flipY),I.pixelStorei(F.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),I.pixelStorei(F.UNPACK_ALIGNMENT,t.unpackAlignment);let y=I.getParameter(F.UNPACK_ROW_LENGTH),b=I.getParameter(F.UNPACK_IMAGE_HEIGHT),x=I.getParameter(F.UNPACK_SKIP_PIXELS),S=I.getParameter(F.UNPACK_SKIP_ROWS),C=I.getParameter(F.UNPACK_SKIP_IMAGES);I.pixelStorei(F.UNPACK_ROW_LENGTH,h.width),I.pixelStorei(F.UNPACK_IMAGE_HEIGHT,h.height),I.pixelStorei(F.UNPACK_SKIP_PIXELS,l),I.pixelStorei(F.UNPACK_SKIP_ROWS,u),I.pixelStorei(F.UNPACK_SKIP_IMAGES,d);let w=e.isDataArrayTexture||e.isData3DTexture,T=t.isDataArrayTexture||t.isData3DTexture;if(e.isDepthTexture){let n=L.get(e),r=L.get(t),h=L.get(n.__renderTarget),g=L.get(r.__renderTarget);I.bindFramebuffer(F.READ_FRAMEBUFFER,h.__webglFramebuffer),I.bindFramebuffer(F.DRAW_FRAMEBUFFER,g.__webglFramebuffer);for(let n=0;n<c;n++)w&&(F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,L.get(e).__webglTexture,i,d+n),F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,L.get(t).__webglTexture,a,m+n)),F.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,F.DEPTH_BUFFER_BIT,F.NEAREST);I.bindFramebuffer(F.READ_FRAMEBUFFER,null),I.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else if(i!==0||e.isRenderTargetTexture||L.has(e)){let n=L.get(e),r=L.get(t);I.bindFramebuffer(F.READ_FRAMEBUFFER,k),I.bindFramebuffer(F.DRAW_FRAMEBUFFER,A);for(let e=0;e<c;e++)w?F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,n.__webglTexture,i,d+e):F.framebufferTexture2D(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,n.__webglTexture,i),T?F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,r.__webglTexture,a,m+e):F.framebufferTexture2D(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,r.__webglTexture,a),i===0?T?F.copyTexSubImage3D(v,a,f,p,m+e,l,u,o,s):F.copyTexSubImage2D(v,a,f,p,l,u,o,s):F.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,F.COLOR_BUFFER_BIT,F.NEAREST);I.bindFramebuffer(F.READ_FRAMEBUFFER,null),I.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else T?e.isDataTexture||e.isData3DTexture?F.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h.data):t.isCompressedArrayTexture?F.compressedTexSubImage3D(v,a,f,p,m,h.width,h.height,c,g,h.data):F.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h):e.isDataTexture?F.texSubImage2D(F.TEXTURE_2D,a,f,p,o,s,g,_,h.data):e.isCompressedTexture?F.compressedTexSubImage2D(F.TEXTURE_2D,a,f,p,h.width,h.height,g,h.data):F.texSubImage2D(F.TEXTURE_2D,a,f,p,o,s,g,_,h);I.pixelStorei(F.UNPACK_ROW_LENGTH,y),I.pixelStorei(F.UNPACK_IMAGE_HEIGHT,b),I.pixelStorei(F.UNPACK_SKIP_PIXELS,x),I.pixelStorei(F.UNPACK_SKIP_ROWS,S),I.pixelStorei(F.UNPACK_SKIP_IMAGES,C),a===0&&t.generateMipmaps===!0&&t.mipmapsAutoUpdate===!0&&F.generateMipmap(v),I.unbindTexture()},this.initRenderTarget=function(e){L.get(e).__webglFramebuffer===void 0&&R.setupRenderTarget(e)},this.initTexture=function(e){e.isCubeTexture?R.setTextureCube(e,0):e.isData3DTexture?R.setTexture3D(e,0):e.isDataArrayTexture||e.isCompressedArrayTexture?R.setTexture2DArray(e,0):R.setTexture2D(e,0),I.unbindTexture()},this.resetState=function(){j=0,ee=0,M=null,I.reset(),Et.reset()},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}get coordinateSystem(){return ri}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=Ti._getDrawingBufferColorSpace(e),t.unpackColorSpace=Ti._getUnpackColorSpace()}};function uy(e){let t=e>>>0;return()=>{t=t+0x6d2b79f5|0;let e=Math.imul(t^t>>>15,1|t);return(((e=e+Math.imul(e^e>>>7,61|e)^e)^e>>>14)>>>0)/4294967296}}var dy=55,fy=45,py=class{cos;sin;waves;constructor(e){let t=e()*Math.PI*2,n=e()*Math.PI;this.cos=Math.cos(t),this.sin=Math.sin(t),this.waves=Array.from({length:3},(t,r)=>{let i=n+r*Math.PI/3+(e()-.5)*.5,a=Math.PI*2/(125+e()*75);return[Math.cos(i)*a,Math.sin(i)*a,e()*Math.PI*2,5+e()*2.5]})}toGrid(e,t){let n=this.cos*e+this.sin*t,r=this.cos*t-this.sin*e,i=0,a=0;for(let[e,t,o,s]of this.waves){let c=Math.cos(e*n+t*r+o)*s/Math.hypot(e,t);i+=c*t,a-=c*e}return{x:n+i,z:r+a}}toWorld(e,t){let n=e,r=t;for(let i=0;i<24;i++){let i=0,a=0;for(let[e,t,o,s]of this.waves){let c=Math.cos(e*n+t*r+o)*s/Math.hypot(e,t);i+=c*t,a-=c*e}let o=Math.abs(e-i-n)+Math.abs(t-a-r);if(n=e-i,r=t-a,o<1e-4)break}return{x:this.cos*n-this.sin*r,z:this.sin*n+this.cos*r}}turn(e,t,n){let r=Math.cos(n)*.2,i=-Math.sin(n)*.2,a=this.toWorld(e-r,t-i),o=this.toWorld(e+r,t+i);return Math.atan2(a.z-o.z,o.x-a.x)}clamp(e,t){let n=this.toGrid(e,t);if(my(n.x,n.z)<=99)return{x:e,z:t};let r=hy(n.x,n.z,-1);return this.toWorld(r.x,r.z)}};function my(e,t){let n=Math.abs(e),r=Math.abs(t),i=Math.max(n,r);return i<=dy?i:dy+Math.hypot(Math.max(0,n-dy),Math.max(0,r-dy))}function hy(e,t,n){let r=e=>Math.min(dy,Math.max(-55,e)),i=r(e),a=r(t),o=Math.hypot(e-i,t-a)||1,s=fy+n;return{x:i+(e-i)/o*s,z:a+(t-a)/o*s}}var gy={casas:0,parque:1,centro:2,plaza:3},_y={none:0,car:1,walk:2},vy=[-60,-20,20,60];function yy(e,t=`ciudad`){let n=M(t),r=uy(e),i=new py(uy(e^0x51ed270b)),a=[],o=[],s=(e,t)=>e+r()*(t-e),c=e=>e[Math.floor(r()*e.length)],l=(e,t,n)=>{for(let r of a){let i=v[r.kind].radius,a=(n+i)*(n>3&&i>3?.84:1);if((r.x-e)**2+(r.z-t)**2<a*a)return!1}return!0},u=(e,t,n)=>{for(let n of[-3,3]){let r=i.toGrid(e.x+Math.sin(t)*n,e.z+Math.cos(t)*n);if(my(r.x,r.z)>98.5)return}e.move=_y.walk,e.dir=t,e.s=s(0,12),e.speed=n},d=(e,t,o,c=0,d=!1)=>{let f=n.cambia[e]??e,p=S[f],m=v[p].radius,h=i.toWorld(t,o);if(!d&&(my(t,o)>99-m||!l(h.x,h.z,m)))return null;let g={kind:p,x:h.x,z:h.z,dir:0,rot:d?0:i.turn(t,o,c),tint:r(),move:0,axis:0,line:0,s:0,speed:0};return f===`rodadora`&&u(g,s(0,6.28),s(1.4,2.6)),a.push(g),g},f=1+Math.floor(r()*3),p=1+Math.floor(r()*3),m=[];for(let e=0;e<5;e++)for(let t=0;t<5;t++){let n=Math.max(Math.abs(t-f),Math.abs(e-p));o.push(n===0?gy.plaza:n===1?gy.centro:gy.casas),n>1&&m.push(e*5+t)}for(let e=0;e<n.parques;e++)o[m.splice(Math.floor(r()*m.length),1)[0]]=gy.parque;let h=o.filter(e=>e===gy.centro).length,g=!1;for(let e=0;e<5;e++)for(let t=0;t<5;t++){let i=(t-2)*40,a=(e-2)*40,s=o[e*5+t];if(s===gy.plaza)d(`monumento`,i,a);else if(s===gy.centro){let e=--h===0&&!g,t=e||r()<.5?1:-1;if(e||r()<n.torres)d(`torre`,i-6.6,a-6.6*t)&&(g=!0),d(r()<.4?`torre`:`bloque`,i+6.6,a+6.6*t),d(`edificio`,i+9.2,a-9.2*t),d(`edificio`,i-9.2,a+9.2*t);else for(let e of[-1,1])for(let t of[-1,1])d(r()<.6?`bloque`:`edificio`,i+e*7.8,a+t*7.8)}else if(s===gy.casas){let e=r()<n.mixta;for(let t of[-1,0,1])for(let o of[-1,0,1]){if(t===0&&o===0)continue;if(e&&t!==0&&o!==0){d(`edificio`,i+t*9,a+o*9);continue}if(e||r()<n.hueco)continue;let s=o===0?t>0?Math.PI/2:-Math.PI/2:o>0?0:Math.PI;d(`casa`,i+t*10.2,a+o*10.2,s)}}}let _=[];for(let e of vy)for(let t of vy){_.push(i.toWorld(e,t));let n=r()<.5?1:-1;d(`semaforo`,e+5.2,t+5.2*n,n>0?0:Math.PI/2),d(`semaforo`,e-5.2,t-5.2*n,n>0?Math.PI:-Math.PI/2);let a=0;for(let n=0;n<60&&(n<16||a<14);n++){let r=n&1?1:-1,i=n&2?1:-1,o=c([`cono`,`cono`,`persona`,`hidrante`]);for(let n=0;n<14;n++){let n=d(o,e+r*s(2.7,5.6),t+i*s(2.7,5.6),s(0,6.28));if(n){let e=_.at(-1);Math.hypot(n.x-e.x,n.z-e.z)<8&&(a+=v[n.kind].points);break}}}}for(let e of[0,1])for(let t of vy){let n=376+Math.PI*2.4;for(let a=0;a<4;a++){let o=d(a===0&&r()<.7?`bus`:`coche`,0,0,0,!0);o.move=_y.car,o.axis=e,o.line=t,o.s=(a+s(.1,.7))/4*n,o.speed=5,wy(i,o)}for(let n=0;n<9;n++){let n=s(-92,92),i=r()<.5?-1:1;if(vy.some(e=>Math.abs(e-n)<10))continue;let a=r()<.12?`bus`:`coche`,o=e===0?n:t+i*3.1,c=e===0?t+i*3.1:n;d(a===`bus`&&r()<.6?`camion`:a,o,c,e===0?0:Math.PI/2)}}for(let e=0;e<5;e++)for(let t=0;t<5;t++){let a=(t-2)*40,c=(e-2)*40,l=o[e*5+t],f=(e,t,n=1)=>{for(let o=0;o<n;o++){let n=Math.floor(r()*4),o=s(-14,14),[l,f]=[[o,t],[o,-t],[t,o],[-t,o]][n],p=[0,Math.PI,Math.PI/2,-Math.PI/2][n],m=d(e,a+l,c+f,p);if(m){(e===`perro`||e===`persona`&&r()<.6)&&u(m,i.turn(a+l,c+f,n<2?Math.PI/2:0),s(.8,1.6));return}}};r()<.5&&f(`parada`,14.9,5),l!==gy.casas&&f(`puesto`,14.7,4);for(let e=0;e<4;e++)f(`farola`,14.9,4);for(let e=0;e<4;e++)f(`arbol`,14.7,4);for(let e=0;e<3;e++)f(`banca`,15,4);for(let e=0;e<2;e++)f(`bote`,15,4);for(let e=0;e<5;e++)f(`persona`,15.4,3);for(let e=0;e<1;e++)f(`hidrante`,15.4,3);for(let e=0;e<2;e++)f(`flor`,14.6,3);f(`buzon`,15.4,3),f(`bici`,14.6,3),f(`perro`,15.3,3),r()<.6&&f(`moto`,15.2,3);let p=(e,t)=>{for(let n=0;n<t;n++)for(let t=0;t<4&&!d(e,a+s(-13,13),c+s(-13,13),s(0,6.28));t++);};l===gy.parque&&d(`fuente`,a,c);for(let[e,t]of n.extra[l===gy.parque?`parque`:l===gy.casas?`casas`:l===gy.plaza?`plaza`:`centro`])p(e,t);l===gy.parque?(p(`juegos`,2),p(`puesto`,1),p(`mesa`,3),p(`arbusto`,10),p(`perro`,2),p(`arbol`,20),p(`banca`,6),p(`flor`,20),p(`persona`,10)):l===gy.casas?(p(`arbusto`,7),p(`mesa`,1),p(`arbol`,6),p(`flor`,5),p(`persona`,2)):l===gy.plaza?(p(`mesa`,4),p(`puesto`,2),p(`arbusto`,8),p(`flor`,14),p(`persona`,14),p(`banca`,6)):(p(`valla`,1),p(`mesa`,2),p(`moto`,1),p(`arbusto`,3),p(`persona`,5),p(`bote`,2),p(`cono`,3))}return{items:a,zones:o,spawns:_,warp:i}}var by=1.2,xy=376+2*Math.PI*by,Sy={x:0,z:0,rot:0};function Cy(e,t,n){n=(n%xy+xy)%xy;let r=Math.PI*by,i,a,o;if(n<188)i=-94+n,a=by,o=0;else if(n<188+r){let e=(n-188)/by;i=94+Math.sin(e)*by,a=Math.cos(e)*by,o=e}else if(n<376+r)i=94-(n-188-r),a=-1.2,o=Math.PI;else{let e=(n-376-r)/by;i=-94-Math.sin(e)*by,a=-Math.cos(e)*by,o=Math.PI+e}return e===0?(Sy.x=i,Sy.z=t+a,Sy.rot=o):(Sy.x=t-a,Sy.z=i,Sy.rot=o-Math.PI/2),Sy}function wy(e,t){let n=Cy(t.axis,t.line,t.s),r=e.toWorld(n.x,n.z);t.x=r.x,t.z=r.z,t.rot=e.turn(n.x,n.z,n.rot)}var Ty=10,Ey=290/Ty,e2=new Float32Array(Ey*Ey),t2=new Float32Array(Ey*Ey),n2=new Float32Array(Ey*Ey),r2=[{chase:5,flee:9,big:.7},{chase:8,flee:5,big:1},{chase:20,flee:4,big:.85}],i2=class{think=0;dx=0;dz=0;idle=0;target=-1;since=0;skip=-1;world;id;style;skill;constructor(e,t,n,r){this.world=e,this.id=t,this.style=r2[n],this.skill=Math.min(1,Math.max(0,r+(e.rng()-.5)*.3)),this.think=e.rng()*.5}update(e){let t=this.world,n=t.holes[this.id];if(!n.alive)return;this.think-=e,this.idle-=e,this.think<=0&&(this.think=.18+(1-this.skill)*.4+t.rng()*.12,t.rng()<(1-this.skill)*.05&&(this.idle=.4+t.rng()*.8),this.decide());let r=this.idle>0?.15:.55+.45*this.skill,i=Math.min(1,e*9);t.setInput(this.id,n.inX+(this.dx*r-n.inX)*i,n.inZ+(this.dz*r-n.inZ)*i)}aim(e,t,n){let r=this.world.holes[this.id],i=e-r.x,a=t-r.z,o=Math.hypot(i,a);if(o<.15){this.dx=this.dz=0;return}let s=Math.atan2(a,i)+(this.world.rng()-.5)*n,c=Math.min(1,o/1.2);this.dx=Math.cos(s)*c,this.dz=Math.sin(s)*c}decide(){let e=this.world,t=e.holes[this.id],n=(1-this.skill)*.9,r=null,i=1/0,a=null,o=1/0;for(let n of e.holes){if(n===t||!n.alive||!e.canFight(t,n))continue;let s=Math.hypot(n.x-t.x,n.z-t.z);if(n.radius>=t.radius*1.15){let e=s-n.radius;e<i&&(i=e,r=n)}else if(t.radius>=n.radius*1.15&&n.safeFor<=0){let e=s-t.radius;e<o&&(o=e,a=n)}}if(r&&i<this.style.flee*(.5+this.skill*.6)&&t.safeFor<=0){let e=t.x-r.x,i=t.z-r.z,a=Math.hypot(e,i)||1;e/=a,i/=a,e-=(t.x/100)**3*1.5,i-=(t.z/100)**3*1.5,this.aim(t.x+e*10,t.z+i*10,n*.5);return}let s=e.mode===`caza`&&this.id<e.humans?1/0:this.style.chase*(.4+this.skill*.8);if(a&&o<s){this.aim(a.x,a.z,n*.5);return}e2.fill(0),t2.fill(0),n2.fill(0);let c=-1,l=0;for(let n=0;n<e.count;n++){if(e.state[n]!==0)continue;let r=v[e.kind[n]];if(r.need>t.radius||n===this.skip)continue;let i=e.x[n],a=e.z[n],o=Math.max(0,Math.hypot(i-t.x,a-t.z)-t.radius),s=r.points**this.style.big*(b[e.kind[n]]>t.radius?.45:1),u=s/(o+1.5)**1.4;o<9&&u>l&&(l=u,c=n);let d=Math.min(Ey-1,Math.max(0,Math.floor((a+145)/Ty)))*Ey+Math.min(Ey-1,Math.max(0,Math.floor((i+145)/Ty)));e2[d]=e2[d]+s,t2[d]=t2[d]+i*s,n2[d]=n2[d]+a*s}let u=-1,d=0;for(let e=0;e<Ey*Ey;e++){if(!e2[e])continue;let n=t2[e]/e2[e],r=n2[e]/e2[e],i=e2[e]/(Math.hypot(n-t.x,r-t.z)+8)**1.4;i>d&&(d=i,u=e)}if(c>=0&&l*2.2>=d){c===this.target?e.time-this.since>3.5&&(this.skip=c,this.target=-1):(this.target=c,this.since=e.time);let r=e.x[c],i=e.z[c],a=e.kind[c],o=v[a];if(b[a]>t.radius){let n=Math.cos(e.rot[c]),a=Math.sin(e.rot[c]),s=o.hx*(o.legs?.95:.5),l=n*(t.x-r)-a*(t.z-i)>=0?1:-1;r+=n*s*l,i-=a*s*l}this.aim(r,i,n)}else u>=0?this.aim(t2[u]/e2[u],n2[u]/e2[u],n):this.aim(0,0,n)}},a2=new Float32Array(32);for(let e=0;e<16;e++)a2[e*2]=Math.cos(e/8*Math.PI),a2[e*2+1]=Math.sin(e/8*Math.PI);var o2=5,s2=Math.ceil(290/o2)+2,c2=class{mode;escena;city;count;holes=[];events=[];rng;duration;totalPoints;kind;state;move;x;z;rot;px;pz;tint;shake;fall;tiltX;tiltZ;y;vy;spinX;spinZ;offX;offZ;seen;loose=[];near=[];ticks=0;isLoose;velX;velZ;sliding=[];isSliding;goals=new Map;fallDx;fallDz;owner;age;timer;cars=[];go;gx;gz;s;touched;me;humans;team;replica;claims=[];difficulty;cell;slot;cells=[];brains=[];time=0;over=!1;eatenPoints=0;constructor(e){this.mode=e.mode,this.humans=e.humans??1,this.me=e.me??0,this.replica=!!e.replica,this.team=!!e.team,this.difficulty=e.difficulty??.5,this.duration=e.duration??(e.mode===`caza`?180:120);let t=e.seed;this.rng=uy(t^0x9e3779b9),this.escena=e.escena??`ciudad`,this.city=yy(t,this.escena);let n=this.city.items,r=this.count=n.length;this.kind=new Uint8Array(r),this.state=new Uint8Array(r),this.move=new Uint8Array(r),this.owner=new Uint8Array(r);let i=()=>new Float32Array(r);this.x=i(),this.z=i(),this.rot=i(),this.px=i(),this.pz=i(),this.tint=i(),this.shake=i(),this.fall=i(),this.tiltX=i(),this.tiltZ=i(),this.y=i(),this.vy=i(),this.spinX=i(),this.spinZ=i(),this.offX=i(),this.offZ=i(),this.seen=new Uint32Array(r),this.isLoose=new Uint8Array(r),this.velX=i(),this.velZ=i(),this.isSliding=new Uint8Array(r),this.fallDx=i(),this.fallDz=i(),this.age=i(),this.timer=i(),this.s=i(),this.go=i().fill(1),this.gx=i(),this.gz=i(),this.touched=i().fill(-9),this.cell=new Int32Array(r).fill(-1),this.slot=new Int32Array(r);for(let e=0;e<s2*s2;e++)this.cells.push([]);let a=0;for(let e=0;e<r;e++){let t=n[e];this.kind[e]=t.kind,this.move[e]=t.move,this.rot[e]=t.rot,this.tint[e]=t.tint,this.s[e]=t.s,this.x[e]=this.px[e]=t.x,this.z[e]=this.pz[e]=t.z,this.age[e]=10,this.place(e),t.move===_y.car&&this.cars.push(e),a+=v[t.kind].points}this.totalPoints=a;for(let e of this.cars)this.advance(e,0);for(let e of this.cars)if(n[e].axis===1){for(let t=0;t<60&&this.crowded(e);t++)this.s[e]=(this.s[e]+1)%xy;this.advance(e,0),this.px[e]=this.x[e],this.pz[e]=this.z[e],this.place(e)}let o=e.mode===`solo`?0:e.bots??8-this.humans,s=[...this.city.spawns];for(let t=0;t<o+this.humans;t++){let n=s.splice(Math.floor(this.rng()*s.length),1)[0],r=t>=this.humans||!!e.autoPlayer;this.holes.push({id:t,name:e.names?.[t]??`Bot ${t}`,isBot:r,x:n.x,z:n.z,px:n.x,pz:n.z,radius:1,shown:1,pshown:1,points:0,level:1,inX:0,inZ:0,alive:!0,respawnIn:0,safeFor:2,kills:0,deaths:0,maxLevel:1,eaten:new Uint16Array(v.length),remote:t!==this.me&&(this.replica||t<this.humans),tx:n.x,tz:n.z})}if(!this.replica)for(let e of this.holes)e.isBot&&this.brains.push(new i2(this,e.id,e.id%3,this.difficulty))}get player(){return this.holes[this.me]}get rivals(){let e=0;for(let t of this.holes)t.id>=this.humans&&!this.isOut(t)&&e++;return e}isOut(e){return e.respawnIn===1/0}canFight(e,t){return this.mode===`caza`?e.id<this.humans!=t.id<this.humans:!(this.team&&!e.isBot&&!t.isBot)}get timeLeft(){return Math.max(0,this.duration-this.time)}get percent(){return Math.min(100,this.eatenPoints/this.totalPoints*100)}takeOver(){this.replica=!1,this.claims.length=0;for(let e of this.holes)e.remote=!1,e.id===this.me||e.isBot&&this.brains.some(t=>t.id===e.id)||(e.isBot=!0,this.brains.push(new i2(this,e.id,e.id%3,this.difficulty)));for(let e=0;e<this.count;e++)this.state[e]===2&&(this.timer[e]=this.rng()*this.refillTime(e))}finish(){this.over||(this.over=!0,this.events.push({type:`end`}))}ranking(){return[...this.holes].sort((e,t)=>t.points-e.points||e.id-t.id)}setInput(e,t,n){let r=this.holes[e],i=Math.hypot(t,n);if(!Number.isFinite(i)){r.inX=r.inZ=0;return}let a=i>1?1/i:1;r.inX=t*a,r.inZ=n*a}step(e=a){if(this.over)return;this.time+=e;for(let t of this.brains)t.update(e);if(this.moveHoles(e),this.updateObjects(e),this.physics(e),this.replica){this.time>this.duration+5&&this.finish();return}this.holes.length>1&&this.eatHoles();let t=this.mode===`solo`?this.eatenPoints>=this.totalPoints:this.mode===`caza`&&this.rivals===0;(this.time>=this.duration-1e-6||t)&&this.finish()}moveHoles(e){for(let t of this.holes){if(t.px=t.x,t.pz=t.z,t.pshown=t.shown,!t.alive){t.shown=Math.max(0,t.shown-t.shown*e*10),t.respawnIn-=e,t.respawnIn<=0&&!this.replica&&this.respawn(t);continue}t.safeFor=Math.max(0,t.safeFor-e);let n=T(t.radius)*e,r=this.city.warp,i=0,a=0;if(t.remote){let o=r.clamp(t.tx+t.inX*n,t.tz+t.inZ*n);t.tx=o.x,t.tz=o.z;let s=Math.min(1,e*9);i=(t.tx-t.x-t.inX*n)*s,a=(t.tz-t.z-t.inZ*n)*s}let o=r.clamp(t.x+t.inX*n+i,t.z+t.inZ*n+a);t.x=o.x,t.z=o.z,t.shown+=(t.radius-t.shown)*Math.min(1,e*7)}}heading(e){let t=this.s[e];return t<188?1:t>188+Math.PI*1.2&&t<376+Math.PI*1.2?-1:0}mustWait(e){let t=this.city.items[e],n=this.heading(e),r=v[this.kind[e]].role===`bus`?2.4:1.6,i=this.gz[e];for(let a of this.loose)if(a!==e&&this.move[a]===_y.car&&this.state[a]===0){let o=this.city.warp.toGrid(this.x[a],this.z[a]),s=o.x-this.gx[e],c=o.z-i,l=(t.axis===0?s:c)*n,u=Math.abs(t.axis===0?c:s),d=v[this.kind[a]].role===`bus`?2.4:1.6,f=this.city.items[a].axis===t.axis;if(l>.5&&l<r+(f?d+1.4:2.6)&&u<(f?1.6:d+1.1))return!0}for(let t of this.cars)if(t!==e&&this.state[t]===0&&this.sameLane(e,t)){let n=(this.s[t]-this.s[e]+xy)%xy;if(n>0&&n<r+4)return!0}if(t.axis===0||!n)return!1;let a=NaN;for(let e of vy)Math.abs((e-i)*n-4.4-r)<1&&(a=e);for(let t of this.cars){if(t===e||this.state[t]!==0)continue;let n=this.city.items[t],r=this.heading(t);if(n.axis===0&&n.line===a&&r){let n=(this.gx[e]-this.gx[t])*r;if(n>-4.8&&n<16)return!0}}return!1}sameLane(e,t){let n=this.city.items[e],r=this.city.items[t];return n.axis===r.axis&&n.line===r.line}crowded(e){let t=this.city.items[e],n=Cy(t.axis,t.line,this.s[e]);for(let r of this.cars){if(r===e||this.state[r]!==0)continue;let i=this.city.items[r],a=this.gx[r],o=this.gz[r];if(i.axis===t.axis){let n=Math.abs(this.s[r]-this.s[e]);if(i.line===t.line&&Math.min(n,xy-n)<8)return!0;continue}if(Math.abs(a-n.x)<7&&Math.abs(o-n.z)<7)return!0;let s=t.axis===0,c=(s?a-n.x:n.x-a)*this.heading(s?e:r);if(Math.abs((s?o:n.z)-(s?t:i).line)<8&&c>-4.8&&c<16)return!0}return!1}updateObjects(e){for(let t of this.cars)this.state[t]===0&&(this.go[t]=this.go[t]+((this.isLoose[t]||this.isSliding[t]||this.mustWait(t)?0:1)-this.go[t])*Math.min(1,e*7));for(let t=0;t<this.count;t++){let n=this.state[t];if(n===2)this.mode!==`solo`&&!this.replica&&(this.timer[t]=this.timer[t]-e,this.timer[t]<=0&&(this.canRefill(t)?this.refill(t):this.timer[t]=1));else if(n===1)this.sink(t,e)&&(this.state[t]=2,this.timer[t]=this.refillTime(t));else if(this.shake[t]>0&&(this.shake[t]=this.shake[t]-e),this.age[t]<1&&(this.age[t]=this.age[t]+e),this.move[t]!==_y.none){if(!this.isLoose[t]&&!this.isSliding[t]&&(this.offX[t]||this.offZ[t])){let n=Math.max(0,1-e*Math.min(1.5,3/Math.hypot(this.offX[t],this.offZ[t])));this.offX[t]=this.offX[t]*n,this.offZ[t]=this.offZ[t]*n}this.px[t]=this.x[t],this.pz[t]=this.z[t],this.advance(t,e),this.place(t)}}}advance(e,t){let n=this.city.items[e];if(this.move[e]!==_y.walk||!this.isLoose[e]&&!this.isSliding[e]){if(this.s[e]=this.s[e]+n.speed*this.go[e]*t,this.move[e]===_y.car){this.s[e]>xy&&(this.s[e]=this.s[e]-xy);let t=Cy(n.axis,n.line,this.s[e]),r=this.city.warp,i=r.toWorld(this.gx[e]=t.x,this.gz[e]=t.z);this.x[e]=i.x+this.offX[e],this.z[e]=i.z+this.offZ[e],this.rot[e]=r.turn(t.x,t.z,t.rot)}else{let t=this.s[e]%12,r=t>6,i=(r?12-t:t)-3;this.x[e]=n.x+Math.sin(n.dir)*i+this.offX[e],this.z[e]=n.z+Math.cos(n.dir)*i+this.offZ[e],this.rot[e]=r?n.dir+Math.PI:n.dir}}}refillTime(e){return function(e){return 5+e*2.5}(v[this.kind[e]].radius)}canRefill(e){let t=this.city.items[e],n=this.move[e]?this.x[e]:t.x,r=this.move[e]?this.z[e]:t.z;for(let t of this.holes){if(this.isOut(t))continue;let i=t.radius+b[this.kind[e]]+6;if((t.x-n)**2+(t.z-r)**2<i*i)return!1}return this.move[e]?this.move[e]!==_y.car||!this.crowded(e):!this.squatters(e).some(t=>v[this.kind[t]].radius>=v[this.kind[e]].radius)}displaced(e){let t=this.city.items[e];return!this.move[e]&&this.state[e]===0&&Math.hypot(this.x[e]-t.x,this.z[e]-t.z)>.15}squatters(e){let t=this.city.items[e],n=v[this.kind[e]].radius,r=[];for(let i=0;i<this.count;i++){let a=n+v[this.kind[i]].radius*.6;i!==e&&(this.x[i]-t.x)**2+(this.z[i]-t.z)**2<a*a&&this.displaced(i)&&r.push(i)}return r}correct(e,t,n){if(this.move[e]||this.state[e]!==0||this.isSliding[e]||Math.hypot(this.x[e]-t,this.z[e]-n)<.15)return;for(let t of this.holes)if(t.alive&&Math.hypot(t.x-this.x[e],t.z-this.z[e])<t.radius+b[this.kind[e]]+6)return;let r=this.city.warp.clamp(t,n);this.goals.set(e,[r.x,r.z])}refill(e){if(this.events.push({type:`refill`,obj:e}),this.state[e]=0,this.fall[e]=0,this.shake[e]=0,this.age[e]=0,this.settle(e),this.velX[e]=this.velZ[e]=0,this.goals.delete(e),!this.move[e]){this.rot[e]=this.city.items[e].rot;let t=this.city.items[e],n=v[this.kind[e]].radius;for(let r of this.squatters(e)){let e=this.x[r]-t.x,i=this.z[r]-t.z,a=Math.hypot(e,i)||1,o=Math.max(0,n+v[this.kind[r]].radius-a),s=Math.sqrt(24*o)+u*o;this.push(r,e/a*s,i/a*s,s)}}if(this.move[e])this.x[e]=this.x[e]-this.offX[e],this.z[e]=this.z[e]-this.offZ[e],this.offX[e]=this.offZ[e]=0;else{let t=this.city.items[e];this.x[e]=t.x,this.z[e]=t.z}this.px[e]=this.x[e],this.pz[e]=this.z[e],this.place(e)}remove(e){this.unplace(e),this.state[e]=2,this.touched[e]=this.time,this.timer[e]=this.refillTime(e)}cellOf(e,t){let n=Math.min(s2-1,Math.max(0,Math.floor((e+145)/o2)+1));return Math.min(s2-1,Math.max(0,Math.floor((t+145)/o2)+1))*s2+n}place(e){let t=this.cellOf(this.x[e],this.z[e]);t!==this.cell[e]&&(this.unplace(e),this.cell[e]=t,this.slot[e]=this.cells[t].push(e)-1)}unplace(e){let t=this.cell[e];if(t<0)return;let n=this.cells[t],r=n.pop();r!==e&&(n[this.slot[e]]=r,this.slot[r]=this.slot[e]),this.cell[e]=-1}settle(e){if(this.tiltX[e]=this.tiltZ[e]=this.spinX[e]=this.spinZ[e]=this.y[e]=this.vy[e]=0,this.isLoose[e]){this.isLoose[e]=0;let t=this.loose.indexOf(e);t>=0&&(this.loose[t]=this.loose.at(-1),this.loose.pop())}}physics(e){this.slide(e);let t=++this.ticks,n=this.near;n.length=0;for(let e of this.holes){if(!e.alive)continue;let r=e.radius+x,i=Math.max(0,Math.floor((e.x-r+145)/o2)+1),a=Math.min(s2-1,Math.floor((e.x+r+145)/o2)+1),o=Math.max(0,Math.floor((e.z-r+145)/o2)+1),s=Math.min(s2-1,Math.floor((e.z+r+145)/o2)+1);for(let r=o;r<=s;r++)for(let o=i;o<=a;o++)for(let i of this.cells[r*s2+o]){if(this.seen[i]===t)continue;let r=e.radius+b[this.kind[i]];(this.x[i]-e.x)**2+(this.z[i]-e.z)**2<r*r&&(this.seen[i]=t,n.push(i))}}for(let t of n)this.support(t,e);for(let n=this.loose.length-1;n>=0;n--){let r=this.loose[n];this.state[r]===0&&this.seen[r]!==t&&this.recover(r,e)}}wall(e,t,n,r){let i=(t.x-t.px)/r,a=(t.z-t.pz)/r,o=Math.hypot(i,a),s=v[this.kind[e]].need;if(o<.5||(this.x[e]-t.x)*i+(this.z[e]-t.z)*a>0)return;let c=Math.min(1,14*n*r)*Math.min(1,t.radius/s)**2,u=l/(1+s*.2);this.push(e,(i*u-this.velX[e])*c,(a*u-this.velZ[e])*c)}push(e,t,n,r=7){this.velX[e]=this.velX[e]+t,this.velZ[e]=this.velZ[e]+n,this.goals.delete(e);let i=Math.hypot(this.velX[e],this.velZ[e]);i>r&&(this.velX[e]=this.velX[e]*r/i,this.velZ[e]=this.velZ[e]*r/i),this.isSliding[e]||(this.isSliding[e]=1,this.sliding.push(e))}shift(e,t,n){let r=this.x[e],i=this.z[e],a=this.city.warp.clamp(r+t,i+n);this.x[e]=a.x,this.z[e]=a.z,this.move[e]&&(this.offX[e]=this.offX[e]+this.x[e]-r,this.offZ[e]=this.offZ[e]+this.z[e]-i),this.place(e)}slide(e){for(let[t,[n,r]]of this.goals){if(this.state[t]!==0){this.goals.delete(t);continue}let i=n-this.x[t],a=r-this.z[t],o=Math.min(1,e*8);this.px[t]=this.x[t],this.pz[t]=this.z[t],Math.hypot(i,a)<.01?this.goals.delete(t):this.shift(t,i*o,a*o)}for(let t=this.sliding.length-1;t>=0;t--){let n=this.sliding[t],r=!this.move[n];r&&(this.px[n]=this.x[n],this.pz[n]=this.z[n]);let i=Math.hypot(this.velX[n],this.velZ[n]),a=i-(12+u*i)*e;this.state[n]!==0||a<=0?(this.velX[n]=this.velZ[n]=0,this.isSliding[n]=0,this.sliding[t]=this.sliding.at(-1),this.sliding.pop()):(this.velX[n]=this.velX[n]*a/i,this.velZ[n]=this.velZ[n]*a/i,a>.5&&this.bump(n),this.shift(n,this.velX[n]*e,this.velZ[n]*e),r&&(this.rot[n]=this.rot[n]+(this.tint[n]-.5)*a*e*.5/(1+v[this.kind[n]].need)))}}bump(e){let t=v[this.kind[e]],n=(t.hx+t.hz)/2,r=this.x[e],i=this.z[e],a=n+x,o=e=>Math.min(s2-1,Math.max(0,Math.floor((e+145)/o2)+1));for(let s=o(i-a),c=o(i+a);s<=c;s++)for(let c=o(r-a),l=o(r+a);c<=l;c++)for(let a of this.cells[s*s2+c]){if(a===e)continue;let o=v[this.kind[a]],s=n+(o.hx+o.hz)/2,c=this.x[a]-r,l=this.z[a]-i,u=c*c+l*l;if(u>=s*s||u<1e-6)continue;let d=Math.sqrt(u),f=c/d,p=l/d,m=(this.velX[e]-this.velX[a])*f+(this.velZ[e]-this.velZ[a])*p;if(m<=0)continue;let h=t.need**2,g=o.need**2,_=1.2*m/(h+g);this.velX[e]=this.velX[e]-f*_*g,this.velZ[e]=this.velZ[e]-p*_*g,_*h>.3&&(this.push(a,f*_*h,p*_*h),this.shake[a]=.12)}}support(e,t){let n=this.kind[e],r=v[n],i=y[n],a=Math.cos(this.rot[e]),o=Math.sin(this.rot[e]),l=this.x[e],u=this.z[e],d=0,f=null,p=0;for(let e of this.holes){if(!e.alive||(e.x-l)**2+(e.z-u)**2>(e.radius+b[n])**2)continue;let t=0;for(let n=0;n<16;n++){let r=i[n*2],s=i[n*2+1],c=l+a*r+o*s-e.x,f=u-o*r+a*s-e.z;c*c+f*f<e.radius*e.radius&&(d|=1<<n,t++)}(t>p||t===p&&f&&e.radius>f.radius)&&(p=t,f=e)}if(!f){this.isLoose[e]&&this.recover(e,t);return}let m=r.need<=f.radius;if(d===65535&&m){this.release(e,f);return}let h=0,g=0,_=0;for(let e=0;e<16;e++){let t=a2[e*2],n=a2[e*2+1],s=-1/0;for(let e=0;e<16;e++)if(!(d&1<<e)){let r=i[e*2],c=i[e*2+1];s=Math.max(s,(a*r+o*c)*t+(a*c-o*r)*n)}s===-1/0&&(s=-Math.min(r.hx,r.hz)),-s>h&&(h=-s,g=t,_=n)}this.shake[e]=.12;let x=Math.min(r.hx,r.hz),S=0;for(let e=d;e;e&=e-1)S++;if(m&&!r.legs&&S>=8&&h<x*.35){let t=f.x-l,n=f.z-u,r=Math.hypot(t,n);if(r<x*.6){this.release(e,f);return}h=x*.35,g=t/r,_=n/r}if(this.isLoose[e]||(this.isLoose[e]=1,this.loose.push(e)),h<=x*.02){let n=Math.hypot(f.x-l,f.z-u)||1,r=p/16*.24*Math.min(1,n/x);this.recover(e,t,(f.x-l)/n*r,(f.z-u)/n*r);return}let C=12*(.45+Math.min(1,h/x))/Math.sqrt(Math.max(.35,x))*t;this.spinX[e]=this.spinX[e]+g*C,this.spinZ[e]=this.spinZ[e]+_*C,this.tiltX[e]=this.tiltX[e]+this.spinX[e]*t,this.tiltZ[e]=this.tiltZ[e]+this.spinZ[e]*t;let w=Math.hypot(this.tiltX[e],this.tiltZ[e]),T=m?s:c;if(m){let n=3*w*t;this.push(e,0,0),this.shift(e,g*n,_*n),this.move[e]||(this.rot[e]=this.rot[e]+(this.tint[e]-.5)*w*t*4/(1+r.need))}if(this.y[e]=-Math.sin(Math.min(w,.6))*h,w>.05&&this.wall(e,f,Math.min(1,w/T),t),w<T)return;if(m&&!f.remote){this.release(e,f);return}let E=T/w;this.tiltX[e]=this.tiltX[e]*E,this.tiltZ[e]=this.tiltZ[e]*E,this.spinX[e]=this.spinX[e]*-.3,this.spinZ[e]=this.spinZ[e]*-.3}recover(e,t,n=0,r=0){if(!this.isLoose[e])return;let i=70/Math.sqrt(Math.max(1,v[this.kind[e]].height/2)),a=Math.max(0,1-5*t);this.spinX[e]=(this.spinX[e]-(this.tiltX[e]-n)*i*t)*a,this.spinZ[e]=(this.spinZ[e]-(this.tiltZ[e]-r)*i*t)*a,this.tiltX[e]=this.tiltX[e]+this.spinX[e]*t,this.tiltZ[e]=this.tiltZ[e]+this.spinZ[e]*t,this.y[e]=this.y[e]*Math.max(0,1-12*t),!n&&!r&&Math.hypot(this.tiltX[e],this.tiltZ[e])<.004&&Math.hypot(this.spinX[e],this.spinZ[e])<.03&&this.settle(e)}release(e,t){t.remote||this.swallow(t,e,this.x[e]-t.x,this.z[e]-t.z)}sink(e,t){let n=v[this.kind[e]],r=this.holes[this.owner[e]],i=Math.max(r.shown,.3);this.fall[e]=this.fall[e]+t,this.vy[e]=this.vy[e]-(30+n.height*1.5)*t,this.y[e]=this.y[e]+this.vy[e]*t;let a=n.height>Math.max(n.hx,n.hz)*1.6?.75:1.35,o=this.fallDx[e],s=this.fallDz[e],c=Math.hypot(o,s),l=Math.hypot(this.tiltX[e],this.tiltZ[e]),u=(n.radius>i?22:6)*t*Math.min(1,c/i);if(l<.5&&c>.02&&(this.spinX[e]=this.spinX[e]-o/c*u,this.spinZ[e]=this.spinZ[e]-s/c*u),this.tiltX[e]=this.tiltX[e]+this.spinX[e]*t,this.tiltZ[e]=this.tiltZ[e]+this.spinZ[e]*t,(l=Math.hypot(this.tiltX[e],this.tiltZ[e]))>a){let t=a/l;this.tiltX[e]=this.tiltX[e]*t,this.tiltZ[e]=this.tiltZ[e]*t,this.spinX[e]=this.spinX[e]*-.2,this.spinZ[e]=this.spinZ[e]*-.2}let d=Math.max(0,i-n.need);if(c>d){let n=1-Math.min(1,t*9)*(1-d/c);this.fallDx[e]=o*n,this.fallDz[e]=s*n}return this.y[e]<-(n.height+i*1.4)||this.fall[e]>1.6}swallow(e,t,n,r){if(this.state[t]!==0)return;let i=v[this.kind[t]];this.drop(e,t,n,r),this.replica&&this.claims.push(t),this.eatenPoints+=i.points,e.eaten[this.kind[t]]=e.eaten[this.kind[t]]+1,this.addPoints(e,i.points)}showEat(e,t){if(this.state[t]!==0)return;let n=this.x[t]-e.x,r=this.z[t]-e.z,i=Math.min(1,e.radius/(Math.hypot(n,r)||1));this.drop(e,t,n*i,r*i)}drop(e,t,n,r){let i=v[this.kind[t]];this.unplace(t),this.touched[t]=this.time,this.state[t]=1,this.fall[t]=0,this.vy[t]=-1.5,this.fallDx[t]=n,this.fallDz[t]=r,this.owner[t]=e.id,this.events.push({type:`eat`,hole:e.id,kind:this.kind[t],points:i.points,x:this.x[t],z:this.z[t],obj:t})}addPoints(e,t){e.points+=t,this.mode===`caza`&&e.id>=this.humans&&(e.points=Math.min(e.points,p));let n=C(e.points);n>e.level&&this.events.push({type:`level`,hole:e.id,level:n}),e.level=n,e.radius=w(e.points),e.maxLevel=Math.max(e.maxLevel,n)}eatHoles(){for(let e of this.holes)for(let t of this.holes){if(e===t||!e.alive||!t.alive||t.safeFor>0||e.safeFor>0||!this.canFight(e,t)||e.radius<t.radius*1.15||(e.x-t.x)**2+(e.z-t.z)**2>e.radius*e.radius)continue;let n=Math.floor(t.points*d);e.kills++,t.deaths++,t.alive=!1,t.respawnIn=this.mode===`caza`&&t.id>=this.humans?1/0:3,t.inX=t.inZ=0,t.points=Math.floor(t.points*f),t.level=C(t.points),t.radius=w(t.points),this.events.push({type:`kill`,hole:e.id,victim:t.id,points:n}),this.addPoints(e,n)}}respawn(e){let t=this.city.spawns[0],n=-1/0;for(let r of this.city.spawns){let i=60;for(let t of this.holes)t!==e&&t.alive&&t.radius>e.radius&&(i=Math.min(i,Math.hypot(t.x-r.x,t.z-r.z)-t.radius));let a=i+this.rng()*5;a>n&&(n=a,t=r)}e.x=e.px=e.tx=t.x,e.z=e.pz=e.tz=t.z,e.alive=!0,e.safeFor=2,e.respawnIn=0,e.shown=e.pshown=.1,this.events.push({type:`respawn`,hole:e.id})}levelProgress(e){let t=o[e.level];if(!t)return 1;let n=o[e.level-1].points;return(e.points-n)/(t.points-n)}},l2=`#a8703f`,Y=`#7a4c2b`,u2=`#d6a56b`,d2=`#3a4356`,f2=`#ffffff`,p2=`#a9e0f5`,m2=`#2a2850`,h2=`#8f97b8`,g2=Math.PI*2,_2=(e,t,n)=>{for(let r=0;r<e;r++){let i=r/e*g2;n(Math.cos(i)*t,Math.sin(i)*t,r,i)}},v2=(e,t,n,r,i,a,o,s,c=0)=>e.cyl(.02,t,n,r,i,a,o,s,c),y2=(e,t,n,r,i,a,o,s,c=0,l=!1)=>{let u=new Ed;u.moveTo(-t/2,0),u.lineTo(t/2,0),u.lineTo(0,n),u.closePath();let d=new ip(u,{depth:r,bevelEnabled:!1});d.translate(0,0,-r/2),l&&d.rotateY(Math.PI/2),e.add(d,s,c,i,a,o)},b2=(e,t,n)=>new K(e,e,t,n).rotateZ(Math.PI/2),x2=(e,t,n,r,i=1)=>{e.anim(X.fuego,t,n,r),v2(e,.24*i,.8*i,6,t,n,r,`#ff7a2a`,2),v2(e,.13*i,.5*i,5,t,n,r,`#ffe27a`,2),e.anim()},S2=(e,t,n,r,i=1)=>{e.cyl(.26*i,.21*i,.4*i,9,t,n,r,l2),e.cyl(.21*i,.26*i,.4*i,9,t,n+.4*i,r,`#b87c48`);for(let a of[.12,.6])e.cyl(.265*i,.265*i,.07*i,9,t,n+a*i,r,d2)},C2=(e,t,n,r,i=`#f0b98d`,a=!1)=>{for(let[a,o,s]of[[-.11,X.pierna,X.brazo2],[.11,X.pierna2,X.brazo]])e.anim(o,a,.45,0),e.box(.15,.45,.18,a,0,0,t),e.anim(s,a*2.6,.95,0),e.box(.12,.42,.16,a*2.6,.55,0,n,r),e.box(.11,.12,.14,a*2.6,.43,0,i);e.anim(),e.box(.46,.55,.28,0,.45,0,n,r),a||e.ball(.24,0,1.22,0,i)},w2=(e,t,n,r,i,a=!1)=>{e.box(1.15,.5,.42,t,.75,n,r,i),e.add(new G(.3,.75,.28).rotateZ(-.5),r,i,t+.62,1.4,n),e.box(.5,.26,.26,t+.86,1.55,n,r,i);for(let a of[-.45,.45])for(let o of[-.13,.13])e.anim(a*o>0?X.pata:X.pata2,t+a,.8,n+o),e.box(.13,.8,.13,t+a,0,n+o,r,i);if(e.anim(X.cola,t-.57,1.2,n),e.add(new G(.4,.13,.13).rotateZ(.8),a?`#fff6e6`:`#4a3226`,0,t-.68,1.02,n),e.anim(),a){e.ball(.09,t+1.13,1.7,n,`#ff3b3b`,2);for(let r of[-.1,.1])e.add(new G(.06,.5,.06).rotateX(r*4),`#7a5a3c`,0,t+.72,2,n+r*1.6),e.box(.3,.05,.05,t+.8,2,n+r*1.9,`#7a5a3c`)}else e.add(new G(.1,.75,.12).rotateZ(-.5),`#4a3226`,0,t+.48,1.52,n),e.box(.5,.1,.48,t,1.24,n,`#b8483c`);for(let a of[-.08,.08])e.box(.06,.16,.06,t+.7,1.8,n+a,r,i)},T2=(e,t,n,r)=>{for(let i=0;i<3;i++)e.anim(X.humo,t,n,r,i/3),e.ball(.3,t,n,r,`#eef2f8`);e.anim()},E2=(e,t,n,r,i,a,o=`#fff6e6`,s=0)=>{e.anim(X.vela,r,i,a),e.add(new cp(t,n,5,2).rotateY(Math.PI/2),o,s,r,i+n/2,a),e.add(new cp(t,n,5,2).rotateY(-Math.PI/2),o,s,r-.03,i+n/2,a),e.anim()},e4=(e,t,n,r,i,a,o,s=0)=>{e.anim(X.bandera,r,i,a),e.add(new cp(t,n,6,1),o,s,r+t/2,i+n/2,a+.01),e.add(new cp(t,n,6,1).rotateY(Math.PI),o,s,r+t/2,i+n/2,a-.01),e.anim()},t4=(e,t,n,r,i,a=`#ffe08a`)=>{for(let o=0;o<i;o++){let s=((o+.5)/i-.5)*.86;for(let i of[-1,1])e.box(.8,1.05,.08,s*t,r,i*(n/2+.02),a,2),e.box(.08,1.05,.8,i*(t/2+.02),r,s*n,a,2)}},n4=(e,t,n,r,i=3,a=.16)=>e.box(t,a,n,0,r,0,`#ffffff`,i),r4=e=>e.whole(X.flota),i4={carreta:e=>{e.box(1.7,.5,1.1,-.55,.55,0,`#ffffff`,1),e.box(1.8,.1,1.25,-.55,.5,0,Y);for(let t of[-1.1,0])for(let n of[-.68,.68])f4(e,.42,t,n,.1,Y,u2);e.box(.5,.3,.9,-.1,.95,0,l2),e.box(1.2,.06,.06,.7,.6,0,Y);for(let t of[-1,-.6])S2(e,t,.7,.2,.7);w2(e,.85,0,`#8a5a3a`,0)},diligencia:e=>{e.box(2.2,1.3,1.5,-.95,.75,0,`#ffffff`,1),e.box(2.4,.14,1.7,-.95,2.05,0,Y),e.box(.7,.6,1.54,-.95,1.25,0,`#3b2a20`),e.box(.8,.4,.5,-1.2,2.2,.2,l2),e.box(.6,.3,.4,-.5,2.2,-.3,`#b8483c`),e.box(.6,.5,1.2,.4,.8,0,l2);for(let t of[-1.6,-.1])for(let n of[-.85,.85])f4(e,.52,t,n,.12,Y,`#ffd45c`);for(let t of[-.38,.38])w2(e,1.4,t,t>0?`#6b4630`:`#e8dccb`,0)},carromato:e=>{e.box(4.2,.5,1.7,-.3,.7,0,l2);for(let t of[-1.9,1.3])for(let n of[-.95,.95])f4(e,.62,t,n,.14,Y,u2);e.add(new K(1,1,4.1,10,1,!1,0,Math.PI).rotateX(Math.PI/2).rotateZ(Math.PI/2).rotateY(Math.PI/2),`#fff1d8`,0,-.3,1.2,0);for(let t of[-2,-1,0,1,1.5])e.add(new dp(1.02,.05,4,10,Math.PI).rotateY(Math.PI/2),u2,0,t-.1,1.2,0);e.box(1.4,.1,.1,2.3,.8,0,Y)},cabana:e=>{for(let t=0;t<6;t++)e.box(4.8,.4,4,0,t*.42,0,t&1?`#a87445`:`#96643a`);y2(e,5.4,1.9,4.8,0,2.5,0,`#ffffff`,1),y2(e,4.7,1.6,4.05,0,2.5,0,`#96643a`),e.box(1,1.8,.1,0,0,2.05,Y);for(let t of[-1.6,1.6])e.box(.95,.85,.1,t,1,2.04,`#ffe08a`,2),e.box(.08,.95,.16,t,.95,2.05,Y);e.box(4.8,.14,1,0,0,2.5,u2),e.box(.7,2.2,.7,1.5,2.6,-.9,`#8d8f98`),T2(e,1.5,5,-.9)},salon:e=>{e.box(6.4,5.6,6,0,.3,-.1,`#ffffff`,1),e.box(6.6,.3,6.6,0,0,0,Y),e.box(6.7,2.6,.4,0,5.6,2.9,`#ffffff`,1),e.box(6.9,.3,.6,0,8.2,2.9,`#fff1d8`),e.box(3.6,.9,.6,0,8,2.9,`#fff1d8`),e.box(4.6,1.1,.12,0,6.3,3.14,`#6b3a24`);for(let t of[-1.6,-.8,0,.8,1.6])e.box(.45,.6,.08,t,6.55,3.22,`#ffd45c`,2);e.box(6.5,.16,1.4,0,2.9,3.4,u2);for(let t of[-3,-1.1,1.1,3])e.box(.16,2.8,.16,t,.1,3.9,Y),e.box(.14,.7,.14,t,3,3.95,`#fff1d8`);e.box(6.3,.1,.1,0,3.65,3.95,`#fff1d8`);for(let t of[-.4,.4])e.box(.72,1.2,.1,t,.8,2.96,`#c8553d`);for(let t of[-2.2,2.2])e.box(1.3,1.2,.1,t,1,2.94,`#ffe08a`,2),e.box(1.1,1.3,.1,t,3.7,2.94,`#ffe08a`,2);e.box(1.1,1.3,.1,0,3.7,2.94,`#ffe08a`,2)},banco:e=>{e.box(8.8,.8,8.8,0,0,0,`#a08c74`),u4(e,8,7.8,9.6,3,.8,0,-.3),e.box(8.6,.5,8.6,0,10.4,0,`#fff1d8`),e.box(5,1.4,.6,0,10.9,3.8,`#fff1d8`),y2(e,5.4,1.4,.7,0,12.2,3.8,`#d8b98a`);for(let t of[-3,-1,1,3])e.cyl(.32,.38,4.4,8,t,.8,4,`#fff6e6`);e.box(7.4,.5,1.2,0,5.1,3.9,`#fff1d8`),e.add(new K(.6,.6,.14,12).rotateX(Math.PI/2),`#ffd45c`,2,0,11.6,4.14),e.box(1.8,2.6,.2,0,.8,3.65,Y)},campanario:e=>{e.box(11,.8,11,0,0,0,`#a08c74`),e.box(10,9,10.2,0,.8,-.2,`#ffffff`,1),y2(e,11,4.6,10.8,0,9.8,-.2,`#9c4a32`),e.box(5,18,5,0,.8,2.6,`#ffffff`,1),e.box(5.6,.5,5.6,0,18.8,2.6,`#fff1d8`);for(let t of[-2.2,2.2])for(let n of[-2.2,2.2])e.box(.6,3.2,.6,t,19.3,2.6+n,`#fff1d8`);e.add(new K(.05,4.1,3.6,4).rotateY(Math.PI/4),`#9c4a32`,0,0,24.3,2.6),e.anim(X.pendulo,0,22.4,2.6),e.cyl(.35,1,1.5,10,0,20.4,2.6,`#ffc93c`),e.anim(),e.box(.2,1.9,.2,0,26,2.6,`#ffc93c`),e.box(1.1,.2,.2,0,27.1,2.6,`#ffc93c`),e.box(2.2,3.6,.2,0,.8,5.12,Y),e.add(new K(1.1,1.1,.2,14).rotateX(Math.PI/2),`#8fd3f0`,2,0,8,5.12);for(let t of[-3.6,-1.2,1.2])for(let n of[-5.02,5.02])e.box(.1,3.4,1,n,3.6,t,`#ffe08a`,2)},penon:e=>{let t=[`#c4603c`,`#e08a52`,`#b9542f`,`#eaa066`,`#c96a42`,`#e3915a`],n=0;[[9.2,2],[8.2,2.2],[6.6,2.4],[5.6,2.6],[5.4,3],[4.8,2.4],[4.9,1.4]].forEach(([r,i],a)=>{e.cyl(r*.95,r,i,11,Math.sin(a*2)*.25,n,Math.cos(a*3)*.25,t[a%6]),n+=i}),e.cyl(1.7,2.2,7,8,6.2,1.6,3,`#d0704a`),e.cyl(1.9,1.7,1.4,8,6.2,8.6,3,`#eaa066`),e.box(.2,3,.2,0,n,0,Y),e4(e,2.2,1.2,.1,n+1.7,0,`#e63b3b`),_2(7,8.5,(t,n,r)=>{e.cyl(.18,.2,1.5,6,t,1.6,n,r&1?`#5a9a4e`:`#6cae58`)}),e.box(2,2.4,.5,0,1.9,7.4,`#2a1a14`),e.box(2.6,.3,.7,0,4.2,7.5,l2);for(let t of[-1.15,1.15])e.box(.3,2.4,.7,t,1.9,7.5,l2)},cactus:e=>{e.anim(X.viento),e.cyl(.27,.3,2.6,8,0,0,0,`#ffffff`,1),e.ball(.28,0,2.6,0,`#ffffff`,1);for(let[t,n,r]of[[-1,1,1],[1,1.4,.8]])e.box(.7,.3,.32,t*.45,n,0,`#ffffff`,1),e.cyl(.18,.2,r,7,t*.75,n,0,`#ffffff`,1),e.ball(.19,t*.75,n+r,0,`#ffffff`,1);e.ball(.14,0,2.92,0,`#ff6fa8`),e.ball(.1,-.75,2.2,0,`#ffd84a`),e.anim()},rodadora:e=>{e.anim(X.rueda,0,.5,0);for(let t=0;t<5;t++)e.add(new dp(.44,.035,3,9).rotateX(t*1.1).rotateY(t*.8),t&1?`#b98f52`:`#d3ab6a`,0,0,.5,0);e.ball(.2,0,.5,0,`#a67c42`),e.anim()},barril:e=>S2(e,0,0,0,1.1),craneo:e=>{e.ball(.24,0,.26,0,`#fff6e6`),e.box(.2,.18,.28,0,.06,.22,`#f3e6cf`);for(let t of[-.1,.1])e.box(.1,.1,.06,t,.24,.22,`#3a2a22`);for(let t of[-1,1])e.add(new K(.02,.07,.42,5).rotateZ(t*-1.1),`#e3d3b4`,0,t*.36,.42,0)},biznaga:e=>{e.ball(.26,0,.22,0,`#5fa85a`),_2(6,.22,(t,n)=>e.box(.05,.32,.05,t,.08,n,`#8fcf7a`)),e.ball(.12,0,.5,0,`#ffffff`,1)},heno:e=>{e.add(b2(.52,.95,12),`#f0c860`,0,0,.52,0);for(let t of[-.25,.25])e.add(b2(.54,.06,12),`#b8873a`,0,t,.52,0);for(let t of[-.48,.48])e.add(b2(.3,.03,10),`#d9a944`,0,t,.52,0)},poste:e=>{e.box(.22,3,.22,0,0,0,Y),e.box(1,.14,.14,.35,2.75,0,Y),e.anim(X.pendulo,.75,2.75,0),e.box(.05,.25,.05,.75,2.5,0,d2),e.box(.3,.4,.3,.75,2.1,0,`#ffd77a`,2),e.box(.38,.08,.38,.75,2.5,0,d2),e.anim()},cartel:e=>{for(let t of[-.35,.35])e.box(.1,1.6,.1,t,0,0,Y);e.box(.95,.95,.08,0,.65,.05,l2),e.box(.66,.78,.03,0,.73,.1,`#ffeec8`),e.box(.5,.12,.03,0,1.33,.12,`#8a3a2a`),e.box(.3,.32,.03,0,.96,.12,`#c79a6a`),e.box(.46,.08,.03,0,.8,.12,`#8a3a2a`)},caballo:e=>w2(e,0,0,`#ffffff`,1),fogata:e=>{_2(8,.55,(t,n)=>e.ball(.16,t,.1,n,`#8d8f98`));for(let t of[0,1.05,2.1])e.add(b2(.09,.95,6).rotateY(t),Y,0,0,.16,0);x2(e,0,.15,0,1.25),x2(e,.2,.12,.12,.7);for(let t of[-1,1])e.add(b2(.17,.95,7),l2,0,0,.17,t*.92)},tranquera:e=>{for(let t of[-1.5,-.5,.5,1.5])e.box(.16,1.25,.16,t,0,0,Y);for(let t of[.35,.8])e.box(3.4,.14,.1,0,t,.08,u2);e.add(new K(.2,.2,.7,7,1,!1,0,Math.PI),`#c8553d`,0,.9,.85,0)},molino:e=>{e.cyl(2.4,2.6,.5,14,0,0,0,`#b9a07c`),e.cyl(1.4,1.4,.08,14,0,.5,0,`#4fb4d8`);for(let t of[-1,1])for(let n of[-1,1])e.add(new G(.18,7,.18).rotateZ(t*.11).rotateX(n*-.11),l2,0,t*.75,4,n*.75);for(let t of[2.2,4.2,6])e.box(2.1-t*.18,.12,2.1-t*.18,0,t,0,Y);e.box(.5,.5,1.6,0,7.4,0,`#c9ced8`),e.box(.06,1,1.1,0,7.2,-1.4,`#e63b3b`),e.anim(X.aspas,0,7.65,.95);for(let t=0;t<10;t++)e.add(new G(.45,1.5,.05).translate(0,1.15,0).rotateZ(t/10*g2),t&1?`#ffffff`:`#dfe4ee`,0,0,7.65,.95);e.ball(.25,0,7.65,.98,`#e63b3b`),e.anim()},vaquero:e=>{C2(e,`#4a5f8a`,`#ffffff`,1),e.cyl(.42,.42,.05,10,0,1.36,0,`#8a5a34`),e.cyl(.2,.25,.24,8,0,1.4,0,`#a06a3e`),e.box(.32,.1,.32,0,.98,0,`#e63b3b`),e.box(.48,.08,.3,0,.45,0,`#5a3a28`),e.box(.1,.1,.03,0,.44,.16,`#ffd45c`)},barca:e=>{e.box(2.2,.42,1.2,0,.12,0,`#ffffff`,1);for(let t of[-1,1])e.add(new K(.6,.45,.42,3).rotateY(t*Math.PI/2),`#ffffff`,1,t*1.15,.33,0);e.box(2.5,.1,1.3,0,.5,0,u2),e.box(2,.06,.95,0,.55,0,Y);for(let t of[-.6,.35])e.box(.25,.08,1.15,t,.6,0,u2);for(let t of[-1,1])e.anim(X.remo,0,.62,t*.6),e.add(new G(.08,.08,1.3).rotateX(t*.3),u2,0,0,.5,t*1.1);e.anim(),S2(e,-.95,.55,0,.6),r4(e)},velero:e=>{e.box(3.4,.8,1.7,-.2,.1,0,`#ffffff`,1),e.add(new K(.98,.7,.8,3).rotateY(Math.PI/2),`#ffffff`,1,1.7,.5,0),e.box(3.8,.14,1.85,-.2,.85,0,u2),e.box(1.1,.7,1.5,-1.35,.95,0,Y),e.box(1.2,.12,1.65,-1.35,1.65,0,u2),e.cyl(.09,.12,4.2,6,.3,.9,0,Y),e.box(.1,.1,2.3,.3,4.3,0,Y),E2(e,2.1,2.5,.4,1.8,0),e4(e,.7,.4,.3,4.75,0,`#22202c`),r4(e)},choza:e=>{for(let t of[-2,2])for(let n of[-1.6,1.6])e.cyl(.14,.16,1,6,t,0,n,Y);e.box(4.8,.2,4,0,.6,0,u2),e.box(3.9,1.8,3.1,0,.8,-.2,`#d8ab6a`);for(let t=-4;t<5;t++)e.box(.08,1.8,3.16,t*.46,.8,-.2,`#b98544`);e.add(new K(.4,3.9,2,7),`#ffffff`,1,0,3.4,0),e.add(new K(3.7,4.05,.3,7),`#e8cf88`,0,0,2.35,0),e.box(.9,1.5,.1,0,.8,1.38,`#4a2f1f`);for(let t of[-1.3,1.3])e.box(.6,.6,.1,t,1.4,1.38,`#ffe08a`,2);e.box(1.2,.14,1.3,0,.3,2.3,u2),e.anim(X.pendulo,1.9,2.4,1.9),e.box(.24,.34,.24,1.9,1.85,1.9,`#ff9a4a`,2),e.anim()},taberna:e=>{e.box(6.6,1.4,6.6,0,0,0,`#9b9488`),e.box(6.2,2.6,6.2,0,1.4,0,`#f4e3c0`),e.box(6.6,2.4,6.6,0,4,0,`#f4e3c0`);for(let t of[-3.15,-1,1,3.15])for(let n of[-3.32,3.32])e.box(.22,5,.1,t,1.4,n,Y);for(let t of[3.85,6.2])e.box(6.8,.25,6.8,0,t,0,Y);y2(e,7.2,3,7.2,0,6.4,0,`#ffffff`,1),e.box(1.4,2.3,.14,0,.1,3.3,Y);for(let t of[-2.1,2.1])e.box(1.1,1.1,.1,t,2,3.32,`#ffd77a`,2),e.box(1.1,1.1,.1,t,4.6,3.34,`#ffd77a`,2);e.anim(X.pendulo,1.2,3.9,3.7),e.box(1.1,.8,.1,1.2,2.9,3.7,`#ffd45c`),e.cyl(.2,.2,.12,8,1.2,3.2,3.76,`#8a3a2a`),e.anim();for(let t of[-2.7,-2.1])S2(e,t,0,3.7,1);e.box(.8,2.4,.8,2,7,-1.6,`#9b9488`),T2(e,2,9.6,-1.6)},galeon:e=>{e.box(5.4,3.2,7.4,0,.6,-.2,`#ffffff`,1),e.box(4.4,.8,7,0,0,-.2,Y),e.add(new K(2.7,1.8,3.2,4,1).rotateY(Math.PI/4),`#ffffff`,1,0,2.2,3),e.box(5.7,.3,7.8,0,3.8,-.2,u2),e.box(5.7,2.2,2.2,0,4,-3,`#ffffff`,1),e.box(5.9,.3,2.5,0,6.1,-3,u2);for(let t of[-2.4,-.6,1.2])for(let n of[-2.72,2.72])e.box(.1,.7,.7,n,2,t,`#2a1a14`),e.add(b2(.18,.7,7),d2,0,n*1.1,2.3,t);for(let t of[-1.6,0,1.6])e.box(.9,.9,.1,t,4.6,-4.12,`#ffd77a`,2);for(let[t,n]of[[-1.8,9],[1.6,10.5]]){e.cyl(.18,.26,n,7,0,4,t,Y);for(let[n,r]of[[1.6,5.4],[5,4]]){e.box(r+.4,.2,.2,0,4+n+2.8,t,Y),e.anim(X.vela,0,4+n,t);for(let i of[0,Math.PI])e.add(new cp(r,2.8,5,3).rotateY(i),`#fff6e6`,0,0,5.4+n,t+.14);e.anim()}}e.box(1.5,1.3,.06,0,6.6,1.78,`#22202c`),e4(e,1.8,1,0,13.6,1.6,`#22202c`),e.add(new K(.1,.18,2.6,6).rotateX(1.2),Y,0,0,4.6,4.2)},fuerte:e=>{e.box(11.2,7,11.2,0,0,0,`#c2b193`),e.box(11.3,.5,11.3,0,6.6,0,`#a8977a`);for(let t=-2;t<=2;t++)for(let n of[-5.2,5.2])e.box(1.1,.9,.8,t*2.3,7.1,n,`#c2b193`),e.box(.8,.9,1.1,n,7.1,t*2.3,`#c2b193`);for(let t of[-4.8,4.8])for(let n of[-4.8,4.8])e.cyl(1.3,1.5,9.6,9,t,0,n,`#b3a284`),v2(e,1.7,2,9,t,9.6,n,`#ffffff`,1);e.cyl(2.7,3.2,14,12,0,7,0,`#fff6e6`);for(let t of[9,13.4,17.6])e.cyl(3.05-(t-7)*.036,3.1-(t-7)*.036,1.9,12,0,t,0,`#ffffff`,1);e.cyl(3.4,3.4,.4,12,0,21,0,d2),e.cyl(1.6,1.6,2.2,10,0,21.4,0,`#fff0a0`,2),e.anim(X.gira,0,22,0),e.box(7,.5,.5,0,22.2,0,`#fff7c8`,2),e.anim(),v2(e,2.4,2,12,0,23.6,0,`#e2504a`),e.box(2.6,4,.3,0,0,5.6,Y);for(let t of[-3,3])e.add(new K(.35,.35,1.4,8).rotateX(Math.PI/2),d2,0,t,3.6,5.9)},calavera:e=>{e.cyl(8.9,9.2,1.4,16,0,0,0,`#d9c08a`),e.cyl(7.6,8.4,1.2,14,0,1.4,0,`#8d8f86`),e.add(new op(6.2,1).scale(1,.98,.95),`#f4ead2`,0,0,10,-.6),e.box(6,3.4,4.6,0,2.6,2.4,`#ece0c4`);for(let t of[-2.4,2.4])e.add(new up(1.75,9,7).scale(1,1.1,.6),`#2b2030`,0,t,9.6,4.6),e.anim(X.parpadea),e.ball(.65,t,9.5,5.5,`#ff5a3c`,2),e.anim();e.add(new K(.05,.9,1.5,3),`#2b2030`,0,0,7.2,5.2);for(let t=-3;t<=3;t++)e.box(.66,1.1,.4,t*.78,4.7,4.75,`#fffaf0`),e.box(.66,.8,.4,t*.78,3.2,4.75,`#fffaf0`);e.box(5.6,.5,.2,0,4.1,4.72,`#2b2030`),_2(6,7.6,(t,n,r)=>{if(n<4){e.cyl(.14,.2,2.6,6,t,2.2,n,`#a9784a`);for(let i=0;i<5;i++)e.add(new G(1.3,.07,.4).translate(.65,0,0).rotateZ(-.4).rotateY(i*1.26+r),`#58b058`,0,t,4.8,n)}});for(let t of[-4.4,4.4])e.cyl(.2,.26,2.4,6,t,2.4,5,Y),x2(e,t,4.8,5,2.2)},palmera:e=>{e.anim(X.viento);for(let t=0;t<5;t++)e.cyl(.15,.2,.72,6,Math.sin(t*.5)*.18,t*.68,0,t&1?`#a9784a`:`#bb8955`);for(let t=0;t<8;t++){let n=new G(1.05,.07,.42).translate(.5,0,0).rotateZ(-.12);e.add(n.rotateY(t/8*g2),`#ffffff`,1,.17,3.45,0),e.add(new G(.75,.06,.3).translate(.35,0,0).rotateZ(-.75).translate(.95,-.12,0).rotateY(t/8*g2),`#eaffd8`,1,.17,3.45,0)}for(let[t,n]of[[.05,.2],[.35,0],[.05,-.2]])e.ball(.14,t,3.22,n,`#6b4630`);e.anim()},balas:e=>{for(let[t,n,r]of[[-.17,.17,.1],[.17,.17,.1],[0,.17,-.19],[0,.44,0]])e.ball(.18,t,n,r,`#3b4256`)},cofre:e=>{e.box(1,.55,.7,0,0,0,l2);for(let t of[-.38,.38])e.box(.1,.58,.74,t,0,0,`#ffd45c`);e.box(.88,.1,.58,0,.52,0,`#ffd84a`,2);for(let[t,n,r]of[[-.25,.1,`#ffe27a`],[.1,.05,`#ff5a6e`],[.3,-.1,`#5fe0c8`],[-.05,-.15,`#ffe27a`]])e.ball(.1,t,.66,n,r,2);e.anim(X.tapa,0,.55,-.35),e.add(new K(.36,.36,1,8,1,!1,0,Math.PI).rotateZ(Math.PI/2),`#b87c48`,0,0,.6,-.1),e.anim(),e.box(.18,.2,.05,0,.34,.36,`#ffd45c`)},antorcha:e=>{e.cyl(.24,.26,.2,7,0,0,0,`#8d8f86`),e.cyl(.08,.1,2,6,0,.1,0,Y),e.cyl(.22,.12,.3,7,0,2,0,d2),x2(e,0,2.2,0,1)},ancla:e=>{e.box(.14,1.3,.14,0,.1,0,d2),e.box(.75,.12,.12,0,1.05,0,d2),e.add(new dp(.16,.05,5,10),d2,0,0,1.5,0),e.add(new dp(.5,.08,5,10,Math.PI).rotateZ(Math.PI),d2,0,0,.58,0);for(let t of[-1,1])v2(e,.13,.28,4,t*.5,.55,0,d2)},canon:e=>{e.box(1.1,.25,.5,-.1,.22,0,l2);for(let t of[-.5,.35])for(let n of[-.3,.3])f4(e,.2,t,n,.12,Y,u2);e.add(new K(.17,.25,1.5,9).rotateZ(-1.4),`#454c63`,0,.15,.72,0),e.add(new K(.22,.22,.14,9).rotateZ(-1.4),`#2f3548`,0,.86,.85,0),e.ball(.12,-.7,.58,0,`#2f3548`)},tesoro:e=>{e.cyl(2.4,2.6,.3,16,0,0,0,`#d9c08a`),v2(e,2.2,1.7,12,0,.3,0,`#ffcb3a`),_2(14,1.5,(t,n,r)=>{e.anim(r%3?0:X.parpadea),e.ball(.2,t*(.55+r%3*.25),1.45-(.55+r%3*.25)*.95,n*(.55+r%3*.25),[`#ff5a6e`,`#ffe27a`,`#5fe0c8`,`#b98cff`][r%4],2)}),e.anim(),e.box(1.1,.6,.8,1.5,.3,1.1,l2),e.box(1,.1,.7,1.5,.88,1.1,`#ffe27a`,2),e.cyl(.35,.2,.45,8,0,1.9,0,`#ffd84a`,2),_2(5,.32,(t,n)=>v2(e,.1,.28,4,t,2.3,n,`#ffd84a`,2))},bandera:e=>{for(let t of[-1.2,1.2])e.cyl(.12,.18,5.4,7,t,0,0,Y);e.box(2.8,.14,.14,0,5.2,0,Y);for(let t of[-1.2,1.2])e.ball(.2,t,5.5,0,`#ffd45c`);e.anim(X.vela,0,2.6,0);for(let t of[0,Math.PI])e.add(new cp(2.3,2.5,6,4).rotateY(t),`#ffffff`,1,0,3.9,Math.cos(t)*.02);for(let t of[-1,1]){e.add(new K(.5,.42,.04,9).rotateX(Math.PI/2),`#fff6e6`,0,0,4.15,t*.05);for(let n of[-.18,.18])e.box(.2,.22,.04,n,4.1,t*.08,`#22202c`);e.box(.45,.25,.04,0,3.5,t*.06,`#fff6e6`);for(let n of[-.6,.6])e.add(new G(1.7,.16,.04).rotateZ(n),`#fff6e6`,0,0,3.2,t*.045)}e.anim()},hamaca:e=>{for(let t of[-1.5,1.5]){e.anim(X.viento),e.cyl(.12,.17,2.2,6,t,0,0,`#a9784a`);for(let n=0;n<6;n++)e.add(new G(.9,.06,.32).translate(.45,0,0).rotateZ(-.35).rotateY(n*1.05),`#58b058`,0,t,2.25,0)}e.anim(X.pendulo,0,1.6,0);for(let t=-3;t<=3;t++)e.box(.42,.07,.75,t*.4,.62+t*t*.065,0,t&1?`#fff6e6`:`#ffffff`,t&1?0:1);e.box(.35,.14,.5,-.85,.95,0,`#fff6e6`),e.anim()},cangrejo:e=>{e.add(new op(.24,1).scale(1.2,.6,.9),`#ff5a3c`,0,0,.24,0);for(let t of[-1,1]){for(let n=0;n<3;n++)e.anim(n&1?X.pierna:X.pierna2,t*.24,.2,(n-1)*.13),e.add(new G(.22,.05,.05).rotateZ(t*-.5),`#d9432a`,0,t*.34,.14,(n-1)*.13);e.anim(X.brazo,t*.26,.28,.16),e.ball(.11,t*.34,.36,.24,`#ff7a52`),e.anim(),e.box(.04,.14,.04,t*.09,.34,.14,`#ff5a3c`),e.ball(.055,t*.09,.5,.14,`#22202c`)}},pirata:e=>{C2(e,`#3a3346`,`#ffffff`,1),e.box(.52,.12,.34,0,1.32,0,`#e63b3b`),e.add(new K(.42,.42,.22,3).rotateY(Math.PI),`#22202c`,0,0,1.5,0),e.box(.13,.1,.03,-.09,1.22,.23,`#22202c`),e.box(.48,.1,.3,0,.47,0,`#ffd45c`),e.box(.26,.14,.06,0,1.06,.2,`#5a3a28`)},trineo:e=>{e.box(2.2,.75,1.3,-1.1,.4,0,`#ffffff`,1),e.box(.3,1.4,1.35,-2.1,.5,0,`#ffffff`,1),e.box(2.3,.12,1.4,-1.1,1.12,0,`#ffd45c`);for(let t of[-.6,.6]){e.box(2.7,.08,.1,-1,.06,t,`#ffd45c`);for(let n of[-1.8,-.4])e.box(.08,.35,.08,n,.1,t,`#ffd45c`);e.add(new dp(.22,.05,4,8,Math.PI).rotateZ(-Math.PI/2),`#ffd45c`,0,.35,.3,t)}e.ball(.62,-1.5,1.4,0,`#a8623a`);for(let[t,n,r]of[[-.8,.3,`#3fb86a`],[-.7,-.3,`#42a0e8`],[-1.1,0,`#ffd45c`]])e.box(.42,.42,.42,t,1.1,n,r);for(let t of[-.36,.36])w2(e,1.35,t,`#a8713f`,0,!0);e.box(1.6,.05,.05,.4,.9,0,Y)},quitanieves:e=>{e.box(3.4,.4,1.6,-.4,.5,0,d2),e.box(1.5,1.6,1.8,.8,.8,0,`#ffffff`,1),e.box(1.54,.7,1.84,.82,1.5,0,c4),e.box(1.6,.14,1.9,.8,2.4,0,f2),e.box(2.2,1.1,1.8,-1.3,.9,0,`#ffffff`,1),e.box(2,.4,1.6,-1.3,1.95,0,f2);for(let t of[-1.9,-1.1,.9])for(let n of[-.88,.88])f4(e,.44,t,n,.24);e.add(new G(.2,1.1,2.6).rotateZ(.25).rotateY(.18),`#ffc93c`,0,2.3,.6,0),e.box(.9,.16,.2,1.8,.5,0,d2),e.anim(X.parpadea),e.ball(.2,.8,2.65,0,`#ff9a2e`,2),e.anim()},chalet:e=>{e.box(4.8,1.2,4,0,0,0,`#a9a4a0`),e.box(4.6,1.7,3.8,0,1.2,0,`#ffffff`,1),y2(e,5.6,2.2,4.9,0,2.7,0,f2),y2(e,4.6,1.75,4.1,0,2.75,0,l2),e.box(.95,1.8,.1,0,0,2.03,`#8a3a2a`),e.add(new dp(.24,.07,5,10),`#3fa55a`,0,0,1.3,2.12);for(let t of[-1.6,1.6])e.box(.95,.9,.1,t,1.45,1.93,`#ffdb7a`,2),e.box(1.1,.14,.24,t,1.35,2,f2);e.box(.65,1.7,.65,1.4,3.3,-.8,`#8d6a5a`),e.box(.8,.2,.8,1.4,5,-.8,f2),T2(e,1.4,5.3,-.8);for(let t=0;t<7;t++)e.anim(X.parpadea,0,0,0,t/7),e.ball(.11,-2.1+t*.7,2.68,2.2,[`#ff5a5a`,`#ffe27a`,`#5fe07a`,`#5ab8ff`][t%4],2);e.anim()},posada:e=>{e.box(6.6,.7,6.6,0,0,0,`#a9a4a0`),e.box(6,5.4,6,0,.7,0,`#ffffff`,1);for(let t of[.7,3.3,5.9])e.box(6.3,.22,6.3,0,t,0,Y);t4(e,6,6,1.6,3),t4(e,6,6,4.1,3),y2(e,7.4,4,7,0,6.1,0,f2),y2(e,6.2,3.4,6.2,0,6.12,0,l2),e.box(1.5,2.2,.2,0,.4,3.08,`#8a3a2a`),e.box(2.2,.2,1,0,2.75,3.4,f2),e.add(new K(.55,.55,.14,12).rotateX(Math.PI/2),`#ffe27a`,2,0,7.6,3.14);for(let t of[-2.6,2.6])v2(e,.6,1.8,7,t,0,3.6,`#3a8f56`),v2(e,.35,.7,7,t,1.25,3.6,f2);for(let t=0;t<9;t++)e.anim(X.parpadea,0,0,0,t/9),e.ball(.13,-2.8+t*.7,5.85,3.2,[`#ff5a5a`,`#ffe27a`,`#5fe07a`,`#5ab8ff`][t%4],2);e.anim()},hotel:e=>{e.box(8.8,.9,8.8,0,0,0,`#8f8a90`),e.box(8,11,8,0,.9,0,`#ffffff`,1);for(let t=0;t<4;t++)t4(e,8,8,1.9+t*2.7,4);for(let t of[3.4,6.1,8.8])e.box(8.3,.2,8.3,0,t,0,`#fff6e6`);e.add(new K(3.4,6.3,2.6,4).rotateY(Math.PI/4),f2,0,0,13.2,0);for(let t of[-3.6,3.6])for(let n of[-3.6,3.6])e.cyl(.9,.9,12.2,8,t,.9,n,`#fff6e6`),v2(e,1.25,2.4,8,t,13,n,`#4a7fb8`);e.box(3,.4,1.8,0,3.2,4.6,`#c8453d`),e.box(2,2.6,.2,0,.6,4.05,`#8a3a2a`),e.anim(X.gira,0,15,0),e.add(new sp(.75).scale(1,1.3,.4),`#ffe27a`,2,0,15.3,0),e.anim()},castillo:e=>{e.box(10.8,6,10.8,0,0,0,`#c4e8f8`),e.box(11.2,.6,11.2,0,6,0,f2);for(let t=-2;t<=2;t++)for(let n of[-5.1,5.1])e.box(1.1,1,.8,t*2.3,6.6,n,`#dff4fd`),e.box(.8,1,1.1,n,6.6,t*2.3,`#dff4fd`);for(let t of[-4.6,4.6])for(let n of[-4.6,4.6])e.cyl(1.3,1.5,11+(t>0?2.5:0),8,t,0,n,p2),v2(e,1.8,3.8,8,t,11+(t>0?2.5:0),n,`#ffffff`,1);e.cyl(2.6,3.2,12,10,0,6,0,`#d5effb`),e.cyl(3,3,.7,10,0,17.6,0,f2),v2(e,3.3,7,10,0,18.3,0,`#ffffff`,1),e4(e,1.8,1,0,25.4,0,`#ff5a7a`),e.box(2.8,4,.3,0,0,5.4,`#5a9cc8`),_2(8,2.95,(t,n)=>e.box(.5,1.4,.5,t,12,n,`#fff3b0`,2)),_2(9,5.4,(t,n,r)=>{e.anim(X.parpadea,0,0,0,r/9),e.ball(.2,t,7.8,n,`#ffffff`,2)}),e.anim()},abeto:e=>{e.cyl(9,9.3,.7,20,0,0,0,f2),e.cyl(7.6,7.9,.5,20,0,.7,0,`#d8455a`),e.cyl(1.2,1.4,3,9,0,1,0,Y);let t=[`#ff4d5e`,`#ffd84a`,`#4fc3ff`,`#ff8ad0`,`#ffffff`];[[6.6,5.4,2.6],[5.4,5,6.2],[4.1,4.4,9.8],[2.8,3.8,13]].forEach(([n,r,i],a)=>{e.cyl(.25,n,r,12,0,i,0,a&1?`#3a9a5a`:`#2f8a52`),e.cyl(n*.72,n*1.02,.35,12,0,i-.05,0,`#eafaf2`),_2(9-a*2,n*.93,(n,r,o)=>{e.anim(X.parpadea,0,0,0,(o*.37+a*.2)%1),e.ball(.46-a*.05,n,i+.55,r,t[(o+a)%5],2)}),e.anim()}),e.anim(X.gira,0,17.6,0);for(let t of[0,1.05,2.1])e.add(new G(.6,3,.5).rotateZ(t),`#ffe45c`,2,0,18,0);e.anim(),_2(9,5.9,(n,r,i)=>{e.box(1.5,1.2,1.5,n,1.2,r,t[i%4]),e.box(1.54,1.24,.3,n,1.2,r,`#fff6e6`),e.box(.5,.3,.5,n,2.4,r,`#fff6e6`)})},pino:e=>{e.anim(X.viento),e.cyl(.16,.2,.8,6,0,0,0,Y),[[1.05,1.5,.65],[.85,1.35,1.5],[.6,1.2,2.3]].forEach(([t,n,r])=>{v2(e,t,n,8,0,r,0,`#ffffff`,1),v2(e,t*.62,n*.62,8,0,r+n*.4,0,f2)}),e.anim()},bolanieve:e=>{e.ball(.42,0,.36,0,f2),e.ball(.26,.36,.2,.16,`#eef7ff`),e.ball(.22,-.32,.18,-.14,`#e2f1fd`)},regalo:e=>{e.box(.56,.5,.56,0,0,0,`#ffffff`,1),e.box(.6,.1,.6,0,.44,0,`#ffffff`,1),e.box(.12,.56,.62,0,0,0,`#fff6e6`),e.box(.62,.56,.12,0,0,0,`#fff6e6`);for(let t of[-1,1])e.add(new G(.22,.12,.12).rotateZ(t*.6),`#fff6e6`,0,t*.11,.63,0)},baston:e=>{for(let t=0;t<5;t++)e.cyl(.06,.06,.13,6,0,t*.13,0,t&1?`#ffffff`:`#ff4d5e`);e.add(new dp(.13,.06,5,8,Math.PI),`#ff4d5e`,0,.13,.65,0),e.cyl(.06,.06,.08,6,.26,.58,0,`#ffffff`)},muneco:e=>{e.ball(.5,0,.45,0,f2),e.ball(.37,0,1.08,0,f2),e.ball(.27,0,1.55,0,f2),e.add(new K(.01,.06,.34,5).rotateX(Math.PI/2),`#ff8a3c`,0,0,1.56,.4);for(let t of[-.1,.1])e.ball(.04,t,1.64,.24,`#22202c`);e.box(.5,.12,.5,0,1.28,0,`#e63b3b`),e.box(.14,.4,.08,.16,.98,.34,`#e63b3b`),e.cyl(.32,.32,.05,10,0,1.75,0,`#22202c`),e.cyl(.2,.2,.3,10,0,1.78,0,`#22202c`);for(let t of[-1,1])e.anim(t>0?X.saluda:0,t*.33,1.15,0),e.add(new G(.55,.05,.05).rotateZ(t*.5),Y,0,t*.55,1.28,0);e.anim()},farolito:e=>{for(let t=0;t<7;t++)e.cyl(.09,.09,.42,7,0,t*.42,0,t&1?`#ffffff`:`#ff4d5e`);e.cyl(.24,.26,.2,8,0,0,0,f2),e.box(.44,.5,.44,0,2.9,0,`#ffe08a`,2),e.add(new K(.06,.42,.26,4).rotateY(Math.PI/4),f2,0,0,3.52,0),e.box(.5,.16,.12,0,2.6,.12,`#3fa55a`)},reno:e=>w2(e,0,0,`#ffffff`,1,!0),esquis:e=>{for(let t of[-1,1])e.add(new G(.16,1.7,.05).rotateZ(t*.22),`#ffffff`,1,t*.18,.85,0),e.add(new G(.04,1.4,.04).rotateZ(t*-.16),d2,0,t*.42,.7,.05);e.box(.9,.16,.3,0,0,0,f2)},iglu:e=>{e.add(new up(2.35,12,6,0,g2,0,Math.PI/2),`#eaf7ff`,0,0,0,0);for(let[t,n]of[[.6,2.32],[1.2,2.06],[1.75,1.62]])e.cyl(n,n,.06,12,0,t,0,`#b9dcf0`);e.add(new K(.95,.95,1.1,10,1,!1,-Math.PI/2,Math.PI).rotateX(-Math.PI/2),`#dff1fc`,0,0,0,2.2),e.add(new K(.66,.66,.06,10,1,!1,-Math.PI/2,Math.PI).rotateX(-Math.PI/2),`#3a5a86`,0,0,0,2.75),e.cyl(2.5,2.6,.16,14,0,0,0,f2)},pinguino:e=>{e.add(new op(.28,1).scale(1,1.35,.95),`#2f3548`,0,0,.42,0),e.add(new op(.23,1).scale(.95,1.3,.7),`#ffffff`,0,0,.38,.11),e.ball(.18,0,.8,.02,`#2f3548`),e.add(new K(.01,.06,.16,5).rotateX(Math.PI/2),`#ff9a2e`,0,0,.78,.25);for(let t of[-1,1])e.ball(.035,t*.08,.86,.17,`#ffffff`),e.anim(t>0?X.brazo:X.brazo2,t*.26,.6,0),e.box(.06,.34,.16,t*.3,.28,0,`#2f3548`),e.anim(t>0?X.pierna:X.pierna2,t*.11,.12,0),e.box(.14,.06,.24,t*.11,0,.06,`#ff9a2e`);e.anim(),e.box(.34,.09,.34,0,.64,.02,`#e63b3b`)},abrigado:e=>{C2(e,`#3b4a6b`,`#ffffff`,1),e.cyl(.18,.27,.22,8,0,1.32,0,`#ffffff`,1),e.cyl(.28,.28,.09,8,0,1.28,0,f2),e.ball(.09,0,1.6,0,f2),e.box(.38,.14,.36,0,.95,0,`#ffd45c`),e.box(.12,.34,.06,.1,.65,.17,`#ffd45c`)},aerocoche:e=>{e.box(3.1,.45,1.35,0,.45,0,`#ffffff`,1),e.add(new K(.7,.95,.5,4).rotateY(Math.PI/4).scale(1.35,1,.75),`#7fe8ff`,0,-.1,1.12,0),e.box(3.14,.1,1.4,0,.6,0,`#5ff2ff`,2),e.box(2.3,.1,.9,0,.3,0,`#5ff2ff`,2),e.box(.08,.16,1.1,1.56,.7,0,`#ffffff`,2),e.box(.1,.16,1.1,-1.56,.7,0,`#ff3d7a`,2);for(let t of[-.6,.6])e.add(new G(.7,.3,.06),`#ffffff`,1,-1.25,1.05,t);r4(e)},aerobus:e=>{e.box(4.7,1.5,1.7,0,.6,0,`#ffffff`,1),e.box(4.74,.6,1.74,0,1.2,0,`#8ff4ff`,2);for(let t of[-1.5,-.5,.5,1.5])e.box(.12,.64,1.78,t,1.18,0,`#ffffff`,1);e.box(4.4,.12,1.3,0,.44,0,`#ff5ad0`,2),e.box(4.3,.2,1.4,0,2.1,0,m2),e.box(1.6,.3,.9,-.8,2.3,0,h2),e.box(.08,.2,1.4,2.36,.8,0,`#ffffff`,2),e.box(.08,.2,1.4,-2.36,.8,0,`#ff3d7a`,2),r4(e)},carguero:e=>{e.box(3.8,1.9,1.85,-.9,.7,0,m2);for(let t of[-2.3,-1.1,.1])e.box(.14,1.94,1.9,t,.7,0,`#ffb52e`,2);e.box(1.5,1.3,1.7,1.95,.7,0,`#ffffff`,1),e.box(.6,.5,1.5,2.45,1.35,0,`#8ff4ff`,2),e.box(5.2,.14,1.2,0,.5,0,`#5ff2ff`,2);for(let t of[-2,1.8])for(let n of[-.85,.85])e.cyl(.32,.4,.4,8,t,.25,n,h2)},cupula:e=>{e.cyl(2.5,2.6,.7,14,0,0,0,m2),e.cyl(2.54,2.54,.14,14,0,.5,0,`#ffffff`,3),e.add(new up(2.3,12,6,0,g2,0,Math.PI/2),`#6f8fd8`,0,0,.7,0);for(let t=0;t<3;t++)e.add(new dp(2.33,.06,4,16,Math.PI).rotateY(t/3*Math.PI),`#ffffff`,3,0,.7,0);e.box(1.1,1.6,.6,0,0,2.25,h2),e.box(.8,1.35,.1,0,.1,2.56,`#8ff4ff`,2),e.cyl(.05,.05,1,5,0,3,0,h2),e.anim(X.parpadea),e.ball(.16,0,4,0,`#ff3d7a`,2),e.anim()},modulo:e=>{for(let t=0;t<4;t++){let n=t&1?.35:-.35;e.box(5.8,2,5.8,n,.5+t*2.3,-n,t&1?`#3b3a6e`:m2),e.box(5.86,.5,5.86,n,1.3+t*2.3,-n,`#ffffff`,3)}e.box(6.6,.5,6.6,0,0,0,h2),e.box(5.4,.3,5.4,0,9.6,0,h2),e.box(1.6,2,.2,0,.5,3.3,`#8ff4ff`,2),e.anim(X.gira,1.2,10,1),e.add(new K(1,.2,.4,10).rotateX(.7),`#dfe4ff`,0,1.2,10.7,1),e.anim(),e.cyl(.08,.08,.8,5,1.2,9.8,1,h2),e.box(.2,5,1.6,-3.4,3,1,`#ff5ad0`,2)},colmena:e=>{e.cyl(4.3,4.5,13.4,6,0,.6,0,`#35346a`),e.cyl(4.6,4.7,.6,6,0,0,0,h2);for(let t=0;t<6;t++)e.cyl(4.42,4.44,.22,6,0,1.6+t*2.1,0,`#ffffff`,3);_2(6,3.86,(t,n,r,i)=>{for(let t=0;t<5;t++)e.add(new K(.72,.72,.16,6).rotateZ(Math.PI/2).rotateY(-i),t&1?`#8ff4ff`:`#ffe27a`,2,Math.cos(i+.52)*3.85,2.7+t*2.1,Math.sin(i+.52)*3.85)}),e.cyl(3,4,1,6,0,14,0,m2),e.anim(X.gira,0,15,0),e.add(new dp(2.4,.14,5,18).rotateX(Math.PI/2),`#ff5ad0`,2,0,15.6,0),e.box(4.6,.12,.12,0,15.55,0,`#ff5ad0`,2),e.anim()},rascaneon:e=>{e.box(11,1,11,0,0,0,h2),e.box(9.8,11,9.8,0,1,0,m2),e.box(7.6,9,7.6,0,12,0,`#35346a`),e.box(5,6,5,0,21,0,m2);for(let[t,n,r]of[[9.8,2,5],[7.6,12.8,4],[5,21.8,3]])for(let i=0;i<r;i++)n4(e,t+.1,t+.1,n+i*2.05,i%2?3:2,.4);for(let[t,n,r]of[[9.8,1,11],[7.6,12,9]])for(let i of[-1,1])for(let a of[-1,1])e.box(.4,r,.4,i*t/2,n,a*t/2,`#ff5ad0`,2);e.cyl(.1,.4,5,6,0,27,0,h2),e.anim(X.parpadea),e.ball(.45,0,32,0,`#ff3d7a`,2),e.anim(X.gira,0,28,0),e.add(new dp(2.6,.18,5,20).rotateX(Math.PI/2),`#5ff2ff`,2,0,28.6,0);for(let t of[0,1])e.add(new G(5.2,.12,.12).rotateY(t*1.57),`#5ff2ff`,2,0,28.6,0);e.anim(),e.box(3.4,4.6,.2,0,5,5.1,`#ffe27a`,2),e.ball(.9,0,7.4,5.2,m2)},nave:e=>{e.cyl(9,9.2,.8,24,0,0,0,m2),e.add(new dp(8.2,.16,4,32).rotateX(Math.PI/2),`#5ff2ff`,2,0,.9,0),e.add(new dp(5.4,.12,4,28).rotateX(Math.PI/2),`#ff5ad0`,2,0,.9,0),_2(4,5.6,(t,n,r,i)=>{e.box(.7,4.6,.7,t,.6,n,h2),e.add(new G(3.4,.5,.5).rotateY(-i),h2,0,t*.72,5,n*.72)}),e.cyl(1.8,2.8,2,14,0,2.6,0,`#4a4f86`),e.cyl(3.4,1.8,3,16,0,4.6,0,`#e8ecff`),e.cyl(3.5,3.4,5.4,16,0,7.6,0,`#f4f6ff`),e.cyl(3.55,3.55,.7,16,0,9,0,`#ff5a7a`),e.cyl(.25,3.5,6,16,0,13,0,`#e8ecff`),e.cyl(.25,1.4,2.4,14,0,16.7,0,`#ff5a7a`),_2(4,3.3,(t,n,r,i)=>e.add(new G(2.6,4,.4).translate(1,0,0).rotateY(-i-.78),`#ff5a7a`,0,Math.cos(i+.78)*2.6,5.6,Math.sin(i+.78)*2.6)),_2(3,3.3,(t,n)=>e.ball(.9,t,11.4,n,`#8ff4ff`,2)),e.anim(X.fuego,0,2.8,0),e.add(new K(1.4,.1,2,10),`#5ff2ff`,2,0,1.8,0),e.anim(),_2(10,8.2,(t,n,r)=>{e.anim(X.parpadea,0,0,0,r/10),e.ball(.35,t,1.2,n,`#ffe27a`,2)}),e.anim()},arboluz:e=>{e.cyl(.1,.18,1.6,6,0,0,0,h2),e.anim(X.viento),[[1,1.2],[.8,1.9],[.5,2.6]].forEach(([t,n])=>{e.add(new sp(t).scale(1,.55,1),`#ffffff`,1,0,n+.4,0),e.add(new dp(t*.86,.045,4,4).rotateX(Math.PI/2),`#ffffff`,3,0,n+.4,0)}),e.ball(.14,0,3.5,0,`#ffffff`,3),e.anim()},cristal:e=>{for(let[t,n,r,i]of[[0,0,.95,0],[.24,.1,.6,-.35],[-.24,-.06,.7,.3],[.02,-.24,.5,0]])e.add(new K(.02,.17,r,5).rotateZ(i),`#ffffff`,t?1:3,t,r/2,n)},celda:e=>{e.cyl(.24,.26,.12,8,0,0,0,h2),e.cyl(.18,.18,.42,8,0,.12,0,`#ffffff`,3),e.cyl(.24,.24,.12,8,0,.54,0,h2)},dron:e=>{e.cyl(.14,.18,.03,8,0,0,0,`#5ff2ff`,2),e.anim(X.flota),e.ball(.2,0,.8,0,`#dfe4ff`),e.ball(.08,0,.78,.17,`#ff3d7a`,2);for(let t of[-1,1])e.box(.4,.05,.05,t*.28,.84,0,h2);for(let t of[-1,1])e.anim(X.helice,t*.44,.92,0),e.box(.42,.03,.07,t*.44,.92,0,`#ffffff`,3);e.anim()},maquina:e=>{e.box(.95,1.65,.7,0,0,0,`#ffffff`,1),e.box(.75,.75,.06,0,.75,.36,`#8ff4ff`,2);for(let t=0;t<6;t++)e.box(.16,.24,.05,-.22+t%3*.22,.82+Math.floor(t/3)*.33,.4,[`#ff5a7a`,`#ffe27a`,`#5fe07a`][t%3]);e.box(.75,.14,.06,0,.3,.36,m2),e.anim(X.parpadea),e.box(.8,.16,.08,0,1.52,.35,`#ff5ad0`,2),e.anim()},laser:e=>{e.cyl(.22,.26,.3,6,0,0,0,h2),e.box(.12,3.6,.12,0,.2,0,m2),e.box(.05,3.2,.14,0,.4,0,`#5ff2ff`,2),e.box(1.2,.1,.3,.45,3.75,0,m2),e.box(1.1,.06,.24,.45,3.69,0,`#ffffff`,3)},terminal:e=>{e.cyl(.2,.22,.1,8,0,0,0,h2),e.box(.2,.9,.16,0,.1,0,m2),e.anim(X.flota),e.add(new G(.75,.5,.05).rotateX(-.25),`#ffffff`,3,0,1.15,.06),e.anim()},aeromoto:e=>{e.box(1.5,.22,.24,0,.42,0,`#ffffff`,1),e.add(new G(.7,.3,.26).rotateZ(.3),`#ffffff`,1,.45,.68,0),e.box(.6,.1,.28,-.3,.66,0,m2),e.box(1.3,.07,.3,0,.36,0,`#ff5ad0`,2);for(let t of[-.6,.6])e.add(new dp(.24,.06,5,10).rotateX(Math.PI/2),`#5ff2ff`,2,t,.24,0);e.box(.06,.06,.6,.4,.95,0,h2),r4(e)},portal:e=>{e.box(3.4,.25,1,0,0,0,h2);for(let t of[-1.5,1.5])e.box(.3,1.2,.5,t,.2,0,m2);e.add(new dp(1.25,.14,6,20),`#e8ecff`,0,0,1.6,0),e.anim(X.aspas,0,1.6,0);for(let t=0;t<6;t++)e.add(new G(.24,1,.05).translate(0,.55,0).rotateZ(t/6*g2),t&1?`#ff5ad0`:`#5ff2ff`,2,0,1.6,0);e.anim()},reactor:e=>{e.cyl(2.5,2.6,.5,16,0,0,0,m2),e.cyl(2.2,2.2,.06,16,0,.5,0,`#48ffd0`,2),e.cyl(.8,1,.8,10,0,.5,0,h2),e.anim(X.flota),e.ball(.62,0,2.1,0,`#8ffff0`,2);for(let t of[.5,-.5])e.anim(X.gira,0,2.1,0),e.add(new dp(1.2,.07,4,18).rotateX(Math.PI/2+t),`#ff5ad0`,2,0,2.1,0);e.anim(),_2(4,2,(t,n)=>{e.box(.3,1.2,.3,t,.4,n,h2),e.ball(.18,t,1.7,n,`#ffe27a`,2)})},holograma:e=>{e.box(2.8,.3,.7,0,0,0,m2);for(let t of[-1.2,1.2])e.box(.16,4.8,.16,t,0,0,h2);e.box(2.5,.1,.3,0,.3,0,`#5ff2ff`,2),e.anim(X.parpadea);for(let t=0;t<6;t++)e.box(2.2,.08,.08,0,1.1+t*.62,0,`#ffffff`,3);e.anim(X.gira,0,2.8,0),e.add(new dp(.85,.16,5,16),`#ff9a4a`,2,0,2.8,0),e.ball(.4,0,2.8,0,`#2a1240`),e.anim()},perrobot:e=>{e.box(.24,.22,.56,0,.28,0,`#dfe4ff`),e.box(.26,.06,.5,0,.36,0,`#ffffff`,3);for(let t of[-.2,.2])for(let n of[-.08,.08])e.anim(n*t>0?X.pierna:X.pierna2,n,.3,t),e.box(.07,.3,.08,n,0,t,h2);e.anim(),e.box(.26,.24,.24,0,.5,.36,`#dfe4ff`),e.box(.2,.08,.04,0,.6,.49,`#5ff2ff`,2);for(let t of[-.1,.1])e.box(.05,.14,.05,t,.72,.32,h2);e.anim(X.cola,0,.45,-.28),e.box(.05,.05,.28,0,.45,-.4,`#ff5ad0`,2),e.anim()},robot:e=>{C2(e,h2,`#ffffff`,1,`#dfe4ff`,!0),e.box(.42,.38,.36,0,1.04,0,`#dfe4ff`),e.box(.32,.14,.04,0,1.2,.18,`#5ff2ff`,2),e.box(.2,.2,.04,0,.7,.15,`#ffe27a`,2),e.box(.04,.18,.04,0,1.42,0,h2),e.anim(X.parpadea),e.ball(.07,0,1.64,0,`#ff3d7a`,2),e.anim()}},a4=[`#5ff2ff`,`#ff5ad0`,`#ffe27a`,`#8a7dff`,`#5fffa8`],o4={carreta:[`#c8553d`,`#4f8fa8`,`#d99a3c`],diligencia:[`#b8403a`,`#2f7f74`,`#d9902e`],cabana:[`#b8583a`,`#7a8a4a`,`#a06a3e`],salon:[`#e8a05a`,`#d9785a`,`#8fb8a8`,`#f0cf8a`],banco:[`#f0d8a8`,`#e0a888`,`#c8d0b0`],campanario:[`#fff1dc`,`#f7dcc0`],cactus:[`#5fae5a`,`#4f9a54`,`#7abf5e`],biznaga:[`#ff6fa8`,`#ffd84a`,`#ff8f4a`],caballo:[`#9a6238`,`#e8dccb`,`#5a4032`,`#c98d54`],vaquero:[`#c8553d`,`#4f8fc8`,`#f0d8a8`,`#6a9a5a`,`#d99a3c`],barca:[`#e8604c`,`#3f9ed0`,`#ffc93c`,`#5ab586`],velero:[`#a8623a`,`#c8453d`,`#3a6fa8`],choza:[`#d9b25e`,`#c79a4a`,`#b8a860`],taberna:[`#c8553d`,`#3f7fa8`,`#7a5a8a`],galeon:[`#9a5a34`,`#7f4a30`,`#a8483a`],fuerte:[`#e2504a`,`#3f8fc4`,`#e0902e`],palmera:[`#4fae56`,`#6cc25c`,`#3f9a5e`],bandera:[`#22202c`,`#a8283a`,`#2a3a6a`],hamaca:[`#ff6b5e`,`#42b3e8`,`#ffb52e`],pirata:[`#e8483c`,`#f4f4f4`,`#3f8fc4`,`#ffc93c`,`#7a5ac0`],trineo:[`#d8303e`,`#2f8f56`],quitanieves:[`#ff8a2e`,`#ffc02e`],chalet:[`#b8703f`,`#c8553d`,`#8a5a3a`],posada:[`#f3dcb8`,`#e8b48a`,`#d8928a`],hotel:[`#d8656a`,`#e8b06a`,`#7fa8d0`],castillo:[`#5a8fe0`,`#8a7de0`],pino:[`#2f8a52`,`#3a9a5a`,`#2a7a5a`],regalo:[`#ff4d5e`,`#42a0e8`,`#4fc06a`,`#ffc93c`,`#c77dff`],reno:[`#a8713f`,`#8a5a34`,`#c08a54`],esquis:[`#ff5f7e`,`#3a9be8`,`#ffc93c`],abrigado:[`#e8483c`,`#3a9be8`,`#50c08a`,`#ff8fc0`,`#8a6be0`],aerocoche:[`#ff4d8a`,`#3a7bff`,`#ffb52e`,`#e8ecff`,`#7a5aff`],aerobus:[`#6a5aff`,`#ff4d8a`,`#20b8a8`],carguero:[`#ff8a3c`,`#4a8aff`],cupula:a4,modulo:a4,colmena:a4,rascaneon:a4,arboluz:[`#38e0b0`,`#ff6fd0`,`#7a8aff`],cristal:a4,celda:[`#5fffa8`,`#ffe27a`,`#5ff2ff`],dron:a4,maquina:[`#ff4d6e`,`#3a7bff`,`#8a5aff`],laser:a4,terminal:[`#5ff2ff`,`#5fffa8`],aeromoto:[`#ff4d8a`,`#3a7bff`,`#ffb52e`],holograma:[`#5ff2ff`,`#ff5ad0`],perrobot:a4,robot:[`#8a93d8`,`#ff7a9a`,`#ffc45a`,`#5ad0c0`,`#e8ecff`]},X={viento:1,pierna:2,pierna2:3,brazo:4,brazo2:5,gira:6,aspas:7,eje:8,flota:9,fuego:10,parpadea:11,bandera:12,cola:13,pendulo:14,humo:15,rueda:16,vela:17,agua:18,helice:19,remo:20,tapa:21,saluda:22,ala:23,ala2:24,pata:25,pata2:26},s4=class{pos=[];nor=[];col=[];tin=[];ani=[];cur=[0,0,0,0];anim(e=0,t=0,n=0,r=0,i=0){return this.cur=[t,n,r,e+i*.9],this}whole(e){for(let t=3;t<this.ani.length;t+=4)this.ani[t]||(this.ani[t]=e);return this}turn(e){let t=Math.cos(e),n=Math.sin(e);for(let[e,r]of[[this.pos,3],[this.nor,3],[this.ani,4]])for(let i=0;i<e.length;i+=r){let r=e[i],a=e[i+2];e[i]=t*r+n*a,e[i+2]=t*a-n*r}return this}add(e,t,n=0,r=0,i=0,a=0,o=0){let s=e.index?e.toNonIndexed():e;o&&s.rotateY(o),s.translate(r,i,a),s.deleteAttribute(`normal`),s.computeVertexNormals();let c=new W(t),l=s.attributes.position,u=s.attributes.normal;for(let e=0;e<l.count;e++)this.pos.push(l.getX(e),l.getY(e),l.getZ(e)),this.nor.push(u.getX(e),u.getY(e),u.getZ(e)),this.col.push(c.r,c.g,c.b),this.tin.push(n),this.ani.push(...this.cur);return e.dispose(),s.dispose(),this}box(e,t,n,r,i,a,o,s=0){return this.add(new G(e,t,n),o,s,r,i+t/2,a)}cyl(e,t,n,r,i,a,o,s,c=0){return this.add(new K(e,t,n,r),s,c,i,a+n/2,o)}ball(e,t,n,r,i,a=0){return this.add(new op(e,1),i,a,t,n,r)}build(){let e=new Cc;return e.setAttribute(`position`,new lc(this.pos,3)),e.setAttribute(`normal`,new lc(this.nor,3)),e.setAttribute(`aCol`,new lc(this.col,3)),e.setAttribute(`aTint`,new lc(this.tin,1)),e.setAttribute(`aAnim`,new lc(this.ani,4)),e}},c4=`#4d7fa8`,l4=`#e9e2d4`;function u4(e,t,n,r,i,a,o=0,s=0){e.box(t,r,n,o,a,s,`#ffffff`,1);let c=r/i;for(let r=0;r<i;r++)e.box(t+.08,c*.42,n+.08,o,a+r*c+c*.32,s,c4);for(let i of[-1,-.33,.33,1])for(let c of[-1,1])e.box(.55,r,.12,o+i*(t/2-.2),a,s+c*(n/2+.05),`#ffffff`,1),e.box(.12,r,.55,o+c*(t/2+.05),a,s+i*(n/2-.2),`#ffffff`,1)}var d4=(e,t,n=0,r=0)=>e.rotateX(t).rotateZ(r).rotateY(n),f4=(e,t,n,r,i=.12,a=`#2b2d38`,o=`#c9ced8`)=>{e.anim(X.eje,n,t,r),e.add(d4(new K(t,t,i,10),Math.PI/2),a,0,n,t,r),e.box(t*1.6,t*.22,i+.05,n,t*.89,r,o),e.add(d4(new K(t*.5,t*.5,i+.04,8),Math.PI/2),o,0,n,t,r),e.anim()},p4=(e,t,n,r,i,a=`#e8604c`)=>{for(let o=0;o<i;o++)e.add(new G(t/i,.1,.9).rotateX(.35),o&1?`#fff6e6`:a,0,-t/2+t/i*(o+.5),n,r)},m4={cono:e=>{e.box(.6,.08,.6,0,0,0,`#e8641b`),e.cyl(.05,.24,.7,8,0,.08,0,`#ff7a22`),e.cyl(.13,.19,.2,8,0,.32,0,`#ffffff`)},flor:e=>{e.anim(X.viento),e.cyl(.03,.03,.45,5,0,0,0,`#3f9b46`),e.ball(.23,0,.55,0,`#ffffff`,1),e.ball(.1,0,.75,0,`#ffd84a`),e.box(.35,.06,.12,0,.15,0,`#4fb356`)},hidrante:e=>{e.cyl(.18,.22,.6,8,0,0,0,`#e63b3b`),e.ball(.19,0,.62,0,`#f45a4e`),e.box(.62,.15,.15,0,.34,0,`#ffd45c`)},persona:e=>{for(let[t,n,r]of[[-.11,X.pierna,X.brazo2],[.11,X.pierna2,X.brazo]])e.anim(n,t,.45,0),e.box(.15,.45,.18,t,0,0,`#3b4a6b`),e.anim(r,t*2.6,.95,0),e.box(.12,.42,.16,t*2.6,.55,0,`#ffffff`,1),e.box(.11,.12,.14,t*2.6,.43,0,`#f0b98d`);e.anim(),e.box(.46,.55,.28,0,.45,0,`#ffffff`,1),e.ball(.24,0,1.22,0,`#f0b98d`),e.box(.38,.13,.38,0,1.33,0,`#4a2f25`)},banca:e=>{e.box(1.4,.1,.45,0,.36,0,`#b5713c`),e.box(1.4,.35,.09,0,.5,-.22,`#c98548`),e.box(.1,.36,.4,-.55,0,0,`#4a4f5c`),e.box(.1,.36,.4,.55,0,0,`#4a4f5c`)},bote:e=>{e.box(1,.95,.75,0,.1,0,`#2fa36b`),e.box(1.1,.14,.85,0,1.05,0,`#25855a`),e.box(.9,.1,.6,0,0,0,`#333844`)},arbol:e=>{e.cyl(.14,.2,1.2,6,0,0,0,`#8a5a38`),e.anim(X.viento),e.ball(1.02,0,1.9,0,`#ffffff`,1),e.ball(.7,.2,2.8,.1,`#ffffff`,1),e.ball(.55,-.6,1.6,.55,`#f0ffe0`,1)},farola:e=>{e.cyl(.2,.26,.3,8,0,0,0,`#3a4356`),e.cyl(.07,.09,3.7,6,0,.2,0,`#4c576e`),e.box(1.1,.1,.12,0,3.8,0,`#4c576e`),e.box(.42,.24,.34,.5,3.6,0,`#fff0a0`),e.box(.42,.24,.34,-.5,3.6,0,`#fff0a0`)},coche:e=>{e.box(3.2,.55,1.45,0,.32,0,`#ffffff`,1),e.box(1.7,.5,1.25,-.15,.87,0,c4),e.box(1.5,.1,1.28,-.15,1.34,0,`#ffffff`,1);for(let t of[-1,1])for(let n of[-.68,.68])f4(e,.31,t,n,.2);for(let t of[-.5,.5])e.box(.08,.18,.3,1.6,.56,t,`#fff3b8`),e.box(.08,.18,.3,-1.6,.56,t,`#e2362f`);e.box(.1,.16,1.5,1.6,.28,0,`#4a4f5c`),e.box(.1,.16,1.5,-1.6,.28,0,`#4a4f5c`),e.box(.14,.14,1.75,.6,.85,0,`#ffffff`,1),e.box(.05,.14,.45,-1.64,.36,0,`#f7f7f7`)},bus:e=>{e.box(4.8,2,1.9,0,.4,0,`#ffffff`,1),e.box(4.86,.75,1.96,0,1.3,0,c4);for(let t of[-1.6,0,1.6])e.box(.18,.8,2,t,1.28,0,`#ffffff`,1);e.box(4.4,.15,1.6,0,2.4,0,l4);for(let t of[-1.5,1.5])for(let n of[-.92,.92])f4(e,.42,t,n,.2);e.box(.06,.32,1.3,2.42,2.06,0,`#22222c`),e.box(.08,.14,1,2.42,2.15,0,`#ffd84a`);for(let t of[-.7,.7])e.box(.08,.2,.32,2.42,.6,t,`#fff3b8`),e.box(.08,.2,.32,-2.42,.6,t,`#e2362f`);e.box(1.1,.25,.9,-.8,2.5,0,`#c9ced8`)},casa:e=>{e.box(5,2.6,4.2,0,0,0,`#fff1d8`),e.add(new K(.02,3.95,2.1,4),`#ffffff`,1,0,3.6,0,Math.PI/4),e.box(.9,1.7,.1,0,0,2.12,`#8a5233`);for(let t of[-1.6,1.6])e.box(1.05,.95,.1,t,1,2.12,`#ffffff`),e.box(.85,.75,.12,t,1.1,2.13,c4);e.box(.55,1.4,.55,1.4,3.3,-.6,`#b8614a`),e.box(.7,.14,.7,1.4,4.65,-.6,`#8a4636`),e.box(5.2,.25,4.4,0,0,0,`#b9b2a6`),e.box(1.5,.2,.7,0,0,2.4,`#cfc6b6`),e.box(1.5,.1,.8,0,1.95,2.45,`#ffffff`,1),e.ball(.06,.3,.9,2.2,`#ffd84a`);for(let t of[-1.6,1.6]){e.box(1.15,.2,.25,t,.85,2.2,`#8a5233`);for(let n of[-.32,0,.32])e.ball(.13,t+n,1.12,2.24,n?`#ff6fa8`:`#ffd84a`)}for(let t of[-2.53,2.53])e.box(.08,.95,1.1,t,1,-.3,`#ffffff`),e.box(.1,.75,.9,t,1.1,-.3,c4)},edificio:e=>{u4(e,6.4,6.4,8.6,4,.6),e.box(6.7,.6,6.7,0,0,0,`#6e7688`),e.box(6.8,.4,6.8,0,9.2,0,l4),e.box(1.8,.9,1.8,1.4,9.6,-1.2,`#aeb6c2`),e.box(1.6,1.8,.1,0,0,3.36,`#38445c`),e.box(.06,1.7,.14,0,0,3.38,`#e9e2d4`),p4(e,3.4,2.25,3.6,6),e.cyl(.04,.04,2,4,-2.2,9.6,-2,`#5b6377`),e.box(1,.06,.06,-2.2,11.2,-2,`#5b6377`);for(let t of[3.4,5.6])for(let n of[-1.8,1.8])e.box(1.5,.12,.6,n,t,3.5,`#d8d2c4`),e.box(1.5,.45,.06,n,t+.1,3.78,`#5b6377`);e.box(1.3,.12,1.3,-1.6,9.6,1.4,`#6cb35f`),e.ball(.35,-1.8,9.95,1.3,`#4f9b4a`)},bloque:e=>{u4(e,8.4,8.4,13.2,6,.8),e.box(8.8,.8,8.8,0,0,0,`#5f687c`),e.box(8.9,.5,8.9,0,14,0,l4),e.cyl(1.1,1.1,1.6,10,-2,14.5,1.6,`#c57a4d`),e.box(2.4,1,2,2,14.5,-1.8,`#aeb6c2`),e.add(new K(.05,1.25,.6,10),`#8f5434`,0,-2,16.4,1.6),e.box(6.8,2.2,.1,0,.1,4.42,c4);for(let t of[-2.2,0,2.2])e.box(.16,2.2,.16,t,.1,4.44,`#ffffff`);p4(e,7,2.6,4.75,10,`#3f8fc4`),e.box(3.4,.8,.16,0,3,4.4,`#22304a`),e.box(2.8,.3,.2,0,3.25,4.42,`#ffd84a`)},torre:e=>{u4(e,10.6,10.6,17,7,1),e.box(11.2,1,11.2,0,0,0,`#525b70`),e.box(11,.5,11,0,18,0,l4),u4(e,7.4,7.4,8,3,18.5),e.box(7.8,.5,7.8,0,26.5,0,l4),e.cyl(.08,.2,4,5,0,27,0,`#e2504a`),e.anim(X.parpadea),e.ball(.28,0,31,0,`#ff6b5e`,2),e.anim(),e.box(5,2.8,.14,0,.1,5.62,`#2f4a68`),e.box(5.6,.3,1.5,0,3,6.1,l4);for(let t of[-2.5,2.5])e.cyl(.13,.13,3,6,t,0,6.6,`#f3efe6`);for(let[t,n]of[[-4.6,4.6],[4.6,4.6],[-4.6,-4.6],[4.6,-4.6]])e.ball(.55,t,18.9,n,`#5cae58`);e.cyl(1.5,1.5,.15,14,1.6,27,1.4,`#59637a`),e.cyl(1.1,1.1,.17,14,1.6,27,1.4,`#ffd84a`),e.box(1.5,.9,1.2,-2.2,27,-2,`#aeb6c2`)},monumento:e=>{e.cyl(8.8,9.3,.9,20,0,0,0,`#d9c9a8`),e.cyl(7,7.4,.9,20,0,.9,0,`#e8dabd`),e.cyl(4.4,4.9,2.4,8,0,1.8,0,`#cdb88f`),e.cyl(1.7,2.6,11,4,0,4.2,0,`#f3e8d0`),e.cyl(.05,1.75,2.2,4,0,15.2,0,`#ffc93c`),e.ball(.8,0,18.2,0,`#ffd95e`);for(let t=0;t<6;t++){let n=t/6*Math.PI*2;e.cyl(.35,.45,2.6,6,Math.cos(n)*6,1.8,Math.sin(n)*6,`#f3e8d0`),e.ball(.55,Math.cos(n)*6,4.7,Math.sin(n)*6,`#ffc93c`)}for(let t=0;t<12;t++){let n=(t+.5)/12*Math.PI*2;e.ball(.5,Math.cos(n)*8.1,1.1,Math.sin(n)*8.1,t&1?`#5cae58`:`#ff7fae`)}for(let[t,n,r]of[[0,4.35,0],[0,-4.35,0],[4.35,0,1],[-4.35,0,1]])e.box(r?.2:1.8,1.1,r?1.8:.2,t,2.4,n,`#a98f5c`)},arbusto:e=>{e.anim(X.viento),e.ball(.46,0,.34,0,`#ffffff`,1),e.ball(.32,.3,.28,.14,`#eaffdc`,1),e.ball(.3,-.27,.25,-.12,`#e2f5d4`,1);for(let[t,n,r]of[[.1,.78,.15],[-.25,.55,.25],[.4,.5,.35]])e.ball(.07,t,n,r,`#ff8fb8`)},buzon:e=>{e.box(.38,.12,.38,0,0,0,`#2c3550`),e.box(.42,.72,.38,0,.12,0,`#ffffff`,1),e.add(d4(new K(.21,.21,.38,10),Math.PI/2),`#ffffff`,1,0,.84,0),e.box(.28,.06,.04,0,.68,.2,`#1c2030`),e.box(.22,.14,.03,0,.4,.2,`#fff6e6`)},semaforo:e=>{e.cyl(.13,.18,.25,8,0,0,0,`#3a4356`),e.cyl(.06,.07,3,6,0,.1,0,`#4c576e`),e.box(.4,1.05,.34,0,2.55,0,`#22283a`),[`#ff4d43`,`#ffc93c`,`#4bd37b`].forEach((t,n)=>{e.anim(X.parpadea,0,0,0,n/3),e.ball(.13,0,3.4-n*.32,.16,t,2),e.anim(),e.box(.32,.04,.16,0,3.52-n*.32,.24,`#22283a`)}),e.box(.3,.36,.2,0,1.6,.06,`#ffd84a`)},bici:e=>{for(let t of[-.5,.5])e.add(new dp(.3,.045,4,14),`#2b2d38`,0,t,.34,0),e.box(.55,.02,.02,t,.33,0,`#c9ced8`),e.box(.02,.55,.02,t,.07,0,`#c9ced8`);e.add(new G(.62,.06,.06).rotateZ(.5),`#ffffff`,1,-.05,.5,0),e.box(.62,.06,.06,.08,.68,0,`#ffffff`,1),e.add(new G(.06,.6,.06).rotateZ(.25),`#ffffff`,1,.43,.6,0),e.add(new G(.06,.55,.06).rotateZ(.25),`#ffffff`,1,-.2,.58,0),e.box(.28,.07,.15,-.27,.84,0,`#2b2d38`),e.box(.06,.06,.5,.36,.9,0,`#2b2d38`)},moto:e=>{f4(e,.3,-.6,0,.16),f4(e,.3,.6,0,.16),e.box(.75,.28,.3,-.05,.35,0,`#ffffff`,1),e.box(.6,.22,.34,-.5,.58,0,`#ffffff`,1),e.box(.62,.1,.3,-.35,.78,0,`#2b2d38`),e.add(new G(.16,.8,.34).rotateZ(.3),`#ffffff`,1,.45,.68,0),e.box(.07,.07,.66,.33,1,0,`#2b2d38`),e.ball(.12,.53,.88,0,`#fff3b8`),e.box(.32,.3,.36,-.78,.82,0,`#4a4f5c`)},mesa:e=>{e.cyl(.32,.35,.08,10,0,0,0,`#5b6377`),e.cyl(.04,.04,2.1,5,0,0,0,`#d8d2c4`),e.cyl(.55,.55,.07,12,0,.68,0,`#fff6e6`);for(let t=0;t<8;t++)e.add(new K(.03,1.08,.5,1,1,!1,t/8*Math.PI*2,Math.PI/4),t&1?`#fff6e6`:`#ffffff`,t&1?0:1,0,2.1,0);for(let t of[-.8,.8])e.box(.36,.06,.36,t,.42,0,`#c98548`),e.box(.06,.42,.3,t,0,0,`#8a5a38`),e.box(.06,.42,.36,t*1.2,.46,0,`#c98548`);e.ball(.07,.15,.8,.12,`#e63b3b`)},puesto:e=>{e.box(2.2,.8,1.1,0,.3,0,`#ffffff`,1),e.box(2.3,.08,1.25,0,1.1,0,`#fff6e6`);for(let t of[-.7,.7])for(let n of[-.6,.6])f4(e,.26,t,n,.1);for(let t of[-1,1])for(let n of[-.5,.5])e.box(.07,1.1,.07,t,1.15,n,`#8a5a38`);for(let t=0;t<8;t++)e.box(.3125,.12,1.6,-1.25+.3125*(t+.5),2.25,0,t&1?`#fff6e6`:`#ffffff`,t&1?0:1);[`#ff8f4a`,`#e63b3b`,`#8fd04f`,`#ffd84a`,`#ff8f4a`,`#e63b3b`].forEach((t,n)=>e.ball(.15,-.8+n*.32,1.27,.25-(n&1)*.35,t))},parada:e=>{e.box(3.4,.08,1.1,0,0,0,`#9aa1b0`);for(let t of[-1.55,1.55])e.box(.1,2.3,.1,t,0,-.45,`#4c576e`),e.box(.1,2.3,.1,t,0,.45,`#4c576e`);e.box(3.1,1.5,.06,0,.55,-.45,`#9fd0e6`),e.box(3.6,.14,1.3,0,2.3,0,`#ffffff`,1),e.box(1.9,.08,.36,-.4,.5,-.2,`#c98548`),e.box(.1,.5,.3,-1.1,0,-.2,`#4c576e`),e.box(.1,.5,.3,.3,0,-.2,`#4c576e`),e.box(.12,1.5,.8,1.55,.5,0,`#fff0a0`),e.box(.14,1.1,.6,1.56,.7,0,`#ff6b5e`),e.box(1.1,.34,.1,-.9,2.44,.5,`#2c3550`)},fuente:e=>{e.cyl(2.6,2.7,.6,16,0,0,0,`#d8cfbd`),e.cyl(2.3,2.3,.05,16,0,.58,0,`#5cc4e8`),e.cyl(.3,.45,1.3,8,0,.5,0,`#cdbfa3`),e.cyl(1.15,.5,.3,12,0,1.4,0,`#d8cfbd`),e.cyl(1,1,.05,12,0,1.68,0,`#7bd3f0`),e.anim(X.agua,0,1.7,0),e.cyl(.05,.14,.8,6,0,1.7,0,`#dff5fd`),e.ball(.16,0,2.5,0,`#ffffff`),e.anim();for(let t=0;t<8;t++){let n=t/8*Math.PI*2;e.anim(X.agua,0,.6,0,t/8),e.box(.08,.95,.08,Math.cos(n)*1.2,.6,Math.sin(n)*1.2,`#c8eefb`),e.anim(),e.ball(.13,Math.cos(n)*1.25,.66,Math.sin(n)*1.25,`#ffffff`)}},juegos:e=>{for(let t of[-1.4,1.4])for(let n of[-.65,.65])e.add(new G(.1,2.35,.1).rotateX(n>0?-.27:.27),`#ffffff`,1,t,1.12,n*.55);e.box(3,.1,.1,0,2.2,0,`#ffffff`,1);for(let[t,n]of[[-.65,.18],[.65,-.14]]){e.anim(X.pendulo,t,2.2,0,t<0?0:.5);for(let r of[-.22,.22])e.add(new G(.03,1.6,.03).rotateX(n),`#c9ced8`,0,t+r,1.42,-n*.8);e.box(.55,.07,.26,t,.6,-n*1.6,t<0?`#ffd84a`:`#42b3e8`)}e.anim()},camion:e=>{e.box(3.9,2.2,1.95,-.85,.7,0,`#fff6e6`),e.box(3.92,.5,2,-.85,1.5,0,`#ffffff`,1),e.box(5.6,.22,1.5,0,.45,0,`#3a4356`),e.box(1.35,1.55,1.85,2.05,.5,0,`#ffffff`,1),e.box(.5,.65,1.7,2.5,1.3,0,c4),e.box(.8,.5,1.9,2.1,1.35,0,c4);for(let t of[-1.9,-1.1,1.9])for(let n of[-.88,.88])f4(e,.42,t,n,.22);for(let t of[-.65,.65])e.box(.08,.2,.3,2.74,.65,t,`#fff3b8`),e.box(.08,.2,.3,-2.82,.75,t,`#e2362f`)},valla:e=>{for(let t of[-1.2,1.2])e.box(.2,2.8,.2,t,0,0,`#5b6377`);e.box(4,2.2,.22,0,2.6,0,`#3a4356`);for(let t of[-1,1])e.box(3.7,1.9,.06,0,2.75,t*.12,`#ffffff`,1),e.add(d4(new K(.6,.6,.05,16),Math.PI/2),`#22182f`,0,-.95,3.7,t*.16),e.add(d4(new K(.44,.44,.07,16),Math.PI/2),`#ff8a3c`,0,-.95,3.7,t*.16),e.box(1.5,.3,.05,.75,3.9,t*.16,`#22182f`),e.box(1.1,.2,.05,.75,3.35,t*.16,`#fff6e6`)},perro:e=>{e.box(.5,.24,.22,0,.24,0,`#ffffff`,1);for(let t of[-.18,.18])for(let n of[-.07,.07])e.anim(t*n>0?X.pierna:X.pierna2,t,.26,n),e.box(.08,.26,.07,t,0,n,`#ffffff`,1);e.anim(),e.box(.24,.24,.24,.32,.42,0,`#ffffff`,1),e.box(.14,.1,.13,.48,.43,0,`#fff6e6`),e.box(.05,.05,.06,.56,.48,0,`#22182f`);for(let t of[-.11,.11])e.box(.09,.16,.05,.28,.58,t,`#5a3a28`);e.anim(X.cola,-.24,.44,0),e.add(new G(.26,.06,.06).rotateZ(-.7),`#ffffff`,1,-.32,.5,0),e.anim(),e.box(.06,.26,.25,.18,.36,0,`#e63b3b`),e.turn(-Math.PI/2)}};function h4(e){let t=new s4;return(e in m4?m4[e]:i4[e])(t),t.build()}var g4={cono:[`#ffffff`],hidrante:[`#ffffff`],banca:[`#ffffff`],bote:[`#ffffff`],farola:[`#ffffff`],monumento:[`#ffffff`],flor:[`#ff6fa8`,`#ffffff`,`#c58bff`,`#ff8f4a`],persona:[`#ff6b5e`,`#42b3e8`,`#ffd04a`,`#6cc96f`,`#b487ee`,`#f4f4f4`],arbol:[`#5cb85a`,`#79c75a`,`#46a567`,`#94cf5c`],coche:[`#f04f45`,`#3a9be8`,`#ffc93c`,`#f7f7f7`,`#50c08a`,`#8a6be0`,`#ff8a3c`],bus:[`#ffb52e`,`#3fb8a8`,`#f2584c`],casa:[`#e8604c`,`#3f8fc4`,`#cf7a3a`,`#5a9e78`,`#a666a8`],edificio:[`#ffb28a`,`#f9d98b`,`#a7dcc9`,`#f7a7a7`,`#c9d8f2`],bloque:[`#f2937a`,`#8fc7de`,`#f4c46c`,`#b9a6e0`,`#e9e4d8`],torre:[`#8fb7e6`,`#e6a3b0`,`#9fd4c4`,`#d8dce8`],arbusto:[`#5cb85a`,`#6fc25e`,`#4aa060`],buzon:[`#3a78d8`,`#e8483c`],semaforo:[`#ffffff`],bici:[`#ff5f7e`,`#3a9be8`,`#50c08a`,`#ffc93c`],moto:[`#e8483c`,`#3fb8a8`,`#ffc93c`,`#8a6be0`],mesa:[`#e8604c`,`#3f9ed0`,`#ffb52e`,`#50b586`],puesto:[`#e8604c`,`#3fb8a8`,`#ffa03c`],parada:[`#3f8fc4`,`#50b586`],fuente:[`#ffffff`],juegos:[`#ff6b5e`,`#8a6be0`],camion:[`#e8483c`,`#3a78d8`,`#50b586`,`#ffb52e`],valla:[`#ffd04a`,`#7fd4e8`,`#ff9fb8`,`#b6e07a`],perro:[`#b5763f`,`#f4ead8`,`#4a3a34`,`#d9a05a`]};function _4(e){let t=new s4;if(e===`pajaro`){t.add(new td(.16,1,5).rotateX(Math.PI/2),`#ffffff`,1);for(let e of[-1,1])t.anim(e>0?X.ala:X.ala2,0,0,0),t.box(1,.05,.4,e*.55,0,0,`#ffffff`,1),t.box(.45,.05,.26,e*1.2,0,-.05,`#4a4f5c`)}else if(e===`globo`){t.box(1,.8,1,0,0,0,`#a8703f`);for(let e of[-.45,.45])for(let n of[-.45,.45])t.box(.05,1.5,.05,e,.8,n,`#5a3a28`);for(let e=0;e<10;e++)t.add(new up(2.4,2,8,e/10*Math.PI*2,Math.PI/5).scale(1,1.15,1),e&1?`#fff6e6`:`#ff6b5e`,0,0,4.4,0);t.anim(X.fuego,0,1.2,0),t.cyl(.02,.2,.6,6,0,1.2,0,`#ffb52e`,2)}else if(e===`zepelin`){t.add(new up(1.7,12,8).scale(1,1,2.6),`#ff7a9a`,0,0,2.4,0),t.add(new up(1.73,12,8,0,Math.PI*2,1.35,.4).scale(1,1,2.6),`#fff6e6`,0,0,2.4,0),t.box(.8,.7,2,0,.2,0,`#4a4f86`);for(let e of[-1,1])t.box(.1,1.2,1,e*1.1,1.8,-3.8,`#ffc93c`);t.box(.1,1.4,1,0,3,-3.9,`#ffc93c`)}else{t.cyl(.9,2.4,.7,16,0,.5,0,`#8f97b8`),t.cyl(2.4,1.2,.5,16,0,0,0,`#5a5f8a`),t.add(new up(.9,10,6,0,Math.PI*2,0,Math.PI/2),`#8ffff0`,2,0,1.15,0);for(let e=0;e<8;e++){let n=e/8*Math.PI*2;t.anim(X.parpadea,0,0,0,e/8),t.ball(.18,Math.cos(n)*2.2,.55,Math.sin(n)*2.2,e&1?`#ff5ad0`:`#ffe27a`,2)}}return t.build()}var v4={ciudad:{n:0,fondo:`#45b2d6`,sombra:[.6,.62,.76],sol:[1.08,1.04,.96],particulas:null,cielo:[{que:`pajaro`,cuantos:9,alto:13,vel:6},{que:`globo`,cuantos:2,alto:24,vel:1.6}],fuera:[]},oeste:{n:1,fondo:`#e0ae72`,sombra:[.68,.56,.6],sol:[1.16,1.02,.86],particulas:{color:`#f6dcae`,vel:[7,.4,1.5],tam:.16,alfa:.6,cuantas:160},cielo:[{que:`pajaro`,cuantos:6,alto:15,vel:4,color:`#4a3a38`},{que:`globo`,cuantos:1,alto:24,vel:1.6}],fuera:[[`cactus`,60,3,34,1.2],[`penon`,6,22,40,.8],[`craneo`,14,2,16,1.3],[`caballo`,12,3,16,1],[`cabana`,5,7,18,1],[`carromato`,5,5,20,1],[`fogata`,5,3,12,1.2]]},pirata:{n:2,fondo:`#2fb4c8`,sombra:[.58,.64,.8],sol:[1.12,1.06,.94],particulas:{color:`#ffffff`,vel:[2.2,.3,.6],tam:.09,alfa:.55,cuantas:90},cielo:[{que:`pajaro`,cuantos:14,alto:12,vel:7}],fuera:[[`palmera`,48,1.6,4.4,1.2],[`cofre`,10,2,4,1.1],[`cangrejo`,16,1.5,4.5,1.2],[`galeon`,7,18,34,.9],[`velero`,9,12,32,1.1],[`barca`,12,9,24,1.1],[`calavera`,2,30,38,.6]]},navidad:{n:3,fondo:`#bfe3f2`,sombra:[.62,.68,.9],sol:[1.06,1.05,1.04],particulas:{color:`#ffffff`,vel:[1.2,-3.2,.7],tam:.17,alfa:.95,cuantas:420},cielo:[{que:`trineo`,cuantos:1,alto:19,vel:7},{que:`pajaro`,cuantos:5,alto:13,vel:5,color:`#8a5a4a`}],fuera:[[`pino`,110,2,30,1.4],[`iglu`,7,6,20,1],[`pinguino`,30,2,12,1.2],[`muneco`,12,2,12,1.2],[`chalet`,6,8,20,1],[`reno`,10,3,14,1]]},neon:{n:4,fondo:`#140f2c`,sombra:[.5,.46,.86],sol:[.92,.84,1.16],particulas:{color:`#7ff4ff`,vel:[.3,1.5,.2],tam:.13,alfa:.8,cuantas:220},cielo:[{que:`ovni`,cuantos:3,alto:18,vel:5},{que:`zepelin`,cuantos:1,alto:25,vel:2}],fuera:[[`rascaneon`,12,14,36,1],[`modulo`,14,6,22,1],[`colmena`,8,10,30,1],[`arboluz`,40,2,10,1.3],[`holograma`,12,2,8,1.1]]}},y4=`
uniform vec3 uHoles[8];
bool inHole(vec2 p){ for(int i=0;i<8;i++){ vec2 d=p-uHoles[i].xy; if(dot(d,d)<uHoles[i].z*uHoles[i].z) return true; } return false; }`,b4=`varying vec2 vP; void main(){ vP=(modelMatrix*vec4(position,1.)).xz; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }`,x4=`
precision highp float;
varying vec2 vP; uniform float uZones[25]; uniform float uTime;
${y4}
float h2(vec2 p){ return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453); }
float ns(vec2 p){ vec2 i=floor(p),f=fract(p); f=f*f*(3.-2.*f); return mix(mix(h2(i),h2(i+vec2(1.,0.)),f.x),mix(h2(i+vec2(0.,1.)),h2(i+vec2(1.,1.)),f.x),f.y); }
/** Motitas dispersas: hierba, flores, piedras. */
float specks(vec2 p,float n,float r){ vec2 g=floor(p),f=fract(p)-.5; float h=h2(g); f+=vec2(h-.5,fract(h*17.)-.5)*.5; return step(n,h)*(1.-smoothstep(r,r+.06+fwidth(p.x),length(f))); }
float line(float d,float w){ float f=fwidth(d)+.0001; return 1.-smoothstep(w-f,w+f,d); }
/** Del mundo al plano cuadriculado, igual que en sim/warp.ts: aquí se curvan las calles. */
uniform vec2 uTurn; uniform vec4 uWaves[3];
vec2 plan(vec2 p){ vec2 q=vec2(uTurn.x*p.x+uTurn.y*p.y,uTurn.x*p.y-uTurn.y*p.x), d=vec2(0.); for(int i=0;i<3;i++){ vec4 w=uWaves[i]; d+=cos(dot(w.xy,q)+w.z)*w.w/length(w.xy)*vec2(w.y,-w.x); } return q+d; }
/** Distancia de un cuadrado con las esquinas redondeadas a partir de r. */
float rounded(vec2 a,float r){ float m=max(a.x,a.y); return m<=r?m:r+length(max(a-r,0.)); }
void main(){
  if(inHole(vP)) discard;
  vec2 P=plan(vP); vec3 c; vec2 a=abs(P); float m=rounded(a,55.);
#if THEME==0
  if(m>100.){
    float shore=m-100.;
    c=mix(vec3(.96,.86,.64),vec3(.27,.70,.84),smoothstep(5.8,6.4,shore+sin(P.x*.35+P.y*.3+uTime)*.5));
    if(shore<5.6) c-=.05*ns(P*1.3)+.10*specks(P*.9,.9,.1); else c+=.035*sin(P.x*.9+uTime)*sin(P.y*.8-uTime*.7);
    c=mix(c,vec3(.85,.96,.98),line(abs(shore-6.8+sin(P.x*.35+P.y*.3+uTime)*.5),.3));
    if(shore<1.2) c=fract((P.x+P.y)*.2)<.5?vec3(.98,.33,.28):vec3(1.,.97,.92);
  } else {
    vec2 b=floor(P/40.+.5); vec2 l=P-b*40.; vec2 q=abs(l); float k=rounded(q,12.);
    if(k<16.){
      int id=int(b.x+2.)+int(b.y+2.)*5; float zone=uZones[id];
      if(k>13.7){ c=vec3(.89,.85,.79); vec2 t=abs(fract(P/2.)-.5); c-=.045*line(.5-max(t.x,t.y),.03); if(k>15.75) c=vec3(.75,.72,.70); }
      else if(zone<.5){ c=vec3(.62,.82,.45);
        // Caminitos de cada casa a la acera.
        float al=q.x>q.y?l.y:l.x; if(k>12.2&&(abs(al)<11.2)) c=mix(c,vec3(.86,.80,.70),line(abs(al-10.2*floor(al/10.2+.5)),.55)); }
      else if(zone<1.5){ c=vec3(.55,.80,.42); float path=min(abs(q.x-q.y),abs(length(l)-6.)); c=mix(c,vec3(.93,.84,.64),line(path,.9)); c=mix(c,vec3(.88,.84,.77),line(length(l),4.2)); c=mix(c,vec3(.76,.71,.64),line(abs(length(l)-4.2),.14)); }
      else if(zone<2.5){ c=vec3(.80,.79,.80); vec2 t=abs(fract(l/4.)-.5); c-=.05*line((.5-max(t.x,t.y))*4.,.06); c-=.03*step(.5,fract((floor(l.x/4.)+floor(l.y/4.))*.5)); }
      else { c=vec3(.94,.87,.74); float r=length(l); c=mix(c,vec3(.87,.74,.60),line(abs(r-11.8),.5)); float ray=abs(fract(atan(l.y,l.x)*2.5465)-.5); if(r>9.&&r<11.3) c-=.05*step(.25,ray); vec2 t=abs(fract(l/1.6)-.5); if(r>12.3) c-=.035*line((.5-max(t.x,t.y))*1.6,.04); }
      if(zone<1.5&&k<=13.7) { c+=.018*(step(.5,fract(l.x/4.))+step(.5,fract(l.y/4.))-1.); if(c.g>c.r+.1){ c*=.95+.1*ns(P*.35); c=mix(c,c*.82,specks(P*1.5,.72,.09)); c=mix(c,vec3(1.,.96,.80),specks(P*.8+7.,.93,.07)); } }
    } else {
      c=vec3(.42,.45,.53)*(.955+.09*ns(P*.5));
      bool cross=(q.x>16.)==(q.y>16.);
      if(!cross){
        float along=q.x>16.?l.y:l.x; float off=q.x>16.?q.x:q.y;
        if(abs(along)<12.6) c=mix(c,vec3(.98,.86,.50),line(20.-off,.13)*step(.45,fract(along/3.)));
        // Plazas de aparcamiento y línea de detención.
        if(abs(along)<11.){ c=mix(c,vec3(.80,.82,.86),.55*line(abs(off-18.),.05)); if(off<18.) c=mix(c,vec3(.80,.82,.86),.55*line(abs(fract(along/5.5)-.5)*5.5,.05)); }
        if(abs(abs(along)-12.9)<.14&&off>18.2) c=vec3(.93);
        // Tapas de alcantarilla y parches.
        vec2 mh=vec2(along-5.*sign(b.x+b.y+.5),off-19.); float mr=length(mh); c=mix(c,vec3(.30,.32,.39),line(mr,.42)); c=mix(c,vec3(.50,.53,.60),line(abs(mr-.34),.035)); if(mr<.3) c+=.07*step(.5,fract(mh.x*5.));
        float z=abs(along); if(z>13.2&&z<15.4) c=mix(c,vec3(.93),step(.5,fract(off*.8)));
      }
    }
  }
#else
  vec2 b=floor(P/40.+.5), l=P-b*40., q=abs(l); float k=rounded(q,12.), shore=m-100.;
  bool cross=(q.x>16.)==(q.y>16.); float along=q.x>16.?l.y:l.x, off=q.x>16.?q.x:q.y, al=q.x>q.y?l.y:l.x, r=length(l), zone=0.;
  if(k<16.&&m<100.) zone=uZones[int(b.x+2.)+int(b.y+2.)*5];
 #if THEME==1
  // Oeste: arena, paseo de tablones y rodadas de carro.
  float g=ns(P*.35), h=ns(P*2.);
  if(m>100.){ c=mix(vec3(.93,.74,.48),vec3(.86,.62,.38),smoothstep(.35,.65,ns(P*vec2(.06,.16)+3.))); c+=.05*sin(P.x*.7+P.y*1.9+ns(P*.2)*9.); if(shore<.9) c=vec3(.55,.36,.22)-.12*step(.85,fract((q.x>q.y?P.y:P.x)*.5)); }
  else if(k<16.){
    if(k>13.7){ c=mix(vec3(.72,.50,.31),vec3(.64,.43,.26),h2(vec2(floor(al*1.6),b.x+b.y*7.))); c-=.16*line(abs(fract(al*1.6)-.5)-.5+.03,.02); if(k>15.7) c=vec3(.48,.31,.20); }
    else { c=mix(vec3(.94,.79,.53),vec3(.88,.70,.45),g); if(zone>.5&&zone<1.5){ c=mix(c,vec3(.72,.72,.42),smoothstep(.45,.7,ns(P*.22+9.))); c=mix(c,vec3(.97,.86,.62),line(min(abs(q.x-q.y),abs(r-6.)),.8)); } if(zone>2.5) c=mix(c,vec3(.80,.55,.36),line(abs(r-11.8),.5)); c=mix(c,c*.78,specks(P*1.1,.8,.1)); c=mix(c,vec3(.62,.66,.36),specks(P*.7+5.,.9,.12)); }
  } else { c=mix(vec3(.84,.63,.41),vec3(.77,.55,.34),g)-.03*h; if(!cross){ float w=sin(along*.35)*.12; c-=.10*(line(abs(abs(off-18.6+w)-.7),.12)+line(abs(off-16.9+w*.6),.1)); c=mix(c,vec3(.66,.47,.30),specks(vec2(along,off)*.9,.88,.13)); } else c-=.05*line(abs(length(vec2(20.)-q)-2.3),.3); }
 #elif THEME==2
  // Pirata: canales poco profundos, muelles y selva.
  float wv=ns(P*.45+uTime*.35)+.5*ns(P*1.1-uTime*.5); vec3 deep=vec3(.13,.60,.74), shal=vec3(.36,.86,.84);
  if(m>100.){ float e=shore+sin(P.x*.35+P.y*.3+uTime)*.5; vec3 sand=vec3(.98,.88,.66)-.05*ns(P*1.4); c=mix(sand,mix(shal,deep,smoothstep(6.,16.,shore)),smoothstep(5.4,6.2,e)); if(shore>5.) c+=.09*smoothstep(1.,1.25,wv); c=mix(c,vec3(1.),line(abs(e-6.),.28)); c=mix(c,vec3(1.),.5*line(abs(e-7.6),.12)); }
  else if(k<16.){
    if(k>13.7){ c=mix(vec3(.80,.60,.38),vec3(.70,.50,.31),h2(vec2(floor(al*1.3),b.x*3.+b.y))); c-=.17*line(abs(fract(al*1.3)-.5)-.5+.03,.02); if(k>15.6) c=vec3(.45,.30,.20); }
    else if(zone<1.5){ c=mix(vec3(.45,.74,.36),vec3(.37,.66,.34),ns(P*.4)); c=mix(c,vec3(.97,.87,.64),smoothstep(.55,.62,ns(P*.16+2.)+(zone<.5?.0:-.05))); if(zone>.5) c=mix(c,vec3(.97,.87,.64),line(min(abs(q.x-q.y),abs(r-6.)),1.)); c=mix(c,c*.82,specks(P*1.4,.74,.1)); c=mix(c,vec3(1.,.55,.60),specks(P*.8+3.,.94,.08)); }
    else { c=vec3(.96,.85,.62)-.07*ns(P*.7); c=mix(c,vec3(.80,.64,.44),specks(P*.9,.82,.1)); if(zone>2.5) c=mix(c,vec3(.72,.52,.34),line(abs(r-11.8),.5)); }
  } else { c=mix(shal,deep,smoothstep(16.,20.,off)*.55); c+=.10*smoothstep(1.,1.2,wv); float e=(cross?20.:off)-16.; c=mix(c,vec3(1.),.8*line(abs(e-.25-.12*sin(along*1.7+uTime*2.)),.1)*(cross?0.:1.)); if(cross){ float d=length(vec2(20.)-q)+ns(P*.9)*.9; c=mix(c,vec3(.96,.87,.64),.85*smoothstep(3.7,2.7,d)); c=mix(c,vec3(1.),.7*line(abs(d-3.75-.1*sin(uTime*1.6)),.09)); } }
 #elif THEME==3
  // Navidad: nieve, hielo y rodadas.
  float g=ns(P*.3); vec3 snow=mix(vec3(.93,.96,1.),vec3(.82,.89,.98),smoothstep(.3,.8,g)); snow+=.06*specks(P*2.2+floor(uTime*.7),.93,.08);
  if(m>100.){ float e=shore+ns(P*.25)*5.; vec3 ice=vec3(.64,.86,.95)+.05*ns(P*.8); ice=mix(ice,vec3(.90,.98,1.),line(abs(ns(P*.3)-.5),.012)); c=mix(snow,ice,smoothstep(24.,25.,e)); if(shore<1.) c=fract((P.x+P.y)*.2)<.5?vec3(.93,.27,.33):vec3(1.); }
  else if(k<16.){
    if(k>13.7){ c=vec3(.80,.84,.91); vec2 t=abs(fract(P/2.)-.5); c-=.05*line((.5-max(t.x,t.y))*2.,.05); c=mix(c,snow,smoothstep(.48,.62,ns(P*.6+4.))); if(k>15.7) c=vec3(.66,.72,.82); }
    else { c=snow; if(zone>.5&&zone<1.5){ c=mix(c,vec3(.72,.80,.90),line(min(abs(q.x-q.y),abs(r-6.)),.8)); } if(zone>2.5){ c=mix(c,vec3(.90,.30,.36),line(abs(r-11.8),.45)); c=mix(c,vec3(.80,.86,.94),.5*step(.5,fract(atan(l.y,l.x)*2.5465))*step(r,11.)); } if(zone>1.5&&zone<2.5) c=mix(c,vec3(.78,.83,.90),.45); c=mix(c,c*.9,specks(P*1.2,.8,.08)); }
  } else { c=mix(vec3(.60,.66,.76),vec3(.68,.74,.83),g); if(!cross){ c=mix(c,snow,smoothstep(17.2,16.2,off+ns(P*.8)*.8)); c=mix(c,snow,.8*line(abs(off-20.),.35+.25*ns(P*1.1))); c-=.06*(line(abs(off-18.1),.14)+line(abs(off-19.2),.14)); float z=abs(along); if(z>13.2&&z<15.4) c=mix(c,vec3(.96,.40,.46),.85*step(.5,fract(off*.8))); } }
 #else
  // Neón: suelo oscuro con rejilla y líneas de luz.
  vec3 cy=vec3(.30,.95,1.), mg=vec3(1.,.30,.80);
  if(m>100.){ c=vec3(.07,.05,.15); vec2 t=abs(fract(P/6.)-.5)*6.; float e=3.-max(t.x,t.y); c+=mg*(.55*line(e,.07)+.16*smoothstep(1.2,0.,e))*smoothstep(60.,4.,shore); if(shore<.7) c=mix(cy,mg,.5+.5*sin((P.x+P.y)*.12-uTime*2.)); }
  else if(k<16.){
    if(k>13.7){ c=vec3(.25,.22,.42); vec2 t=abs(fract(P/2.)-.5)*2.; c-=.06*line(1.-max(t.x,t.y),.05); if(k>15.72) c=mix(cy,mg,step(.5,zone*.34+fract(b.x*.5)*.5)); }
    else if(zone>.5&&zone<1.5){ c=mix(vec3(.08,.27,.30),vec3(.07,.21,.29),ns(P*.4)); c=mix(c,vec3(.24,.22,.42),line(min(abs(q.x-q.y),abs(r-6.)),.9)); c+=vec3(.15,.9,.65)*.6*specks(P*1.1,.86,.07); }
    else { c=zone<.5?vec3(.15,.17,.32):vec3(.17,.14,.31); vec2 t=abs(fract(l/3.)-.5)*3.; float e=1.5-max(t.x,t.y); c+=(zone<.5?vec3(.1,.55,.6):vec3(.45,.2,.7))*(.32*line(e,.035)); c+=.05*step(.86,h2(floor(l/3.)+b*9.)); if(zone>2.5){ float w=fract(r*.16-uTime*.25); c+=mix(cy,mg,.5+.5*sin(r*.4))*.28*smoothstep(.12,0.,abs(w-.5)); } }
  } else { c=vec3(.115,.105,.21)*(.92+.16*ns(P*.6)); if(!cross){ if(abs(along)<12.6) c=mix(c,cy,line(20.-off,.09)*(.35+.65*step(.5,fract(along/6.-uTime*.8)))); c=mix(c,mg,.75*line(abs(off-16.35),.05)); if(abs(along)<11.) c+=vec3(.12,.12,.25)*line(abs(off-18.),.04); float z=abs(along); if(z>13.2&&z<15.4) c=mix(c,vec3(.42,.86,1.),.75*step(.5,fract(off*.8))); } else c+=mg*.10*line(abs(length(vec2(20.)-q)-2.4),.12); }
 #endif
#endif
  gl_FragColor=vec4(c,1.);
}`,S4=`
attribute vec3 aCol; attribute float aTint; attribute vec4 aColor; attribute vec4 aAnim;
varying vec3 vC; varying float vY; varying float vD; varying float vT;
uniform float uTime; uniform float uMove; uniform vec3 uLo; uniform vec3 uHi;
void main(){
  vT=smoothstep(.98,.92,normalize(instanceMatrix[1].xyz).y);
  vec3 p=position, n=normal; float glow=1.; int T=int(aAnim.w+.001);
  if(T>0){
    float f=fract(aAnim.w+.001)/.9, mode=floor(aColor.w), ph=(fract(aColor.w)+f)*6.2832, t=uTime, go=mode==1.?1.:0.;
    vec3 o=aAnim.xyz; vec3 q=p-o; int ax=-1; float a=0.;
    if(T==1){ float k=min(p.y*p.y,14.)*.007*uMove; p.x+=sin(t*1.5+ph)*k; p.z+=cos(t*1.1+ph)*k*.6; }
    else if(T<=5||T>=25){ float side=(T==3||T==5||T==26)?3.1416:0.; ax=T>=25?2:0; a=sin(t*9.+ph+side)*.62*go;
      if(mode==2.) a=(T==4||T==5)?-2.8+sin(t*19.+side)*.35:sin(t*22.+side)*.55; else if(T==4||T==5) a+=sin(t*1.6+ph)*.07*uMove; }
    else if(T==6){ ax=1; a=t*1.2+ph; } else if(T==7){ ax=2; a=t*1.6; } else if(T==8){ ax=2; a=-t*9.*go; }
    else if(T==9){ p.y+=(sin(t*1.8+ph)*.09+p.x*sin(t*1.3+ph)*.03)*uMove+.08; }
    else if(T==10){ q.y*=1.+(.28*sin(t*11.+ph)+.14*sin(t*17.3+ph))*uMove; p=o+q; p.x+=q.y*sin(t*9.+ph)*.16*uMove; }
    else if(T==11) glow=mix(1.,.3+.75*smoothstep(-.3,.3,sin(t*3.6+ph)),uMove);
    else if(T==12) p+=abs(n)*sin(q.x*2.4-t*6.+ph)*.17*min(q.x,1.6)*uMove;
    else if(T==13){ ax=1; a=sin(t*9.+ph)*.55*uMove; } else if(T==14){ ax=0; a=sin(t*2.1+ph)*.3*uMove; }
    else if(T==15){ float k=fract(t*.32+f+fract(aColor.w)); p=o+q*(.4+k*1.5)*min(1.,(1.-k)*4.)+vec3(k*.7,k*2.4,0.); }
    else if(T==16){ ax=0; a=t*5.*go; }
    else if(T==17) p+=abs(n)*(.22*sin(q.y*1.3+.6)+.09*sin(t*3.+q.x*2.+q.y+ph)*uMove);
    else if(T==18){ q.y*=1.+.13*sin(t*8.+ph)*uMove; p=o+q; } else if(T==19){ ax=1; a=t*28.; }
    else if(T==20){ ax=1; a=sin(t*2.6+ph)*(.12+.4*go)*uMove; } else if(T==21){ ax=0; a=-max(0.,.35+.4*sin(t*1.5+ph)); }
    else if(T==22){ ax=2; a=sin(t*6.)*.45*step(0.,sin(t*.7+ph)); } else if(T==23){ ax=2; a=sin(t*8.+ph)*.55; } else if(T==24){ ax=2; a=-sin(t*8.+ph)*.55; }
    if(ax>=0){ float c=cos(a), d=sin(a);
      if(ax==0){ q.yz=mat2(c,d,-d,c)*q.yz; n.yz=mat2(c,d,-d,c)*n.yz; } else if(ax==1){ q.xz=mat2(c,-d,d,c)*q.xz; n.xz=mat2(c,-d,d,c)*n.xz; } else { q.xy=mat2(c,d,-d,c)*q.xy; n.xy=mat2(c,d,-d,c)*n.xy; }
      p=o+q; }
  }
  vec4 w=instanceMatrix*vec4(p,1.); n=normalize(mat3(instanceMatrix)*n);
  bool own=aTint==1.||aTint>2.5; vec3 base=own?aCol*aColor.rgb:aCol;
  float sun=max(dot(n,normalize(vec3(-.55,.8,.45))),0.);
  vC=aTint>1.5?base*glow:base*mix(uLo,uHi,sun); vY=w.y; vec4 v=viewMatrix*w; vD=-v.z; gl_Position=projectionMatrix*v;
}`,C4=`
uniform float uTime; uniform vec3 uVel; uniform vec3 uC; uniform float uBox; uniform float uSize; uniform float uPx; varying float vA;
void main(){ vec3 b=vec3(uBox,16.,uBox); vec3 p=position*b+uVel*uTime; p.x+=sin(uTime*.9+position.y*40.)*.5; p=mod(p-uC,b)-vec3(b.x*.5,0.,b.z*.5)+vec3(uC.x,0.,uC.z);
  vA=smoothstep(0.,1.5,p.y)*smoothstep(16.,12.,p.y); vec4 v=viewMatrix*vec4(p,1.); gl_Position=projectionMatrix*v; gl_PointSize=max(1.5,uSize*uPx/-v.z*(.6+.8*position.y)); }`,w4=`precision highp float; uniform vec3 uColor; uniform float uAlpha; varying float vA; void main(){ float d=length(gl_PointCoord-.5); if(d>.5) discard; gl_FragColor=vec4(uColor,uAlpha*vA*smoothstep(.5,.2,d)); }`,T4=`
precision highp float;
varying vec3 vC; varying float vY; varying float vD; varying float vT; uniform vec4 uFocus;
float b2(vec2 p){ p=mod(floor(p),2.); return mod(2.*p.x+3.*p.y,4.); }
float bayer(vec2 p){ return (4.*b2(p)+b2(p*.5)+.5)/16.; }
void main(){
  // Trama que deja ver al jugador detrás de los edificios. Lo que se está volcando se ve entero.
  if(vY>1.8&&vD<uFocus.w){ vec2 d=gl_FragCoord.xy-uFocus.xy; float a=mix(mix(.2,1.,vT),1.,smoothstep(.6,1.,length(d)/uFocus.z)); if(a<bayer(gl_FragCoord.xy)) discard; }
  vec3 c=vC; if(vY<0.) c*=max(.12,1.+vY*.10);
  gl_FragColor=vec4(c,1.);
}`,E4=`
attribute vec4 aData; varying vec2 vU; varying vec2 vP; varying float vA;
void main(){ vU=position.xz; vA=aData.w; vP=aData.xy+position.xz*aData.z; gl_Position=projectionMatrix*viewMatrix*vec4(vP.x,.03,vP.y,1.); }`,e3=`
precision highp float; varying vec2 vU; varying vec2 vP; varying float vA;
${y4}
void main(){ if(inHole(vP)) discard; float r=length(vU); gl_FragColor=vec4(.13,.10,.28,vA*(1.-smoothstep(.55,1.,r))); }`,t3=`varying float vH; varying vec3 vN; void main(){ vH=-position.y; vN=position; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }`,n3=`precision highp float; varying float vH; varying vec3 vN; uniform vec3 uInner; uniform float uStars; uniform float uTime; void main(){ float k=pow(1.-clamp(vH,0.,1.),4.5); vec3 c=mix(vec3(.035,.02,.07),uInner*1.25,k); c*=.85+.15*sign(vN.x+vN.z);
  if(uStars>.5){ vec2 q=vH>.999?vN.xz*7.:vec2(atan(vN.z,vN.x)*7.,vH*22.); vec2 g=floor(q); float h=fract(sin(dot(g,vec2(127.1,311.7)))*43758.5); float d=length(fract(q)-.5);
    c+=(vec3(.22,.08,.34)+.12*sin(vec3(1.,2.,3.)+vN.x*3.+vH*5.))*(.35+.65*k); c+=step(.72,h)*(1.-smoothstep(.04,.2,d))*(.55+.45*sin(uTime*2.+h*40.)); }
  gl_FragColor=vec4(c,1.); }`,r3=`attribute vec3 aCol; varying vec3 vC; void main(){ vec3 n=normalize(mat3(modelMatrix)*normal); float sun=max(dot(n,normalize(vec3(-.55,.8,.45))),0.); vC=aCol*mix(vec3(.62,.63,.78),vec3(1.08,1.05,.98),sun); gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }`,i3=`precision highp float; varying vec3 vC; uniform float uGlow; void main(){ gl_FragColor=vec4(mix(vC,vec3(1.),uGlow),1.); }`,a3=`
precision highp float; varying vec2 vP; uniform vec3 uA; uniform vec3 uB; uniform float uTime; uniform float uAlpha;
void main(){
  float r=length(vP), a=atan(vP.y,vP.x); float arm=.5+.5*sin(a*3.+r*7.-uTime*1.4);
  vec3 c=mix(uA,uB,arm*arm); c=mix(c,vec3(1.),(1.-smoothstep(1.,1.12,r))*.75);
  vec2 q=vec2(a*9.,r*13.); float h=fract(sin(dot(floor(q),vec2(12.9,78.2)))*43758.5); c+=step(.86,h)*(1.-smoothstep(.05,.3,length(fract(q)-.5)))*(.6+.4*sin(uTime*3.+h*50.));
  gl_FragColor=vec4(c,uAlpha*(1.-smoothstep(1.2,1.78,r))*(.45+.55*arm));
}`,o3=`varying vec2 vP; void main(){ vP=position.xz; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }`,s3=`
precision highp float; varying vec2 vP; uniform vec3 uA; uniform vec3 uB; uniform int uPattern; uniform float uTime; uniform float uAlpha; uniform float uPulse;
vec3 hue(float h){ return clamp(abs(mod(h*6.+vec3(0.,4.,2.),6.)-3.)-1.,0.,1.); }
void main(){
  float a=atan(vP.y,vP.x)/6.28318+.5, r=length(vP); vec3 c=uA;
  if(uPattern==1) c=mix(uA,uB,step(.5,fract(a*14.+uTime*.15)));
  else if(uPattern==2) c=mix(vec3(1.),hue(fract(a+uTime*.12)),.75);
  else if(uPattern==3) c=mix(uA,uB,.5+.5*sin(uTime*4.+a*37.7));
  else if(uPattern==4){ vec2 q=vec2(fract(a*18.)-.5,(r-1.08)*6.); c=mix(uB,uA,smoothstep(.22,.28,length(q))); }
  else if(uPattern==5) c=mix(uA,uB,step(.5,fract(a*8.+(r-1.)*5.-uTime*.3)));
  c=mix(c,vec3(1.),uPulse*.7); if(r<1.015) c*=.6;
  gl_FragColor=vec4(c,uAlpha);
}`,c3=`#17131f`,l3=class extends s4{blob(e,t,n,r=[0,0,0],i=2){let a=new op(1,i).scale(...e).rotateX(r[0]).rotateY(r[1]).rotateZ(r[2]);return this.add(a,n,0,...t)}cone(e,t,n,r,i=[0,0,0],a=1,o=4){let s=new td(e,t,o).rotateY(Math.PI/4).scale(1,1,a).rotateX(i[0]).rotateY(i[1]).rotateZ(i[2]);return this.add(s,r,0,...n)}lip(e,t=.15){return this.add(new dp(.99+t,t,7,44).rotateX(Math.PI/2).scale(1,.7,1),e)}eyes(e,t,n,r,i,a,o=!1){for(let s of[-1,1])o&&this.blob([r*1.25,r*1.25,r],[s*e,t-.02,n-.03],`#ffffff`,[-.6,0,0]),this.blob([r,r,r*.8],[s*e,t,n+(o?.06:0)],i,[-.6,0,0]),a[0]&&this.blob(a,[s*e,t+r*.42,n+r*.62],c3,[-.6,0,0]),this.blob([r*.24,r*.24,r*.2],[s*e-r*.3,t+r*.88,n+r*.62],`#ffffff`,[0,0,0],1);return this}paws(e,t){for(let n of[-1,1]){this.blob([.25,.17,.32],[n*.62,.06,1.14],e);for(let e of[-1,0,1])this.blob([.06,.05,.07],[n*.62+e*.11,.13,1.4],t,[0,0,0],1)}return this}tail(e,t,n=.12){for(let r=0;r<9;r++){let i=r/8;this.blob([n,n,n*1.35],[1+.75*Math.sin(i*1.9),.1+i*.35,.85-i*1.1],r>6?t:e,[0,0,0],1)}return this}whiskers(e){for(let t of[-1,1])for(let n of[-1,0,1])this.add(new G(.62,.025,.03).rotateZ(t*n*.16),e,0,t*.78,.42+n*.08,-.98+Math.abs(n)*.02);return this}},u3={gato:(e,t)=>{let n=t.id===`gatonegro`,r=`#ff8fa8`;e.lip(t.a).blob([.98,.5,.5],[0,.12,-1.42],t.a).paws(n?t.a:`#fff3e2`,r).tail(t.a,n?t.a:`#fff3e2`);for(let i of[-1,1])e.cone(.4,.78,[i*.62,.72,-1.5],t.a,[-.12,0,-i*.28],.55),e.cone(.25,.52,[i*.61,.69,-1.37],r,[-.12,0,-i*.28],.4),e.blob([.24,.13,.13],[i*.17,.33,-.98],n?`#3a3348`:`#fff3e2`);if(!n)for(let n of[-1,0,1])e.add(new G(.1,.05,.42).rotateX(.5),t.b,0,n*.2,.62-Math.abs(n)*.02,-1.4);e.blob([.09,.07,.06],[0,.45,-.9],r,[0,0,0],1).eyes(.42,.44,-1.08,.19,n?`#ffd838`:`#7ddb5c`,[.05,.15,.05]).whiskers(n?`#cfc6e0`:`#ffffff`)},perro:(e,t)=>{e.lip(t.a,.17).blob([.95,.52,.52],[0,.12,-1.42],t.a).paws(t.a,`#d9c6b4`).tail(t.a,t.a,.14);for(let n of[-1,1])e.blob([.26,.17,.62],[n*1.02,.34,-1.14],t.b,[.35,n*.45,0]),e.blob([.28,.19,.2],[n*.2,.33,-1],`#ffffff`);e.blob([.3,.12,.3],[.4,.5,-1.25],t.b,[.5,0,0]),e.blob([.17,.12,.12],[0,.5,-.95],c3).eyes(.4,.5,-1.12,.14,c3,[0,0,0]),e.blob([.24,.05,.42],[.12,.13,1.22],`#ff7d93`,[.12,0,0]).box(.03,.02,.5,.12,.17,1.2,`#e55f78`)},tiburon:(e,t)=>{e.lip(t.a,.17).blob([.92,.42,.8],[0,.08,-1.55],t.a),e.cone(.5,1.05,[0,.72,-1.85],t.a,[-.5,0,0],.25);for(let n of[-1,1]){e.cone(.36,1,[n*1.5,.12,.05],t.a,[0,0,-n*1.45],.8);for(let t=0;t<3;t++)e.add(new G(.05,.05,.3),`#2f4a62`,0,n*(.62+t*.1),.42-t*.07,-1.5)}e.cone(.3,.7,[-.3,.12,1.75],t.a,[1.4,.55,0],.6).cone(.3,.7,[.3,.12,1.75],t.a,[1.4,-.55,0],.6).blob([.3,.18,.4],[0,.05,1.35],t.a);for(let t=0;t<22;t++){let n=t/22*Math.PI*2,r=new td(.11,.3,4).rotateZ(Math.PI/2+.35).translate(.95,.09,0).rotateY(-n);e.add(r,`#ffffff`)}e.eyes(.45,.4,-1.12,.13,c3,[0,0,0])},panda:(e,t)=>{e.lip(t.a,.16).blob([1,.52,.52],[0,.12,-1.42],t.a).paws(t.b,`#5a5566`);for(let n of[-1,1])e.blob([.3,.3,.18],[n*.78,.55,-1.6],t.b),e.blob([.27,.2,.22],[n*.42,.45,-1.12],t.b,[-.4,0,n*.5]);e.blob([.13,.09,.09],[0,.47,-.94],c3).eyes(.41,.52,-1.04,.11,`#ffffff`,[.06,.06,.05])},conejo:(e,t)=>{e.lip(t.a).blob([.92,.5,.5],[0,.12,-1.4],t.a).paws(t.a,t.b);for(let n of[-1,1])e.blob([.2,.78,.13],[n*.38,1.05,-1.62],t.a,[-.35,0,-n*.2]),e.blob([.11,.6,.08],[n*.38,1.07,-1.52],t.b,[-.35,0,-n*.2]),e.blob([.2,.14,.13],[n*.16,.34,-.98],`#ffffff`);e.blob([.09,.07,.06],[0,.46,-.91],`#ff7f9f`).eyes(.42,.46,-1.1,.15,`#5a3350`,[.08,.08,.05]),e.box(.13,.05,.2,-.075,.13,-.88,`#ffffff`).box(.13,.05,.2,.075,.13,-.88,`#ffffff`).blob([.24,.22,.24],[.95,.2,1.05],`#ffffff`)},rana:(e,t)=>{e.lip(t.a,.19).blob([1.05,.36,.45],[0,.08,-1.3],t.a);for(let n of[-1,1]){e.blob([.36,.36,.34],[n*.58,.45,-1.35],t.a),e.blob([.28,.13,.36],[n*1.02,.05,.92],t.a,[0,n*.7,0]);for(let r of[-1,0,1])e.blob([.08,.06,.16],[n*(1.15+r*.13),.06,1.2-r*n*.02-Math.abs(r)*.05],t.b,[0,n*.5,0],1);e.blob([.05,.03,.04],[n*.11,.44,-1.08],`#2b6b33`,[0,0,0],1)}e.eyes(.58,.58,-1.14,.22,`#ffe46b`,[.13,.05,.05])}},d3=new Map,f3=new lp(1,1.8,72,1).rotateX(-Math.PI/2),p3=null;function m3(){if(p3)return p3;let e=new l3,t=(e,t,n)=>[Math.cos(e)*t,n,Math.sin(e)*t];return e.blob([.2,.2,.2],t(.4,1.45,.28),`#ff9d5c`).add(new dp(.33,.035,4,22).rotateX(1.2),`#ffe0a8`,0,...t(.4,1.45,.28)),e.blob([.14,.14,.14],t(2.7,1.4,.22),`#5cd6ff`).blob([.1,.1,.1],t(4.3,1.55,.2),`#ff7fc4`).blob([.05,.05,.05],t(4.55,1.72,.26),`#ffffff`,[0,0,0],1),p3=e.build()}Ti.enabled=!1;var h3=new W(1,1,1),g3=new W(1,.9,.72),_3=420,v3=1700,y3=90,b3=55*Math.PI/180,x3=v.map(e=>e.radius),S3=v.map(e=>e.role===`persona`||e.role===`perro`),C3=e=>1+2.7*(e-1)**3+1.7*(e-1)**2,w3=(e,t,n)=>e+(t-e)*n,T3=class{gl;camera=new Cm(40,1,2,1200);screen=Array.from({length:8},()=>({x:0,y:0,r:0,on:!1}));width=1;height=1;reducedMotion=!1;scene=new Eo;holesU=Array.from({length:8},()=>new H);focus=new la;ground;meshes=[];objMat;parts;partMat;coastMesh;tema=v4.ciudad;skyMeshes=new Map;decor=[];palettes;shadow;shadowGeo;views=[];chips;chip=Array.from({length:y3},()=>({x:0,y:0,z:0,vx:0,vy:0,vz:0,life:0,size:0,c:g3}));chipNext=0;world=null;skyColor=new W;camX=0;camZ=0;camR=1;snap=!0;shakeAmt=0;time=0;dprCap=2;m=new ma;q=new yi;q2=new yi;v=new H;one=new H;axis=new H;up=new H(0,1,0);constructor(e,t){this.gl=new ly({canvas:e,antialias:t,stencil:!1,alpha:!1}),this.gl.setClearColor(`#45b2d6`),this.gl.info.autoReset=!0;let n={value:this.holesU};this.ground=new yp({vertexShader:b4,fragmentShader:x4,defines:{THEME:0},uniforms:{uHoles:n,uZones:{value:Array(25).fill(0)},uTime:{value:0},uTurn:{value:new V(1,0)},uWaves:{value:[0,1,2].map(()=>new la(1,0,0,0))}}});let r=new El(new cp(1400,1400).rotateX(-Math.PI/2),this.ground);r.renderOrder=5,this.scene.add(r),this.objMat=new yp({vertexShader:S4,fragmentShader:T4,uniforms:{uFocus:{value:this.focus},uTime:{value:0},uMove:{value:1},uLo:{value:new H},uHi:{value:new H}}}),this.palettes=v.map(e=>(e=>g4[e]??o4[e]??[`#ffffff`])(e.id).map(e=>new W(e))),this.coastMesh=this.instanced(new G,1),this.coastMesh.count=1,this.coastMesh.setMatrixAt(0,new ma);let i=uy(7),a=new Cc;a.setAttribute(`position`,new lc(Array.from({length:1260},()=>i()),3)),this.partMat=new yp({vertexShader:C4,fragmentShader:w4,transparent:!0,depthWrite:!1,uniforms:{uTime:{value:0},uVel:{value:new H},uC:{value:new H},uBox:{value:40},uSize:{value:.1},uPx:{value:1},uColor:{value:new W},uAlpha:{value:1}}}),this.parts=new Su(a,this.partMat),this.parts.frustumCulled=!1,this.parts.renderOrder=9,this.scene.add(this.parts);let o=new G(1,1,1),s=o.attributes.position.count;o.setAttribute(`aCol`,new lc(new Float32Array(s*3).fill(1),3)),o.setAttribute(`aTint`,new lc(new Float32Array(s).fill(1),1)),o.setAttribute(`aAnim`,new lc(new Float32Array(s*4),4)),this.chips=this.instanced(o,y3),this.shadowGeo=new Tm,this.shadowGeo.setAttribute(`position`,new lc([-1,0,-1,-1,0,1,1,0,1,1,0,-1],3)),this.shadowGeo.setIndex([0,1,2,0,2,3]),this.shadow=new nu(new Float32Array(v3*4),4).setUsage(ni),this.shadowGeo.setAttribute(`aData`,this.shadow);let c=new El(this.shadowGeo,new yp({vertexShader:E4,fragmentShader:e3,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-4,uniforms:{uHoles:n}}));c.frustumCulled=!1,c.renderOrder=6,this.scene.add(c);for(let e=0;e<8;e++){let e=this.makeView();this.scene.add(e.group),this.views.push(e)}}instanced(e,t){let n=new uu(e,this.objMat,t);return n.instanceMatrix.setUsage(ni),e.setAttribute(`aColor`,new nu(new Float32Array(t*4).fill(1),4).setUsage(ni)),n.frustumCulled=!1,n.count=0,this.scene.add(n),n}ensure(e){this.meshes[e]??=this.instanced(h4(v[e].id),_3)}setCoast(e){let t=function(e){let t=new s4,n=(e,n)=>{t.cyl(.13,.22,3.4,6,e,0,n,`#a9784a`);for(let r=0;r<7;r++){let i=r/7*Math.PI*2;t.add(new G(1.9,.07,.45).translate(.9,0,0).rotateZ(-.45).rotateY(i),r&1?`#4fa556`:`#63bb5c`,0,e,3.45,n)}t.ball(.16,e+.15,3.25,n,`#6b4630`)},r=(e,n,r)=>{t.cyl(.04,.04,2,5,e,0,n,`#ffffff`);for(let i=0;i<8;i++)t.add(new K(.03,1.3,.5,1,1,!1,i/8*Math.PI*2,Math.PI/4),i&1?`#fff6e6`:r,0,e,2,n);t.box(.7,.05,1.7,e+1.1,.04,n,r)},i=(e,n,r,i)=>{t.box(3.6,.7,1.5,e,-.1,n,r),t.box(3.7,.14,1.6,e,.55,n,`#fff6e6`),t.add(new K(.02,1.05,1.3,4).rotateZ(-Math.PI/2),r,0,e+2.4,.25,n),i?(t.cyl(.07,.07,5,5,e,.6,n,`#8a5a38`),t.add(new K(.02,1.7,4,3).scale(1,1,.08),`#ffffff`,0,e-.4,3.2,n)):(t.box(1.4,.9,1.1,e-.4,.6,n,`#ffffff`),t.box(1.44,.4,1.14,e-.4,.9,n,c4))},a=[`#ff6b5e`,`#3f9ed0`,`#ffb52e`,`#50b586`,`#b487ee`];for(let o=0;o<4;o++)for(let s=0;s<12;s++){let c=-92+s*16.5+Math.sin(s*7+o*3)*4,l=103.2+Math.abs(Math.sin(s*3+o))*1,u=o&1?-1:1,d=a[(s+o)%5],f=t=>o<2?e(c,t*u,t-100):e(t*u,c,t-100),p=f(l);if(s%3==0?n(...p):r(...p,d),s%3==1&&i(...f(118+Math.abs(Math.sin(s*5+o))*16),d,s%2==1),s%4==2){let e=f(112);t.ball(.5,e[0],.15,e[1],`#ff5a4a`),t.cyl(.1,.18,.7,5,e[0],.5,e[1],`#ffffff`)}}let[o,s]=e(118,-116,17);t.cyl(5,6.5,1.6,9,o,-.6,s,`#9b9488`);for(let e=0;e<5;e++)t.cyl(1.9-e*.2,2.1-e*.2,2.4,12,o,1+e*2.4,s,e&1?`#ffffff`:`#e8483c`);return t.cyl(1.5,1.5,.2,12,o,13,s,`#3a4356`),t.cyl(.75,.75,1.3,8,o,13.2,s,`#fff0a0`),t.cyl(.05,1.15,1,10,o,14.5,s,`#e8483c`),t.build()}((t,n,r)=>{let i=hy(t,n,r),a=e.toWorld(i.x,i.z);return[a.x,a.z]});t.setAttribute(`aColor`,new nu(new Float32Array(4).fill(1),4)),this.coastMesh.geometry.dispose(),this.coastMesh.geometry=t}setTema(e,t){this.tema=e,this.ground.defines.THEME!==e.n&&(this.ground.defines.THEME=e.n,this.ground.needsUpdate=!0),this.gl.setClearColor(e.fondo),this.coastMesh.visible=e.n===0,e.n===0&&this.setCoast(t);let n=this.objMat.uniforms;if(n.uLo.value.set(...e.sombra),n.uHi.value.set(...e.sol),e.particulas){let t=this.partMat.uniforms;t.uVel.value.set(...e.particulas.vel),t.uSize.value=e.particulas.tam,t.uAlpha.value=e.particulas.alfa,t.uColor.value.set(e.particulas.color),this.parts.geometry.setDrawRange(0,e.particulas.cuantas)}for(let e of this.skyMeshes.values())e.visible=!1;for(let t of e.cielo)this.skyMeshes.has(t.que)||this.skyMeshes.set(t.que,this.instanced(t.que===`trineo`?h4(`trineo`):_4(t.que),16));let r=uy(99+e.n);this.decor=[];for(let[n,i,a,o,s]of e.fuera){let e=v.findIndex(e=>e.id===n),c=this.palettes[e];this.ensure(e);for(let n=0;n<i;n++)for(let n=0;n<6;n++){let n=Math.floor(r()*4),i=a+r()*(o-a),l=100+i,u=(r()*2-1)*l,d=n&1?-1:1,f=hy(n<2?u:l*d,n<2?l*d:u,i),{x:p,z:m}=t.toWorld(f.x,f.z),h=s*(.85+r()*.3),g=v[e].radius*h;if(!(my(f.x,f.z)<101+g*.9||this.decor.some(e=>(e.x-p)**2+(e.z-m)**2<(g+v[e.k].radius*e.s)**2))){this.decor.push({k:e,x:p,z:m,rot:g>3?t.turn(f.x,f.z,Math.floor(r()*4)*Math.PI/2):r()*6.28,s:h,c:c[Math.floor(r()*c.length)],ph:r()*.99});break}}}}pitGeo=new K(1.01,1.01,1,64,1).translate(0,-.5,0);rimGeo=new lp(.985,1.14,64).rotateX(-Math.PI/2);makeView(){let e=new yp({vertexShader:t3,fragmentShader:n3,side:1,uniforms:{uInner:{value:new W},uStars:{value:0},uTime:{value:0}}}),t=new yp({vertexShader:o3,fragmentShader:s3,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-3,polygonOffsetUnits:-8,uniforms:{uA:{value:new W},uB:{value:new W},uPattern:{value:0},uTime:{value:0},uAlpha:{value:1},uPulse:{value:0}}}),n=new yp({vertexShader:r3,fragmentShader:i3,uniforms:{uGlow:{value:0}}}),r=new yp({vertexShader:o3,fragmentShader:a3,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-3,polygonOffsetUnits:-8,uniforms:{uA:t.uniforms.uA,uB:t.uniforms.uB,uTime:t.uniforms.uTime,uAlpha:t.uniforms.uAlpha}}),i=new vo,a=new El(this.pitGeo,e),o=new El(this.rimGeo,t),s=new El(this.pitGeo,n),c=new El(f3,r),l=new El(m3(),n);return c.position.y=.04,c.renderOrder=7,a.scale.y=3.4,o.position.y=.05,o.renderOrder=7,i.add(a,o,s,c,l),i.visible=!1,{group:i,pit:e,rim:t,pulse:0,gulp:0,gulpV:0,rimMesh:o,pet:s,petMat:n,disc:c,discMat:r,planets:l}}dress(e,t){e.pulse=e.gulp=e.gulpV=0,e.pit.uniforms.uInner.value.set(t.inner),e.rim.uniforms.uA.value.set(t.a),e.rim.uniforms.uB.value.set(t.b),e.rim.uniforms.uPattern.value=t.pattern;let n=function(e){if(!e.model||e.model===`galaxia`)return null;let t=d3.get(e.id);if(!t){let n=new l3;u3[e.model](n,e),t=n.build(),d3.set(e.id,t)}return t}(t),r=t.model===`galaxia`;e.pit.uniforms.uStars.value=+!!r,e.pet.visible=!!n,n&&(e.pet.geometry=n),e.disc.visible=e.planets.visible=r,e.rimMesh.visible=!n&&!r}thumbs=new Map;booth=null;thumb(e){let t=this.thumbs.get(e.id);if(t)return t;if(!this.booth){let e=new Eo,t=this.makeView(),n=new Cm(26,1,.5,40),r=new El(new lp(1,30,64).rotateX(-Math.PI/2),new cl({color:`#382653`,polygonOffset:!0,polygonOffsetFactor:1,polygonOffsetUnits:2}));t.group.visible=!0,e.add(r,t.group),n.position.set(0,7.6,5.6),n.lookAt(0,.1,-.16),this.booth={scene:e,cam:n,view:t,target:new da(176,176,{samples:4})}}let n=this.booth;this.dress(n.view,e),n.view.rim.uniforms.uTime.value=1,n.view.planets.rotation.y=.2,n.cam.zoom=e.model?e.model===`tiburon`?1.05:e.model===`conejo`?1:e.model===`galaxia`?1.12:1.22:1.9,n.cam.updateProjectionMatrix();let r=new Uint8Array(123904);this.gl.setRenderTarget(n.target),this.gl.render(n.scene,n.cam),this.gl.readRenderTargetPixels(n.target,0,0,176,176,r),this.gl.setRenderTarget(null);let i=document.createElement(`canvas`);i.width=i.height=176;let a=i.getContext(`2d`),o=a.createImageData(176,176);for(let e=0;e<176;e++)o.data.set(r.subarray((175-e)*176*4,(176-e)*176*4),e*176*4);a.putImageData(o,0,0);let s=i.toDataURL(`image/png`);return this.gl.getContext().isContextLost()||this.thumbs.set(e.id,s),s}lean(e,t,n){let r=Math.hypot(e,t);return this.q2.setFromAxisAngle(this.up,n),r<1e-4?this.q.copy(this.q2):this.q.setFromAxisAngle(this.axis.set(t/r,0,-e/r),r).multiply(this.q2)}setWorld(e,t){this.world=e,this.snap=!0,this.shakeAmt=0;let n=e.city.warp,r=this.ground.uniforms;this.setTema(v4[e.escena],n),r.uTurn.value.set(n.cos,n.sin),n.waves.forEach((e,t)=>r.uWaves.value[t].set(...e));for(let t of new Set(e.kind))this.ensure(t);this.ground.uniforms.uZones.value=e.city.zones,this.views.forEach((e,n)=>this.dress(e,t[n%t.length]));for(let e of this.chip)e.life=0}setDpr(e){this.dprCap=e,this.resize()}get dpr(){return Math.min(window.devicePixelRatio||1,this.dprCap)}resize(){let e=this.gl.domElement;this.width=Math.max(1,e.clientWidth),this.height=Math.max(1,e.clientHeight),this.gl.setPixelRatio(this.dpr),this.gl.setSize(this.width,this.height,!1),this.camera.aspect=this.width/this.height,this.camera.fov=this.camera.aspect<1?40:34,this.camera.updateProjectionMatrix()}pulse(e){this.views[e].pulse=1}gulp(e,t){if(!this.reducedMotion){let n=this.views[e];n.gulpV=Math.min(3,n.gulpV+.9+t*.5)}}colorOf(e,t){let n=this.palettes[e];return n[Math.floor(t*n.length)]}shake(e){this.reducedMotion||(this.shakeAmt=Math.min(.5,this.shakeAmt+e))}burst(e,t,n,r,i=g3){if(!this.reducedMotion)for(let a=0;a<r;a++){let r=this.chip[this.chipNext];this.chipNext=(this.chipNext+1)%y3;let o=Math.random()*6.28,s=2+Math.random()*n;r.x=e+Math.cos(o)*n*.7,r.z=t+Math.sin(o)*n*.7,r.y=.4,r.vx=Math.cos(o)*s,r.vz=Math.sin(o)*s,r.vy=5+Math.random()*3*Math.sqrt(n),r.life=.7,r.c=a%3?i:g3,r.size=.12+n*.05}}render(e,t,n=1){let r=this.world;if(!r)return;this.time+=e,this.updateCamera(r.player,e,t,n),this.updateHoles(r,e,t),this.updateObjects(r,t),this.updateChips(e);let i=this.reducedMotion;this.ground.uniforms.uTime.value=i?0:this.time,this.objMat.uniforms.uTime.value=i?0:this.time,this.objMat.uniforms.uMove.value=+!i,this.parts.visible=!!this.tema.particulas&&!i;let a=this.partMat.uniforms;a.uTime.value=this.time,a.uC.value.set(this.camX,0,this.camZ-4),a.uBox.value=Math.min(150,E(this.camR)*n*2.1),a.uPx.value=this.height*this.dpr/(2*Math.tan(this.camera.fov*Math.PI/360))*Math.max(1,this.camR*.35),this.gl.render(this.scene,this.camera)}updateCamera(e,t,n,r){let i=w3(e.px,e.x,n),a=w3(e.pz,e.z,n),o=this.snap?1:1-Math.exp(-t*9),s=this.snap?1:1-Math.exp(-t*1.2);(e.alive||this.snap)&&(this.camX+=(i-this.camX)*o,this.camZ+=(a-this.camZ)*o),this.camR+=(e.radius-this.camR)*s,this.snap=!1;let c=Math.tan(this.camera.fov*Math.PI/360)*Math.min(1,this.camera.aspect),l=E(this.camR)*r/(2*c);this.shakeAmt*=Math.exp(-t*9);let u=Math.sin(this.time*61)*this.shakeAmt,d=Math.cos(this.time*53)*this.shakeAmt;this.camera.position.set(this.camX+u,Math.sin(b3)*l,this.camZ+Math.cos(b3)*l+d),this.camera.rotation.set(-b3,0,0),this.camera.near=Math.max(2,l*.25),this.camera.far=l*4+60,this.camera.updateProjectionMatrix(),this.camera.updateMatrixWorld();let f=w3(e.pshown,e.shown,n);this.v.set(i,0,a).project(this.camera);let p=this.dpr,m=this.height/(2*Math.tan(this.camera.fov*Math.PI/360)*l);this.focus.set((this.v.x*.5+.5)*this.width*p,(this.v.y*.5+.5)*this.height*p,(f*1.7+2)*m*p,e.alive?l-f*.6:0)}updateHoles(e,t,n){for(let r=0;r<8;r++){let i=this.views[r],a=e.holes[r],o=this.screen[r],s=this.holesU[r],c=a?w3(a.pshown,a.shown,n)*(1+Math.max(0,i.gulp)*.9):0;if(!a||c<.05){i.group.visible=!1,o.on=!1,s.set(0,0,0);continue}let l=w3(a.px,a.x,n),u=w3(a.pz,a.z,n);i.pulse=Math.max(0,i.pulse-t*1.8),s.set(l,u,c),i.group.visible=!0,i.group.position.set(l,0,u),i.group.scale.setScalar(c);let d=i.rim.uniforms;d.uTime.value=this.time,d.uPulse.value=i.pulse;let f=a.safeFor>0&&a.alive?.5+.5*Math.sin(this.time*18):0;if(d.uAlpha.value=1-f*.7,i.pit.uniforms.uTime.value=this.time,i.petMat.uniforms.uGlow.value=Math.min(.8,f*.4+i.pulse*.6),i.gulpV+=(-240*i.gulp-15*i.gulpV)*Math.min(t,.03),i.gulp+=i.gulpV*Math.min(t,.03),i.rimMesh.scale.setScalar(1+i.pulse*.12+Math.max(0,i.gulp)*.7),i.pet.visible){let e=this.reducedMotion?0:-a.inX*.3*(a.inZ>.3?-1:1);i.pet.rotation.y+=(e-i.pet.rotation.y)*Math.min(1,t*6),i.pet.scale.set(1+i.gulp*.35,1-i.gulp*1.6+i.pulse*.35*Math.abs(Math.sin(i.pulse*9))+(this.reducedMotion?0:Math.sin(this.time*5+r)*.03),1+i.gulp*.35)}i.planets.visible&&(i.planets.rotation.y=this.time*.7),this.v.set(l,i.pet.visible?c*.9:0,u-c*(i.pet.visible?1.75:i.planets.visible?1.6:1.15)).project(this.camera),o.x=(this.v.x*.5+.5)*this.width,o.y=(.5-this.v.y*.5)*this.height,o.r=c,o.on=a.alive&&Math.abs(this.v.x)<1.1&&Math.abs(this.v.y)<1.1}}updateObjects(e,t){let n=1/0,r=-1/0,i=1/0,a=-1/0,o=this.camera.position;for(let e=0;e<4;e++){this.v.set(e&1?1:-1,e&2?1:-1,.5).unproject(this.camera).sub(o);let t=o.y/Math.max(.05*this.v.length(),-this.v.y),s=o.x+this.v.x*t,c=o.z+this.v.z*t;n=Math.min(n,s),r=Math.max(r,s),i=Math.min(i,c),a=Math.max(a,c)}for(let e of this.meshes)e&&(e.count=0);let s=0,c=this.shadow.array;for(let o=0;o<e.count;o++){let l=e.state[o];if(l===2)continue;let u=e.kind[o],d=x3[u],f=v[u].height,p=e.x[o],m=e.z[o];if(l!==1&&(p=w3(e.px[o],p,t),m=w3(e.pz[o],m,t)),p<n-d||p>r+d||m<i-d||m>a+d+f*.8)continue;let h=this.meshes[u],g=h.count,_=0,y=0;if(g>=_3)continue;let b=h.instanceMatrix.array,x=g*16,S=e.rot[o],C=e.age[o],w=C<.5?this.reducedMotion?1:Math.max(.05,C3(C*2)):1;if(l===1){let n=e.holes[e.owner[o]],r=Math.min(.28,Math.max(0,-e.vy[o])*.014),i=Math.max(0,1-Math.max(0,-e.y[o]-f)*.03);this.lean(e.tiltX[o],e.tiltZ[o],S),this.v.set(w3(n.px,n.x,t)+e.fallDx[o],e.y[o],w3(n.pz,n.z,t)+e.fallDz[o]),this.m.compose(this.v,this.q,this.reducedMotion?this.one.setScalar(Math.max(.5,i)):this.one.set(1-r*.4,1+r,1-r*.4).multiplyScalar(Math.max(.5,i))).toArray(b,x),_=S3[u]?2:1}else{let t=e.shake[o];if(!this.reducedMotion&&(e.move[o]!==_y.none&&(e.x[o]-e.px[o])**2+(e.z[o]-e.pz[o])**2>1e-5&&(_=1),S3[u])){for(let t of e.holes)if(t.alive&&(t.x-p)**2+(t.z-m)**2<(t.radius+2.6)**2){_=2;break}y=_===2?Math.abs(Math.sin(this.time*11+o))*.24:_?Math.abs(Math.sin(this.time*9+o))*.05:0}let n=e.tiltX[o],r=e.tiltZ[o];if(n||r||t>0&&!this.reducedMotion)this.lean(n,r+(this.reducedMotion||t<=0?0:Math.sin(this.time*45+o)*t*(.1/Math.sqrt(f))),S),this.m.compose(this.v.set(p,e.y[o]+y,m),this.q,this.one.setScalar(w)).toArray(b,x);else{let e=Math.cos(S)*w,t=Math.sin(S)*w;b[x]=e,b[x+1]=0,b[x+2]=-t,b[x+3]=0,b[x+4]=0,b[x+5]=w,b[x+6]=0,b[x+7]=0,b[x+8]=t,b[x+9]=0,b[x+10]=e,b[x+11]=0,b[x+12]=p,b[x+13]=y,b[x+14]=m,b[x+15]=1}if(s<v3){let e=s++*4;c[e]=p+d*.22,c[e+1]=m-d*.12,c[e+2]=d*1.25*w,c[e+3]=d>3?.42:.3}}let T=this.colorOf(u,e.tint[o]),E=h.geometry.attributes.aColor.array;E[g*4]=T.r,E[g*4+1]=T.g,E[g*4+2]=T.b,E[g*4+3]=_+o*.618%1*.99,h.count=g+1}let l=(e,t,n,r,i,a,o,s)=>{let c=e.count++,l=e.instanceMatrix.array,u=e.geometry.attributes.aColor.array;this.m.compose(this.v.set(t,n,r),this.q.setFromAxisAngle(this.up,i),this.one.setScalar(a)).toArray(l,c*16),u[c*4]=o.r,u[c*4+1]=o.g,u[c*4+2]=o.b,u[c*4+3]=s},u=(e,t,n,r)=>{if(s<v3){let i=s++*4;c[i]=e,c[i+1]=t,c[i+2]=n,c[i+3]=r}};for(let e of this.decor){let t=v[e.k].radius*e.s,o=this.meshes[e.k];o.count>=_3||e.x<n-t||e.x>r+t||e.z<i-t||e.z>a+t+v[e.k].height*e.s*.8||(l(o,e.x,0,e.z,e.rot,e.s,e.c,e.ph),u(e.x+t*.2,e.z-t*.1,t*1.25,.3))}for(let e of this.tema.cielo){let t=this.skyMeshes.get(e.que),n=e.que===`pajaro`;t.count=0;for(let r=0;r<e.cuantos;r++){let i=n?58:46+r%2*22,a=(this.reducedMotion?0:this.time*e.vel/i)+(n?r*.045:r/e.cuantos*6.28+1),o=i+(n?(r%3-1)*3.2:0),s=Math.cos(a)*o,c=Math.sin(a)*o*.9;l(t,s,e.alto+Math.sin(this.time*.8+r*2)*.7,c,e.que===`trineo`?-a-Math.PI/2:-a,n?1.1:1,e.color?this.skyColor.set(e.color):h3,1+r*.37%.99),u(s,c,n?.8:3,n?.2:.22)}this.upload(t)}for(let e of this.meshes)e&&this.upload(e);this.shadowGeo.instanceCount=s,this.shadow.clearUpdateRanges(),this.shadow.addUpdateRange(0,s*4),this.shadow.needsUpdate=!0}upload(e){if(e.visible=e.count>0,!e.visible)return;let t=e.geometry.attributes.aColor;e.instanceMatrix.clearUpdateRanges(),e.instanceMatrix.addUpdateRange(0,e.count*16),e.instanceMatrix.needsUpdate=!0,t.clearUpdateRanges(),t.addUpdateRange(0,e.count*4),t.needsUpdate=!0}updateChips(e){let t=0,n=this.chips.instanceMatrix.array,r=this.chips.geometry.attributes.aColor.array;for(let i of this.chip)i.life<=0||(i.life-=e,i.vy-=22*e,i.x+=i.vx*e,i.y=Math.max(.1,i.y+i.vy*e),i.z+=i.vz*e,this.q.setFromAxisAngle(this.up,i.life*9),this.m.compose(this.v.set(i.x,i.y,i.z),this.q,this.one.setScalar(Math.max(.01,i.size*Math.min(1,i.life*3)))).toArray(n,t*16),r[t*4]=i.c.r,r[t*4+1]=i.c.g,r[t*4+2]=i.c.b,r[t*4+3]=0,t++);this.chips.count=t,this.upload(this.chips)}},E3=(...e)=>t=>Object.entries(t.eaten).reduce((t,[n,r])=>t+(e.includes(n)||e.includes(v[S[n]].role)?r:0),0),e6=[{id:`coches20`,text:`Trágate 20 vehículos en una partida`,goal:20,coins:60,how:`single`,value:E3(`coche`,`bus`,`camion`,`moto`)},{id:`arboles100`,text:`Trágate 100 árboles, cactus o palmeras`,goal:100,coins:60,how:`sum`,value:E3(`arbol`)},{id:`casas10`,text:`Trágate 10 casas en una partida`,goal:10,coins:80,how:`single`,value:E3(`casa`)},{id:`conos60`,text:`Trágate 60 conos, barriles o regalos`,goal:60,coins:50,how:`sum`,value:E3(`cono`)},{id:`torre1`,text:`Trágate una torre`,goal:1,coins:100,how:`single`,value:E3(`torre`)},{id:`buses8`,text:`Trágate 8 vehículos grandes`,goal:8,coins:60,how:`sum`,value:E3(`bus`,`camion`)},{id:`rivales3`,text:`Trágate 3 rivales en una partida`,goal:3,coins:90,how:`single`,value:e=>e.kills},{id:`rivales10`,text:`Trágate 10 rivales`,goal:10,coins:100,how:`sum`,value:e=>e.kills},{id:`nivel7`,text:`Llega al tamaño 7`,goal:7,coins:80,how:`single`,value:e=>e.maxLevel},{id:`podio2`,text:`Acaba 2 veces en el podio`,goal:2,coins:80,how:`sum`,value:e=>+(e.mode===`clasico`&&e.place<=3)},{id:`partidas5`,text:`Juega 5 partidas`,goal:5,coins:70,how:`sum`,value:()=>1},{id:`solo30`,text:`Llega al 30 % en Solo`,goal:30,coins:90,how:`single`,value:e=>e.mode===`solo`?Math.floor(e.percent):0},{id:`puntos5000`,text:`Suma 5.000 puntos`,goal:5e3,coins:80,how:`sum`,value:e=>e.points},{id:`bancas25`,text:`Trágate 25 bancas`,goal:25,coins:50,how:`sum`,value:E3(`banca`)},{id:`oeste1`,text:`Juega en el Lejano Oeste`,goal:1,coins:50,how:`sum`,value:(e=>t=>+(t.escena===e))(`oeste`)},{id:`cofres15`,text:`Trágate 15 cofres en la Bahía pirata`,goal:15,coins:80,how:`sum`,value:E3(`cofre`)},{id:`regalos40`,text:`Trágate 40 regalos en Navidad`,goal:40,coins:80,how:`sum`,value:E3(`regalo`)},{id:`robots30`,text:`Trágate 30 robots en la Ciudad neón`,goal:30,coins:80,how:`sum`,value:E3(`robot`)},{id:`caza1`,text:`Gana una Cacería`,goal:1,coins:120,how:`sum`,value:e=>+(e.mode===`caza`&&e.place===1)}],t6=e=>e6.find(t=>t.id===e),n6=[`flotante`,`izquierda`,`centro`,`derecha`];function r6(){return{v:1,seq:0,name:``,coins:0,xp:0,level:1,owned:[`clasico`],skin:`clasico`,escena:`ciudad`,records:{clasico:0,solo:0,caza:0},stats:{matches:0,wins:0,points:0,kills:0,objects:0,stars3:0,maxLevel:1},missions:[{id:`partidas5`,progress:0},{id:`coches20`,progress:0},{id:`conos60`,progress:0}],missionTurn:0,settings:{music:!0,sfx:!0,quality:`auto`,joystick:`flotante`},lastMatch:``,installDismissed:!1,recent:[],classicPlayed:0}}var i6={0:e=>({...e,v:1,records:{clasico:e.best??0,solo:0}})},a6=e=>e&&typeof e==`object`&&!Array.isArray(e)?e:{},o6=(e,t=0,n=0,r=1e9)=>typeof e==`number`&&Number.isFinite(e)?Math.min(r,Math.max(n,e)):t,s6=(e,t=0,n=0,r=1e9)=>Math.floor(o6(e,t,n,r)),c6=(e,t)=>typeof e==`string`?e.slice(0,t):``;function l6(e){let t=a6(e);if(typeof t.v!=`number`)return null;for(;t.v<1;){let e=i6[t.v];if(!e)return null;t=e(t)}let n=r6(),r=a6(t.records),i=a6(t.stats),a=a6(t.settings);n.seq=s6(t.seq),n.name=c6(t.name,14),n.coins=s6(t.coins),n.xp=s6(t.xp),n.level=s6(t.level,1,1,9999),Array.isArray(t.owned)&&(n.owned=[...new Set([`clasico`,...t.owned.filter(e=>k.some(t=>t.id===e))])]),n.owned.includes(t.skin)&&(n.skin=t.skin),n.escena=te(t.escena),n.records={clasico:s6(r.clasico),solo:o6(r.solo,0,0,100),caza:s6(r.caza,0,0,3600)};for(let e of Object.keys(n.stats))n.stats[e]=s6(i[e],n.stats[e]);if(Array.isArray(t.missions)){let e=new Set;for(n.missions=t.missions.map(a6).filter(t=>typeof t.id==`string`&&t6(t.id)&&!e.has(t.id)&&!!e.add(t.id)).slice(0,3).map(e=>({id:e.id,progress:s6(e.progress)})),n.missionTurn=s6(t.missionTurn);n.missions.length<3;)n.missions.push(u6(n))}return n.settings={music:a.music!==!1,sfx:a.sfx!==!1,quality:a.quality===`baja`||a.quality===`alta`?a.quality:`auto`,joystick:n6.find(e=>e===a.joystick)??`flotante`},n.lastMatch=c6(t.lastMatch,60),n.installDismissed=t.installDismissed===!0,Array.isArray(t.recent)&&(n.recent=t.recent.map(e=>s6(e,8,1,8)).slice(-5)),n.classicPlayed=s6(t.classicPlayed),n}function u6(e){for(let t=0;t<e6.length;t++){let n=e6[(e.missionTurn+t)%e6.length];if(!e.missions.some(e=>e.id===n.id))return e.missionTurn=(e.missionTurn+t+1)%e6.length,{id:n.id,progress:0}}return{id:e6[0].id,progress:0}}function d6(e,t){let n=A(t);return n.id!==t||e.owned.includes(t)||n.price===void 0||e.coins<n.price?!1:(e.coins-=n.price,e.owned.push(t),e.skin=t,!0)}function f6(e){if(e.classicPlayed<3)return .1+e.classicPlayed*.05;let t=e.recent.reduce((e,t)=>e+t,0)/Math.max(1,e.recent.length);return Math.min(.85,Math.max(.15,.8-(t-1)*.13))}function p6(e){let t=0x811c9dc5;for(let n=0;n<e.length;n++)t=Math.imul(t^e.charCodeAt(n),16777619);return(t>>>0).toString(36)}var m6=e=>{let t=JSON.stringify(e);return`${p6(t)}|${t}`};function h6(e){if(!e)return null;let t=e.indexOf(`|`),n=e.slice(t+1);if(t<1||p6(n)!==e.slice(0,t))return null;try{return l6(JSON.parse(n))}catch{return null}}var g6=class{kv;constructor(e=()=>localStorage){this.kv=e}load(){let e,t;try{let n=this.kv();e=n.getItem(`hv.a`),t=n.getItem(`hv.b`),n.setItem(`hv.test`,`1`)}catch{return{data:r6(),status:`blocked`}}let n=h6(e),r=h6(t),i=n&&r?n.seq>=r.seq?n:r:n??r;if(i)return{data:i,status:`ok`};if(!e&&!t)return{data:r6(),status:`new`};try{this.kv().setItem(`hv.danado`,`${e}
${t}`)}catch{}return{data:r6(),status:`corrupt`}}save(e){e.seq++;try{return this.kv().setItem(e.seq%2?`hv.a`:`hv.b`,m6(e)),!0}catch{return!1}}};function _6(e){let[t,n,r]=e.replace(/\s+/g,``).split(`.`);if(t!==`HV1`||!n||!r||p6(r)!==n)return null;try{let e=atob(r.replace(/-/g,`+`).replace(/_/g,`/`));return l6(JSON.parse(new TextDecoder().decode(Uint8Array.from(e,e=>e.charCodeAt(0)))))}catch{return null}}var v6=new URL(`ciudad-930BYY-d.jpg`,import.meta.url).href,y6=new URL(`navidad-D2Xp_jE6.jpg`,import.meta.url).href,b6=new URL(`neon-DghJo7in.jpg`,import.meta.url).href,x6=new URL(`oeste-C_PW8pTx.jpg`,import.meta.url).href,S6=new URL(`pirata-Cl-eASxT.jpg`,import.meta.url).href,C6=new TextEncoder,w6=new TextDecoder;function T6(e,...t){let n=0;for(let e of t)n+=e.length;let r=[e],i=n;do{let e=i%128;i=Math.floor(i/128),r.push(i?e|128:e)}while(i);let a=new Uint8Array(r.length+n);a.set(r);let o=r.length;for(let e of t)a.set(e,o),o+=e.length;return a}var E6=e=>{let t=C6.encode(e),n=new Uint8Array(t.length+2);return n[0]=t.length>>8,n[1]=t.length&255,n.set(t,2),n},eb=class{buf=new Uint8Array;push(e,t){let n=new Uint8Array(this.buf.length+e.length);n.set(this.buf),n.set(e,this.buf.length);let r=0;for(;;){let e=0,i=1,a=r+1,o=!1;for(;a<n.length&&a<r+5;){let t=n[a++];if(e+=(t&127)*i,i*=128,!(t&128)){o=!0;break}}if(!o||a+e>n.length)break;t(n[r],n.subarray(a,a+e)),r=a+e}this.buf=n.slice(r)}},tb=class{ready=!1;ws=null;closed=!1;ping=0;retry=0;url;topic;onData;constructor(e,t,n){this.url=e,this.topic=t,this.onData=n,this.open()}open(){if(this.closed)return;let e;try{e=new WebSocket(this.url,`mqtt`)}catch{this.again();return}this.ws=e,e.binaryType=`arraybuffer`;let t=new eb;e.onopen=()=>e.send(T6(16,E6(`MQTT`),new Uint8Array([4,2,0,30]),E6(`hv`+Math.random().toString(36).slice(2,14)))),e.onmessage=n=>t.push(new Uint8Array(n.data),(t,n)=>{if(t>>4==2)n[1]===0?e.send(T6(130,new Uint8Array([0,1]),E6(this.topic),new Uint8Array([0]))):e.close();else if(t>>4==9)this.ready=!0,clearInterval(this.ping),this.ping=window.setInterval(()=>{e.readyState===1&&e.send(T6(192))},15e3);else if(t>>4==3){let e=n[0]<<8|n[1];w6.decode(n.subarray(2,2+e))===this.topic&&this.onData(n.slice(2+e))}}),e.onclose=()=>{this.ws===e&&(this.ready=!1,clearInterval(this.ping),this.again())}}again(){clearTimeout(this.retry),this.closed||(this.retry=window.setTimeout(()=>this.open(),1500))}publish(e,t){this.ready&&this.ws.readyState===1&&this.ws.bufferedAmount<2e5&&this.ws.send(T6(48,E6(e),t))}close(){this.closed=!0,this.ready=!1,clearInterval(this.ping),clearTimeout(this.retry);let e=this.ws;this.ws=null,e?.close()}},nb=[`wss://broker.emqx.io:8084/mqtt`,`wss://broker.hivemq.com:8884/mqtt`],rb=[{urls:[`stun:stun.l.google.com:19302`,`stun:stun.cloudflare.com:3478`]}],ib=`ABCDEFGHJKMNPQRSTUVWXYZ23456789`,ab=e=>e.toUpperCase().replace(/[^A-Z0-9]/g,``).slice(0,6),ob=class{next=1;held=new Map;timer=0;out;constructor(e){this.out=e}push(e,t){!Number.isInteger(e)||e<this.next||this.held.size>400||(this.held.set(e,t),this.flush(),this.held.size&&!this.timer&&(this.timer=setTimeout(()=>{this.timer=0,this.held.size&&(this.next=Math.min(...this.held.keys()),this.flush())},500)))}flush(){for(;this.held.has(this.next);){let e=this.held.get(this.next);this.held.delete(this.next++),this.out(e)}}};async function sb(e){let t=await crypto.subtle.importKey(`raw`,new TextEncoder().encode(e),`PBKDF2`,!1,[`deriveBits`]),n=new Uint8Array(await crypto.subtle.deriveBits({name:`PBKDF2`,hash:`SHA-256`,salt:new TextEncoder().encode(`hoyo-voraz-sala-1`),iterations:15e4},t,384));return{topic:Array.from(n.subarray(0,16),e=>e.toString(16).padStart(2,`0`)).join(``),key:await crypto.subtle.importKey(`raw`,n.slice(16),`AES-GCM`,!1,[`encrypt`,`decrypt`])}}var cb=class{lastSeen=performance.now();connected=!1;id=Math.random().toString(36).slice(2,12);peer=``;n=0;mqtts=[];key=null;out=``;chain=Promise.resolve();inbox;pc=null;dc=null;timer=0;closed=!1;lastSent=0;host;hello;on;relayOnly;constructor(e,t,n,r,i={}){this.host=t,this.hello=n,this.on=r,this.relayOnly=!!i.relayOnly,this.inbox=new ob(e=>this.deliver(e)),sb(e).then(({topic:e,key:n})=>{if(this.closed)return;this.key=n;let r=`hoyovoraz/${e}/`;this.out=r+(t?`b`:`a`),this.mqtts=(i.brokers??nb).map(e=>new tb(e,r+(t?`a`:`b`),e=>{this.chain=this.chain.then(()=>this.open(e)).catch(()=>{})})),this.timer=window.setInterval(()=>this.beat(),700)})}get direct(){return this.dc?.readyState===`open`}get online(){return this.mqtts.some(e=>e.ready)}beat(){!this.host&&!this.connected?this.relay({from:this.id,n:0,d:{t:`hola`,hello:this.hello()}}):this.connected&&performance.now()-this.lastSent>900&&this.send({t:`k`})}send(e){if(!this.peer||this.closed)return;this.lastSent=performance.now();let t={from:this.id,to:this.peer,n:++this.n,d:e};if(this.direct)try{this.dc.send(JSON.stringify(t));return}catch{}this.relay(t)}relay(e){let t=this.key;if(!t)return;let n=crypto.getRandomValues(new Uint8Array(12));crypto.subtle.encrypt({name:`AES-GCM`,iv:n},t,new TextEncoder().encode(JSON.stringify(e))).then(e=>{let t=new Uint8Array(12+e.byteLength);t.set(n),t.set(new Uint8Array(e),12);for(let e of this.mqtts)e.publish(this.out,t)})}async open(e){let t=await crypto.subtle.decrypt({name:`AES-GCM`,iv:e.slice(0,12)},this.key,e.slice(12));this.receive(JSON.parse(new TextDecoder().decode(t)))}receive(e){if(!this.closed&&e&&typeof e.from==`string`&&e.d){if(e.d.t===`hola`&&this.host){if(this.peer&&e.from!==this.peer){this.relay({from:this.id,to:e.from,n:0,d:{t:`llena`}});return}this.peer||(this.peer=e.from,this.join(e.d.hello)),this.relay({from:this.id,to:e.from,n:0,d:{t:`pasa`,hello:this.hello()}})}else if(e.to===this.id){if(!this.host&&!this.connected){if(e.d.t===`llena`){this.on.refused();return}if(e.d.t!==`pasa`)return;this.peer=e.from,this.join(e.d.hello)}else e.from===this.peer&&(this.lastSeen=performance.now(),e.n&&this.inbox.push(e.n,e.d))}}}join(e){this.connected=!0,this.lastSeen=performance.now(),this.on.peer(e),this.host&&!this.relayOnly&&this.offer().catch(()=>{})}deliver(e){e.t!==`k`&&(e.t===`rtc`?this.signal(e).catch(()=>{}):this.on.message(e))}makePc(){let e=this.pc=new RTCPeerConnection({iceServers:rb});return e.ondatachannel=e=>this.useChannel(e.channel),e}useChannel(e){this.dc=e,e.onmessage=e=>{try{this.receive(JSON.parse(e.data))}catch{}}}async local(e){await new Promise(t=>{e.iceGatheringState===`complete`&&t(),e.addEventListener(`icegatheringstatechange`,()=>{e.iceGatheringState===`complete`&&t()}),setTimeout(t,2500)}),this.closed||this.send({t:`rtc`,type:e.localDescription.type,sdp:e.localDescription.sdp})}async offer(){let e=this.makePc();this.useChannel(e.createDataChannel(`juego`)),await e.setLocalDescription(await e.createOffer()),await this.local(e)}async signal(e){if(this.relayOnly)return;if(this.host){this.pc?.signalingState===`have-local-offer`&&await this.pc.setRemoteDescription({type:`answer`,sdp:e.sdp});return}let t=this.makePc();await t.setRemoteDescription({type:`offer`,sdp:e.sdp}),await t.setLocalDescription(await t.createAnswer()),await this.local(t)}close(){this.closed||(this.send({t:`adios`}),this.closed=!0,clearInterval(this.timer),setTimeout(()=>{this.dc?.close(),this.pc?.close();for(let e of this.mqtts)e.close()},400))}},lb=e=>e.replace(/[&<>"']/g,e=>`&#${e.charCodeAt(0)};`),ub=e=>Math.floor(e).toLocaleString(`es`),db=`<i class="coin" aria-hidden="true"></i>`,fb=`<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 15V3M8 7l4-4 4 4M7 11H5v10h14V11h-2"/></svg>`,pb=`<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="4"/><path d="M12 8v8M8 12h8"/></svg>`,mb=`<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="4"/></svg>`,hb=Object.assign({"./escenas/ciudad.jpg":v6,"./escenas/navidad.jpg":y6,"./escenas/neon.jpg":b6,"./escenas/oeste.jpg":x6,"./escenas/pirata.jpg":S6}),gb=e=>e===`sorpresa`?N.sorpresa:M(e).nombre,_b=e=>e===`sorpresa`?`<span class="foto azar" aria-hidden="true">?</span>`:`<img class="foto" src="${hb[`./escenas/${e}.jpg`]??``}" alt="">`,vb=(e,t,n=!1)=>t.map(t=>`<button class="escena" data-do="escena" data-arg="${t}" aria-pressed="${t===e}" ${n?`disabled`:``}>${_b(t)}<span>${gb(t)}</span></button>`).join(``),yb=[...j.map(e=>e.id),ee],bb=navigator.userAgent,xb=/iPhone|iPad|iPod/.test(bb)||/Macintosh/.test(bb)&&navigator.maxTouchPoints>1,Sb=matchMedia(`(display-mode: standalone)`).matches||navigator.standalone===!0,Cb=matchMedia(`(pointer: coarse)`).matches,wb=e=>`${Math.floor(e/60)}:${String(Math.floor(e%60)).padStart(2,`0`)}`,Tb=e=>`${e===1?N.queda:N.quedan} ${e}`,Eb=class{mode=`clasico`;host;menu;hud;sheet;clock;board;sizeBar;sizeText;toastEl;center;tutorial;notice;tags=[];mate;pops=[];popNext=0;pending=0;pendingFor=0;toastUntil=0;noticeTimer=0;lastClock=``;lastBoard=0;lastCenter=``;panel=null;hideImportTip=!1;constructor(e,t){this.host=t,e.innerHTML=`
      <div id="hud" class="screen" hidden>
        <div id="tags" aria-hidden="true"></div><div id="mate" aria-hidden="true" hidden><i></i><span></span></div>
        <button id="pauseBtn" aria-label="${N.pausa}"></button><div id="clock" role="timer"></div><ol id="board"></ol>
        <div id="size"><i></i><b></b></div><div id="toast" role="status"></div>
        <div id="tutorial" hidden><i></i>${Cb?N.tutorial:N.tutorialPC}<small>${N.tutorialRegla}</small></div>
      </div>
      <div id="center" aria-live="assertive"></div>
      <div id="menu" class="screen"></div>
      <div id="sheet" class="screen sheet" hidden></div>
      <div id="notice" role="status" hidden></div>`;let n=t=>e.querySelector(`#`+t);this.menu=n(`menu`),this.hud=n(`hud`),this.sheet=n(`sheet`),this.clock=n(`clock`),this.board=n(`board`),this.sizeBar=e.querySelector(`#size i`),this.sizeText=e.querySelector(`#size b`),this.toastEl=n(`toast`),this.center=n(`center`),this.tutorial=n(`tutorial`),this.notice=n(`notice`),this.mate=n(`mate`);let r=n(`tags`);for(let e=0;e<8;e++){let e=document.createElement(`div`);e.className=`tag`,r.append(e),this.tags.push(e)}for(let e=0;e<10;e++){let e=document.createElement(`div`);e.className=`pop`,r.append(e),this.pops.push({el:e,life:0,x:0,y:0})}n(`pauseBtn`).addEventListener(`click`,()=>t.pause()),e.addEventListener(`click`,e=>{let n=e.target.closest(`[data-do]`);n&&(t.click(),this.act(n.dataset.do,n.dataset.arg??``))}),e.addEventListener(`input`,e=>this.onChange(e.target)),e.addEventListener(`keydown`,e=>{let t=e.target;e.key===`Enter`&&(t.name===`name`?t.blur():t.name===`code`&&this.act(`join`,``))})}showMenu(){this.hud.hidden=!0,this.closePanel(),this.setCenter(``),this.menu.hidden=!1,this.renderMenu()}showHud(e,t){this.menu.hidden=!0,this.closePanel(),this.hud.hidden=!1,this.tutorial.hidden=!t,this.mate.hidden=!0,this.hud.classList.toggle(`quieto`,Cb&&this.host.data().settings.joystick!==`flotante`),this.toastEl.classList.remove(`on`),this.pending=0,this.lastBoard=0,this.lastClock=``;for(let e of this.pops)e.life=0,e.el.style.opacity=`0`;this.tags.forEach((t,n)=>{t.textContent=e.holes[n]?.name??``,t.style.display=`none`})}hideTutorial(){this.tutorial.hidden=!0}back(){this.panel===`sala`&&this.host.leaveRoom(),this.panel&&(this.closePanel(),this.renderMenu())}closePanel(){this.panel=null,this.sheet.hidden=!0,this.sheet.innerHTML=``}open(e,t,n=!1){let r=this.panel!==e,i=r?0:this.sheet.firstElementChild?.scrollTop??0;this.panel=e,this.sheet.hidden=!1,this.sheet.innerHTML=`<div class="panel${n?` wide`:``}" role="dialog" aria-modal="true">${t}</div>`,this.sheet.firstElementChild.scrollTop=i,r&&this.sheet.firstElementChild.classList.add(`entra`),this.sheet.querySelector(`.tira [aria-pressed=true]`)?.scrollIntoView({block:`nearest`,inline:`center`}),r&&this.sheet.querySelector(`button`)?.focus({preventScroll:!0})}head(e){return`<div class="head"><h2>${e}</h2><button class="soft" data-do="back">${N.volver}</button></div>`}act(e,t){let n=this.host,r=n.data();switch(e){case`play`:n.play(this.mode);break;case`mode`:this.mode=t,this.renderMenu();break;case`sala`:this.room();break;case`escenas`:this.open(`escenas`,`${this.head(N.escenarios)}<div class="escenas">${vb(r.escena,yb)}</div>`,!0);break;case`escena`:n.setEscena(t),this.panel===`escenas`&&this.back();break;case`create`:n.createRoom();break;case`join`:{let e=ab(this.sheet.querySelector(`input[name=code]`).value);e.length===6?n.joinRoom(e):this.say(N.salaCorta);break}case`share`:n.shareRoom();break;case`team`:n.setTeam(t===`1`);break;case`go`:n.startRoom();break;case`joystick`:r.settings.joystick=t,n.save(),n.settingsChanged(),this.settings();break;case`skins`:this.skins();break;case`misiones`:this.missions();break;case`ajustes`:this.settings();break;case`back`:this.back();break;case`install`:n.install?.();break;case`resume`:n.resume();break;case`quit`:n.quit();break;case`reload`:location.reload();break;case`update`:n.update?.();break;case`skin`:r.skin=t,n.save(),this.skins();break;case`buy`:d6(r,t)&&(n.save(),this.skins());break;case`quality`:r.settings.quality=t,n.save(),n.settingsChanged(),this.settings();break;case`dismiss`:r.installDismissed=!0,n.save(),this.renderMenu();break;case`dismissImport`:this.hideImportTip=!0,this.renderMenu();break;case`copy`:this.copy();break;case`import`:this.settings(`paste`);break;case`check`:{let e=this.sheet.querySelector(`textarea`).value,t=_6(e);t?this.settings(`confirm`,``,t):this.settings(`paste`,e);break}case`replace`:this.candidate&&(n.replaceData(this.candidate),this.candidate=null,this.settings(),this.say(N.importado));break;case`cancel`:this.candidate=null,this.settings()}}onChange(e){let t=this.host.data();if(e.name===`music`)t.settings.music=e.checked;else if(e.name===`sfx`)t.settings.sfx=e.checked;else if(e.name===`name`)t.name=e.value.trim().slice(0,14);else return;this.host.save(),this.host.settingsChanged()}async copy(){let e=function(e){let t=new TextEncoder().encode(JSON.stringify(e)),n=``;for(let e of t)n+=String.fromCharCode(e);let r=btoa(n).replace(/\+/g,`-`).replace(/\//g,`_`).replace(/=+$/,``);return`HV1.${p6(r)}.${r}`}(this.host.data());try{await navigator.clipboard.writeText(e),this.say(N.copiado)}catch{this.settings(`manual`,e),this.sheet.querySelector(`textarea`)?.select()}}say(e,t=3500){this.notice.textContent=e,this.notice.hidden=!1,clearTimeout(this.noticeTimer),this.noticeTimer=window.setTimeout(()=>{this.notice.hidden=!0},t)}renderMenu(){if(this.menu.hidden)return;let e=this.host.data(),t=e.stats.matches>0,n=(e,t,n,r)=>`<button class="mode" data-do="mode" data-arg="${e}" aria-pressed="${this.mode===e}">${t}<small>${r?`${N.mejor}: ${r}`:n}</small></button>`,r=``;this.host.update?r=`<div class="tip"><b>${N.version}</b> <button data-do="update">${N.actualizar}</button></div>`:xb&&!Sb&&!e.installDismissed?r=`<div class="tip"><b>${t?N.instalarProgreso:N.instalar}</b><div>${N.instalarInfo}</div>
      <ol>${[fb,pb,mb].map((e,t)=>`<li>${e}${N.instalarPasos[t]}</li>`).join(``)}</ol>
      <div class="btns">${t?`<button data-do="copy">${N.copiar}</button>`:``}<button class="ghost" data-do="dismiss">${N.ahoraNo}</button></div></div>`:this.host.install&&!Sb&&!e.installDismissed?r=`<div class="tip"><b>${N.instalarApp}</b><div class="btns"><button data-do="install">${N.instalarBoton}</button><button class="ghost" data-do="dismiss">${N.ahoraNo}</button></div></div>`:Sb&&xb&&this.host.fresh&&!t&&!this.hideImportTip&&(r=`<div class="tip"><b>${N.yaJugabas}</b><div class="btns"><button data-do="import">${N.importaAqui}</button><button class="ghost" data-do="dismissImport">${N.ahoraNo}</button></div></div>`),this.menu.innerHTML=`
      <div class="top"><span class="chip">${N.nivel} ${e.level}<span class="xp"><i style="width:${e.xp/O(e.level)*100}%"></i></span></span><span class="chip">${db}<span id="coins">${ub(e.coins)}</span></span></div>
      <div class="title"><h1>${N.titulo}</h1><p class="lema">${N.lema}</p></div>
      ${r}<div class="actions">
        <div class="modes">${n(`clasico`,N.clasico,N.clasicoInfo,e.records.clasico?ub(e.records.clasico):``)}${n(`caza`,N.caza,N.cazaInfo,e.records.caza?wb(e.records.caza):``)}${n(`solo`,N.solo,N.soloInfo,e.records.solo?`${Math.floor(e.records.solo)} %`:``)}<button class="mode" data-do="sala">${N.juntos}<small>${N.juntosInfo}</small></button></div>
        <button class="elige" data-do="escenas">${_b(e.escena)}<span><small>${N.escenario}</small>${gb(e.escena)}</span><i aria-hidden="true"></i></button>
        <button class="big" data-do="play">${N.jugar}</button>
        <div class="row"><button class="soft" data-do="skins">${N.skins}</button><button class="soft" data-do="misiones">${N.misiones}</button><button class="soft" data-do="ajustes">${N.ajustes}</button></div>
      </div>`}skins(){let e=this.host.data();this.open(`skins`,`${this.head(N.skins)}<span class="chip" style="justify-self:start">${db}${ub(e.coins)}</span><div class="grid">${k.map(t=>{let n=e.owned.includes(t.id),r=e.skin===t.id,i=r?`<button disabled>${N.equipada}</button>`:n?`<button data-do="skin" data-arg="${t.id}">${N.poner}</button>`:t.goal?`<button disabled>${t.goal.text}<br>${Math.min(t.goal.value,e.stats[t.goal.stat])} / ${t.goal.value}</button>`:e.coins>=t.price?`<button class="buy" data-do="buy" data-arg="${t.id}">${N.comprar}: ${ub(t.price)}</button>`:`<button disabled>${ub(t.price)} ${N.monedas}<br>${N.faltan} ${ub(t.price-e.coins)}</button>`;return`<div class="skin${r?` on`:``}"><img src="${this.host.thumb(t)}" width="88" height="88" alt="">${t.name}${i}</div>`}).join(``)}</div>`,!0)}room(){let e=this.host.room(),t=this.host.data(),n=`<div class="head"><h2>${N.sala}</h2><button class="soft" data-do="back">${e?N.salirSala:N.volver}</button></div>`;if(!e){this.open(`sala`,`${n}<p class="note">${N.salaInfo}</p>
        <label class="set">${N.nombre}<input type="text" name="name" maxlength="14" value="${lb(t.name)}" placeholder="${N.jugador[0]}" autocomplete="off" enterkeyhint="done"></label>
        <button class="big" data-do="create">${N.crearSala}</button><p class="note" style="text-align:center">${N.o}</p>
        <div class="join"><input type="text" name="code" maxlength="9" placeholder="${N.codigo}" aria-label="${N.codigo}" autocapitalize="characters" autocomplete="off" autocorrect="off" spellcheck="false" enterkeyhint="go"><button class="soft" data-do="join">${N.entrar}</button></div>`);return}if(!e.peer){this.open(`sala`,e.host?`${n}<div class="code"><small>${N.codigoSala}</small><b>${e.code}</b></div><button class="big" data-do="share">${N.compartir}</button><p class="wait">${e.online?N.esperando:N.sinRed}</p><p class="note" style="text-align:center">${N.esperandoInfo}</p>`:`${n}<div class="code"><small>${N.codigoSala}</small><b>${e.code}</b></div><p class="wait">${e.online?N.buscando:N.sinRed}</p><p class="note" style="text-align:center">${N.buscandoInfo}</p>`);return}let r=e=>`<div class="skin"><img src="${this.host.thumb(k.find(t=>t.id===e.skin)??k[0])}" width="88" height="88" alt="">${lb(e.name)}</div>`,i=(t,n,r)=>`<button class="mode" data-do="team" data-arg="${+!!t}" aria-pressed="${e.team===t}" ${e.host?``:`disabled`}>${n}<small>${r}</small></button>`;this.open(`sala`,`${n}<div class="good">${N.conectados}</div><div class="duo">${r(e.me)}${r(e.peer)}</div>
      <div class="duo">${i(!1,N.rivales,N.rivalesInfo)}${i(!0,N.equipo,N.equipoInfo)}</div>
      <div class="tira">${vb(e.escena,e.host?yb:[e.escena],!e.host)}</div>
      ${e.host?`<button class="big" data-do="go">${N.empezar}</button>`:`<p class="wait">${N.esperaInicio} ${lb(e.peer.name)}</p>`}`)}missionList(){return this.host.data().missions.map(e=>{let t=t6(e.id);return`<div class="mission"><div><span>${t.text}</span><span class="chip" style="background:none;padding:0">${db}${t.coins}</span></div><div class="bar" role="progressbar" aria-valuenow="${e.progress}" aria-valuemax="${t.goal}" style="display:block"><i style="width:${e.progress/t.goal*100}%"></i></div><small class="note">${ub(e.progress)} / ${ub(t.goal)}</small></div>`}).join(``)}missions(){this.open(`misiones`,this.head(N.misiones)+this.missionList())}candidate=null;settings(e=``,t=``,n=null){let r=this.host.data(),i=r.settings;this.candidate=n;let a=(e,t)=>`<label class="set">${t}<input type="checkbox" name="${e}" ${i[e]?`checked`:``}></label>`,o=(e,t)=>`<button data-do="quality" data-arg="${e}" aria-pressed="${i.quality===e}">${t}</button>`,s=`<div class="btns2"><button class="soft" data-do="copy">${N.copiar}</button><button class="soft" data-do="import">${N.importar}</button></div>`;e===`manual`&&(s=`<label class="note">${N.copiaManual}<textarea readonly>${t}</textarea></label>${s}`),e===`paste`&&(s=`<label class="note">${N.pega}<textarea autocapitalize="off" autocomplete="off" spellcheck="false">${lb(t)}</textarea></label>${t?`<p role="alert">${N.codigoMalo}</p>`:``}<div class="btns2"><button class="soft" data-do="cancel">${N.cancelar}</button><button class="soft" data-do="check">${N.revisar}</button></div>`),e===`confirm`&&n&&(s=`<div class="mission"><b>${n.name?lb(n.name)+`, `:``}${N.nivel} ${n.level}</b><span>${ub(n.coins)} ${N.monedas}, ${n.owned.length} skins, ${N.mejor.toLowerCase()} ${ub(n.records.clasico)}</span></div><p class="note">${N.reemplazarInfo}</p><div class="btns2"><button class="soft" data-do="cancel">${N.cancelar}</button><button class="danger" data-do="replace">${N.reemplazar}</button></div>`),this.open(`ajustes`,`${this.head(N.ajustes)}
      <label class="set">${N.nombre}<input type="text" name="name" maxlength="14" value="${lb(r.name)}" placeholder="${N.tu}" autocomplete="off" enterkeyhint="done"></label>
      ${a(`music`,N.musica)}${a(`sfx`,N.efectos)}<div class="set">${N.calidad}<div class="seg">${o(`auto`,N.auto)}${o(`baja`,N.baja)}${o(`alta`,N.alta)}</div></div>
      <div class="set">${N.joystick}<div class="seg"><button data-do="joystick" data-arg="flotante" aria-pressed="${i.joystick===`flotante`}">${N.flotante}</button><button data-do="joystick" data-arg="${i.joystick===`flotante`?`centro`:i.joystick}" aria-pressed="${i.joystick!==`flotante`}">${N.quieto}</button></div></div>
      ${i.joystick===`flotante`?``:`<div class="seg full">${n6.slice(1).map(e=>`<button data-do="joystick" data-arg="${e}" aria-pressed="${i.joystick===e}">${N[e]}</button>`).join(``)}</div>`}<p class="note">${i.joystick===`flotante`?N.joystickInfo.flotante:N.joystickInfo.quieto}</p>
      <h2 style="font-size:20px">${N.progreso}</h2><p class="note">${N.progresoInfo}</p>${s}`),(e===`paste`||e===`confirm`)&&(this.sheet.firstElementChild.scrollTop=9999)}pause(e=``){let t=!!this.host.room()?.peer;this.open(`pausa`,`<h2>${N.pausa}</h2>${t?`<p class="note">${e?`${lb(e)} ${N.pausaDe}. `:``}${N.pausaDos}</p>`:``}<button class="big" data-do="resume">${N.continuar}</button><button class="soft" data-do="quit">${N.salir}</button><p class="note" style="text-align:center">${t?N.salirDos:N.salirAviso}</p>`)}error(e,t=``){this.open(`error`,`<h2>${e}</h2><p class="note">${t}</p><button class="big" data-do="reload">${N.recargar}</button>`)}results(e,t,n){let r=e.mode===`clasico`,i=e.player,a=e.holes.filter(e=>!e.isBot);this.hud.hidden=!0,this.setCenter(``);let o=e.mode===`caza`,s=e.holes.length-e.humans,c=o?`<div class="score">${t===1?N.ganaste:`${t===2?N.falto:N.faltaron} ${t-1}`}<small>${t===1?`${N.cazaGanada} ${wb(e.time)}`:`${N.cazaTragaste} ${i.kills} ${N.cazaDe} ${s}`}<br>${ub(i.points)} ${N.puntos}</small></div>`:r?`<div class="score">${t===1?N.ganaste:`${t}.º ${N.puesto}`}<small>${ub(i.points)} ${N.puntos}${e.team&&a.length>1?`<br>${N.juntosPuntos}: ${ub(a.reduce((e,t)=>e+t.points,0))}`:``}</small></div>`:`<div class="stars" aria-label="${n.stars} / 3">${[1,2,3].map(e=>`<span class="${n.stars>=e?`on`:``}">★</span>`).join(``)}</div><div class="score">${Math.floor(e.percent)} %<small>${N.ciudad}</small></div>`;this.open(`resultados`,`${c}
      ${t===1&&(r||o)||n.stars===3?`<div class="confetti" aria-hidden="true">${Array.from({length:28},(e,t)=>`<i style="left:${(Math.random()*100).toFixed(0)}%;background:${[`#ff8a3c`,`#ffd23c`,`#3fe0b0`,`#ff6fb5`,`#38b6ff`][t%5]};animation-delay:${(Math.random()*.9).toFixed(2)}s;--s:${(Math.random()*120-60).toFixed(0)}px"></i>`).join(``)}</div>`:``}${n.record?`<div class="good">${N.record}</div>`:``}
      <div class="gain"><span class="chip">${db}<span>+<span id="won">${n.coins}</span></span></span><span class="chip">+${n.xp} ${N.experiencia}</span></div>
      ${n.levelsUp?`<div class="good">${N.subiste} ${this.host.data().level}!</div>`:``}
      ${n.missions.map(e=>`<div class="good">${N.misionLista}: ${e.text} (+${e.coins})</div>`).join(``)}
      ${n.unlocked.map(e=>`<div class="good">${N.skinNueva}: ${k.find(t=>t.id===e).name}</div>`).join(``)}
      <button class="big" data-do="play">${N.otraVez}</button><button class="soft" data-do="quit">${N.menu}</button>${r?`<h2 class="sub">${N.clasificacion}</h2><ol class="final">${e.ranking().map((e,t)=>this.row(e,t,i)).join(``)}</ol>`:``}<h2 class="sub">${N.misiones}</h2>${this.missionList()}`),this.countUp(n.coins)}countUp(e){let t=this.sheet.querySelector(`#won`),n=performance.now();if(matchMedia(`(prefers-reduced-motion: reduce)`).matches)return;let r=()=>{if(!t.isConnected)return;let i=Math.min(1,(performance.now()-n)/700);t.textContent=String(Math.round(e*(1-(1-i)**3))),i<1&&requestAnimationFrame(r)};r()}row(e,t,n){return`<li class="${e===n?`me`:``}">${t+1}<span>${lb(e.name)}</span>${e.isBot?`<i class="robot" role="img" aria-label="${N.bot}"></i>`:``}${ub(e.points)}</li>`}setCenter(e){e!==this.lastCenter&&(this.lastCenter=e,this.center.innerHTML=e)}toast(e,t=``){if(this.toastEl.textContent=e,t){let e=document.createElement(`small`);e.textContent=t,this.toastEl.append(e)}this.toastEl.classList.add(`on`),this.toastUntil=performance.now()+1500}addPoints(e){this.pending||(this.pendingFor=.12),this.pending+=e}frame(e,t,n){let r=performance.now(),i=Math.ceil(e.timeLeft-1e-6),a=wb(i);a!==this.lastClock&&(this.lastClock=a,this.clock.textContent=a,this.clock.classList.toggle(`low`,i<=10)),this.toastUntil&&r>this.toastUntil&&(this.toastUntil=0,this.toastEl.classList.remove(`on`)),r-this.lastBoard>250&&(this.lastBoard=r,this.drawBoard(e));for(let n=0;n<8;n++){let r=t.screen[n],i=this.tags[n],a=r.on&&n!==e.me&&n<e.holes.length;if(i.style.display===`block`!==a&&(i.style.display=a?`block`:`none`),a){let t=e.holes[n].radius,r=e.player.radius,a=!e.holes[n].isBot,o=a&&e.team,s=`tag${a?` mate`:``}${o?``:t>=r*1.15?` threat`:r>=t*1.15?` prey`:``}`;i.className!==s&&(i.className=s)}a&&(i.style.transform=`translate(${r.x.toFixed(1)}px,${r.y.toFixed(1)}px) translate(-50%,-110%)`)}if(this.pointAtMate(e,t),this.pending&&(this.pendingFor-=n)<=0){let n=this.pops[this.popNext];this.popNext=(this.popNext+1)%this.pops.length,n.el.textContent=`+`+this.pending,n.life=.8;let r=t.screen[e.me];n.x=r.x+(Math.random()-.5)*50,n.y=r.y-6,n.el.style.fontSize=`${Math.min(46,20+Math.sqrt(this.pending)*1.4)}px`,this.pending=0}for(let e of this.pops)e.life<=0||(e.life-=n,e.y-=n*70,e.el.style.opacity=String(Math.max(0,Math.min(1,e.life*3))),e.el.style.transform=`translate(${e.x.toFixed(1)}px,${e.y.toFixed(1)}px) translate(-50%,-50%)`)}pointAtMate(e,t){let n=t=>Math.hypot(t.x-e.player.x,t.z-e.player.z)+(e.player.radius>=t.radius*1.15?0:1e3),r=e.mode===`caza`?e.holes.filter(t=>t.id>=e.humans&&t.alive).sort((e,t)=>n(e)-n(t))[0]:e.holes.find(t=>!t.isBot&&t.id!==e.me),i=r&&t.screen[r.id],a=!!r&&r.alive&&e.player.alive&&!i.on;if(this.mate.hidden===a&&(this.mate.hidden=!a),r&&this.mate.lastElementChild.textContent!==r.name&&(this.mate.lastElementChild.textContent=r.name),!a)return;let o=r.x-e.player.x,s=(r.z-e.player.z)*.8,c=t.width/2-62,l=t.height/2-118,u=Math.min(c/(Math.abs(o)||.001),Math.max(40,l)/(Math.abs(s)||.001));this.mate.style.transform=`translate(${(t.width/2+o*u).toFixed(0)}px,${(t.height/2+s*u).toFixed(0)}px) translate(-50%,-50%)`,this.mate.firstElementChild.style.transform=`rotate(${Math.atan2(s,o).toFixed(2)}rad)`}drawBoard(e){let t=e.player;if(this.sizeBar.style.transform=`scaleX(${e.levelProgress(t)})`,this.sizeText.textContent=`${N.tamano} ${t.level}`,e.mode===`solo`){this.board.innerHTML=`<li class="pct">${e.percent.toFixed(1).replace(`.`,`,`)} %</li><li class="goal" aria-hidden="true">${m.map(t=>`<b class="${e.percent>=t?`on`:``}">★<small>${t}</small></b>`).join(``)}</li>`;return}if(e.mode===`caza`){this.board.innerHTML=`<li class="pct">${Tb(e.rivals)}</li><li class="goal caza" aria-hidden="true">${e.holes.slice(e.humans).map(t=>`<b class="${e.isOut(t)?`on`:``}"></b>`).join(``)}</li>`;return}let n=e.ranking(),r=n.indexOf(t),i=n.slice(0,3).map((e,t)=>[e,t]);r>2&&i.push([t,r]),this.board.innerHTML=i.map(([e,n])=>this.row(e,n,t)).join(``)}},e8=e=>Math.round(e*100)/100,t8=e=>typeof e==`number`&&Number.isFinite(e),n8=(e,t)=>Math.min(t,Math.max(-t,e));function r8(e,t,n,r,i,a){let o=e.city.warp.clamp(n,r);t.tx=o.x,t.tz=o.z,t.inX=n8(i,1),t.inZ=n8(a,1),Math.hypot(t.tx-t.x,t.tz-t.z)>12&&(t.x=t.px=t.tx,t.z=t.pz=t.tz)}var i8=class{eats=[];back=[];kills=[];done=0;lastFull=0;w;guest;constructor(e,t=1){this.w=e,this.guest=t}collect(e){for(let t of e)t.type===`eat`&&t.hole!==this.guest?this.eats.push(t.hole,t.obj):t.type===`refill`?this.back.push(t.obj):t.type===`kill`&&this.kills.push(t.hole,t.victim,t.points)}receive(e){let t=this.w,n=t.holes[this.guest];if(!t8(e.x)||!t8(e.z)||!t8(e.ix)||!t8(e.iz)||!t8(e.b)||!Array.isArray(e.c))return;let r=n.alive&&e.l===n.deaths;r&&r8(t,n,e.x,e.z,e.ix,e.iz);for(let i=Math.max(0,this.done-e.b);i<e.c.length&&i<2e3;i++){let a=e.c[i];if(!Number.isInteger(a)||a<0||a>=t.count||!r||t.state[a]!==0)continue;let o=t.x[a]-n.tx,s=t.z[a]-n.tz,c=Math.hypot(o,s);if(v[t.kind[a]].need>n.radius||c>n.radius+8)continue;let l=Math.min(1,n.radius/(c||1));t.swallow(n,a,o*l,s*l)}this.done=Math.max(this.done,e.b+e.c.length)}message(){let e=this.w,t={t:`s`,tm:e8(e.time),a:this.done,h:e.holes.map(e=>[e8(e.x),e8(e.z),e8(e.inX),e8(e.inZ),e.points,+!!e.alive,e8(e.respawnIn),e8(e.safeFor),e.kills,e.deaths])};if(this.eats.length&&(t.e=this.eats,this.eats=[]),this.back.length&&(t.r=this.back,this.back=[]),this.kills.length&&(t.k=this.kills,this.kills=[]),e.over&&(t.o=1),e.time-this.lastFull>2){this.lastFull=e.time;let n=[],r=``;for(let t=0;t<e.count;t++)e.move[t]&&n.push(Math.round(e.s[t]*10));for(let t=0;t<e.count;t+=8){let n=0;for(let r=0;r<8&&t+r<e.count;r++)e.state[t+r]===0&&(n|=1<<r);r+=String.fromCharCode(n)}t.s=n,t.v=btoa(r),t.p=[];for(let n=0;n<e.count;n++)e.displaced(n)&&t.p.push(n,Math.round(e.x[n]*10),Math.round(e.z[n]*10))}return t}},a8=class{acked=0;w;constructor(e){this.w=e}message(){let e=this.w.player;return{t:`i`,x:e8(e.x),z:e8(e.z),ix:e8(e.inX),iz:e8(e.inZ),l:e.alive?e.deaths:-1,b:this.acked,c:this.w.claims}}receive(e){let t=this.w;if(!t8(e.tm)||!t8(e.a)||!Array.isArray(e.h)||e.h.length!==t.holes.length)return;let n=e.tm-t.time;t.time=Math.abs(n)>.3?e.tm:t.time+n*.1,e.a>this.acked&&(t.claims.splice(0,e.a-this.acked),this.acked=e.a);let r=0;if(!e.o)for(let e of t.claims)r+=v[t.kind[e]].points;t.holes.forEach((n,i)=>{let a=e.h[i];if(!Array.isArray(a)||!a.every(t8))return;let[o,s,c,l,u,d,f,p,m,h]=a,g=!!d&&!n.alive;n.remote&&r8(t,n,o,s,c,l),g&&(n.x=n.px=n.tx=o,n.z=n.pz=n.tz=s,n.shown=n.pshown=.1,t.events.push({type:`respawn`,hole:i})),n.alive=!!d,n.respawnIn=f,n.safeFor=p,n.kills=m,n.deaths=h;let _=u+(i===t.me?r:0),v=C(_);v>n.level&&d&&t.events.push({type:`level`,hole:i,level:v}),n.points=_,n.level=v,n.radius=w(_),n.maxLevel=Math.max(n.maxLevel,v)});let i=e=>Number.isInteger(e)&&e>=0&&e<t.count,a=Array.isArray(e.e)?e.e:[];for(let e=0;e+1<a.length;e+=2){let n=t.holes[a[e]],r=a[e+1];n&&n.id!==t.me&&i(r)&&t.showEat(n,r)}if(Array.isArray(e.r))for(let n of e.r)i(n)&&t.state[n]!==0&&t.refill(n);let o=Array.isArray(e.k)?e.k:[];for(let e=0;e+2<o.length;e+=3)t.holes[o[e]]&&t.holes[o[e+1]]&&t8(o[e+2])&&t.events.push({type:`kill`,hole:o[e],victim:o[e+1],points:o[e+2]});if(Array.isArray(e.s)){let n=0;for(let r=0;r<t.count;r++)if(t.move[r]){let i=e.s[n++]/10;t8(i)&&i>=0&&(t.s[r]=Math.abs(i-t.s[r])<2?(i+t.s[r])/2:i)}}if(typeof e.v==`string`){let n=atob(e.v),r=new Set(t.claims);for(let e=0;e<t.count&&e>>3<n.length;e++){let i=!!(n.charCodeAt(e>>3)&1<<(e&7));!i&&t.state[e]===0?t.remove(e):i&&t.state[e]===2&&!r.has(e)&&t.time-t.touched[e]>2&&t.refill(e)}}if(Array.isArray(e.p)){let n=new Map;for(let t=0;t+2<e.p.length;t+=3)i(e.p[t])&&t8(e.p[t+1])&&t8(e.p[t+2])&&n.set(e.p[t],[e.p[t+1]/10,e.p[t+2]/10]);for(let e=0;e<t.count;e++){let r=n.get(e),i=t.city.items[e];r?t.correct(e,r[0],r[1]):t.displaced(e)&&t.correct(e,i.x,i.z)}}e.o&&t.finish()}},o8=new URLSearchParams(location.search),s8=o8.has(`debug`),c8=document.querySelector(`#game`),l8=document.querySelector(`#ui`),u8=new g6,d8=u8.load(),f8=d8.data,p8=`menu`,Z,m8=1.6,h8=0,g8=0,_8=``,v8=0,y8=0,b8=!1,x8=new Ee,S8={data:()=>f8,replaceData(e){e.seq=Math.max(e.seq,f8.seq),f8=e,S8.save(),S8.settingsChanged()},save(){!u8.save(f8)&&!b8&&(b8=!0,Q.say(N.sinGuardado,7e3))},play:function(e){$?.peer?$.host?xx():(x8.unlock(),$.link.send({t:`otra`}),Q.say(`${N.pideOtra} ${$.peer.name}`)):function(e){x8.unlock();let t=s8&&o8.has(`seed`)?Number(o8.get(`seed`)):ux(),n=s8&&o8.has(`dur`)?Number(o8.get(`dur`)):void 0;Z=new c2({mode:e,seed:t,escena:fx(),names:[f8.name||N.tu,...lx(N.bots.filter(e=>e!==f8.name))],difficulty:f6(f8),...n?{duration:n}:{}}),Ex(`${Date.now()}-${t}`,[A(f8.skin),...lx(k.filter(e=>e.id!==f8.skin))])}(e)},pause:()=>e5(),resume:()=>t5(),quit:Tx,thumb:e=>w8.thumb(e),room:()=>$&&{code:$.code,host:$.host,online:$.online,team:$.team,escena:$.escena,me:hx($.host),peer:$.peer},createRoom:()=>_x(Array.from(crypto.getRandomValues(new Uint8Array(6)),e=>ib[e%31]).join(``),!0),joinRoom:e=>_x(e,!1),leaveRoom:yx,startRoom:xx,shareRoom(){if(!$)return;let e=`${location.origin}${location.pathname}?sala=${$.code}`,t=`${N.invita} ${$.code}`;navigator.share?navigator.share({title:N.titulo,text:t,url:e}).catch(()=>{}):navigator.clipboard.writeText(e).then(()=>Q.say(N.enlaceCopiado)).catch(()=>Q.say(e,12e3))},setTeam(e){$?.host&&($.team=e,vx())},setEscena(e){f8.escena=te(e),S8.save(),$?$.host&&($.escena=f8.escena,vx()):p8===`menu`&&px()},settingsChanged(){x8.music=f8.settings.music,x8.sfx=f8.settings.sfx,x8.apply(),C8.fixed=f8.settings.joystick,sx()},click:()=>x8.click(),update:null,install:null,fresh:d8.status===`new`},Q=new Eb(l8,S8),C8=new L(c8,document.querySelector(`#joystick`),()=>{p8===`playing`||p8===`countdown`?e5():p8===`paused`?t5():p8===`menu`&&Q.back()}),w8;try{w8=new T3(c8,f8.settings.quality!==`baja`)}catch(e){throw Q.error(N.sinWebgl),e}var T8=[2,1.5,1.25,1],E8=0,ex=0,tx=!1,nx=0,rx=0,ix=0,ax=0,ox=60;function sx(){let e=f8.settings.quality;w8.setDpr(e===`baja`?1.25:e===`alta`?2:T8[nx])}var cx=matchMedia(`(prefers-reduced-motion: reduce)`);w8.reducedMotion=cx.matches,cx.addEventListener(`change`,()=>{w8.reducedMotion=cx.matches});var lx=e=>{let t=[...e];for(let e=t.length-1;e>0;e--){let n=Math.floor(Math.random()*(e+1));[t[e],t[n]]=[t[n],t[e]]}return t},ux=()=>Math.floor(Math.random()*1e9),dx=s8?o8.get(`escena`):null,fx=()=>dx?M(dx).id:ne(f8.escena);function px(){Z=new c2({mode:`clasico`,seed:ux(),escena:fx(),autoPlayer:!0,difficulty:.7,duration:75}),w8.setWorld(Z,[A(f8.skin),...lx(k)])}var mx=5,$=null,hx=e=>({name:f8.name||N.jugador[+!e],skin:f8.skin}),gx=()=>p8===`playing`||p8===`countdown`||p8===`paused`;function _x(e,t){yx(),x8.unlock();let n={code:e,host:t,online:!1,team:!1,escena:f8.escena,peer:null,sync:null,mid:``,wait:0,link:null};n.link=new cb(e,t,()=>({v:mx,...hx(t)}),{peer(e){$===n&&(e?.v===mx?(n.peer={name:String(e.name??``).trim().slice(0,14)||N.jugador[+!!t],skin:A(String(e.skin)).id},t&&n.link.send({t:`modo`,team:n.team,escena:n.escena}),x8.level(),Q.panel===`sala`&&Q.room()):(yx(),Q.room(),Q.say(N.versiones,9e3)))},message(e){if($===n)try{Cx(n,e)}catch(e){console.warn(`Mensaje no válido`,e)}},refused(){$===n&&(yx(),Q.room(),Q.say(N.salaLlena))}},s8?{brokers:o8.get(`broker`)?.split(`,`),relayOnly:o8.has(`relay`)}:{}),$=n,Q.room()}function vx(){let e=$;e?.host&&(e.link.send({t:`modo`,team:e.team,escena:e.escena}),Q.room())}function yx(){let e=$;$=null,e?.link.close()}function bx(){let e=$;if(!e)return;$=null,e.link.close();let t=e.peer?.name??``;gx()?(Z.takeOver(),Q.say(`${t} ${N.seFue}`,5e3),p8===`paused`&&Q.pause()):(Q.panel===`sala`&&Q.room(),Q.say(`${t} ${N.seFueSala}`,5e3))}function xx(){let e=$;if(!e?.host||!e.peer||gx())return;let t=hx(!0),n=[t.name,e.peer.name],r={t:`empieza`,mid:`${Date.now()}`,seed:s8&&o8.has(`seed`)?Number(o8.get(`seed`)):ux(),team:e.team,escena:dx?fx():ne(e.escena),difficulty:f6(f8),duration:s8&&o8.has(`dur`)?Number(o8.get(`dur`)):0,names:[...n,...lx(N.bots.filter(e=>!n.includes(e))).slice(0,6)],skins:[t.skin,e.peer.skin,...lx(k.filter(n=>n.id!==t.skin&&n.id!==e.peer.skin)).slice(0,6).map(e=>e.id)]};e.link.send(r),Sx(e,r)}function Sx(e,t){e.mid=String(t.mid),e.team=!!t.team,e.wait=0,Z=new c2({mode:`clasico`,seed:Number(t.seed)||1,escena:M(t.escena).id,humans:2,me:+!e.host,replica:!e.host,team:e.team,difficulty:Math.min(1,Math.max(0,Number(t.difficulty)||0)),names:t.names.slice(0,8).map(e=>String(e).slice(0,14)),...Number(t.duration)>0?{duration:Math.min(600,Number(t.duration))}:{}}),e.sync=e.host?new i8(Z):new a8(Z),Ex(e.mid,t.skins.slice(0,8).map(e=>A(String(e)))),p8=`countdown`,g8=3,x8.setMusicPlaying(!1)}function Cx(e,t){switch(t.t){case`modo`:e.host||(e.team=!!t.team,e.escena=te(t.escena),Q.panel===`sala`&&Q.room());break;case`empieza`:!e.host&&Array.isArray(t.names)&&Array.isArray(t.skins)&&Sx(e,t);break;case`otra`:e.host&&xx();break;case`s`:case`i`:t.m===e.mid&&e.sync&&p8!==`results`&&t.t===`s`!==e.host&&e.sync.receive(t);break;case`pausa`:e5(e.peer.name);break;case`sigue`:t5(!0);break;case`adios`:bx()}}function wx(){$?.sync&&$.link.send({...$.sync.message(),m:$.mid})}function Tx(){yx(),p8=`menu`,m8=1.6,C8.setEnabled(!1),x8.setMusicPlaying(!1),px(),Q.showMenu()}function Ex(e,t){_8=e,w8.setWorld(Z,t),p8=`playing`,m8=1,h8=0,v8=11,y8=0,C8.setEnabled(!0),x8.setMusicPlaying(!0),Q.showHud(Z,f8.stats.matches===0),Q.toast(M(Z.escena).nombre,Z.mode===`caza`?N.cazaInicio:``)}function e5(e=``){(p8===`playing`||p8===`countdown`)&&(e||$?.link.send({t:`pausa`}),p8=`paused`,C8.setEnabled(!1),x8.setMusicPlaying(!1),Q.setCenter(``),Q.pause(e))}function t5(e=!1){p8===`paused`&&(e||($?.link.send({t:`sigue`}),x8.unlock()),Q.closePanel(),p8=`countdown`,g8=3,C8.setEnabled(!0))}function n5(e){let t=M(Z.escena);return e<=7?`${N.volcar} ${t.grandes[e-2]}`:e===8?N.aPlomo:e===9?`${N.cabe} ${t.mayor}!`:N.maximo}var r5=0,i5=!1,a5=s8?l8.appendChild(Object.assign(document.createElement(`div`),{id:`debug`})):null;function o5(e){requestAnimationFrame(o5);let t=Math.min(.25,Math.max(0,(e-r5)/1e3));if(r5=e,i5||document.hidden)return;ix++,(ax+=t)<1||(ox=ix/ax,ax=ix=0,f8.settings.quality!==`auto`||p8!==`playing`?rx=0:E8&&++ex>=3?(ox<E8*1.08&&(nx--,tx=!0,sx()),rx=E8=0):(rx=ox<48?rx+1:0,!E8&&!tx&&rx>=3&&nx<T8.length-1&&(E8=ox,ex=0,nx++,rx=0,sx())));let n=Math.min(t,.1);(function(e){let t=$;t&&(t.online!==t.link.online&&(t.online=t.link.online,Q.panel===`sala`&&!t.peer&&Q.room()),t.peer&&(performance.now()-t.link.lastSeen>(p8===`playing`||p8===`countdown`?9e3:9e4)?bx():p8===`playing`&&(t.wait+=e,t.wait>=(t.link.direct?.05:.09)&&(t.wait=0,wx()))))})(n),p8===`countdown`&&(g8-=n,Q.setCenter(g8>0?String(Math.ceil(g8)):``),g8<=0&&(p8=`playing`,x8.setMusicPlaying(!0),x8.voice(A(f8.skin).voz),h8=0));let r=p8===`playing`;if(r||p8===`menu`){r&&(C8.focus.x=w8.screen[Z.me].x,C8.focus.y=w8.height/2,C8.update(),Z.setInput(Z.me,C8.x,C8.z),y8<1.2&&(C8.x||C8.z)&&(y8+=n)>=1.2&&Q.hideTutorial()),h8+=n;let e=0;for(;h8>=.016666666666666666&&e<6;)Z.step(),h8-=a,e++;if(e===6&&(h8=0),function(e){$?.sync instanceof i8&&$.sync.collect(Z.events);let t=A(f8.skin).voz;for(let n of Z.events){let r=`hole`in n&&n.hole===Z.me;if(n.type!==`end`&&n.type!==`refill`){if(n.type===`eat`){let t=v[n.kind],i=Z.holes[n.hole];w8.gulp(n.hole,Math.min(4,t.radius/i.radius*1.6)),t.radius>1.5&&w8.burst(n.x,n.z,Math.min(i.radius,t.radius),t.radius>3?18:7,w8.colorOf(n.kind,Z.tint[n.obj])),r&&e&&(x8.eat(t.id,t.radius),Q.addPoints(n.points),t.radius>3&&(w8.shake(t.radius*.035),f8.settings.sfx&&navigator.vibrate?.(20)))}else n.type===`level`?(w8.pulse(n.hole),r&&e&&(x8.level(),Q.toast(N.subes,n5(n.level)))):n.type===`kill`&&e&&(r&&(x8.kill(),x8.voice(t),Q.addPoints(n.points),Q.toast(`${N.tragasteA} ${Z.holes[n.victim].name}`,Z.mode===`caza`&&Z.rivals?Tb(Z.rivals):``),w8.burst(Z.player.x,Z.player.z,Z.player.radius,20)),n.victim===Z.me&&(x8.died(),Q.toast(N.tragado,Z.holes[n.hole].name)))}}Z.events.length=0}(r),r){let e=Math.ceil(Z.timeLeft);e<=10&&e>0&&e<v8&&(v8=e,x8.tick());let t=Z.player;Q.setCenter(t.alive?``:`<small>${N.vuelves}</small>${Math.ceil(t.respawnIn)}`),Z.over&&($?.host&&wx(),function(){p8=`results`,C8.setEnabled(!1),x8.setMusicPlaying(!1),x8.end();let e=Z.player,t=Z.mode===`caza`?Z.rivals+1:Z.ranking().indexOf(e)+1,n={};v.forEach((t,r)=>{e.eaten[r]&&(n[t.id]=e.eaten[r])});let r=function(e,t){if(e.lastMatch===t.id)return null;e.lastMatch=t.id;let n=t.mode===`clasico`,r=t.mode===`caza`,i=r&&t.place===1,a=t.mode===`solo`?function(e){return m.filter(t=>e>=t).length}(t.percent):0,o={coins:r?function(e,t){return e*12+(t?60:0)}(t.kills,i):n?function(e,t){return D[t-1]+Math.min(80,Math.floor(e/60))}(t.points,t.place):function(e,t){return Math.floor(e/2)+t*15}(t.percent,a),xp:20+Math.min(150,Math.floor(t.points/50)),levelsUp:0,record:!1,stars:a,missions:[],unlocked:[]},s=e.stats;s.matches++,s.points+=t.points,s.kills+=t.kills,s.maxLevel=Math.max(s.maxLevel,t.maxLevel);for(let e of Object.values(t.eaten))s.objects+=e;if(n)t.place===1&&s.wins++,e.classicPlayed++,e.recent=[...e.recent,t.place].slice(-5),t.points>e.records.clasico&&(e.records.clasico=t.points,o.record=!0);else if(r){let n=Math.max(1,Math.floor(t.time??0));i&&(s.wins++,!e.records.caza||n<e.records.caza)&&(e.records.caza=n,o.record=!0)}else a===3&&s.stars3++,t.percent>e.records.solo&&(e.records.solo=t.percent,o.record=!0);for(let n=0;n<e.missions.length;n++){let r=e.missions[n],i=t6(r.id),a=i.value(t);r.progress=Math.min(i.goal,i.how===`sum`?r.progress+a:Math.max(r.progress,a)),r.progress>=i.goal&&(o.missions.push({text:i.text,coins:i.coins}),o.coins+=i.coins,e.missions[n]=u6(e))}for(let t of k)t.goal&&!e.owned.includes(t.id)&&s[t.goal.stat]>=t.goal.value&&(e.owned.push(t.id),o.unlocked.push(t.id));for(e.coins+=o.coins,e.xp+=o.xp;e.xp>=O(e.level);)e.xp-=O(e.level),e.level++,o.levelsUp++;return o}(f8,{id:_8,mode:Z.mode,escena:Z.escena,points:e.points,place:t,percent:Z.percent,kills:e.kills,maxLevel:e.maxLevel,time:Z.time,eaten:n});S8.save(),r&&Q.results(Z,t,r)}())}else Z.over&&px()}if(w8.render(p8===`paused`?0:n,Math.min(1,h8/a),m8),p8!==`menu`&&p8!==`results`&&Q.frame(Z,w8,p8===`paused`?0:n),x8.update(),a5){let e=w8.gl.info;a5.textContent=`${ox.toFixed(0)} fps  x${w8.dpr}
${e.render.calls} dibujos
${(e.render.triangles/1e3).toFixed(0)}k triángulos
${e.memory.geometries} geo ${e.memory.textures} tex`}}var s5;addEventListener(`beforeinstallprompt`,e=>{e.preventDefault(),S8.install=()=>{S8.install=null,e.prompt().catch(()=>{}),Q.renderMenu()},p8===`menu`&&Q.renderMenu()}),addEventListener(`appinstalled`,()=>{S8.install=null,p8===`menu`&&Q.renderMenu()});var c5=()=>x8.unlock();for(let e of[`pointerup`,`touchend`,`keydown`])addEventListener(e,c5,{passive:!0});document.addEventListener(`visibilitychange`,()=>{document.hidden?(e5(),S8.save(),x8.suspend()):(r5=performance.now(),$&&($.link.lastSeen=r5),x8.unlock(!1),s5?.update().catch(()=>{}))}),addEventListener(`pagehide`,()=>{e5(),S8.save()}),addEventListener(`pagehide`,e=>{e.persisted||yx()}),new ResizeObserver(()=>w8.resize()).observe(c8),addEventListener(`storage`,()=>{let e=u8.load();e.status===`ok`&&e.data.seq>f8.seq&&(f8=e.data,Q.renderMenu())});var l5=0;c8.addEventListener(`webglcontextlost`,e=>{e.preventDefault(),i5=!0,e5(),S8.save(),l5=window.setTimeout(()=>{p8=`error`,Q.error(N.graficos,N.graficosInfo)},4e3)}),c8.addEventListener(`webglcontextrestored`,()=>{clearTimeout(l5),p8===`error`&&location.reload(),i5=!1}),navigator.storage?.persist?.().catch(()=>!1);var u5=function(e={}){let{immediate:t=!1,onNeedReload:n,onNeedRefresh:r,onOfflineReady:a,onRegistered:o,onRegisteredSW:s,onRegisterError:c}=e,l,u,d;return u=async function(){if(`serviceWorker`in navigator){if(!(l=await i(async()=>{let{Workbox:e}=await import(`./workbox-window.prod.es5-XocebZZQ.js`);return{Workbox:e}},[],import.meta.url).then(({Workbox:e})=>new e(`./sw.js`,{scope:`./`,type:`classic`})).catch(e=>{c?.(e)})))return;d=()=>{l?.messageSkipWaiting()};{let e=!1,t=()=>{e=!0,l?.addEventListener(`controlling`,e=>{e.isUpdate&&(n?n():window.location.reload())}),r?.()};l.addEventListener(`installed`,n=>{n.isUpdate===void 0?n.isExternal===void 0?!e&&a?.():n.isExternal?t():!e&&a?.():n.isUpdate||a?.()}),l.addEventListener(`waiting`,t)}l.register({immediate:t}).then(e=>{s?s(`./sw.js`,e):o?.(e)}).catch(e=>{c?.(e)})}}(),async(e=!0)=>{await u,d?.()}}({onRegisteredSW(e,t){s5=t},onNeedRefresh(){S8.update=()=>void u5(!0),p8===`menu`&&Q.renderMenu()}});S8.settingsChanged(),Tx(),d8.status===`blocked`&&(b8=!0,Q.say(N.sinGuardado,7e3)),d8.status===`corrupt`&&Q.say(N.danado,9e3),s8&&Object.assign(window,{__juego:{get world(){return Z},get state(){return p8},get data(){return f8},renderer:w8,audio:x8,skins:k,kinds:v,get room(){return $}}});var d5=o8.get(`sala`);if(d5){o8.delete(`sala`);let e=o8.toString();history.replaceState(null,``,location.pathname+(e?`?`+e:``));let t=ab(d5);t.length===6?_x(t,!1):Q.room()}requestAnimationFrame(e=>{r5=e,o5(e)});