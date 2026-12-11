import { VersionInfo } from '@start9labs/start-sdk'

export const current = VersionInfo.of({
  version: '2026.12.2:0',
  releaseNotes: {
    en_US: `Updated Home Assistant to 2026.12.2, a security and bug-fix release. It fixes publicly disclosed vulnerabilities in JSON handling, fixes MQTT device discovery, and fixes several integrations, including Google Assistant, Alexa Devices, Airzone and HP printers. Full release notes: https://github.com/home-assistant/core/releases/tag/2026.12.2`,
    es_ES: `Actualiza Home Assistant a 2026.12.2, una versión de seguridad y corrección de errores. Corrige vulnerabilidades divulgadas públicamente en el procesamiento de JSON, corrige el descubrimiento de dispositivos MQTT y soluciona problemas en varias integraciones, como Google Assistant, Alexa Devices, Airzone e impresoras HP. Notas completas: https://github.com/home-assistant/core/releases/tag/2026.12.2`,
    de_DE: `Aktualisiert Home Assistant auf 2026.12.2, eine Sicherheits- und Fehlerbehebungsversion. Sie schließt öffentlich bekannte Sicherheitslücken in der JSON-Verarbeitung, behebt Fehler bei der Erkennung von MQTT-Geräten und behebt Probleme in mehreren Integrationen, darunter Google Assistant, Alexa Devices, Airzone und HP-Drucker. Vollständige Versionshinweise: https://github.com/home-assistant/core/releases/tag/2026.12.2`,
    pl_PL: `Aktualizuje Home Assistant do 2026.12.2, wydania z poprawkami bezpieczeństwa i błędów. Usuwa publicznie ujawnione luki w przetwarzaniu JSON, naprawia wykrywanie urządzeń MQTT i usuwa problemy w kilku integracjach, m.in. Google Assistant, Alexa Devices, Airzone i drukarkach HP. Pełne informacje o wydaniu: https://github.com/home-assistant/core/releases/tag/2026.12.2`,
    fr_FR: `Met à jour Home Assistant vers 2026.12.2, une version de sécurité et de correction de bugs. Elle corrige des vulnérabilités divulguées publiquement dans le traitement JSON, corrige la découverte des appareils MQTT et résout des problèmes dans plusieurs intégrations, dont Google Assistant, Alexa Devices, Airzone et les imprimantes HP. Notes complètes : https://github.com/home-assistant/core/releases/tag/2026.12.2`,
  },
  migrations: {},
})
