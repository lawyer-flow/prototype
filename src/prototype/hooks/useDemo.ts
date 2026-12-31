import { createContext, useContext } from 'react'
import type { useWorkspace } from './useWorkspace'
export const DemoContext = createContext<ReturnType<typeof useWorkspace> | null>(null)

export function useDemo() {
  const workspace = useContext(DemoContext)
  if (!workspace) throw new Error('DemoContext is missing')
  return workspace
}
