import { h } from 'preact'
import { render } from '@create-figma-plugin/ui'
import { usePluginState } from './hooks/usePluginState'
import { LoadingScreen } from './components/LoadingScreen'
import { ApiKeySetup } from './components/ApiKeySetup'
import { MainView } from './components/MainView'
import { LanguageProvider } from './i18n'
import './ui.css'

/**
 * プラグインのルートコンポーネント
 * 状態に応じて適切な画面を表示する
 */
const Plugin = () => {
  const {
    hasApiKey,
    selectionText,
    isLoading,
    candidates,
    hasSelection,
    setIsLoading,
  } = usePluginState()

  // APIキー状態を確認中
  if (hasApiKey === null) {
    return <LoadingScreen />
  }

  // APIキー未設定
  if (hasApiKey === false) {
    return <ApiKeySetup isLoading={isLoading} setIsLoading={setIsLoading} />
  }

  // メイン画面
  return (
    <MainView
      selectionText={selectionText}
      isLoading={isLoading}
      candidates={candidates}
      hasSelection={hasSelection}
      setIsLoading={setIsLoading}
    />
  )
}

/**
 * LanguageProviderでラップしたアプリ
 */
const App = () => (
  <LanguageProvider>
    <Plugin />
  </LanguageProvider>
)

export default render(App)
