import * as React from "react"
import { Canvas } from "@react-three/fiber"
import {
    Cylinder,
    GizmoHelper,
    GizmoViewcube,
    Html,
    OrbitControls,
    PerspectiveCamera,
    Sphere,
    useGLTF
} from "@react-three/drei"
import { Vector3 } from "three"
import { base_path } from "./util"

const STADIUM_SCALE = 5
const PLAYERS_SCALE = 5

const scale = n => n * PLAYERS_SCALE

const pos = (b, dz = 0) => {
    const [x, y, z] = [b.x, b.y, 0].map(scale)
    return new Vector3(x, y, z + dz)
}

const Ball = ({ b }) => {
    return <Sphere args={[3]} position={pos(b, 3)} material-color="yellow" />
}

const Player = ({ b, color, title }) => {
    return (
        <group position={pos(b, 15)}>
            <Cylinder args={[0, 5, 10]} position={[0, 0, 0]} material-color={color} rotation={[Math.PI / 2, 0, 0]} />
            <Cylinder args={[5, 0, 10]} position={[0, 0, -10]} material-color={color} rotation={[Math.PI / 2, 0, 0]} />
            {title && (
                <Html position={[5, -5, 0]}>
                    <div className="player-title">{title}</div>
                </Html>
            )}
        </group>
    )
}

const Players = ({ team, color, showPlayerNames }) => {
    return team.map((b, i) => <Player key={i} b={b} color={color} title={showPlayerNames && "Player " + i} />)
}

export const ThreeScene = ({ data, showPlayerNames }) => {
    const stadium = useGLTF(`${base_path}model/scene.gltf`).scene

    return (
        <Canvas className="canvas">
            <primitive
                object={stadium}
                rotation={[Math.PI / 2, Math.PI / 2, 0]}
                scale={[STADIUM_SCALE, STADIUM_SCALE, STADIUM_SCALE]}
            />
            <ambientLight />
            <pointLight position={[10, 10, 10]} />
            <PerspectiveCamera makeDefault position={[400, -300, 500]} far={10000} near={1} up={[0, 0, 1]} />
            <OrbitControls autoRotate autoRotateSpeed={0.5} />
            <Ball b={data.ball} />
            <Players team={data.team1} showPlayerNames={showPlayerNames} color={"red"} />
            <Players team={data.team2} showPlayerNames={showPlayerNames} color={"blue"} />
            <GizmoHelper>
                <GizmoViewcube />
            </GizmoHelper>
        </Canvas>
    )
}
