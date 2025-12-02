import { emit, on, showUI } from '@create-figma-plugin/utilities'
import { EVENTS, type NotifyPayload, type RequestAiPayload } from './types'

// TODO: テスト用にAPIキーを削除する
figma.clientStorage.deleteAsync('openai_api_key')

// 選択中のテキストレイヤーの ID
let currentTextNodeId: string | null = null

/**
 * 選択中のテキストノードを取得する
 * @returns 選択中のTextNode、または選択がない/テキストでない場合はnull
 */
const getSelectedTextNode = (): TextNode | null => {
  const selection = figma.currentPage.selection
  if (selection.length !== 1) return null

  const node = selection[0]
  if (node.type !== 'TEXT') return null

  return node as TextNode
}

/**
 * 選択中のテキストノード情報をUIに送信する
 * 選択がない場合はエラーイベントを発火する
 */
const sendSelectionToUI = (): void => {
  const node = getSelectedTextNode()

  if (!node) {
    currentTextNodeId = null
    emit(EVENTS.SELECTION_ERROR)
    return
  }

  currentTextNodeId = node.id

  emit(EVENTS.SELECTION_UPDATED, {
    id: node.id,
    characters: node.characters,
  })
}

/**
 * 保存されたOpenAI APIキーを取得する
 * @returns APIキー文字列、または未設定の場合はnull
 */
const getApiKey = async (): Promise<string | null> => {
  const key = await figma.clientStorage.getAsync('openai_api_key')
  if (typeof key === 'string' && key.length > 0) return key
  return null
}

/**
 * OpenAI APIキーをローカルストレージに保存する
 * @param key - 保存するAPIキー
 */
const setApiKey = async (key: string): Promise<void> => {
  await figma.clientStorage.setAsync('openai_api_key', key)
}

/**
 * OpenAI APIキーが有効かどうかを検証する
 * @param key - 検証するAPIキー
 * @returns 有効な場合はtrue、無効な場合はfalse
 */
const validateApiKey = async (key: string): Promise<boolean> => {
  try {
    const res = await fetch('https://api.openai.com/v1/models', {
      method: 'GET',
      headers: {
        Authorization: `Bearer ${key}`,
        'Content-Type': 'application/json',
      },
    })

    if (!res.ok) return false
    return true
  } catch {
    return false
  }
}

/**
 * OpenAI APIを呼び出してUIテキストの候補を取得する
 * @param apiKey - OpenAI APIキー
 * @param payload - リクエストペイロード
 * @returns 候補テキストの配列
 * @throws OpenAI APIエラー
 */
