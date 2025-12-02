import { h } from 'preact'
import { Container, Stack, Text } from '@create-figma-plugin/ui'
import { useLanguage } from '../i18n'

type SelectionPreviewProps = {
  selectionText: string | null
}

/**
 * 選択中のテキスト表示コンポーネント
 * Figmaで選択しているテキストレイヤーの内容を表示する
 */
export const SelectionPreview = ({ selectionText }: SelectionPreviewProps) => {
  const { t } = useLanguage()

  return (
    <Stack space="small">
      <Text style={{ fontWeight: 'bold' }}>{t('selectedText')}</Text>
      <Container
        space="small"
        style={{
          borderRadius: 6,
          backgroundColor: 'var(--figma-color-bg-secondary)',
          border: '1px solid var(--figma-color-border)',
          padding: 10,
          maxHeight: 72,
          overflowY: 'auto',
        }}
      >
        <Text
          style={{
            whiteSpace: 'pre-wrap',
            wordBreak: 'break-word',
            color: selectionText
              ? 'var(--figma-color-text)'
              : 'var(--figma-color-text-tertiary)',
          }}
        >
          {selectionText ?? t('selectTextLayer')}
        </Text>
      </Container>
    </Stack>
  )
}
