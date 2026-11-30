let drumsBusStore = {}
let drumsStore = {}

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

function updateDrumsStoreItem(key, value) {
  drumsStore[key] = value
}

export {
  getDrumsBusStore,
  setDrumsBusStore,
  updateDrumsBusStoreItem,
  //
  getDrumsStore,
  setDrumsStore,
  updateDrumsStoreItem
}
