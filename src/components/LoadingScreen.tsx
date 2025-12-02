import { h } from 'preact'
import {
  Container,
  LoadingIndicator,
  Stack,
  Text,
  VerticalSpace,
} from '@create-figma-plugin/ui'
import { useLanguage } from '../i18n'

/**
 * ローディング画面コンポーネント
 * APIキー状態を確認中に表示する
 */
export const LoadingScreen = () => {
  const { t } = useLanguage()

  return (
    <Container space="medium">
      <VerticalSpace space="small" />
      <Stack space="small" style={{ alignItems: 'center' }}>
        <LoadingIndicator />
        <Text>{t('loading')}</Text>
      </Stack>
      <VerticalSpace space="small" />
    </Container>
  )
}
