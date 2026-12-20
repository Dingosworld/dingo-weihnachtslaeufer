"""Zeitraum: von wann bis wann der Läufer kommt."""

from __future__ import annotations

from datetime import date

from homeassistant.components.date import DateEntity
from homeassistant.config_entries import ConfigEntry
from homeassistant.const import EntityCategory
from homeassistant.core import HomeAssistant
from homeassistant.helpers.entity_platform import AddEntitiesCallback

from .const import CONF_ENDE, CONF_START
from .entity import LaeuferEntity


async def async_setup_entry(
    hass: HomeAssistant, entry: ConfigEntry, async_add_entities: AddEntitiesCallback
) -> None:
    async_add_entities([LaeuferDate(entry, CONF_START), LaeuferDate(entry, CONF_ENDE)])


class LaeuferDate(LaeuferEntity, DateEntity):
    _attr_entity_category = EntityCategory.CONFIG

    @property
    def native_value(self) -> date:
        return date.fromisoformat(self._wert)

    async def async_set_value(self, value: date) -> None:
        self._setzen(value.isoformat())
