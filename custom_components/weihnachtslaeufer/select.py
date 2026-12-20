"""Auswahl der Figur."""

from __future__ import annotations

from homeassistant.components.select import SelectEntity
from homeassistant.config_entries import ConfigEntry
from homeassistant.const import EntityCategory
from homeassistant.core import HomeAssistant
from homeassistant.helpers.entity_platform import AddEntitiesCallback

from .const import CONF_FIGUR, FIGUREN
from .entity import LaeuferEntity


async def async_setup_entry(
    hass: HomeAssistant, entry: ConfigEntry, async_add_entities: AddEntitiesCallback
) -> None:
    async_add_entities([FigurSelect(entry, CONF_FIGUR)])


class FigurSelect(LaeuferEntity, SelectEntity):
    _attr_options = FIGUREN
    _attr_entity_category = EntityCategory.CONFIG

    @property
    def current_option(self) -> str:
        return self._wert

    async def async_select_option(self, option: str) -> None:
        self._setzen(option)
