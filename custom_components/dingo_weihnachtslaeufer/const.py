"""Konstanten für Dingo Weihnachtsläufer."""

from __future__ import annotations

from datetime import date

DOMAIN = "dingo_weihnachtslaeufer"
VERSION = "1.1.0"

SIGNAL_UPDATE = f"{DOMAIN}_update"

FRONTEND_FILE = "dingo-weihnachtslaeufer.js"
FRONTEND_URL = f"/{DOMAIN}/{FRONTEND_FILE}"

CONF_FIGUR = "figur"
CONF_TEMPO = "tempo"
CONF_PAUSE_MIN = "pause_min"
CONF_PAUSE_MAX = "pause_max"
CONF_AKTIV = "aktiv"
CONF_START = "start"
CONF_ENDE = "ende"

FIGUR_DACKEL = "dackel"
FIGUR_WEIHNACHTSMANN = "weihnachtsmann"
FIGUR_WICHTEL = "wichtel"
FIGUR_ELCH = "elch"
FIGUR_ENGEL = "engel"
FIGUR_ABWECHSELND = "abwechselnd"
FIGUREN = [
    FIGUR_DACKEL,
    FIGUR_WEIHNACHTSMANN,
    FIGUR_WICHTEL,
    FIGUR_ELCH,
    FIGUR_ENGEL,
    FIGUR_ABWECHSELND,
]

TEMPO_MIN = 30
TEMPO_MAX = 400
TEMPO_STEP = 10

PAUSE_MIN_WERT = 1
PAUSE_MAX_WERT = 240


def default_options() -> dict:
    """Standardwerte: 1. bis 26. Dezember des laufenden Jahres."""
    jahr = date.today().year
    return {
        CONF_FIGUR: FIGUR_DACKEL,
        CONF_TEMPO: 110,
        CONF_PAUSE_MIN: 3,
        CONF_PAUSE_MAX: 8,
        CONF_AKTIV: True,
        CONF_START: date(jahr, 12, 1).isoformat(),
        CONF_ENDE: date(jahr, 12, 26).isoformat(),
    }
