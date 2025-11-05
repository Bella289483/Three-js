import  * as Three from 'three';
import{addDefaultMeshes} from './addDefaultMeshes.js'
const scene = new Three.Scene();
const camera = new Three.PerspectiveCamera(75, window.innerWidth/ window.innerHeight, 0.1, 1000)
camera.position.set(0, 0, 5)
const renderer = new Three.WebGLRenderer({ antialias : true})



const meshes = {}
const clock = new Three.Clock()

init()
function init(){
  renderer.setSize(window.innerWidth, window.innerHeight)
  document.body.appendChild(renderer.domElement)

  meshes.default = addDefaultMeshes()
  meshes.copy = addDefaultMeshes()
  meshes.copy2 = addDefaultMeshes()
  meshes.copy3 = addDefaultMeshes()

  meshes.copy.position.x=2
  meshes.copy2.position.x= -2
  meshes.copy3.position.x= -3

  scene.add(meshes.default)
  scene.add(meshes.copy)
  scene.add(meshes.copy2)
  
 
  animate()
}

function animate(){
  meshes.default.position.x = Math.sin(clock.getElapsedTime())
  meshes.default.position.y = Math.cos(clock.getElapsedTime())

  meshes.copy.position.x = Math.sin(clock.getElapsedTime()) * 10
  meshes.copy.position.y = Math.cos(clock.getElapsedTime()) * 4

  meshes.copy2.position.x = Math.sin(clock.getElapsedTime()*10) * 2.5
  meshes.copy2.position.y = Math.cos(clock.getElapsedTime()*2) * 2.5

  meshes.copy3.position.x = Math.sin(clock.getElapsedTime()*3) * 5
  meshes.copy3.position.x = Math.cos(clock.getElapsedTime()*3) * 5
  
  requestAnimationFrame(animate)
  renderer.render(scene, camera)
  console.log(scene.children)
}