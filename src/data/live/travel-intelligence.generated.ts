/**
 * GENERATED FILE — do not edit by hand.
 * Updated by scripts/monitor-travel-intelligence.mjs.
 */

import type { TravelAlert } from "../guides/types";

export interface LiveGuideUpdate {
  checkedAt: string;
  sourceFingerprints: Record<string, string>;
  sourceAlerts: Record<string, TravelAlert[]>;
  alerts: TravelAlert[];
  sourceFailures?: string[];
}

export const liveGuideUpdates: Record<string, LiveGuideUpdate> = {
  "costa-rica": {
    "checkedAt": "2026-12-27T11:49:47.761Z",
    "sourceFingerprints": {
      "es-maec": "5438ee1ebaa710ca50428e6b993b48d9656f1e6b96263fcb2b8b17ea5d582439",
      "uk-fcdo": "f8fd773fe296e5975db1c09f4f33ded044233629fabc4c3c094472825336eec8",
      "mopt": "cfe18b3de5831fedb0216490af30f8c099bb92773506fc8c2fda9ddf99cbe339",
      "imn": "8634ee1907b1b65e7375d073772729a725b3dc6b5ada5a55aeb17b9235dc2f9b"
    },
    "sourceAlerts": {
      "es-maec": [
        {
          "id": "live-0f617f2aad7c2995",
          "date": "2026-12-27",
          "type": "carretera",
          "severity": "high",
          "title": "Carretera — información detectada",
          "description": "Producir inundaciones o deslizamientos de tierra.",
          "source": "https://www.exteriores.gob.es/es/ServiciosAlCiudadano/Paginas/Detalle-recomendaciones-de-viaje.aspx?trc=Costa+Rica",
          "sourceLabel": "España — Recomendaciones de viaje (ES)",
          "sourceType": "official",
          "active": true,
          "checkedAt": "2026-12-27T11:49:47.761Z",
          "affectedAreas": [],
          "travelerAction": "Consulta la fuente oficial y comprueba cómo afecta a tu ruta antes de desplazarte."
        }
      ],
      "uk-fcdo": [],
      "imn": []
    },
    "alerts": [
      {
        "id": "live-0f617f2aad7c2995",
        "date": "2026-12-27",
        "type": "carretera",
        "severity": "high",
        "title": "Carretera — información detectada",
        "description": "Producir inundaciones o deslizamientos de tierra.",
        "source": "https://www.exteriores.gob.es/es/ServiciosAlCiudadano/Paginas/Detalle-recomendaciones-de-viaje.aspx?trc=Costa+Rica",
        "sourceLabel": "España — Recomendaciones de viaje (ES)",
        "sourceType": "official",
        "active": true,
        "checkedAt": "2026-12-27T11:49:47.761Z",
        "affectedAreas": [],
        "travelerAction": "Consulta la fuente oficial y comprueba cómo afecta a tu ruta antes de desplazarte."
      }
    ],
    "sourceFailures": [
      "us-state: HTTP 403",
      "cne: HTTP 403"
    ]
  },
  "sudafrica": {
    "checkedAt": "2026-12-27T11:49:47.761Z",
    "sourceFingerprints": {
      "es-maec": "14d2a8efc1bf50e4b26ede131ae06450bfeff74581c8a945aeb00c24988056cf",
      "uk-fcdo": "a636d303d48b06e43042287071919c662348023aaeb7b35aa80a1ff27eade069",
      "gov-sa": "c25c7defc369d21b92a81ff697fce1587ca9ff0f9f463b78e895d4091533cfe1"
    },
    "sourceAlerts": {
      "es-maec": [],
      "uk-fcdo": []
    },
    "alerts": [],
    "sourceFailures": [
      "us-state: HTTP 403"
    ]
  },
  "jordania": {
    "checkedAt": "2026-12-27T11:49:47.761Z",
    "sourceFingerprints": {
      "es-maec": "c6140292a84d224f9036076fadad762e4dc245fe2a492483d6241590085adfc0",
      "uk-fcdo": "6ebc4b0427d19f449c3535297802bfa4a8d2091e68dabc01f00bd8899fe3d439"
    },
    "sourceAlerts": {
      "es-maec": [
        {
          "id": "live-97e01335100e4c22",
          "date": "2026-12-27",
          "type": "transporte",
          "severity": "high",
          "title": "Transporte — información detectada",
          "description": "​ En razón de posibles avisos oficiales de las autoridades jordanas, pueden decretarse cierres temporales (que suelen durar algunas horas) del espacio aéreo jordano.&#160;Debe tenerse en cuenta que los posibles cierres temporales pueden suponer para el viajero cancelaciones de vuelos o reajustes de planes de salida de aviones de hasta una semana hasta poder conseguir nuevos vuelos, así como el posible gasto económico suplementario, que no suele ser menor.",
          "source": "https://exteriores.gob.es/Embajadas/amman/en/ViajarA/Paginas/Recomendaciones-de-viaje.aspx",
          "sourceLabel": "España — Recomendaciones de viaje (ES)",
          "sourceType": "official",
          "active": true,
          "checkedAt": "2026-12-27T11:49:47.761Z",
          "affectedAreas": [],
          "travelerAction": "Consulta la fuente oficial y comprueba cómo afecta a tu ruta antes de desplazarte."
        }
      ],
      "uk-fcdo": []
    },
    "alerts": [
      {
        "id": "live-97e01335100e4c22",
        "date": "2026-12-27",
        "type": "transporte",
        "severity": "high",
        "title": "Transporte — información detectada",
        "description": "​ En razón de posibles avisos oficiales de las autoridades jordanas, pueden decretarse cierres temporales (que suelen durar algunas horas) del espacio aéreo jordano.&#160;Debe tenerse en cuenta que los posibles cierres temporales pueden suponer para el viajero cancelaciones de vuelos o reajustes de planes de salida de aviones de hasta una semana hasta poder conseguir nuevos vuelos, así como el posible gasto económico suplementario, que no suele ser menor.",
        "source": "https://exteriores.gob.es/Embajadas/amman/en/ViajarA/Paginas/Recomendaciones-de-viaje.aspx",
        "sourceLabel": "España — Recomendaciones de viaje (ES)",
        "sourceType": "official",
        "active": true,
        "checkedAt": "2026-12-27T11:49:47.761Z",
        "affectedAreas": [],
        "travelerAction": "Consulta la fuente oficial y comprueba cómo afecta a tu ruta antes de desplazarte."
      }
    ],
    "sourceFailures": [
      "us-state: HTTP 403"
    ]
  },
  "grecia": {
    "checkedAt": "2026-12-27T11:49:47.761Z",
    "sourceFingerprints": {
      "es-maec": "beeee467ed5c3cdc1abac3c67ef27a1930d0aec71cb04d7aa1cbf0a51896ba6a",
      "uk-fcdo": "984811a1b4f106d3d7bb465c9350fbcde7c63b9b0b338fcdbdd5e1b7cadf970f"
    },
    "sourceAlerts": {
      "es-maec": [
        {
          "id": "live-f50f63f4aea5f407",
          "date": "2026-12-27",
          "type": "carretera",
          "severity": "high",
          "title": "Carretera — información detectada",
          "description": "D urante el verano en Grecia aumenta considerablemente el riesgo y número de incendios forestales, la situación sobre el terreno puede cambiar rápid amente y a veces provocan el cierre de carreteras.",
          "source": "https://www.exteriores.gob.es/es/ServiciosAlCiudadano/Paginas/Detalle-recomendaciones-de-viaje.aspx?trc=Grecia",
          "sourceLabel": "España — Recomendaciones de viaje (ES)",
          "sourceType": "official",
          "active": true,
          "checkedAt": "2026-12-27T11:49:47.761Z",
          "affectedAreas": [],
          "travelerAction": "Consulta la fuente oficial y comprueba cómo afecta a tu ruta antes de desplazarte."
        },
        {
          "id": "live-97b180b4ede9a642",
          "date": "2026-12-27",
          "type": "transporte",
          "severity": "high",
          "title": "Transporte — información detectada",
          "description": "Las condiciones meteorológicas extremas pueden afectar a zonas de Grecia durante todo el año, incluido el largo periodo estival, lo que puede ocasionar cancelaciones de vuelos y/o ferris.",
          "source": "https://www.exteriores.gob.es/es/ServiciosAlCiudadano/Paginas/Detalle-recomendaciones-de-viaje.aspx?trc=Grecia",
          "sourceLabel": "España — Recomendaciones de viaje (ES)",
          "sourceType": "official",
          "active": true,
          "checkedAt": "2026-12-27T11:49:47.761Z",
          "affectedAreas": [],
          "travelerAction": "Consulta la fuente oficial y comprueba cómo afecta a tu ruta antes de desplazarte."
        }
      ],
      "uk-fcdo": []
    },
    "alerts": [
      {
        "id": "live-f50f63f4aea5f407",
        "date": "2026-12-27",
        "type": "carretera",
        "severity": "high",
        "title": "Carretera — información detectada",
        "description": "D urante el verano en Grecia aumenta considerablemente el riesgo y número de incendios forestales, la situación sobre el terreno puede cambiar rápid amente y a veces provocan el cierre de carreteras.",
        "source": "https://www.exteriores.gob.es/es/ServiciosAlCiudadano/Paginas/Detalle-recomendaciones-de-viaje.aspx?trc=Grecia",
        "sourceLabel": "España — Recomendaciones de viaje (ES)",
        "sourceType": "official",
        "active": true,
        "checkedAt": "2026-12-27T11:49:47.761Z",
        "affectedAreas": [],
        "travelerAction": "Consulta la fuente oficial y comprueba cómo afecta a tu ruta antes de desplazarte."
      },
      {
        "id": "live-97b180b4ede9a642",
        "date": "2026-12-27",
        "type": "transporte",
        "severity": "high",
        "title": "Transporte — información detectada",
        "description": "Las condiciones meteorológicas extremas pueden afectar a zonas de Grecia durante todo el año, incluido el largo periodo estival, lo que puede ocasionar cancelaciones de vuelos y/o ferris.",
        "source": "https://www.exteriores.gob.es/es/ServiciosAlCiudadano/Paginas/Detalle-recomendaciones-de-viaje.aspx?trc=Grecia",
        "sourceLabel": "España — Recomendaciones de viaje (ES)",
        "sourceType": "official",
        "active": true,
        "checkedAt": "2026-12-27T11:49:47.761Z",
        "affectedAreas": [],
        "travelerAction": "Consulta la fuente oficial y comprueba cómo afecta a tu ruta antes de desplazarte."
      }
    ],
    "sourceFailures": [
      "us-state: HTTP 403"
    ]
  }
};
