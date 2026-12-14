/* A323TG progressionkod: kodar 21 quiz-tillstånd (0 = ej genomförd, 1 = klarad, 2 = misslyckad)
   som EN 6-teckens kod. Tillstånden tolkas som ett tal i bas 3:
   N = summa states[i] * 3^i (i = 0..20, states[0] minst signifikant), N < 3^21 = 10460353203.
   N kodas som 36 bitar, 6 bitar per tecken, alfabetet A-Z a-z 0-9 - _ (base64 URL-safe,
   mest signifikanta bitarna först). 64^6 = 68719476736 > 3^21 så 6 tecken räcker alltid.
   Exempel: alla 0 = AAAAAA, quiz 1 klarad = AAAAAB, quiz 7+8 klarade = AAAAtk, alla misslyckade = JvfFKy. */
(function (root, factory) {
  var api = factory();
  if (typeof module !== "undefined" && module.exports) module.exports = api;
  if (root) root.A323TG_PROGRESS = api;
})(typeof self !== "undefined" ? self : (typeof globalThis !== "undefined" ? globalThis : this), function () {
  "use strict";
  var ALPHABET = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-_";
  var INDEX = {};
  for (var i = 0; i < ALPHABET.length; i++) INDEX[ALPHABET.charAt(i)] = i;
  var COUNT = 21;
  var LEN = 6;
  var BITS = 6;
  var THREE_POW_21 = 3n ** 21n; /* 10460353203 */

  function pow3(i) { return 3n ** BigInt(i); }

  /* states: number[21] med värden 0/1/2 -> 6 tecken */
  function encode(states) {
    if (!states || states.length !== COUNT) throw new Error("states måste vara en array med 21 värden");
    var n = 0n;
    for (var i = 0; i < COUNT; i++) {
      var s = states[i] | 0;
      if (s < 0 || s > 2) throw new Error("tillstånd måste vara 0, 1 eller 2");
      n += BigInt(s) * pow3(i);
    }
    var out = "";
    for (var j = LEN - 1; j >= 0; j--) {
      out += ALPHABET.charAt(Number((n >> BigInt(BITS * j)) & 63n));
    }
    return out;
  }

  /* code: sträng -> number[21] eller null om ogiltig (fel längd, ogiltiga tecken, N >= 3^21).
     Mellanslag och radbrytningar ignoreras. Skiftlägeskänsligt (base64). */
  function decode(code) {
    if (typeof code !== "string") return null;
    var clean = code.replace(/\s+/g, "");
    if (clean.length !== LEN) return null;
    var n = 0n;
    for (var k = 0; k < LEN; k++) {
      var v = INDEX[clean.charAt(k)];
      if (v === undefined) return null;
      n = n * 64n + BigInt(v);
    }
    if (n >= THREE_POW_21) return null;
    var states = [];
    for (var i = 0; i < COUNT; i++) {
      states.push(Number((n / pow3(i)) % 3n));
    }
    return states;
  }

  return { encode: encode, decode: decode, ALPHABET: ALPHABET, COUNT: COUNT, LEN: LEN };
});
