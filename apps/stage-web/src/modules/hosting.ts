import { isEnvTruthy } from '@proj-airi/stage-shared'

export const classroomSpaceOrigin = 'https://budijuarto-airi-cloud-services.static.hf.space'
export const browserOrigin = typeof window === 'undefined' ? undefined : window.location.origin
export const isClassroomSpace = browserOrigin === classroomSpaceOrigin
export const isHuggingFaceSpace = isClassroomSpace || isEnvTruthy(import.meta.env.VITE_APP_TARGET_HUGGINGFACE_SPACE)
