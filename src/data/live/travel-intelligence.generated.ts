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
    "checkedAt": "2026-12-12T20:45:53.008Z",
    "sourceFingerprints": {
      "es-maec": "e536b9a0fbdcd70896ad4639897a76d3ceea557a88f94e88cecac35a4689fb48",
      "uk-fcdo": "ebcf73235432f7a355a4d4967d9a0afb6076aff62237f64c82d0ec50b63213c1",
      "mopt": "0188a5c5acf69f4fa8bc070e904db9c9202fde77a2e92fe40bd207f936adf4d8",
      "imn": "543fc10b6234dccf0ee74b49d18c6507354afd140f4ef1244ed3ed5ff23c6a9d"
    },
    "sourceAlerts": {
      "es-maec": [
        {
          "id": "live-0f617f2aad7c2995",
          "date": "2026-12-12",
          "type": "carretera",
          "severity": "high",
          "title": "Carretera — información detectada",
          "description": "Producir inundaciones o deslizamientos de tierra.",
          "source": "https://www.exteriores.gob.es/es/ServiciosAlCiudadano/Paginas/Detalle-recomendaciones-de-viaje.aspx?trc=Costa+Rica",
          "sourceLabel": "España — Recomendaciones de viaje (ES)",
          "sourceType": "official",
          "active": true,
          "checkedAt": "2026-12-12T20:45:53.008Z",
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
        "date": "2026-12-12",
        "type": "carretera",
        "severity": "high",
        "title": "Carretera — información detectada",
        "description": "Producir inundaciones o deslizamientos de tierra.",
        "source": "https://www.exteriores.gob.es/es/ServiciosAlCiudadano/Paginas/Detalle-recomendaciones-de-viaje.aspx?trc=Costa+Rica",
        "sourceLabel": "España — Recomendaciones de viaje (ES)",
        "sourceType": "official",
        "active": true,
        "checkedAt": "2026-12-12T20:45:53.008Z",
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
    "checkedAt": "2026-12-12T20:45:53.008Z",
    "sourceFingerprints": {
      "es-maec": "149e62d0f8ac0681080b2ac74dc81e82c5f74cef6fb9823852a47a5458391dc1",
      "uk-fcdo": "fe7c9695290ee603190e2bf2ce176bcfcb0bedde6859e4c956207d7f77aac240",
      "gov-sa": "85bff3bb09ee090b8d1371d7db8d51263c1e11e153016c6822301fab3663196d"
    },
    "sourceAlerts": {
      "es-maec": [],
      "uk-fcdo": [],
      "gov-sa": []
    },
    "alerts": [],
    "sourceFailures": [
      "us-state: HTTP 403"
    ]
  },
  "jordania": {
    "checkedAt": "2026-12-12T20:45:53.008Z",
    "sourceFingerprints": {
      "es-maec": "c1e14a9584f7006cc37ae361dae1c65d2ebf41259924b0d6dc473ed57e5cce1e",
      "uk-fcdo": "f56752f35d046397bda360deaf311bed32d4eed12c0e03cc756330ed00dffe9c"
    },
    "sourceAlerts": {
      "es-maec": [
        {
          "id": "live-97e01335100e4c22",
          "date": "2026-12-12",
          "type": "transporte",
          "severity": "high",
          "title": "Transporte — información detectada",
          "description": "​ En razón de posibles avisos oficiales de las autoridades jordanas, pueden decretarse cierres temporales (que suelen durar algunas horas) del espacio aéreo jordano.&#160;Debe tenerse en cuenta que los posibles cierres temporales pueden suponer para el viajero cancelaciones de vuelos o reajustes de planes de salida de aviones de hasta una semana hasta poder conseguir nuevos vuelos, así como el posible gasto económico suplementario, que no suele ser menor.",
          "source": "https://exteriores.gob.es/Embajadas/amman/en/ViajarA/Paginas/Recomendaciones-de-viaje.aspx",
          "sourceLabel": "España — Recomendaciones de viaje (ES)",
          "sourceType": "official",
          "active": true,
          "checkedAt": "2026-12-12T20:45:53.008Z",
          "affectedAreas": [],
          "travelerAction": "Consulta la fuente oficial y comprueba cómo afecta a tu ruta antes de desplazarte."
        }
      ],
      "uk-fcdo": []
    },
    "alerts": [
      {
        "id": "live-97e01335100e4c22",
        "date": "2026-12-12",
        "type": "transporte",
        "severity": "high",
        "title": "Transporte — información detectada",
        "description": "​ En razón de posibles avisos oficiales de las autoridades jordanas, pueden decretarse cierres temporales (que suelen durar algunas horas) del espacio aéreo jordano.&#160;Debe tenerse en cuenta que los posibles cierres temporales pueden suponer para el viajero cancelaciones de vuelos o reajustes de planes de salida de aviones de hasta una semana hasta poder conseguir nuevos vuelos, así como el posible gasto económico suplementario, que no suele ser menor.",
        "source": "https://exteriores.gob.es/Embajadas/amman/en/ViajarA/Paginas/Recomendaciones-de-viaje.aspx",
        "sourceLabel": "España — Recomendaciones de viaje (ES)",
        "sourceType": "official",
        "active": true,
        "checkedAt": "2026-12-12T20:45:53.008Z",
        "affectedAreas": [],
        "travelerAction": "Consulta la fuente oficial y comprueba cómo afecta a tu ruta antes de desplazarte."
      }
    ],
    "sourceFailures": [
      "us-state: HTTP 403"
    ]
  },
  "grecia": {
    "checkedAt": "2026-12-12T20:45:53.008Z",
    "sourceFingerprints": {
      "es-maec": "8f261ecf75b78c7a55fd62f7905d18f346b32293a3c96274cb2e49fee30ee1c5",
      "uk-fcdo": "e76cefe815ccc82afea9ed3787fdaa6a603fce59730c711df079b313975d430f"
    },
    "sourceAlerts": {
      "es-maec": [
        {
          "id": "live-f50f63f4aea5f407",
          "date": "2026-12-12",
          "type": "carretera",
          "severity": "high",
          "title": "Carretera — información detectada",
          "description": "D urante el verano en Grecia aumenta considerablemente el riesgo y número de incendios forestales, la situación sobre el terreno puede cambiar rápid amente y a veces provocan el cierre de carreteras.",
          "source": "https://www.exteriores.gob.es/es/ServiciosAlCiudadano/Paginas/Detalle-recomendaciones-de-viaje.aspx?trc=Grecia",
          "sourceLabel": "España — Recomendaciones de viaje (ES)",
          "sourceType": "official",
          "active": true,
          "checkedAt": "2026-12-12T20:45:53.008Z",
          "affectedAreas": [],
          "travelerAction": "Consulta la fuente oficial y comprueba cómo afecta a tu ruta antes de desplazarte."
        },
        {
          "id": "live-97b180b4ede9a642",
          "date": "2026-12-12",
          "type": "transporte",
          "severity": "high",
          "title": "Transporte — información detectada",
          "description": "Las condiciones meteorológicas extremas pueden afectar a zonas de Grecia durante todo el año, incluido el largo periodo estival, lo que puede ocasionar cancelaciones de vuelos y/o ferris.",
          "source": "https://www.exteriores.gob.es/es/ServiciosAlCiudadano/Paginas/Detalle-recomendaciones-de-viaje.aspx?trc=Grecia",
          "sourceLabel": "España — Recomendaciones de viaje (ES)",
          "sourceType": "official",
          "active": true,
          "checkedAt": "2026-12-12T20:45:53.008Z",
          "affectedAreas": [],
          "travelerAction": "Consulta la fuente oficial y comprueba cómo afecta a tu ruta antes de desplazarte."
        }
      ],
      "uk-fcdo": []
    },
    "alerts": [
      {
        "id": "live-f50f63f4aea5f407",
        "date": "2026-12-12",
        "type": "carretera",
        "severity": "high",
        "title": "Carretera — información detectada",
        "description": "D urante el verano en Grecia aumenta considerablemente el riesgo y número de incendios forestales, la situación sobre el terreno puede cambiar rápid amente y a veces provocan el cierre de carreteras.",
        "source": "https://www.exteriores.gob.es/es/ServiciosAlCiudadano/Paginas/Detalle-recomendaciones-de-viaje.aspx?trc=Grecia",
        "sourceLabel": "España — Recomendaciones de viaje (ES)",
        "sourceType": "official",
        "active": true,
        "checkedAt": "2026-12-12T20:45:53.008Z",
        "affectedAreas": [],
        "travelerAction": "Consulta la fuente oficial y comprueba cómo afecta a tu ruta antes de desplazarte."
      },
      {
        "id": "live-97b180b4ede9a642",
        "date": "2026-12-12",
        "type": "transporte",
        "severity": "high",
        "title": "Transporte — información detectada",
        "description": "Las condiciones meteorológicas extremas pueden afectar a zonas de Grecia durante todo el año, incluido el largo periodo estival, lo que puede ocasionar cancelaciones de vuelos y/o ferris.",
        "source": "https://www.exteriores.gob.es/es/ServiciosAlCiudadano/Paginas/Detalle-recomendaciones-de-viaje.aspx?trc=Grecia",
        "sourceLabel": "España — Recomendaciones de viaje (ES)",
        "sourceType": "official",
        "active": true,
        "checkedAt": "2026-12-12T20:45:53.008Z",
        "affectedAreas": [],
        "travelerAction": "Consulta la fuente oficial y comprueba cómo afecta a tu ruta antes de desplazarte."
      }
    ],
    "sourceFailures": [
      "us-state: HTTP 403"
    ]
  }
};
