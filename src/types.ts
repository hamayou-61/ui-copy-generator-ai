/**
 * AIリクエストのペイロード
 */
export type RequestAiPayload = {
  /** UIテキストの種類（ボタン、見出し等） */
  purpose: string
  /** 追加の指示（任意） */
  extraInstruction?: string
  /** 元のテキスト */
  text: string
}

/**
 * APIキー状態のペイロード
 */
export type ApiKeyStatePayload = {
  hasApiKey: boolean
}

/**
 * 選択更新のペイロード
 */
export type SelectionUpdatedPayload = {
  id: string
  characters: string
}

/**
 * AI候補のペイロード
 */
export type AiCandidatesPayload = {
  candidates: string[]
}

/**
 * エラーのペイロード
 */
export type ErrorPayload = {
  message: string
}

/**
 * 通知のペイロード
 */
export type NotifyPayload = {
  message: string
  options?: NotificationOptions
}

/**
 * イベント名の定数
 */
export const EVENTS = {
  // APIキー関連
  GET_API_KEY_STATE: 'GET_API_KEY_STATE',
  API_KEY_STATE: 'API_KEY_STATE',
  SAVE_API_KEY: 'SAVE_API_KEY',
  API_KEY_SAVED: 'API_KEY_SAVED',

  // 選択関連
  REQUEST_SELECTION: 'REQUEST_SELECTION',
  SELECTION_UPDATED: 'SELECTION_UPDATED',
  SELECTION_ERROR: 'SELECTION_ERROR',

  // AI関連
  REQUEST_AI: 'REQUEST_AI',
  AI_CANDIDATES: 'AI_CANDIDATES',
  APPLY_CANDIDATE: 'APPLY_CANDIDATE',

  // 通知・エラー
  NOTIFY: 'NOTIFY',
  ERROR: 'ERROR',
} as const
