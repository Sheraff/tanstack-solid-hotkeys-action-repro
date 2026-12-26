import { createFormatForAria, createHotkey, HotkeysProvider } from '@tanstack/solid-hotkeys'
import { render } from '@solidjs/web'
import { action, createSignal, Show } from 'solid-js'

const save = action(function* () {
  yield new Promise((resolve) => setTimeout(resolve, 3000))
})

function App() {
  // With `formatForAria` from '@tanstack/solid-hotkeys' instead, H is instant.
  const formatForAria = createFormatForAria()
  const [help, setHelp] = createSignal(false)
  const toggle = () => setHelp((open) => !open)

  createHotkey('S', () => save())
  createHotkey('H', toggle)

  return (
    <>
      <p>Press S (starts a 3 s action), then H. Help only appears when the action ends.</p>
      <button aria-keyshortcuts={formatForAria('H')} onClick={toggle}>Help</button>
      <Show when={help()}><p id="help">Help</p></Show>
    </>
  )
}

render(() => <HotkeysProvider><App /></HotkeysProvider>, document.getElementById('root'))
