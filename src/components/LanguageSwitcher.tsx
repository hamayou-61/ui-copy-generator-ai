import { h } from 'preact'
import { Dropdown, type DropdownOptionValue } from '@create-figma-plugin/ui'
import { useLanguage, type Language } from '../i18n'

const LANGUAGE_OPTIONS: Array<DropdownOptionValue> = [
  { value: 'ja', text: 'Japanese' },
  { value: 'en', text: 'English' },
]

/**
 * 言語切り替えコンポーネント
 * UIの表示言語を日本語/英語で切り替える
 */
export const LanguageSwitcher = () => {
  const { language, setLanguage, t } = useLanguage()

  const handleLanguageChange = (value: string) => {
    setLanguage(value as Language)
  }

  return (
    <div
      style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'flex-end',
        gap: '8px',
      }}
    >
      <span
        style={{
          fontSize: '11px',
          color: 'var(--figma-color-text-secondary)',
        }}
      >
        {t('language')}:
      </span>
      <Dropdown
        options={LANGUAGE_OPTIONS}
        value={language}
        onValueChange={handleLanguageChange}
        style={{
          width: '90px',
          height: '24px',
          fontSize: '11px',
        }}
      />
    </div>
  )
}
