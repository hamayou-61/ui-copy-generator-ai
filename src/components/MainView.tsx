import { h } from 'preact'
import { useState } from 'preact/hooks'
import {
  Bold,
  Button,
  Container,
  Dropdown,
  type DropdownOptionValue,
  LoadingIndicator,
  Stack,
  Text,
  TextboxMultiline,
  VerticalSpace,
} from '@create-figma-plugin/ui'
import { emit } from '@create-figma-plugin/utilities'
import { EVENTS } from '../types'
import { SelectionPreview } from './SelectionPreview'
import { CandidateList } from './CandidateList'
import { useLanguage } from '../i18n'

type MainViewProps = {
  selectionText: string | null
  isLoading: boolean
  candidates: string[]
  hasSelection: boolean
  setIsLoading: (value: boolean) => void
}

/**
 * メイン画面コンポーネント
 * テキスト選択、種類選択、AI生成、候補表示を行う
 */
export const MainView = ({
  selectionText,
  isLoading,
  candidates,
  hasSelection,
  setIsLoading,
}: MainViewProps) => {
  const { t } = useLanguage()

  // UIテキストの種類オプション（value・表示テキストともに翻訳対応）
  const PURPOSE_OPTIONS: Array<DropdownOptionValue> = [
    { value: t('purposeValueLabel'), text: t('purposeLabel') },
    { value: t('purposeValueButton'), text: t('purposeButton') },
    { value: t('purposeValueHeading'), text: t('purposeHeading') },
    { value: t('purposeValueDescription'), text: t('purposeDescription') },
    { value: t('purposeValueNotification'), text: t('purposeNotification') },
    { value: t('purposeValueError'), text: t('purposeError') },
  ]

  const [purpose, setPurpose] = useState<string>(PURPOSE_OPTIONS[0].value)
  const [extraInstruction, setExtraInstruction] = useState('')
  const [advancedOpen, setAdvancedOpen] = useState(false)

  /** AIにテキスト案を生成させる */
  const handleRequestAi = () => {
    if (!selectionText) {
      emit(EVENTS.NOTIFY, {
        message: t('selectTextLayerError'),
        options: { error: true },
      })
      return
    }

    setIsLoading(true)

    emit(EVENTS.REQUEST_AI, {
      purpose,
      extraInstruction,
      text: selectionText,
    })
  }

  return (
    <Container space="large">
      <VerticalSpace space="large" />

      {/* 選択中のテキスト */}
      <SelectionPreview selectionText={selectionText} />

      <VerticalSpace space="medium" />

      {/* 種類を選択 */}
      <Stack space="small">
        <Text>
          <Bold>{t('selectType')}</Bold>
        </Text>
        <Dropdown
          options={PURPOSE_OPTIONS}
          value={purpose}
          onValueChange={setPurpose}
          style={{ height: '32px' }}
        />
      </Stack>

      <VerticalSpace space="medium" />

      {/* 詳細設定トグル */}
      <button
        type="button"
        onClick={() => setAdvancedOpen((prev) => !prev)}
        style={{
          width: '100%',
          background: 'none',
          border: 'none',
          padding: 0,
          cursor: 'pointer',
        }}
      >
        <Text
          style={{
            textAlign: 'right',
            cursor: 'pointer',
            fontSize: '12px',
            color: 'var(--figma-color-text-secondary)',
          }}
        >
          {advancedOpen
            ? `${t('advancedSettings')} ▲`
            : `${t('advancedSettings')} ▼`}
        </Text>
      </button>

      <VerticalSpace space="small" />

      {/* 追加の指示（任意） */}
      {advancedOpen && (
        <Stack space="small">
          <Text>
            <Bold>{t('additionalInstructions')}</Bold>
          </Text>
          <TextboxMultiline
            value={extraInstruction}
            placeholder={t('additionalInstructionsPlaceholder')}
            grow
            onValueInput={setExtraInstruction}
          />
        </Stack>
      )}

      <VerticalSpace space="extraSmall" />

      {/* 生成ボタン */}
      <Button
        fullWidth
        disabled={isLoading || !hasSelection}
        onClick={handleRequestAi}
        style={{ height: '32px' }}
      >
        {isLoading ? (
          <Stack space="small" style={{ alignItems: 'center' }}>
            <LoadingIndicator />
          </Stack>
        ) : (
          t('generateButton')
        )}
      </Button>

      <VerticalSpace space="small" />

      {/* 候補一覧 */}
      <CandidateList candidates={candidates} />

      <VerticalSpace space="small" />
    </Container>
  )
}
