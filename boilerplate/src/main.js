import'./style.css'
import  * as Three from 'three';
import{addDefaultMeshes} from './addDefaultMeshes.js'
const scene = new Three.Scene();
const camera = new Three.PerspectiveCamera(75, window.innerWidth/ window.innerHeight, 0.1, 1000)
camera.position.set(0, 0, 5)
const renderer = new Three.WebGLRenderer({ antialias : true})


const meshes = {}

init()
function init(){
  renderer.setSize(window.innerWidth, window.innerHeight)
  document.body.appendChild(renderer.domElement)

  meshes.default = addDefaultMeshes()
  meshes.copy = addDefaultMeshes()
  meshes.copy2 = addDefaultMeshes()

  meshes.copy.position.y=2
  meshes.copy2.position.y= -2

  scene.add(meshes.default)
  scene.add(meshes.copy)
  scene.add(meshes.copy2)
  
 
  animate()
}

function animate(){
  
  requestAnimationFrame(animate)
  renderer.render(scene, camera)
  console.log(scene.children)
}