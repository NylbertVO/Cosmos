import { useEffect, useMemo, useRef, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Billboard, Html } from "@react-three/drei";
import * as THREE from "three";
import { DESTINATIONS, type Destination } from "../data/destinations";
import { galaxyParticles, seededRandom, OVERVIEW_POSITION } from "../lib/deepSpace";
import { SpaceCamera } from "./SpaceCamera";

interface Palette { background: string; ice: string; rose: string; gold: string; dark: string }
interface Props { active: boolean; focusId: string|null; selectedId: string|null; resetToken: number; speed: number; paused: boolean; lowFx: boolean; labels: boolean; reducedMotion: boolean; onSelect: (id:string)=>void; onFreeFly: ()=>void; onReady: ()=>void }
const pointVertex = `attribute float size; varying vec3 vColor; void main(){vColor=color;vec4 mv=modelViewMatrix*vec4(position,1.);gl_PointSize=clamp(size*420./max(1.,-mv.z),1.,28.);gl_Position=projectionMatrix*mv;}`;
const pointFragment = `varying vec3 vColor; void main(){float d=length(gl_PointCoord-.5)*2.;if(d>1.)discard;float a=pow(1.-d,2.);gl_FragColor=vec4(vColor*1.5,a);}`;
function ParticleField({data}: {data: ReturnType<typeof galaxyParticles>}) {
  return <points frustumCulled={false}><bufferGeometry><bufferAttribute attach="attributes-position" args={[data.positions,3]}/><bufferAttribute attach="attributes-color" args={[data.colors,3]}/><bufferAttribute attach="attributes-size" args={[data.sizes,1]}/></bufferGeometry><shaderMaterial vertexShader={pointVertex} fragmentShader={pointFragment} vertexColors transparent depthWrite={false} blending={THREE.AdditiveBlending}/></points>;
}
function BackgroundStars({lowFx}: {lowFx:boolean}) {
  const data=useMemo(()=>{
    const count=lowFx?1600:4500;const random=seededRandom(712);const positions=new Float32Array(count*3);const colors=new Float32Array(count*3);const sizes=new Float32Array(count);
    for(let i=0;i<count;i++){const r=140+random()*360;const theta=random()*Math.PI*2;const y=random()*2-1;const flat=Math.sqrt(1-y*y);positions.set([Math.cos(theta)*flat*r,y*r,Math.sin(theta)*flat*r],i*3);const warm=random()>0.8;colors.set(warm?[0.95,0.72,0.48]:[0.65,0.8,1],i*3);sizes[i]=0.3+random()*1.15;}
    return {positions,colors,sizes};
  },[lowFx]);
  return <ParticleField data={data}/>;
}
const cloudVertex=`varying vec2 vUv;void main(){vUv=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`;
const cloudFragment=`varying vec2 vUv;uniform vec3 tint;uniform float time;uniform float opacity;uniform float seed;
float hash(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
float noise(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(hash(i),hash(i+vec2(1.,0.)),f.x),mix(hash(i+vec2(0.,1.)),hash(i+vec2(1.,1.)),f.x),f.y);}
float fbm(vec2 p){float v=0.,a=.5;for(int i=0;i<5;i++){v+=a*noise(p);p=p*2.03+7.1;a*=.5;}return v;}
void main(){vec2 p=vUv*5.+seed;float n=fbm(p+vec2(fbm(p+time*.012),fbm(p+3.)));float filament=pow(n,2.)*smoothstep(.2,.65,n);float edge=pow(max(0.,1.-length((vUv-.5)*2.)),1.6);float dark=1.-smoothstep(.45,.65,fbm(p*2.+9.));float a=filament*edge*opacity*(.3+dark);gl_FragColor=vec4(tint*(.5+n),a);}`;
function Cloud({color,seed,scale,opacity,paused}: {color:string;seed:number;scale:number;opacity:number;paused:boolean}) {
  const material=useRef<THREE.ShaderMaterial>(null);
  const uniforms=useMemo(()=>({tint:{value:new THREE.Color(color)},seed:{value:seed},time:{value:0},opacity:{value:opacity}}),[color,seed,opacity]);
  useFrame((_,dt)=>{const t=material.current?.uniforms['time'];if(t&&!paused)t.value+=Math.min(dt,0.05);});
  return <Billboard><mesh scale={scale}><planeGeometry/><shaderMaterial ref={material} uniforms={uniforms} vertexShader={cloudVertex} fragmentShader={cloudFragment} transparent depthWrite={false} blending={THREE.AdditiveBlending} side={THREE.DoubleSide}/></mesh></Billboard>;
}
function Glow({color,size}: {color:string;size:number}) {
  const uniforms=useMemo(()=>({tint:{value:new THREE.Color(color)}}),[color]);
  return <Billboard><mesh scale={size}><planeGeometry/><shaderMaterial uniforms={uniforms} vertexShader={cloudVertex} fragmentShader={`varying vec2 vUv;uniform vec3 tint;void main(){float r=length((vUv-.5)*2.);float a=pow(max(0.,1.-r),3.);gl_FragColor=vec4(tint,a);}`} transparent depthWrite={false} blending={THREE.AdditiveBlending}/></mesh></Billboard>;
}
function Galaxy({body,lowFx,palette}: {body:Destination;lowFx:boolean;palette:Palette}) {
  const data=useMemo(()=>galaxyParticles(lowFx?6500:18000,body.id==='milky-way'?23:83,body.radius),[lowFx,body.id,body.radius]);
  return <group rotation={[0.13,body.id==='andromeda'?0.8:0,-0.16]}><ParticleField data={data}/><Glow color={palette.gold} size={body.radius*0.85}/><mesh rotation={[-Math.PI/2,0,0]}><circleGeometry args={[body.radius*0.055,24]}/><meshBasicMaterial color={palette.gold} transparent opacity={0.8} side={THREE.DoubleSide}/></mesh></group>;
}
function Cluster({palette,lowFx,paused}: {palette:Palette;lowFx:boolean;paused:boolean}) {
  const data=useMemo(()=>{const random=seededRandom(76);const count=lowFx?100:250;const positions=new Float32Array(count*3);const colors=new Float32Array(count*3);const sizes=new Float32Array(count);for(let i=0;i<count;i++){positions.set([(random()-.5)*16,(random()-.5)*12,(random()-.5)*12],i*3);colors.set([.6,.8,1],i*3);sizes[i]=i<7?1.4:0.2+random()*.4;}return {positions,colors,sizes};},[lowFx]);
  return <><ParticleField data={data}/><Cloud color={palette.ice} seed={8} scale={28} opacity={0.7} paused={paused}/></>;
}
function BlackHole({palette,paused}: {palette:Palette;paused:boolean}) {
  const disk=useRef<THREE.Group>(null);
  useFrame((_,dt)=>{if(disk.current&&!paused)disk.current.rotation.z+=Math.min(dt,.05)*.08;});
  const uniforms=useMemo(()=>({tint:{value:new THREE.Color(palette.gold)}}),[palette.gold]);
  return <group rotation={[0.24,0,-0.24]}>
    <Glow color={palette.gold} size={24}/>
    <group rotation={[-Math.PI/2,0,0]}><group ref={disk}><mesh><ringGeometry args={[2.5,7,96]}/><shaderMaterial uniforms={uniforms} vertexShader={cloudVertex} fragmentShader={`varying vec2 vUv;uniform vec3 tint;void main(){vec2 p=vUv-.5;float r=length(p)*14.;float a=atan(p.y,p.x);float bands=.55+.45*sin(r*28.+sin(a*7.)*.6);float fall=1.-smoothstep(3.,7.,r);gl_FragColor=vec4(tint*(.7+bands),fall*.85);}`} side={THREE.DoubleSide} transparent depthWrite={false} blending={THREE.AdditiveBlending}/></mesh></group></group>
    <Billboard><mesh><torusGeometry args={[2.65,.11,8,96]}/><meshBasicMaterial color={palette.gold} transparent opacity={0.7}/></mesh><mesh scale={[1,1.32,1]}><torusGeometry args={[3.5,.045,6,96,Math.PI]}/><meshBasicMaterial color={palette.ice} transparent opacity={0.35}/></mesh></Billboard>
    <mesh><sphereGeometry args={[2.35,32,24]}/><meshBasicMaterial color={palette.dark}/></mesh>
  </group>;
}
function DestinationObject({body,palette,props}: {body:Destination;palette:Palette;props:Props}) {
  return <group position={body.position}>
    {body.kind==='galaxy'&&<Galaxy body={body} lowFx={props.lowFx} palette={palette}/>}
    {body.kind==='nebula'&&<><Cloud color={palette.rose} seed={2} scale={55} opacity={1.9} paused={props.paused}/><group position={[-5,4,-3]}><Cloud color={palette.ice} seed={14} scale={38} opacity={1.6} paused={props.paused}/></group><Cluster palette={palette} lowFx={true} paused={props.paused}/></>}
    {body.kind==='cluster'&&<Cluster palette={palette} lowFx={props.lowFx} paused={props.paused}/>}
    {body.kind==='black-hole'&&<BlackHole palette={palette} paused={props.paused}/>}
    {body.kind==='star'&&<><mesh><sphereGeometry args={[1.2,32,24]}/><meshBasicMaterial color={palette.ice}/></mesh><Glow color={palette.ice} size={22}/></>}
    <mesh onClick={e=>{e.stopPropagation();props.onSelect(body.id);}} onPointerOver={()=>{document.body.style.cursor='pointer';}} onPointerOut={()=>{document.body.style.cursor='';}}><sphereGeometry args={[body.radius*0.8,16,12]}/><meshBasicMaterial transparent opacity={0} depthWrite={false}/></mesh>
    {props.labels&&<Html position={[0,body.radius*.6,0]} center zIndexRange={[5,0]} style={{pointerEvents:'none'}}><span className={`space-label ${props.selectedId===body.id?'is-selected':''}`}>{body.name}</span></Html>}
  </group>;
}
function Ready({onReady}:{onReady:()=>void}) {const fired=useRef(false);useFrame(()=>{if(!fired.current){fired.current=true;onReady();}});return null;}
export default function DeepSpaceScene(props:Props) {
  const [palette,setPalette]=useState<Palette|null>(null);
  useEffect(()=>{const css=getComputedStyle(document.documentElement);const token=(name:string)=>css.getPropertyValue(`--space-${name}`).trim();setPalette({background:token('background'),ice:token('ice'),rose:token('rose'),gold:token('gold'),dark:token('dark')});},[]);
  if(!palette)return null;
  return <Canvas dpr={props.lowFx?1:[1,1.5]} camera={{position:OVERVIEW_POSITION,fov:52,near:.1,far:1400}} gl={{antialias:!props.lowFx,powerPreference:'high-performance'}} onCreated={({gl})=>{gl.setClearColor(palette.background);gl.toneMapping=THREE.ACESFilmicToneMapping;}} onPointerMissed={()=>{document.body.style.cursor='';}}>
    <BackgroundStars lowFx={props.lowFx}/>
    {!props.lowFx&&<><group position={[-80,40,-150]}><Cloud color={palette.rose} seed={33} scale={230} opacity={0.9} paused={props.paused}/></group><group position={[90,-25,-160]}><Cloud color={palette.ice} seed={54} scale={240} opacity={0.85} paused={props.paused}/></group></>}
    {DESTINATIONS.map(body=><DestinationObject key={body.id} body={body} palette={palette} props={props}/>)}
    <SpaceCamera active={props.active} focusId={props.focusId} resetToken={props.resetToken} speed={props.speed} reducedMotion={props.reducedMotion} onFreeFly={props.onFreeFly}/><Ready onReady={props.onReady}/>
  </Canvas>;
}
