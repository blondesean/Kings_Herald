/* How a typed name is compared with an item's or a pet's name: case,
 * apostrophes (straight or curly) and extra spaces are ignored. A phone
 * types a curly apostrophe, the catalog uses a straight one, so "Ahrim’s
 * Hood", "ahrim's hood" and "ahrims hood" all find "Ahrim's Hood".
 *
 * Exposes:
 *   nameKey(text)    - the form names are compared in
 *   sameName(a, b)   - whether two names match; an empty name matches nothing
 */

const APOSTROPHES = /['‘’ʼ`´]/g;

const nameKey = (text) => String(text || '').toLowerCase().replace(APOSTROPHES, '').replace(/\s+/g, ' ').trim();

const sameName = (a, b) => {
    const key = nameKey(a);
    return key !== '' && key === nameKey(b);
};

module.exports = { nameKey, sameName };
