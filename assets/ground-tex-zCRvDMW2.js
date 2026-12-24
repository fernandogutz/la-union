const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./loaders-kTtPUcuz.js","./preload-helper-CmsKOCeN.js"])))=>i.map(i=>d[i]);
import{_ as h}from"./preload-helper-CmsKOCeN.js";import{af as y,aD as A,w as k,aF as O}from"./three.module-CEnI0L84.js";function P(){try{const a=new URLSearchParams(location.search).get("q"),o=typeof window<"u"&&window.__luMem&&window.__luMem.liviano;if(a==="alto"||a==="medio"||a==="bajo")return a;if(a==="iphone")return o?"bajo":a;const r=localStorage.getItem("lu-quality");if(r==="alto"||r==="medio"||r==="bajo")return r;if(r==="iphone")return o?"bajo":r;const i=navigator.userAgent||"";if(/Android|iPhone|iPod|Mobile/i.test(i)||(navigator.maxTouchPoints||0)>0&&matchMedia("(pointer: coarse)").matches)return"bajo"}catch{}return"alto"}function D(){try{return typeof location>"u"||typeof document>"u"?!1:new URLSearchParams(location.search).get("art")!=="0"}catch{return!1}}function b(a){typeof window>"u"||(window.__pendingAssets=Math.max(0,(window.__pendingAssets||0)+a))}const S={BASE_URL:"./",DEV:!1,MODE:"production",PROD:!0,SSR:!1,VITE_BUILD_SHA:"eaec350f",VITE_BUILD_TIME:"1798098068588",VITE_GOOGLE_CLIENT_ID:"1086488095490-plbkte622lvlslhk8bbakkl2g8jafl9a.apps.googleusercontent.com",VITE_REPORT_API:"https://api-launion.bedigital.cl"},g=["pasto","asfalto","hormigon","ripio","tierra","baldosa","vereda","solera"];function d(a,o,r,i=255){const c=new y(new Uint8Array([a,o,r,i]),1,1);return c.needsUpdate=!0,c}const T=d(255,255,255),j=d(128,128,255,200),z=d(0,0,0),t={artOn:{value:0},artNrm:{value:0},artAO:{value:0},artSpec:{value:0},artGrietas:{value:z}};for(const a of g)t[`art_${a}_c`]={value:T},t[`art_${a}_n`]={value:j},t[`art_${a}_k`]={value:new O(1,1,1,2)};let l=null;function N(a){if(l)return l;if(!D())return l=Promise.resolve(!1);const o=P(),r=S&&"./"||"/",i=`${r}textures/ground/`;b(1);const c=performance.now();return l=(async()=>{const[{getKTX2Loader:u},v]=await Promise.all([h(()=>import("./loaders-kTtPUcuz.js"),__vite__mapDeps([0,1]),import.meta.url),fetch(`${i}manifest.json`).then(e=>e.json())]),p=await u(a),w=Math.min(8,a.capabilities.getMaxAnisotropy()),f=(e,n)=>(e.wrapS=e.wrapT=A,e.anisotropy=w,n&&(e.colorSpace=k),e.needsUpdate=!0,e),m=[],x=o==="bajo"?".sm":"";for(const e of g){const n=v[e];n&&(t[`art_${e}_k`].value.set(1/n.mean[0],1/n.mean[1],1/n.mean[2],n.tile),m.push(p.loadAsync(`${i}${e}_c${x}.ktx2`).then(s=>{t[`art_${e}_c`].value=f(s,!0)})),o!=="bajo"&&m.push(p.loadAsync(`${i}${e}_n.ktx2`).then(s=>{t[`art_${e}_n`].value=f(s,!1)})))}m.push(p.loadAsync(`${i}grietas_m.ktx2`).then(e=>{t.artGrietas.value=f(e,!1)})),await Promise.all(m),t.artNrm.value=o==="bajo"?0:1,t.artAO.value=o==="bajo"?0:1,t.artSpec.value=o==="iphone"?1:0,t.artOn.value=1;let _=0;for(const e in t){const n=t[e].value;if(n&&n.isCompressedTexture&&n.mipmaps)for(const s of n.mipmaps)_+=s.data&&s.data.byteLength||0}return typeof window<"u"&&(window.__artGround={ms:Math.round(performance.now()-c),tier:o,bytes:v._total_bytes,gpuMB:+(_/1048576).toFixed(2)}),!0})().catch(u=>(console.warn("[art] texturas de suelo no cargaron (se usa el look procedural)",u),!1)).finally(()=>b(-1)),l}function E(a){let o=`uniform float artOn, artNrm, artAO, artSpec;
uniform sampler2D artGrietas;
float artAOv = 1.0, artRv = 0.8, artSpecK = 0.0;
`;for(const r of a)o+=`uniform sampler2D art_${r}_c, art_${r}_n;
uniform vec4 art_${r}_k;
`;return o+`
// albedo de detalle a dos escalas en coords de mundo p (m). fw = tamaño del pixel en metros. Devuelve multiplicador ~1.
vec3 artAlb( sampler2D tc, vec4 k, vec2 p, float fw ) {
  vec2 q = p / k.w;
  vec2 r = mat2( 0.8, -0.6, 0.6, 0.8 ) * p / ( k.w * 3.7 ) + vec2( 0.37, 0.71 );
  vec3 a = texture2D( tc, q ).rgb, b = texture2D( tc, r ).rgb;
  float far = smoothstep( 0.01 * k.w, 0.12 * k.w, fw );   // lejos: domina la escala grande (no se ve la grilla del tile)
  vec3 d = mix( a * mix( vec3( 1.0 ), b * k.rgb, 0.45 ), b, 0.15 + 0.6 * far ) * k.rgb;
  return clamp( d, 0.0, 3.0 );
}
// hash 2D -> [0,1) sin sin() (estable en mediump / GPUs de celular; id = índice de pieza, hasta ~1e4)
float artHash( vec2 i ) {
  vec3 p3 = fract( vec3( i.xyx ) * 0.1031 );
  p3 += dot( p3, p3.yzx + 33.33 );
  return fract( ( p3.x + p3.y ) * p3.z );
}
// Pavimento con juntas (baldosa, paños de hormigón; 20-12): UNA escala sin rotar. artAlb mezcla de lejos una copia
// rotada 37° y 3,7x más grande: en texturas con grilla eso cruzaba dos rejillas (se veía raro / moiré) o, si la
// vereda caía fuera de la clasificación, quedaba plana. Aquí: texel (mipmaps + anisotropía) x tono por pieza
// (hash de la pieza: ±amt de brillo y un leve corrimiento cálido/frío), que se apaga cuando la pieza mide < ~3 px.
// n = piezas por tile (la textura tiene las juntas en los múltiplos de tile / n).
vec3 artPave( sampler2D tc, vec4 k, vec2 p, float fw, float n, float amt ) {
  vec2 q = p / k.w;
  vec3 a = texture2D( tc, q ).rgb * k.rgb;
  vec2 id = floor( q * n );
  float h = artHash( id ), h2 = artHash( id + vec2( 17.0, 5.0 ) ) - 0.5;
  float near = 1.0 - smoothstep( 0.15, 0.4, fw * n / k.w );
  vec3 t = vec3( 1.0 + ( h - 0.5 ) * amt ) * ( vec3( 1.0 ) + vec3( 0.03, 0.0, -0.035 ) * h2 );
  return clamp( a * mix( vec3( 1.0 ), t, near ), 0.0, 3.0 );
}
vec2 artPaveN( sampler2D tn, vec4 k, vec2 p, float fw ) {
  vec4 t = texture2D( tn, p / k.w );
  artAOv = t.b; artRv = t.a;
  return ( t.rg * 2.0 - 1.0 ) * ( 1.0 - smoothstep( 0.15, 0.5, fw ) ) * artNrm;
}
// normal de detalle (xy tangente, -1..1) a dos escalas; se apaga con la distancia (sin brillo de aliasing)
vec2 artNxy( sampler2D tn, vec4 k, vec2 p, float fw ) {
  vec2 q = p / k.w;
  vec2 r = mat2( 0.8, -0.6, 0.6, 0.8 ) * p / ( k.w * 3.7 ) + vec2( 0.37, 0.71 );
  vec4 ta = texture2D( tn, q ), tb = texture2D( tn, r );
  vec2 a = ta.rg * 2.0 - 1.0;
  vec2 b = tb.rg * 2.0 - 1.0;
  b = mat2( 0.8, 0.6, -0.6, 0.8 ) * b;
  float far = smoothstep( 0.01 * k.w, 0.2 * k.w, fw );
  artAOv = mix( ta.b, tb.b, far ); artRv = mix( ta.a, tb.a, far );
  return mix( a + b * 0.4, b * 0.5, far ) * ( 1.0 - smoothstep( 0.2, 0.6, fw ) ) * artNrm;
}
// AO del canal B como cavidad (media ~0,9 -> 1): oscurece juntas y poros, se apaga de lejos con la normal
float artAOf( float fw ) {
  float a = clamp( 0.55 + 0.5 * artAOv, 0.6, 1.05 );
  return mix( 1.0, a, artAO * artNrm * ( 1.0 - smoothstep( 0.2, 0.8, fw ) ) );
}
// normal de mundo perturbada: nW geométrica, xy de detalle, mapeo planar XZ (arriba) o tangente horizontal (paredes)
vec3 artPerturb( vec3 nW, vec2 nxy, float s ) {
  vec3 T = abs( nW.y ) > 0.7 ? vec3( 1.0, 0.0, 0.0 ) : normalize( vec3( -nW.z, 0.0, nW.x ) );
  vec3 B = abs( nW.y ) > 0.7 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 0.0, 1.0, 0.0 );
  T = normalize( T - nW * dot( T, nW ) ); B = normalize( B - nW * dot( B, nW ) );
  return normalize( nW + ( T * nxy.x + B * nxy.y ) * s );
}
`}function R(a,o){a.uniforms.artOn=t.artOn,a.uniforms.artNrm=t.artNrm,a.uniforms.artGrietas=t.artGrietas,a.uniforms.artAO=t.artAO,a.uniforms.artSpec=t.artSpec;for(const r of o)for(const i of["c","n","k"])a.uniforms[`art_${r}_${i}`]=t[`art_${r}_${i}`]}const G=`
#include <normal_fragment_maps>
if ( artOn > 0.5 && artNrm > 0.5 ) {
  vec3 nW0 = normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
  normal = normalize( ( viewMatrix * vec4( artPerturb( nW0, artN, artNs ), 0.0 ) ).xyz );
}`,I=`
#if NUM_DIR_LIGHTS > 0
if ( artOn > 0.5 && artSpec > 0.5 ) {
  vec3 V = normalize( vViewPosition );
  vec3 Hh = normalize( directionalLights[ 0 ].direction + V );
  float gl = clamp( 1.0 - artRv, 0.0, 1.0 );
  float sp = pow( max( dot( normal, Hh ), 0.0 ), mix( 6.0, 48.0, gl ) ) * gl * 0.22;
  outgoingLight += directionalLights[ 0 ].color * sp * artSpecK;
}
#endif
#include <opaque_fragment>`;export{G as A,D as a,P as b,E as c,I as d,R as g,N as l};
