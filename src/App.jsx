import { SpotLight, useGLTF, useTexture } from "@react-three/drei"
import { Canvas} from "@react-three/fiber"
import { useMemo, useState } from "react"
import { SkeletonUtils } from 'three-stdlib'
import { OrbitControls } from "@react-three/drei"
import { MeshStandardMaterial } from "three"




function App() {
      const [equip, setEquip] = useState(null)
      const [flowers, setEyes] = useState(null)
      const [body, setBody] = useState(null)
      const [upper, setTooth] = useState(null)

      function Model(props) {
  const { scene } = useGLTF('/scene.gltf')
  const clone = useMemo(() => SkeletonUtils.clone(scene), [scene])
    const textures = useTexture({
    Head: "/textures/MI_1047302_Head_diffuse.png",
    Body01: "/textures/MI_1047302_Body_01_diffuse.png",
    Body02: "/textures/MI_1047302_Body_02_diffuse.png",
    Equip01: "/textures/MI_1047302_Equip_01_diffuse.png",
    Equip02: "/textures/MI_1047302_Equip_02_diffuse.png",
    Equip03: "/textures/MI_1047302_Equip_03_diffuse.png",
    Equip04: "/textures/MI_1047302_Equip_04_diffuse.png",
    Tooth: "/textures/MI_1047302_Tooth_diffuse.png",
    Eyes02: "/textures/MI_1047302_Eyes_02_diffuse.png",
  });

  clone.traverse((child) => {
    if (!child.isMesh) return;

    switch (child.name) {
      case "Object_806": // Head
        child.material = new MeshStandardMaterial({ map: textures.Head });
        break;
      case "Object_807": // Body_02
        child.material = new MeshStandardMaterial({ map: textures.Body02 });
        break;
      case "Object_808": // Body_01
        child.material = new MeshStandardMaterial({ map: textures.Body01, color:body||null});
        break;
      case "Object_809": // Equip_01
        child.material = new MeshStandardMaterial({ map: textures.Equip01, color:equip||null});
        break;
      case "Object_811": // Equip_02
        child.material = new MeshStandardMaterial({ map: textures.Equip02, color:equip||null });
        break;
      case "Object_814": // Equip_03
        child.material = new MeshStandardMaterial({ map: textures.Equip03, color: flowers||null });
        break;
      case "Object_816": // Equip_04
        child.material = new MeshStandardMaterial({ map: textures.Equip04, color: upper||null });
        break;
      case "Object_810": // Tooth
        child.material = new MeshStandardMaterial({ map: textures.Tooth });
        break;
      case "Object_813": // Eyes_02
        child.material = new MeshStandardMaterial({ map: textures.Eyes02});
        break;
      default:
        child.material = child.material.clone();
        break;
    }
  });

  return <primitive object={clone} {...props} />
  
}




  return (
    <>
      <div className="max-w-md mx-auto mt-10 p-6 border border-gray-300 rounded-lg shadow-md bg-white">
      <div className="w-full h-64 border border-gray-200 rounded-md mb-4 flex items-center justify-center bg-gray-50">

        <Canvas>
          <ambientLight intensity={0.5} />
          <directionalLight position={[5, 10, 5]} intensity={1.2} />
          <pointLight position={[-5, -5, 5]} intensity={0.8} />
           <Model scale={3} position={[0,-1.5,0]}/>
           <OrbitControls enableDamping={true}
                          enableZoom={true}/>
        </Canvas>

      </div>

      <div className="flex flex-wrap justify-between gap-4">
        {/* Color 1 */}
        <div className="flex flex-col items-center flex-1 min-w-[100px]">
          <label className="text-sm font-medium text-gray-700 mb-1">
            equip
          </label>
          <input
            type="color"
            className="w-10 h-10 cursor-pointer border border-gray-300 rounded-md"
            defaultValue="#ff0000"
            onChange={(e)=>setEquip(e.target.value)}
          />
        </div>

        {/* Color 2 */}
        <div className="flex flex-col items-center flex-1 min-w-[100px]">
          <label className="text-sm font-medium text-gray-700 mb-1">
            body
          </label>
          <input
            type="color"
            className="w-10 h-10 cursor-pointer border border-gray-300 rounded-md"
            defaultValue="#00ff00"
            onChange={(e)=>setBody(e.target.value)}
          />
        </div>

        {/* Color 3 */}
        <div className="flex flex-col items-center flex-1 min-w-[100px]">
          <label className="text-sm font-medium text-gray-700 mb-1">
            flowers
          </label>
          <input
            type="color"
            className="w-10 h-10 cursor-pointer border border-gray-300 rounded-md"
            defaultValue="#0000ff"
            onChange={(e)=>setEyes(e.target.value)}
          />
        </div>

        {/* Color 4 */}
        <div className="flex flex-col items-center flex-1 min-w-[100px]">
          <label className="text-sm font-medium text-gray-700 mb-1">
           Uper part
          </label>
          <input
            type="color"
            className="w-10 h-10 cursor-pointer border border-gray-300 rounded-md"
            defaultValue="#ffffff"
            onChange={(e)=>setTooth(e.target.value)}
          />
        </div>
      </div>
    </div>
    </>
  )
}

export default App
