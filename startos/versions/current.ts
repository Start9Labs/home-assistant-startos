import { VersionInfo } from '@start9labs/start-sdk'

export const current = VersionInfo.of({
  version: '2026.12.4:0',
  releaseNotes: {
    en_US: `Updated Home Assistant to 2026.12.4, a bug-fix release. IMAP retries a rejected login before asking you to sign in again, MQTT JSON lights with color modes set up in the interface work correctly, and many other integrations are fixed, including Philips Hue, FRITZ!Box Tools, SmartThings, ONVIF, LIFX and Huawei LTE. Full release notes: https://github.com/home-assistant/core/releases/tag/2026.12.4`,
    es_ES: `Actualiza Home Assistant a 2026.12.4, una versión de corrección de errores. IMAP reintenta un inicio de sesión rechazado antes de pedirte que vuelvas a autenticarte, las luces MQTT JSON con modos de color configuradas desde la interfaz funcionan correctamente y se corrigen muchas otras integraciones, como Philips Hue, FRITZ!Box Tools, SmartThings, ONVIF, LIFX y Huawei LTE. Notas completas: https://github.com/home-assistant/core/releases/tag/2026.12.4`,
    de_DE: `Aktualisiert Home Assistant auf 2026.12.4, eine Fehlerbehebungsversion. IMAP wiederholt eine abgelehnte Anmeldung, bevor eine erneute Authentifizierung verlangt wird, über die Oberfläche eingerichtete MQTT-JSON-Lampen mit Farbmodi funktionieren korrekt, und viele weitere Integrationen wurden korrigiert, darunter Philips Hue, FRITZ!Box Tools, SmartThings, ONVIF, LIFX und Huawei LTE. Vollständige Versionshinweise: https://github.com/home-assistant/core/releases/tag/2026.12.4`,
    pl_PL: `Aktualizuje Home Assistant do 2026.12.4, wydania z poprawkami błędów. IMAP ponawia odrzucone logowanie, zanim poprosi o ponowne uwierzytelnienie, światła MQTT JSON z trybami kolorów skonfigurowane w interfejsie działają poprawnie, a wiele innych integracji zostało naprawionych, m.in. Philips Hue, FRITZ!Box Tools, SmartThings, ONVIF, LIFX i Huawei LTE. Pełne informacje o wydaniu: https://github.com/home-assistant/core/releases/tag/2026.12.4`,
    fr_FR: `Met à jour Home Assistant vers 2026.12.4, une version corrective. IMAP réessaie une connexion refusée avant de demander une nouvelle authentification, les lampes MQTT JSON avec modes de couleur configurées dans l’interface fonctionnent correctement, et de nombreuses autres intégrations sont corrigées, dont Philips Hue, FRITZ!Box Tools, SmartThings, ONVIF, LIFX et Huawei LTE. Notes complètes : https://github.com/home-assistant/core/releases/tag/2026.12.4`,
  },
  migrations: {},
})
