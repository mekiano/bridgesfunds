// "Select Language" box, powered by the Google Translate website widget.
// It needs an internet connection and sends the page text to Google.
import { useEffect } from 'react'

export default function LanguageSelect() {
  useEffect(() => {
    window.googleTranslateElementInit = () => {
      const container = document.getElementById('google_translate_element')
      if (container && !container.firstChild) {
        new window.google.translate.TranslateElement({ pageLanguage: 'en' }, container.id)
      }
    }
    if (window.google?.translate?.TranslateElement) {
      window.googleTranslateElementInit()
      return
    }
    if (document.getElementById('google-translate-script')) return
    const script = document.createElement('script')
    script.id = 'google-translate-script'
    script.src = 'https://translate.google.com/translate_a/element.js?cb=googleTranslateElementInit'
    document.body.appendChild(script)
  }, [])

  return <div id="google_translate_element" className="fixed bottom-3 left-3 z-30 sm:bottom-5 sm:left-5" />
}
