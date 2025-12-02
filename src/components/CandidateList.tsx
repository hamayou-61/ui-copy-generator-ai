import { h } from 'preact'
import { Button, Stack, Text } from '@create-figma-plugin/ui'
import { emit } from '@create-figma-plugin/utilities'
import { EVENTS } from '../types'

type CandidateListProps = {
  candidates: string[]
}

/**
 * 候補一覧コンポーネント
 * AIが生成したテキスト候補を表示し、クリックで適用する
 */
export const CandidateList = ({ candidates }: CandidateListProps) => {
  /** 候補をクリックして適用する */
  const handleClickCandidate = (text: string) => {
    emit(EVENTS.APPLY_CANDIDATE, text)
  }

  if (candidates.length === 0) {
    return null
  }

  return (
    <Stack space="small">
      {candidates.map((candidate, index) => (
        <Button
          key={index}
          fullWidth
          secondary
          onClick={() => handleClickCandidate(candidate)}
          style={{
            justifyContent: 'flex-start',
            height: 'auto',
            padding: '11px 12px',
          }}
        >
          <Text
            style={{
              whiteSpace: 'pre-wrap',
              wordBreak: 'break-word',
              textAlign: 'left',
            }}
          >
            {candidate}
          </Text>
        </Button>
      ))}
    </Stack>
  )
}
