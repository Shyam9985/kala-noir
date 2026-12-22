import * as THREE from 'three'
import { CANVAS, WIPE } from './processDesign'

/**
 * Material of the sheet in the "Our Process" story (paper that becomes a forearm).
 *
 * The sketch, drawing, stencil and tattoo are blended on the graphics card from a few
 * fixed textures, so nothing has to be repainted or uploaded while scrolling:
 *
 *   uArt = (rough, roughAlpha, clean, skin)   uInk = (ink, red)
 *
 * rough / clean / ink - how much of the loose sketch, the finished drawing and the tattoo
 *                       is done (each is revealed from the top down with a soft edge)
 * roughAlpha          - strength of the loose sketch
 * skin                - 0 = drawing on paper, 1 = stencil on skin
 * red                 - redness of freshly tattooed skin
 * uReady              - 0 while the artwork is still being prepared (plain paper), then 1
 */

const f = (n) => Number(n).toFixed(2)
const middle = (WIPE.top + WIPE.bottom) / 2
const stretch = (WIPE.bottom - WIPE.top) / 2 / 150

const PARS = /* glsl */ `
uniform sampler2D uPhoto;
uniform sampler2D uMasks;
uniform sampler2D uPaper;
uniform vec4 uArt;
uniform vec2 uInk;
uniform float uReady;

vec3 sheetToLinear( vec3 c ) {
  return mix( pow( c * 0.9478672986 + 0.0521327014, vec3( 2.4 ) ), c * 0.0773993808, vec3( lessThanEqual( c, vec3( 0.04045 ) ) ) );
}

// 1 where a layer is already done: everything above a soft edge that moves down the sheet
float sheetWipe( float amount, float y ) {
  float edge = ${f(WIPE.top)} + amount * ${f(CANVAS.height - WIPE.top + WIPE.feather)};
  return ( 1.0 - smoothstep( edge - ${f(WIPE.feather)}, edge, y ) ) * smoothstep( 0.0, 0.04, amount );
}
`

const COMPOSITE = /* glsl */ `
  vec2 sheetPx = vec2( vMapUv.x * ${f(CANVAS.width)}, ( 1.0 - vMapUv.y ) * ${f(CANVAS.height)} );
  float onPaper = 1.0 - uArt.w;
  vec3 sheetMasks = texture2D( uMasks, vMapUv ).rgb;
  vec3 pencilLead = vec3( 0.149, 0.149, 0.173 );

  // paper with the letterhead, turning into bare skin
  vec3 sheetPaper = texture2D( uPaper, vMapUv ).rgb;
  vec3 sheet = mix( vec3( 1.0 ), sheetPaper, onPaper );
  sheet = mix( sheet, texture2D( map, vMapUv ).rgb, uArt.w );
  // on paper: loose sketch first, then the finished pencil drawing over it
  sheet = mix( sheet, pencilLead, sheetMasks.g * 0.55 * uArt.y * onPaper * sheetWipe( uArt.x, sheetPx.y ) );
  sheet = mix( sheet, pencilLead, sheetMasks.r * onPaper * sheetWipe( uArt.z, sheetPx.y ) );
  // on skin: the purple stencil, then the real tattoo worked in over it
  sheet = mix( sheet, vec3( 0.306, 0.212, 0.627 ), sheetMasks.b * uArt.w );
  sheet = mix( sheet, texture2D( uPhoto, vMapUv ).rgb, sheetWipe( uInk.x, sheetPx.y ) );
  // redness around the fresh tattoo
  float sheetGlow = clamp( ( length( vec2( sheetPx.x - ${f(CANVAS.width / 2)}, ( sheetPx.y - ${f(middle)} ) / ${f(stretch)} ) ) - 30.0 ) / 145.0, 0.0, 1.0 );
  sheetGlow = sheetGlow < 0.7 ? mix( 0.2, 0.14, sheetGlow / 0.7 ) : mix( 0.14, 0.0, ( sheetGlow - 0.7 ) / 0.3 );
  sheet = mix( sheet, vec3( 0.745, 0.188, 0.173 ), sheetGlow * uInk.y );

  vec3 sheetColor = sheetToLinear( mix( sheetPaper, sheet, uReady ) );
  diffuseColor.rgb *= sheetColor;
`

/** `textures`: { skin, photo, masks, paper } - plain (not colour-managed) textures */
export function createSheetMaterial(textures) {
  const uniforms = {
    uPhoto: { value: textures.photo },
    uMasks: { value: textures.masks },
    uPaper: { value: textures.paper },
    uArt: { value: new THREE.Vector4(0, 1, 0, 0) },
    uInk: { value: new THREE.Vector2(0, 0) },
    uReady: { value: 0 },
  }
  // the photo is also shown by its own light (emissive), so the real skin tones are not
  // flattened by the scene lighting
  const material = new THREE.MeshPhysicalMaterial({
    map: textures.skin, emissive: '#ffffff', emissiveIntensity: 0,
    side: THREE.DoubleSide, roughness: 0.9, metalness: 0, clearcoat: 0.001, toneMapped: false,
  })
  material.onBeforeCompile = (shader) => {
    Object.assign(shader.uniforms, uniforms)
    shader.fragmentShader = shader.fragmentShader
      .replace('#include <map_pars_fragment>', `#include <map_pars_fragment>\n${PARS}`)
      .replace('#include <map_fragment>', COMPOSITE)
      .replace('#include <emissivemap_fragment>', 'totalEmissiveRadiance *= sheetColor;')
  }
  material.customProgramCacheKey = () => 'kalanoir-process-sheet'
  return { material, uniforms }
}
