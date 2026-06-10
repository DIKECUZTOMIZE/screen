// isme  localstorage ka ek common function bana hei jo ham bar bar reuse kar panuga

export let storage = {
  set: (key, value) => {
    localStorage.setItem(key, JSON.stringify(value));
  },

  get: (key) => {
    return JSON.parse(localStorage.getItem(key));
  },
  remove: (key) => {
    localStorage.removeItem(key);
  },
};
