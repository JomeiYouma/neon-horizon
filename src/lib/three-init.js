import * as THREE from 'three'
import Stats from 'three/addons/libs/stats.module.js';

const sizes = {
    width: window.innerWidth,
    height: window.innerHeight
}

const backgroundColor = 0x000000;

let canvas, scene, camera, renderer, 
    stats, timer;

/**
 * Init the three.js engine and return the scene, camera and renderer
 * camera z = 3, anti-aliasing enabled, responsive to window resize
 * @property {boolean} prod - If true, stats will not be displayed
 * @returns {object} - {scene, camera, renderer, canvas, stats}
 */
export const init = (prod=false)=>{

  scene = new THREE.Scene();

  camera = new THREE.PerspectiveCamera(75, sizes.width / sizes.height);
  camera.position.z = 3;
  scene.add(camera);

  renderer = new THREE.WebGLRenderer({
    antialias: true
  })
  renderer.setPixelRatio( window.devicePixelRatio );
  renderer.setSize( sizes.width, sizes.height );
  renderer.setClearColor( backgroundColor, 1 );

  canvas = renderer.domElement;

  document.body.appendChild(canvas);

  prepare_responsive();

  if(prod === false){
    stats = new Stats();
    document.body.appendChild( stats.dom );
  }

  return {
    scene: scene, 
    camera: camera, 
    renderer: renderer, 
    canvas: canvas,
    stats: stats
  };
}

/**
 * Start the animation loop, calling the animate function with the delta time
 * @property {function} animate - The function to call each frame with the delta time
 * @property {function} [render] - Optional custom render function (e.g. effectComposer.render), defaults to renderer.render(scene, camera)
 */
export const run = (animate, render = ()=> renderer.render( scene, camera ))=>{

  timer = new THREE.Timer();
  timer.connect( document );

  renderer.setAnimationLoop( ()=>{

    timer.update();
    const delta = timer.getDelta();

    animate(delta);

    if(stats) stats.update();
    render();
  } );
} 

/**
 * Make the renderer and camera responsive to window resize
 */
const prepare_responsive = ()=>{

  window.addEventListener('resize', () =>
  {
      sizes.width = window.innerWidth;
      sizes.height = window.innerHeight;

      camera.aspect = sizes.width / sizes.height;
      camera.updateProjectionMatrix();

      renderer.setSize(sizes.width, sizes.height);
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  });
}