const callOpenAiAndGetCandidates = async (
  apiKey: string,
  payload: RequestAiPayload,
): Promise<string[]> => {
  const { purpose, extraInstruction, text } = payload

  const prompt = `
You are an expert UI copywriter.
Generate multiple improved text suggestions for the given UI text, following the specified "Type" and "Additional Instructions".

CRITICAL RULES:
- You MUST write in the EXACT SAME LANGUAGE as the original text. If the original text is in English, respond ONLY in English. If the original text is in Japanese, respond ONLY in Japanese.
- Match the appropriate length and tone for the specified type.
- Return the output as a JSON array (e.g., ["option1", "option2", "option3"]).
- Include only the text suggestions, no explanations.

Type:
${purpose || '(none)'}

Additional Instructions:
${
  extraInstruction && extraInstruction.trim().length > 0
    ? extraInstruction
    : '(none)'
}

Original Text:
${text}
`.trim()

  const response = await fetch('https://api.openai.com/v1/chat/completions', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${apiKey}`,
    },
    body: JSON.stringify({
      model: 'gpt-4.1-mini',
      messages: [{ role: 'user', content: prompt }],
      temperature: 0.7,
    }),
  })

  if (!response.ok) {
    const err = await response.text()
    throw new Error(`OpenAI API error: ${err}`)
  }

  const json = await response.json()
  const content: string = json.choices?.[0]?.message?.content?.trim() ?? ''

  try {
    const parsed = JSON.parse(content)
    if (Array.isArray(parsed)) {
      return parsed
        .filter((x) => typeof x === 'string')
        .map((x: string) => x.trim())
        .filter((x: string) => x.length > 0)
    }
  } catch {}

  if (content) return [content]
  return []
}

/**
 * 候補テキストを現在選択中のテキストノードに適用する
 * @param text - 適用するテキスト
 */
const applyCandidateToCurrentNode = async (text: string): Promise<void> => {
  if (!currentTextNodeId) {
    emit(EVENTS.NOTIFY, {
      message: 'テキストレイヤーが選択されていません',
      options: { error: true },
    })
    return
  }

  const node = await figma.getNodeByIdAsync(currentTextNodeId)

  if (!node || node.type !== 'TEXT') {
    emit(EVENTS.NOTIFY, {
      message: '選択されていたテキストレイヤーが見つかりません',
      options: { error: true },
    })
    return
  }

  await figma.loadFontAsync(node.fontName as FontName)
  node.characters = text

  figma.notify('テキストを更新しました ✓')

  sendSelectionToUI()
}

/**
 * プラグインのエントリーポイント
 * UIの表示とイベントハンドラの登録を行う
 */
export default () => {
  // 通知イベント（figma.notifyを使用）
  on(EVENTS.NOTIFY, (payload: NotifyPayload) => {
    figma.notify(payload.message, payload.options)
  })

  // エラーイベント（figma.notifyでエラー表示）
  on(EVENTS.ERROR, (payload: { message: string }) => {
    figma.notify(payload.message, { error: true })
  })

  // APIキー状態を取得してUIに送信
  on(EVENTS.GET_API_KEY_STATE, async () => {
    const key = await getApiKey()
    emit(EVENTS.API_KEY_STATE, { hasApiKey: !!key })
  })

  // APIキーの保存とバリデーション
  on(EVENTS.SAVE_API_KEY, async (key: string) => {
    const trimmed = key.trim()

    if (!trimmed) {
      emit(EVENTS.NOTIFY, {
        message: 'APIキーが空です',
        options: { error: true },
      })
      return
    }

    // APIキーを検証
    const isValid = await validateApiKey(trimmed)
    if (!isValid) {
      emit(EVENTS.NOTIFY, {
        message:
          'APIキーの確認に失敗しました。正しいキーかどうか確認してください',
        options: { error: true },
      })
      emit(EVENTS.ERROR, { message: '' }) // ローディング状態をリセット
      return
    }

    // 正しいので保存
    await setApiKey(trimmed)
    figma.notify('APIキーを保存しました ✓')
    emit(EVENTS.API_KEY_SAVED)
  })

  // 選択状態の取得リクエスト
  on(EVENTS.REQUEST_SELECTION, () => {
    sendSelectionToUI()
  })

  // AI候補生成リクエスト
  on(EVENTS.REQUEST_AI, async (payload: RequestAiPayload) => {
    const apiKey = await getApiKey()
    if (!apiKey) {
      emit(EVENTS.NOTIFY, {
        message: 'OpenAI APIキーが設定されていません',
        options: { error: true },
      })
      emit(EVENTS.ERROR, { message: '' })
      return
    }

    const node = getSelectedTextNode()
    if (!node) {
      emit(EVENTS.NOTIFY, {
        message: 'テキストレイヤーを1つ選択してください',
        options: { error: true },
      })
      emit(EVENTS.ERROR, { message: '' })
      return
    }

    try {
      const candidates = await callOpenAiAndGetCandidates(apiKey, payload)
      emit(EVENTS.AI_CANDIDATES, { candidates })
    } catch (e) {
      emit(EVENTS.NOTIFY, {
        message:
          'AI呼び出し中にエラーが発生しました: ' +
          (e instanceof Error ? e.message : String(e)),
        options: { error: true },
      })
      emit(EVENTS.ERROR, { message: '' })
    }
  })

  // 候補テキストの適用
  on(EVENTS.APPLY_CANDIDATE, async (text: string) => {
    if (!text) {
      emit(EVENTS.NOTIFY, {
        message: '適用するテキストが空です',
        options: { error: true },
      })
      return
    }
    await applyCandidateToCurrentNode(text)
  })

  // 選択変更イベントの監視
  figma.on('selectionchange', () => {
    sendSelectionToUI()
  })

  showUI({
    width: 400,
    height: 520,
    themeColors: true,
  })
}
