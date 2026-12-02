import { isEnvTruthy } from '@proj-airi/stage-shared'

function readHttpsOrigin(value?: string) {
  if (!value || !URL.canParse(value))
    return undefined

  const { origin, protocol } = new URL(value)
  if (protocol === 'https:' && (value === origin || value === `${origin}/`))
    return origin
}

const classroomSpaceOrigin = readHttpsOrigin(import.meta.env.VITE_CLASSROOM_SPACE_ORIGIN)
const browserOrigin = typeof window === 'undefined' ? undefined : window.location.origin
export const isClassroomSpace = classroomSpaceOrigin !== undefined && browserOrigin === classroomSpaceOrigin
export const isHuggingFaceSpace = isClassroomSpace || isEnvTruthy(import.meta.env.VITE_APP_TARGET_HUGGINGFACE_SPACE)

// Only the configured Space can select another origin for classroom API calls.
const mirrorApiOrigin = isClassroomSpace ? readHttpsOrigin(import.meta.env.VITE_CLASSROOM_API_ORIGIN) : undefined
export const classroomApiOrigin = isHuggingFaceSpace ? mirrorApiOrigin : browserOrigin
