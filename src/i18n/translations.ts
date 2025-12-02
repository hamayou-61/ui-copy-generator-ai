// src/i18n/translations.ts

export type Language = 'ja' | 'en'

export const translations = {
  ja: {
    // LoadingScreen
    loading: '読み込み中...',

    // SelectionPreview
    selectedText: '選択中のテキスト',
    selectTextLayer: 'テキストレイヤーを1つ選択してください。',

    // MainView
    selectType: '種類を選択',
    advancedSettings: '詳細設定',
    additionalInstructions: '追加の指示',
    additionalInstructionsPlaceholder: '例: もっと短く、シンプルに など',
    generateButton: 'テキスト案を生成する',
    selectTextLayerError: 'テキストレイヤーを1つ選択してください',

    // Purpose Options (display text)
    purposeLabel: 'ラベル名',
    purposeButton: 'ボタン',
    purposeHeading: '見出し',
    purposeDescription: '説明文',
    purposeNotification: '通知',
    purposeError: 'エラーメッセージ',

    // Purpose Values (sent to AI)
    purposeValueLabel: 'ラベル名',
    purposeValueButton: 'ボタン',
    purposeValueHeading: '見出し',
    purposeValueDescription: '説明文',
    purposeValueNotification: '通知',
    purposeValueError: 'エラーメッセージ',

    // ApiKeySetup
    apiKeySetupTitle: 'OpenAI APIキーの設定',
    apiKeySetupDescription:
      'プラグインを使用するには OpenAI API キーが必要です。',
    apiKeyStoredLocally: 'キーはローカルにのみ保存されます。',
    enterApiKey: 'APIキーを入力',
    saveAndStart: '保存して開始',
    enterApiKeyError: 'APIキーを入力してください',
    howToGetApiKey: 'APIキーの取得方法:',
    apiKeyStep2: '「Create new secret key」をクリック',
    apiKeyStep3: '生成されたキーを貼り付け',

    // Language
    language: '言語',
  },
  en: {
    // LoadingScreen
    loading: 'Loading...',

    // SelectionPreview
    selectedText: 'Selected Text',
    selectTextLayer: 'Please select a text layer.',

    // MainView
    selectType: 'Select Type',
    advancedSettings: 'Advanced Settings',
    additionalInstructions: 'Additional Instructions',
    additionalInstructionsPlaceholder: 'e.g., Make it shorter, simpler, etc.',
    generateButton: 'Generate Text Suggestions',
    selectTextLayerError: 'Please select a text layer',

    // Purpose Options (display text)
    purposeLabel: 'Label',
    purposeButton: 'Button',
    purposeHeading: 'Heading',
    purposeDescription: 'Description',
    purposeNotification: 'Notification',
    purposeError: 'Error Message',

    // Purpose Values (sent to AI)
    purposeValueLabel: 'Label',
    purposeValueButton: 'Button',
    purposeValueHeading: 'Heading',
    purposeValueDescription: 'Description',
    purposeValueNotification: 'Notification',
    purposeValueError: 'Error Message',

    // ApiKeySetup
    apiKeySetupTitle: 'OpenAI API Key Setup',
    apiKeySetupDescription: 'An OpenAI API key is required to use this plugin.',
    apiKeyStoredLocally: 'The key is stored locally only.',
    enterApiKey: 'Enter API Key',
    saveAndStart: 'Save and Start',
    enterApiKeyError: 'Please enter an API key',
    howToGetApiKey: 'How to get an API key:',
    apiKeyStep2: 'Click "Create new secret key"',
    apiKeyStep3: 'Paste the generated key',

    // Language
    language: 'Language',
  },
} as const

export type TranslationKey = keyof (typeof translations)['ja']
