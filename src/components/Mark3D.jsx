import { Component, useMemo, useRef } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { useSeen } from './useSeen.js'
import { ExtrudeGeometry, Box3, Vector3 } from 'three'
import { SVGLoader } from 'three/examples/jsm/loaders/SVGLoader.js'
// Bundled with the code, not fetched, so the logo is there when the page appears.
import frontSvg from '../assets/mark-front.svg?raw'
import backSvg from '../assets/mark-back.svg?raw'
import flatUrl from '../assets/mark-front.svg'

const parse = (text) => new SVGLoader().parse(text).paths.flatMap((p) => SVGLoader.createShapes(p))

const still = typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches

function Mark() {
  const backGeometry = useMemo(() => new ExtrudeGeometry(parse(backSvg), { depth: 20, bevelEnabled: false }), [])
  const group = useRef()
  const { geometry, scale, offset } = useMemo(() => {
    const geometry = new ExtrudeGeometry(parse(frontSvg), { depth: 60, bevelEnabled: false })
    const box = new Box3().setFromBufferAttribute(geometry.attributes.position)
    const size = box.getSize(new Vector3())
    return { geometry, scale: 4.7 / size.x, offset: box.getCenter(new Vector3()).negate() }
  }, [])

  useFrame(({ clock, pointer }) => {
    if (still) return
    const t = clock.getElapsedTime()
    group.current.rotation.y += (Math.sin(t * 0.5) * 0.25 + pointer.x * 0.2 - 0.1 - group.current.rotation.y) * 0.05
    group.current.rotation.x += (-pointer.y * 0.2 - group.current.rotation.x) * 0.05
    group.current.position.y = Math.sin(t * 0.9) * 0.08
  })

  return (
    <group ref={group} rotation={[0, -0.25, 0]}>
      {/* SVG y points down, so flip it */}
      <group scale={[scale, -scale, scale]}>
        <mesh geometry={backGeometry} position={[offset.x - 40, offset.y - 4, offset.z - 90]}>
          <meshBasicMaterial color="#a9bbff" />
        </mesh>
        <mesh geometry={geometry} position={offset}>
          <meshBasicMaterial attach="material-0" color="#3f68f5" />
          <meshBasicMaterial attach="material-1" color="#2340bd" />
        </mesh>
      </group>
    </group>
  )
}

const Flat = () => <img className="mark-flat" src={flatUrl} alt="" />

class Fallback extends Component {
  state = { failed: false }
  static getDerivedStateFromError() { return { failed: true } }
  render() { return this.state.failed ? <Flat /> : this.props.children }
}

export default function Mark3D() {
  const box = useRef(null)
  const seen = useSeen(box, 0)
  return (
    <div className="mark3d" ref={box} aria-hidden="true">
      <Fallback>
        <Canvas flat frameloop={seen ? 'always' : 'never'} camera={{ position: [0, 0, 7], fov: 40 }} dpr={[1, 2]} fallback={<Flat />}>
          <Mark />
        </Canvas>
      </Fallback>
    </div>
  )
}
