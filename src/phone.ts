export type Phone = 'iphone' | 'android';

const KEY = 'phone';
const phones: Phone[] = ['iphone', 'android'];

/** The address counts first, then the last choice in this browser tab, then the phone in the rider's hand. */
export function choosePhone(search: string, last: string | null, browser: string): Phone {
  const asked = new URLSearchParams(search).get('phone');
  const chosen = phones.find((phone) => phone === asked) ?? phones.find((phone) => phone === last);
  return chosen ?? (/Android/.test(browser) ? 'android' : 'iphone');
}

/** A browser that blocks storage throws an error here. Then the address alone keeps the choice. */
function stored(phone?: Phone) {
  try {
    if (phone) sessionStorage.setItem(KEY, phone);
    return sessionStorage.getItem(KEY);
  } catch {
    return null;
  }
}

/** Set once, when the page loads, because Ionic cannot change its style later. The panel loads the page again. */
export const phone = choosePhone(window.location.search, stored(), navigator.userAgent);
stored(phone);
document.documentElement.dataset.phone = phone;

/** The address of a flow. The iPhone needs no word in it. */
export const flowQuery = (flow: string, on: Phone = phone) =>
  on === 'android' ? `?flow=${flow}&phone=android` : `?flow=${flow}`;
