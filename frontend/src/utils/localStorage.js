// get object from localStorage
export function getObject(key) {
  try {
    const item = localStorage.getItem(key);
    return item ? JSON.parse(item) : null;
  } catch (err) {
    console.error(`Failed to parse localStorage key "${key}":`, err);
    return null;
  }
}

// set object to localStorage
export function setObject(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch (err) {
    console.error(`Failed to save localStorage key "${key}":`, err);
  }
}

// Remove key from localStorage
export function removeObject(key) {
  try {
    localStorage.removeItem(key);
  } catch (err) {
    console.error(`Failed to remove localStorage key "${key}":`, err);
  }
}
