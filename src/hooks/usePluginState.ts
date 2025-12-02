import { useEffect, useState } from 'preact/hooks'
import { emit, on } from '@create-figma-plugin/utilities'
import {
  EVENTS,
  type ApiKeyStatePayload,
  type SelectionUpdatedPayload,
  type AiCandidatesPayload,
} from '../types'

/**
 * プラグインの状態管理カスタムフック
 * @returns プラグインの状態と操作関数
 */
export const usePluginState = () => {
  // APIキー関連
  const [hasApiKey, setHasApiKey] = useState<boolean | null>(null)

  // メインUI状態
  const [selectionText, setSelectionText] = useState<string | null>(null)
  const [isLoading, setIsLoading] = useState(false)
  const [candidates, setCandidates] = useState<string[]>([])

  // 派生状態
  const hasSelection = selectionText !== null

  // イベント購読
  useEffect(() => {
    // APIキー状態
    on(EVENTS.API_KEY_STATE, (payload: ApiKeyStatePayload) => {
      setHasApiKey(payload.hasApiKey)
    })

    on(EVENTS.API_KEY_SAVED, () => {
      setHasApiKey(true)
      setIsLoading(false)
    })

    // 選択状態
    on(EVENTS.SELECTION_UPDATED, (payload: SelectionUpdatedPayload) => {
      setSelectionText(payload.characters)
    })

    on(EVENTS.SELECTION_ERROR, () => {
      setSelectionText(null)
      setCandidates([])
    })

    // AI結果
    on(EVENTS.AI_CANDIDATES, (payload: AiCandidatesPayload) => {
      setIsLoading(false)
      setCandidates(payload.candidates)
    })

    // エラー（ローディング状態のリセットのみ、通知はmain.ts側で処理）
    on(EVENTS.ERROR, () => {
      setIsLoading(false)
    })

    // 起動時：APIキー状態 & 選択状態を問い合わせ
    emit(EVENTS.GET_API_KEY_STATE)
    emit(EVENTS.REQUEST_SELECTION)
  }, [])

  return {
    // 状態
    hasApiKey,
    selectionText,
    isLoading,
    candidates,
    hasSelection,

    // 操作
    setIsLoading,
  }
}
