const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./loaders-CJ3wSqIb.js","./preload-helper-CmsKOCeN.js"])))=>i.map(i=>d[i]);
import{_ as x}from"./preload-helper-CmsKOCeN.js";import{ab as y,az as k,O as h,aB as T}from"./three.module-Cc1k1VK8.js";function $(){try{const a=new URLSearchParams(location.search).get("q");if(a==="alto"||a==="medio"||a==="bajo")return a;const t=localStorage.getItem("lu-quality");if(t==="alto"||t==="medio"||t==="bajo")return t;const n=navigator.userAgent||"";if(/Android|iPhone|iPod|Mobile/i.test(n)||(navigator.maxTouchPoints||0)>0&&matchMedia("(pointer: coarse)").matches)return"bajo"}catch{}return"alto"}function A(){try{return typeof location>"u"||typeof document>"u"?!1:new URLSearchParams(location.search).get("art")!=="0"}catch{return!1}}function v(a){typeof window>"u"||(window.__pendingAssets=Math.max(0,(window.__pendingAssets||0)+a))}const D={BASE_URL:"./",DEV:!1,MODE:"production",PROD:!0,SSR:!1,VITE_BUILD_SHA:"bd99b47",VITE_BUILD_TIME:"1797781581332",VITE_GOOGLE_CLIENT_ID:"1086488095490-plbkte622lvlslhk8bbakkl2g8jafl9a.apps.googleusercontent.com",VITE_REPORT_API:"https://api-launion.bedigital.cl"},b=["pasto","asfalto","hormigon","ripio","tierra","baldosa","vereda","solera"];function p(a,t,n,o=255){const l=new y(new Uint8Array([a,t,n,o]),1,1);return l.needsUpdate=!0,l}const P=p(255,255,255),E=p(128,128,255,200),L=p(0,0,0),r={artOn:{value:0},artNrm:{value:0},artGrietas:{value:L}};for(const a of b)r[`art_${a}_c`]={value:P},r[`art_${a}_n`]={value:E},r[`art_${a}_k`]={value:new T(1,1,1,2)};let i=null;function S(a){if(i)return i;if(!A())return i=Promise.resolve(!1);const t=$(),n=D&&"./"||"/",o=`${n}textures/ground/`;v(1);const l=performance.now();return i=(async()=>{const[{getKTX2Loader:u},_]=await Promise.all([x(()=>import("./loaders-CJ3wSqIb.js"),__vite__mapDeps([0,1]),import.meta.url),fetch(`${o}manifest.json`).then(e=>e.json())]),m=await u(a),w=Math.min(8,a.capabilities.getMaxAnisotropy()),f=(e,s)=>(e.wrapS=e.wrapT=k,e.anisotropy=w,s&&(e.colorSpace=h),e.needsUpdate=!0,e),c=[],g=t==="bajo"?".sm":"";for(const e of b){const s=_[e];s&&(r[`art_${e}_k`].value.set(1/s.mean[0],1/s.mean[1],1/s.mean[2],s.tile),c.push(m.loadAsync(`${o}${e}_c${g}.ktx2`).then(d=>{r[`art_${e}_c`].value=f(d,!0)})),t!=="bajo"&&c.push(m.loadAsync(`${o}${e}_n.ktx2`).then(d=>{r[`art_${e}_n`].value=f(d,!1)})))}return c.push(m.loadAsync(`${o}grietas_m.ktx2`).then(e=>{r.artGrietas.value=f(e,!1)})),await Promise.all(c),r.artNrm.value=t==="bajo"?0:1,r.artOn.value=1,typeof window<"u"&&(window.__artGround={ms:Math.round(performance.now()-l),tier:t,bytes:_._total_bytes}),!0})().catch(u=>(console.warn("[art] texturas de suelo no cargaron (se usa el look procedural)",u),!1)).finally(()=>v(-1)),i}function G(a){let t=`uniform float artOn, artNrm;
uniform sampler2D artGrietas;
`;for(const n of a)t+=`uniform sampler2D art_${n}_c, art_${n}_n;
uniform vec4 art_${n}_k;
`;return t+`
// albedo de detalle a dos escalas en coords de mundo p (m). fw = tamaño del pixel en metros. Devuelve multiplicador ~1.
vec3 artAlb( sampler2D tc, vec4 k, vec2 p, float fw ) {
  vec2 q = p / k.w;
  vec2 r = mat2( 0.8, -0.6, 0.6, 0.8 ) * p / ( k.w * 3.7 ) + vec2( 0.37, 0.71 );
  vec3 a = texture2D( tc, q ).rgb, b = texture2D( tc, r ).rgb;
  float far = smoothstep( 0.01 * k.w, 0.12 * k.w, fw );   // lejos: domina la escala grande (no se ve la grilla del tile)
  vec3 d = mix( a * mix( vec3( 1.0 ), b * k.rgb, 0.45 ), b, 0.15 + 0.6 * far ) * k.rgb;
  return clamp( d, 0.0, 3.0 );
}
// normal de detalle (xy tangente, -1..1) a dos escalas; se apaga con la distancia (sin brillo de aliasing)
vec2 artNxy( sampler2D tn, vec4 k, vec2 p, float fw ) {
  vec2 q = p / k.w;
  vec2 r = mat2( 0.8, -0.6, 0.6, 0.8 ) * p / ( k.w * 3.7 ) + vec2( 0.37, 0.71 );
  vec2 a = texture2D( tn, q ).rg * 2.0 - 1.0;
  vec2 b = texture2D( tn, r ).rg * 2.0 - 1.0;
  b = mat2( 0.8, 0.6, -0.6, 0.8 ) * b;
  float far = smoothstep( 0.01 * k.w, 0.2 * k.w, fw );
  return mix( a + b * 0.4, b * 0.5, far ) * ( 1.0 - smoothstep( 0.2, 0.6, fw ) ) * artNrm;
}
// normal de mundo perturbada: nW geométrica, xy de detalle, mapeo planar XZ (arriba) o tangente horizontal (paredes)
vec3 artPerturb( vec3 nW, vec2 nxy, float s ) {
  vec3 T = abs( nW.y ) > 0.7 ? vec3( 1.0, 0.0, 0.0 ) : normalize( vec3( -nW.z, 0.0, nW.x ) );
  vec3 B = abs( nW.y ) > 0.7 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 0.0, 1.0, 0.0 );
  T = normalize( T - nW * dot( T, nW ) ); B = normalize( B - nW * dot( B, nW ) );
  return normalize( nW + ( T * nxy.x + B * nxy.y ) * s );
}
`}function I(a,t){a.uniforms.artOn=r.artOn,a.uniforms.artNrm=r.artNrm,a.uniforms.artGrietas=r.artGrietas;for(const n of t)for(const o of["c","n","k"])a.uniforms[`art_${n}_${o}`]=r[`art_${n}_${o}`]}const N=`
#include <normal_fragment_maps>
if ( artOn > 0.5 && artNrm > 0.5 ) {
  vec3 nW0 = normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
  normal = normalize( ( viewMatrix * vec4( artPerturb( nW0, artN, artNs ), 0.0 ) ).xyz );
}`;export{N as A,A as a,$ as b,G as c,I as g,S as l};
