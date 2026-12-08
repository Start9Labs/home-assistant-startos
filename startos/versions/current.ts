import { VersionInfo } from '@start9labs/start-sdk'

export const current = VersionInfo.of({
  version: '2026.12.1:0',
  releaseNotes: {
    en_US: `Updated Home Assistant to 2026.12.1, a bug-fix release. It fixes MQTT devices that could stop receiving updates, restores template cover tilt options, and fixes many smaller integration issues, including Shelly, KNX, Hue, iCloud, UniFi and IPP printers. Full release notes: https://github.com/home-assistant/core/releases/tag/2026.12.1`,
    es_ES: `Actualiza Home Assistant a 2026.12.1, una versión de corrección de errores. Corrige dispositivos MQTT que podían dejar de recibir actualizaciones, restaura las opciones de inclinación de las cubiertas de plantilla y soluciona muchos problemas menores de integraciones, como Shelly, KNX, Hue, iCloud, UniFi e impresoras IPP. Notas completas: https://github.com/home-assistant/core/releases/tag/2026.12.1`,
    de_DE: `Aktualisiert Home Assistant auf 2026.12.1, eine Fehlerbehebungsversion. Sie behebt, dass MQTT-Geräte keine Aktualisierungen mehr empfangen konnten, stellt die Neigungsoptionen von Template-Abdeckungen wieder her und behebt viele kleinere Probleme in Integrationen, darunter Shelly, KNX, Hue, iCloud, UniFi und IPP-Drucker. Vollständige Versionshinweise: https://github.com/home-assistant/core/releases/tag/2026.12.1`,
    pl_PL: `Aktualizuje Home Assistant do 2026.12.1, wydania z poprawkami błędów. Naprawia urządzenia MQTT, które mogły przestać otrzymywać aktualizacje, przywraca opcje nachylenia osłon z szablonów i usuwa wiele mniejszych problemów w integracjach, m.in. Shelly, KNX, Hue, iCloud, UniFi i drukarkach IPP. Pełne informacje o wydaniu: https://github.com/home-assistant/core/releases/tag/2026.12.1`,
    fr_FR: `Met à jour Home Assistant vers 2026.12.1, une version corrective. Elle corrige les appareils MQTT qui pouvaient cesser de recevoir des mises à jour, rétablit les options d’inclinaison des ouvrants de modèle et corrige de nombreux petits problèmes d’intégrations, dont Shelly, KNX, Hue, iCloud, UniFi et les imprimantes IPP. Notes complètes : https://github.com/home-assistant/core/releases/tag/2026.12.1`,
  },
  migrations: {},
})
