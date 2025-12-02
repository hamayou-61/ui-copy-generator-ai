import { h } from 'preact'
import { useState } from 'preact/hooks'
import {
  Bold,
  Button,
  Container,
  LoadingIndicator,
  Stack,
  Text,
  Textbox,
  VerticalSpace,
} from '@create-figma-plugin/ui'
import { emit } from '@create-figma-plugin/utilities'
import { EVENTS } from '../types'
import { LanguageSwitcher } from './LanguageSwitcher'
import { useLanguage } from '../i18n'

type ApiKeySetupProps = {
  isLoading: boolean
  setIsLoading: (value: boolean) => void
}

/**
 * APIキー設定画面コンポーネント
 * 初回起動時にOpenAI APIキーを入力するための画面
 */
export const ApiKeySetup = ({ isLoading, setIsLoading }: ApiKeySetupProps) => {
  const { t } = useLanguage()
  const [apiKey, setApiKey] = useState('')
  const [apiKeyVisible, setApiKeyVisible] = useState(false)

  /** APIキーを保存する */
  const handleSaveApiKey = () => {
    const trimmed = apiKey.trim()
    if (trimmed === '') {
      emit(EVENTS.NOTIFY, {
        message: t('enterApiKeyError'),
        options: { error: true },
      })
      return
    }
    setIsLoading(true)
    emit(EVENTS.SAVE_API_KEY, trimmed)
  }

  return (
    <Container space="medium">
      <VerticalSpace space="small" />

      {/* 言語切り替え */}
      <LanguageSwitcher />

      <VerticalSpace space="medium" />

      <Text>
        <Bold>{t('apiKeySetupTitle')}</Bold>
      </Text>
      <VerticalSpace space="small" />
      <Text>
        {t('apiKeySetupDescription')}
        <br />
        {t('apiKeyStoredLocally')}
      </Text>
      <VerticalSpace space="large" />
      <Text>
        <Bold>{t('enterApiKey')}</Bold>
      </Text>
      <VerticalSpace space="small" />

      {/* APIキー入力行（目アイコン付き） */}
      <div style={{ position: 'relative', width: '100%' }}>
        <Textbox
          value={apiKey}
          placeholder="sk-..."
          password={!apiKeyVisible}
          onValueInput={setApiKey}
          style={{ height: '32px', paddingRight: '32px' }}
        />
        <button
          type="button"
          onClick={() => setApiKeyVisible((prev) => !prev)}
          style={{
            position: 'absolute',
            right: '8px',
            top: '50%',
            transform: 'translateY(-50%)',
            cursor: 'pointer',
            color: '#8E8E93',
            fontSize: '14px',
            userSelect: 'none',
            zIndex: 1,
            background: 'none',
            border: 'none',
            padding: 0,
          }}
        >
          {apiKeyVisible ? '🙈' : '👁'}
        </button>
      </div>
      <VerticalSpace space="small" />

      <Button
        fullWidth
        onClick={handleSaveApiKey}
        disabled={isLoading}
        style={{ height: '32px' }}
      >
        {isLoading ? (
          <Stack
            space="small"
            style={{ alignItems: 'center', justifyContent: 'center' }}
          >
            <LoadingIndicator />
          </Stack>
        ) : (
          t('saveAndStart')
        )}
      </Button>
      <VerticalSpace space="large" />

      {/* APIキー取得方法の案内 */}
      <div
        style={{
          border: '1px solid var(--figma-color-border)',
          padding: '12px 10px 10px',
          borderRadius: '6px',
        }}
      >
        <Text style={{ color: 'var(--figma-color-text-secondary)' }}>
          <Bold>{t('howToGetApiKey')}</Bold>
        </Text>
        <ol
          style={{
            fontSize: '12px',
            color: 'var(--figma-color-text-secondary)',
            paddingLeft: '16px',
            marginBottom: '0',
            paddingBottom: '0',
            marginLeft: '0',
          }}
        >
          <li style={{ marginBottom: '4px' }}>
            <a
              href="https://platform.openai.com/api-keys"
              target="_blank"
              rel="noreferrer"
            >
              OpenAI Platform
            </a>
          </li>
          <li style={{ marginBottom: '4px' }}>{t('apiKeyStep2')}</li>
          <li>{t('apiKeyStep3')}</li>
        </ol>
      </div>
      <VerticalSpace space="small" />
    </Container>
  )
}
