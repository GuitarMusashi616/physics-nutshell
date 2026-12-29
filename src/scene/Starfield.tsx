import { Stars } from '@react-three/drei'

export function Starfield() {
  return <Stars radius={260} depth={120} count={6000} factor={7} saturation={0.4} fade speed={0.3} />
}
