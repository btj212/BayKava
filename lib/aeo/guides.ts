import type { Guide } from './types'
import { TRADE_GUIDES } from './guides-trade'
import { KNOWLEDGE_GUIDES } from './guides-knowledge'

export const GUIDES: Guide[] = [...TRADE_GUIDES, ...KNOWLEDGE_GUIDES]
