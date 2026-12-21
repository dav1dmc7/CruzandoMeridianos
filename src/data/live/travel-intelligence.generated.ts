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
    "checkedAt": "2026-12-21T13:01:26.083Z",
    "sourceFingerprints": {
      "es-maec": "fc7ed1a0ced1f51720d37b84077d9cb1784513f71070316a4c0b0437cea289c6",
      "uk-fcdo": "98da54b16edce71a8900c8061c05091d318d5ffbddc203e1a1228b63bc49eb89",
      "mopt": "21a4dfc29fc170711c539702815debd2dd68014d309dcb9f70fd0feea6ba73ee",
      "imn": "401d6af66a0f85aac02b42d5d574eeae4fc22587d2ff9aa140a809e984883159"
    },
    "sourceAlerts": {
      "es-maec": [
        {
          "id": "live-0f617f2aad7c2995",
          "date": "2026-12-21",
          "type": "carretera",
          "severity": "high",
          "title": "Carretera — información detectada",
          "description": "Producir inundaciones o deslizamientos de tierra.",
          "source": "https://www.exteriores.gob.es/es/ServiciosAlCiudadano/Paginas/Detalle-recomendaciones-de-viaje.aspx?trc=Costa+Rica",
          "sourceLabel": "España — Recomendaciones de viaje (ES)",
          "sourceType": "official",
          "active": true,
          "checkedAt": "2026-12-21T13:01:26.083Z",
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
        "date": "2026-12-21",
        "type": "carretera",
        "severity": "high",
        "title": "Carretera — información detectada",
        "description": "Producir inundaciones o deslizamientos de tierra.",
        "source": "https://www.exteriores.gob.es/es/ServiciosAlCiudadano/Paginas/Detalle-recomendaciones-de-viaje.aspx?trc=Costa+Rica",
        "sourceLabel": "España — Recomendaciones de viaje (ES)",
        "sourceType": "official",
        "active": true,
        "checkedAt": "2026-12-21T13:01:26.083Z",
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
    "checkedAt": "2026-12-21T13:01:26.083Z",
    "sourceFingerprints": {
      "es-maec": "f05e7fe2656698ff9fea442d3cf50753141df18df1aa5f71938f67cf741c0f3c",
      "uk-fcdo": "0f2afeeeb4c3dec61b6ab376f336979c1391bd0bb7bc49beb7ab0bc912b186b3",
      "gov-sa": "3fe3fcb0664e228fd1a28d29e57c9ea7a240ea17cadd76c3fdaa3445e68f5671"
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
    "checkedAt": "2026-12-21T13:01:26.083Z",
    "sourceFingerprints": {
      "es-maec": "8481b6ea6715022d9c3c4c5577f712b0c9f576516ae934432c57d1f3e8ac420d",
      "uk-fcdo": "428db6c07286a649e55868c3cbaf73563cc3a3e4013ca93572b8c4a207984514"
    },
    "sourceAlerts": {
      "es-maec": [
        {
          "id": "live-97e01335100e4c22",
          "date": "2026-12-21",
          "type": "transporte",
          "severity": "high",
          "title": "Transporte — información detectada",
          "description": "​ En razón de posibles avisos oficiales de las autoridades jordanas, pueden decretarse cierres temporales (que suelen durar algunas horas) del espacio aéreo jordano.&#160;Debe tenerse en cuenta que los posibles cierres temporales pueden suponer para el viajero cancelaciones de vuelos o reajustes de planes de salida de aviones de hasta una semana hasta poder conseguir nuevos vuelos, así como el posible gasto económico suplementario, que no suele ser menor.",
          "source": "https://exteriores.gob.es/Embajadas/amman/en/ViajarA/Paginas/Recomendaciones-de-viaje.aspx",
          "sourceLabel": "España — Recomendaciones de viaje (ES)",
          "sourceType": "official",
          "active": true,
          "checkedAt": "2026-12-21T13:01:26.083Z",
          "affectedAreas": [],
          "travelerAction": "Consulta la fuente oficial y comprueba cómo afecta a tu ruta antes de desplazarte."
        }
      ],
      "uk-fcdo": []
    },
    "alerts": [
      {
        "id": "live-97e01335100e4c22",
        "date": "2026-12-21",
        "type": "transporte",
        "severity": "high",
        "title": "Transporte — información detectada",
        "description": "​ En razón de posibles avisos oficiales de las autoridades jordanas, pueden decretarse cierres temporales (que suelen durar algunas horas) del espacio aéreo jordano.&#160;Debe tenerse en cuenta que los posibles cierres temporales pueden suponer para el viajero cancelaciones de vuelos o reajustes de planes de salida de aviones de hasta una semana hasta poder conseguir nuevos vuelos, así como el posible gasto económico suplementario, que no suele ser menor.",
        "source": "https://exteriores.gob.es/Embajadas/amman/en/ViajarA/Paginas/Recomendaciones-de-viaje.aspx",
        "sourceLabel": "España — Recomendaciones de viaje (ES)",
        "sourceType": "official",
        "active": true,
        "checkedAt": "2026-12-21T13:01:26.083Z",
        "affectedAreas": [],
        "travelerAction": "Consulta la fuente oficial y comprueba cómo afecta a tu ruta antes de desplazarte."
      }
    ],
    "sourceFailures": [
      "us-state: HTTP 403"
    ]
  },
  "grecia": {
    "checkedAt": "2026-12-21T13:01:26.083Z",
    "sourceFingerprints": {
      "es-maec": "51e94193af3a20a9f6d307ede6c000643a6b63a3dec4aea5cc5bc160176d5b41",
      "uk-fcdo": "694263e948424f99280ab36ddccf0b41ffe92e79440a70c294ec18e2f769b5e0"
    },
    "sourceAlerts": {
      "es-maec": [
        {
          "id": "live-f50f63f4aea5f407",
          "date": "2026-12-21",
          "type": "carretera",
          "severity": "high",
          "title": "Carretera — información detectada",
          "description": "D urante el verano en Grecia aumenta considerablemente el riesgo y número de incendios forestales, la situación sobre el terreno puede cambiar rápid amente y a veces provocan el cierre de carreteras.",
          "source": "https://www.exteriores.gob.es/es/ServiciosAlCiudadano/Paginas/Detalle-recomendaciones-de-viaje.aspx?trc=Grecia",
          "sourceLabel": "España — Recomendaciones de viaje (ES)",
          "sourceType": "official",
          "active": true,
          "checkedAt": "2026-12-21T13:01:26.083Z",
          "affectedAreas": [],
          "travelerAction": "Consulta la fuente oficial y comprueba cómo afecta a tu ruta antes de desplazarte."
        },
        {
          "id": "live-97b180b4ede9a642",
          "date": "2026-12-21",
          "type": "transporte",
          "severity": "high",
          "title": "Transporte — información detectada",
          "description": "Las condiciones meteorológicas extremas pueden afectar a zonas de Grecia durante todo el año, incluido el largo periodo estival, lo que puede ocasionar cancelaciones de vuelos y/o ferris.",
          "source": "https://www.exteriores.gob.es/es/ServiciosAlCiudadano/Paginas/Detalle-recomendaciones-de-viaje.aspx?trc=Grecia",
          "sourceLabel": "España — Recomendaciones de viaje (ES)",
          "sourceType": "official",
          "active": true,
          "checkedAt": "2026-12-21T13:01:26.083Z",
          "affectedAreas": [],
          "travelerAction": "Consulta la fuente oficial y comprueba cómo afecta a tu ruta antes de desplazarte."
        }
      ],
      "uk-fcdo": []
    },
    "alerts": [
      {
        "id": "live-f50f63f4aea5f407",
        "date": "2026-12-21",
        "type": "carretera",
        "severity": "high",
        "title": "Carretera — información detectada",
        "description": "D urante el verano en Grecia aumenta considerablemente el riesgo y número de incendios forestales, la situación sobre el terreno puede cambiar rápid amente y a veces provocan el cierre de carreteras.",
        "source": "https://www.exteriores.gob.es/es/ServiciosAlCiudadano/Paginas/Detalle-recomendaciones-de-viaje.aspx?trc=Grecia",
        "sourceLabel": "España — Recomendaciones de viaje (ES)",
        "sourceType": "official",
        "active": true,
        "checkedAt": "2026-12-21T13:01:26.083Z",
        "affectedAreas": [],
        "travelerAction": "Consulta la fuente oficial y comprueba cómo afecta a tu ruta antes de desplazarte."
      },
      {
        "id": "live-97b180b4ede9a642",
        "date": "2026-12-21",
        "type": "transporte",
        "severity": "high",
        "title": "Transporte — información detectada",
        "description": "Las condiciones meteorológicas extremas pueden afectar a zonas de Grecia durante todo el año, incluido el largo periodo estival, lo que puede ocasionar cancelaciones de vuelos y/o ferris.",
        "source": "https://www.exteriores.gob.es/es/ServiciosAlCiudadano/Paginas/Detalle-recomendaciones-de-viaje.aspx?trc=Grecia",
        "sourceLabel": "España — Recomendaciones de viaje (ES)",
        "sourceType": "official",
        "active": true,
        "checkedAt": "2026-12-21T13:01:26.083Z",
        "affectedAreas": [],
        "travelerAction": "Consulta la fuente oficial y comprueba cómo afecta a tu ruta antes de desplazarte."
      }
    ],
    "sourceFailures": [
      "us-state: HTTP 403"
    ]
  }
};
