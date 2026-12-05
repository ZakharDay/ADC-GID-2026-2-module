let drumsBusStore = {}
let drumsStore = {}
let effectsStore = {}
let channelsStore = {}

function getDrumsBusStore() {
  return drumsBusStore
}

function setDrumsBusStore(newDrumsBusStore) {
  drumsBusStore = newDrumsBusStore
}

function updateDrumsBusStoreItem(key, value) {
  drumsBusStore[key] = value
}

function getDrumsStore() {
  return drumsStore
}

function setDrumsStore(newDrumsStore) {
  drumsStore = newDrumsStore
}

function getDrumsStoreItem(key) {
  return drumsStore[key]
}

function updateDrumsStoreItem(key, value) {
  drumsStore[key] = value
}

function getEffectsStoreItem(key) {
  return effectsStore[key]
}

function updateEffectsStoreItem(key, value) {
  effectsStore[key] = value
}

function getChannelsStoreItem(key) {
  return channelsStore[key]
}

function updateChannelsStoreItem(key, value) {
  channelsStore[key] = value
}

export {
  getDrumsBusStore,
  setDrumsBusStore,
  updateDrumsBusStoreItem,
  //
  getDrumsStore,
  setDrumsStore,
  getDrumsStoreItem,
  updateDrumsStoreItem,
  //
  getEffectsStoreItem,
  updateEffectsStoreItem,
  //
  getChannelsStoreItem,
  updateChannelsStoreItem
}
