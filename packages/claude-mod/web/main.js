var __create = Object.create;
var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __getProtoOf = Object.getPrototypeOf;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __commonJS = (cb, mod) => function __require() {
  try {
    return mod || (0, cb[__getOwnPropNames(cb)[0]])((mod = { exports: {} }).exports, mod), mod.exports;
  } catch (e) {
    throw mod = 0, e;
  }
};
var __copyProps = (to, from, except, desc) => {
  if (from && typeof from === "object" || typeof from === "function") {
    for (let key of __getOwnPropNames(from))
      if (!__hasOwnProp.call(to, key) && key !== except)
        __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
  }
  return to;
};
var __toESM = (mod, isNodeMode, target) => (target = mod != null ? __create(__getProtoOf(mod)) : {}, __copyProps(
  // If the importer is in node compatibility mode or this is not an ESM
  // file that has been converted to a CommonJS file using a Babel-
  // compatible transform (i.e. "__esModule" has not been set), then set
  // "default" to the CommonJS "module.exports" for node compatibility.
  isNodeMode || !mod || !mod.__esModule ? __defProp(target, "default", { value: mod, enumerable: true }) : target,
  mod
));

// ../../../../../../../Workspace/yunfan-reco-1230/products/sheetforge/node_modules/papaparse/papaparse.min.js
var require_papaparse_min = __commonJS({
  "../../../../../../../Workspace/yunfan-reco-1230/products/sheetforge/node_modules/papaparse/papaparse.min.js"(exports, module) {
    ((e, t) => {
      "function" == typeof define && define.amd ? define([], t) : "object" == typeof module && "undefined" != typeof exports ? module.exports = t() : e.Papa = t();
    })(exports, function r() {
      var n = "undefined" != typeof self ? self : "undefined" != typeof window ? window : void 0 !== n ? n : {};
      var s = !n.document && !!n.postMessage, a = n.IS_PAPA_WORKER || false, o = {}, h = 0, w = {};
      function q(e) {
        return 65279 === e.charCodeAt(0) ? e.slice(1) : e;
      }
      function u(e) {
        this._handle = null, this._finished = false, this._completed = false, this._halted = false, this._input = null, this._baseIndex = 0, this._partialLine = "", this._rowCount = 0, this._start = 0, this._nextChunk = null, this.isFirstChunk = true, this._completeResults = { data: [], errors: [], meta: {} }, function(e2) {
          var t = E(e2);
          t.chunkSize = parseInt(t.chunkSize), e2.step || e2.chunk || (t.chunkSize = null);
          this._handle = new i(t), (this._handle.streamer = this)._config = t;
        }.call(this, e), this.parseChunk = function(t, e2) {
          var i2 = parseInt(this._config.skipFirstNLines) || 0;
          if (this.isFirstChunk && 0 < i2) {
            let e3 = this._config.newline;
            e3 || (r2 = this._config.quoteChar || '"', e3 = this._handle.guessLineEndings(t, r2)), t = [...t.split(e3).slice(i2)].join(e3);
          }
          this.isFirstChunk && U(this._config.beforeFirstChunk) && void 0 !== (r2 = this._config.beforeFirstChunk(t)) && (t = r2), this.isFirstChunk = false, this._halted = false;
          var i2 = this._partialLine + t, r2 = (this._partialLine = "", this._handle.parse(i2, this._baseIndex, !this._finished));
          if (!this._handle.paused() && !this._handle.aborted()) {
            t = r2.meta.cursor, i2 = (this._finished || (this._partialLine = i2.substring(t - this._baseIndex), this._baseIndex = t), r2 && r2.data && (this._rowCount += r2.data.length), this._finished || this._config.preview && this._rowCount >= this._config.preview);
            if (a) n.postMessage({ results: r2, workerId: w.WORKER_ID, finished: i2 });
            else if (U(this._config.chunk) && !e2) {
              if (this._config.chunk(r2, this._handle), this._handle.paused() || this._handle.aborted()) return void (this._halted = true);
              this._completeResults = r2 = void 0;
            }
            return this._config.step || this._config.chunk || (this._completeResults.data = this._completeResults.data.concat(r2.data), this._completeResults.errors = this._completeResults.errors.concat(r2.errors), this._completeResults.meta = r2.meta), this._completed || !i2 || !U(this._config.complete) || r2 && r2.meta.aborted || (this._config.complete(this._completeResults, this._input), this._completed = true), i2 || r2 && r2.meta.paused || this._nextChunk(), r2;
          }
          this._halted = true;
        }, this._sendError = function(e2) {
          U(this._config.error) ? this._config.error(e2) : a && this._config.error && n.postMessage({ workerId: w.WORKER_ID, error: e2, finished: false });
        };
      }
      function d(e) {
        var r2;
        (e = e || {}).chunkSize || (e.chunkSize = w.RemoteChunkSize), u.call(this, e), this._nextChunk = s ? function() {
          this._readChunk(), this._chunkLoaded();
        } : function() {
          this._readChunk();
        }, this.stream = function(e2) {
          this._input = e2, this._nextChunk();
        }, this._readChunk = function() {
          if (this._finished) this._chunkLoaded();
          else {
            if (r2 = new XMLHttpRequest(), this._config.withCredentials && (r2.withCredentials = this._config.withCredentials), s || (r2.onload = m(this._chunkLoaded, this), r2.onerror = m(this._chunkError, this)), r2.ontimeout = m(this._chunkTimeout, this), r2.open(this._config.downloadRequestBody ? "POST" : "GET", this._input, !s), this._config.downloadTimeout && !s && (r2.timeout = this._config.downloadTimeout), this._config.downloadRequestHeaders) {
              var e2, t = this._config.downloadRequestHeaders;
              for (e2 in t) r2.setRequestHeader(e2, t[e2]);
            }
            var i2;
            this._config.chunkSize && (i2 = this._start + this._config.chunkSize - 1, r2.setRequestHeader("Range", "bytes=" + this._start + "-" + i2));
            try {
              r2.send(this._config.downloadRequestBody);
            } catch (e3) {
              this._chunkError(e3.message);
            }
            s && 0 === r2.status && this._chunkError();
          }
        }, this._chunkLoaded = function() {
          4 === r2.readyState && (r2.status < 200 || 400 <= r2.status ? this._chunkError() : (this._start += this._config.chunkSize || r2.responseText.length, this._finished = !this._config.chunkSize || this._start >= ((e2) => null !== (e2 = e2.getResponseHeader("Content-Range")) ? parseInt(e2.substring(e2.lastIndexOf("/") + 1)) : -1)(r2), this.parseChunk(r2.responseText)));
        }, this._chunkError = function(e2) {
          e2 = r2.statusText || e2;
          this._sendError(new Error(e2));
        }, this._chunkTimeout = function() {
          this._chunkError("Request timed out after " + this._config.downloadTimeout + "ms");
        };
      }
      function l(e) {
        (e = e || {}).chunkSize || (e.chunkSize = w.LocalChunkSize), u.call(this, e);
        var i2, r2, n2 = "undefined" != typeof FileReader;
        this.stream = function(e2) {
          this._input = e2, r2 = e2.slice || e2.webkitSlice || e2.mozSlice, n2 ? ((i2 = new FileReader()).onload = m(this._chunkLoaded, this), i2.onerror = m(this._chunkError, this)) : i2 = new FileReaderSync(), this._nextChunk();
        }, this._nextChunk = function() {
          this._finished || this._config.preview && !(this._rowCount < this._config.preview) || this._readChunk();
        }, this._readChunk = function() {
          var e2 = this._input, t = (this._config.chunkSize && (t = Math.min(this._start + this._config.chunkSize, this._input.size), e2 = r2.call(e2, this._start, t)), i2.readAsText(e2, this._config.encoding));
          n2 || this._chunkLoaded({ target: { result: t } });
        }, this._chunkLoaded = function(e2) {
          this._start += this._config.chunkSize, this._finished = !this._config.chunkSize || this._start >= this._input.size, this.parseChunk(e2.target.result);
        }, this._chunkError = function() {
          this._sendError(i2.error);
        };
      }
      function f(e) {
        var i2;
        u.call(this, e = e || {}), this.stream = function(e2) {
          return i2 = e2, this._nextChunk();
        }, this._nextChunk = function() {
          var e2, t;
          if (!this._finished) return e2 = this._config.chunkSize, i2 = e2 ? (t = i2.substring(0, e2), i2.substring(e2)) : (t = i2, ""), this._finished = !i2, this.parseChunk(t);
        };
      }
      function c(e) {
        u.call(this, e = e || {});
        var t = [], i2 = true, r2 = false;
        this.pause = function() {
          u.prototype.pause.apply(this, arguments), this._input.pause();
        }, this.resume = function() {
          u.prototype.resume.apply(this, arguments), this._input.resume();
        }, this.stream = function(e2) {
          this._input = e2, this._input.on("data", this._streamData), this._input.on("end", this._streamEnd), this._input.on("error", this._streamError);
        }, this._checkIsFinished = function() {
          r2 && 1 === t.length && (this._finished = true);
        }, this._nextChunk = function() {
          this._checkIsFinished(), t.length ? this.parseChunk(t.shift()) : i2 = true;
        }, this._streamData = m(function(e2) {
          try {
            t.push("string" == typeof e2 ? e2 : e2.toString(this._config.encoding)), i2 && (i2 = false, this._checkIsFinished(), this.parseChunk(t.shift()));
          } catch (e3) {
            this._streamError(e3);
          }
        }, this), this._streamError = m(function(e2) {
          this._streamCleanUp(), this._sendError(e2);
        }, this), this._streamEnd = m(function() {
          this._streamCleanUp(), r2 = true, this._streamData("");
        }, this), this._streamCleanUp = m(function() {
          this._input.removeListener("data", this._streamData), this._input.removeListener("end", this._streamEnd), this._input.removeListener("error", this._streamError);
        }, this);
      }
      function i(m2) {
        var n2, s2, a2, t, o2 = Math.pow(2, 53), h2 = -o2, u2 = /^\s*-?(\d+\.?|\.\d+|\d+\.\d+)([eE][-+]?\d+)?\s*$/, d2 = /^((\d{4}-[01]\d-[0-3]\dT[0-2]\d:[0-5]\d:[0-5]\d\.\d+([+-][0-2]\d:[0-5]\d|Z))|(\d{4}-[01]\d-[0-3]\dT[0-2]\d:[0-5]\d:[0-5]\d([+-][0-2]\d:[0-5]\d|Z))|(\d{4}-[01]\d-[0-3]\dT[0-2]\d:[0-5]\d([+-][0-2]\d:[0-5]\d|Z)))$/, i2 = this, r2 = 0, l2 = 0, f2 = false, e = false, c2 = [], p2 = { data: [], errors: [], meta: {} };
        function y(e2) {
          return "greedy" === m2.skipEmptyLines ? "" === e2.join("").trim() : 1 === e2.length && 0 === e2[0].length;
        }
        function _2() {
          if (p2 && a2 && (k("Delimiter", "UndetectableDelimiter", "Unable to auto-detect delimiting character; defaulted to '" + w.DefaultDelimiter + "'"), a2 = false), m2.skipEmptyLines && (p2.data = p2.data.filter(function(e3) {
            return !y(e3);
          })), g2()) {
            let t3 = function(e3) {
              c2.push(e3);
            };
            var t2 = t3;
            if (p2) if (Array.isArray(p2.data[0])) {
              for (var e2 = 0; g2() && e2 < p2.data.length; e2++) p2.data[e2].forEach(t3);
              p2.data.splice(0, 1);
            } else p2.data.forEach(t3);
          }
          function i3(e3, t3) {
            for (var i4 = m2.header ? {} : [], r4 = 0; r4 < e3.length; r4++) {
              var n3 = r4, s3 = e3[r4], s3 = ((e4, t4) => ((e5) => (m2.dynamicTypingFunction && void 0 === m2.dynamicTyping[e5] && (m2.dynamicTyping[e5] = m2.dynamicTypingFunction(e5)), true === (m2.dynamicTyping[e5] || m2.dynamicTyping)))(e4) ? "true" === t4 || "TRUE" === t4 || "false" !== t4 && "FALSE" !== t4 && (((e5) => {
                if (u2.test(e5)) {
                  e5 = parseFloat(e5);
                  if (h2 < e5 && e5 < o2) return 1;
                }
              })(t4) ? parseFloat(t4) : d2.test(t4) ? new Date(t4) : "" === t4 ? null : t4) : t4)(n3 = m2.header ? r4 >= c2.length ? "__parsed_extra" : c2[r4] : n3, s3 = m2.transform ? m2.transform(s3, n3) : s3);
              "__parsed_extra" === n3 ? (i4[n3] = i4[n3] || [], i4[n3].push(s3)) : i4[n3] = s3;
            }
            return m2.header && (r4 > c2.length ? k("FieldMismatch", "TooManyFields", "Too many fields: expected " + c2.length + " fields but parsed " + r4, l2 + t3) : r4 < c2.length && k("FieldMismatch", "TooFewFields", "Too few fields: expected " + c2.length + " fields but parsed " + r4, l2 + t3)), i4;
          }
          var r3;
          p2 && (m2.header || m2.dynamicTyping || m2.transform) && (r3 = 1, !p2.data.length || Array.isArray(p2.data[0]) ? (p2.data = p2.data.map(i3), r3 = p2.data.length) : p2.data = i3(p2.data, 0), m2.header && p2.meta && (p2.meta.fields = c2), l2 += r3);
        }
        function g2() {
          return m2.header && 0 === c2.length;
        }
        function k(e2, t2, i3, r3) {
          e2 = { type: e2, code: t2, message: i3 };
          void 0 !== r3 && (e2.row = r3), p2.errors.push(e2);
        }
        U(m2.step) && (t = m2.step, m2.step = function(e2) {
          p2 = e2, g2() ? _2() : (_2(), 0 !== p2.data.length && (r2 += e2.data.length, m2.preview && r2 > m2.preview ? s2.abort() : (p2.data = p2.data[0], t(p2, i2))));
        }), this.parse = function(e2, t2, i3) {
          var r3 = m2.quoteChar || '"', r3 = (m2.newline || (m2.newline = this.guessLineEndings(e2, r3)), a2 = false, m2.delimiter ? U(m2.delimiter) && (m2.delimiter = m2.delimiter(e2), p2.meta.delimiter = m2.delimiter) : ((r3 = ((e3, t3, i4, r4, n3) => {
            var s3, a3, o3, h3;
            n3 = n3 || [",", "	", "|", ";", w.RECORD_SEP, w.UNIT_SEP];
            for (var u3 = 0; u3 < n3.length; u3++) {
              for (var d3, l3 = n3[u3], f3 = 0, c3 = 0, p3 = 0, _3 = (o3 = void 0, new b({ comments: r4, delimiter: l3, newline: t3, preview: 10 }).parse(e3)), g3 = 0; g3 < _3.data.length; g3++) i4 && y(_3.data[g3]) ? p3++ : (d3 = _3.data[g3].length, c3 += d3, void 0 === o3 ? o3 = d3 : 0 < d3 && (f3 += Math.abs(d3 - o3), o3 = d3));
              0 < _3.data.length && (c3 /= _3.data.length - p3), 1.99 < c3 && (void 0 === a3 || f3 < a3 || f3 === a3 && h3 < c3) && (a3 = f3, s3 = l3, h3 = c3);
            }
            return { successful: !!(m2.delimiter = s3), bestDelimiter: s3 };
          })(e2, m2.newline, m2.skipEmptyLines, m2.comments, m2.delimitersToGuess)).successful ? m2.delimiter = r3.bestDelimiter : (a2 = true, m2.delimiter = w.DefaultDelimiter), p2.meta.delimiter = m2.delimiter), E(m2));
          return r3.header = g2(), m2.preview && m2.header && r3.preview++, n2 = e2, s2 = new b(r3), p2 = s2.parse(n2, t2, i3), _2(), f2 ? { meta: { paused: true } } : p2 || { meta: { paused: false } };
        }, this.paused = function() {
          return f2;
        }, this.pause = function() {
          f2 = true, s2.abort(), n2 = U(m2.chunk) ? "" : n2.substring(s2.getCharIndex());
        }, this.resume = function() {
          i2.streamer._halted ? (f2 = false, i2.streamer.parseChunk(n2, true)) : setTimeout(i2.resume, 3);
        }, this.aborted = function() {
          return e;
        }, this.abort = function() {
          e = true, s2.abort(), p2.meta.aborted = true, U(m2.complete) && m2.complete(p2), n2 = "";
        }, this.guessLineEndings = function(e2, t2) {
          e2 = e2.substring(0, 1048576);
          var t2 = new RegExp(P(t2) + "([^]*?)" + P(t2), "gm"), i3 = (e2 = e2.replace(t2, "")).split("\r"), t2 = e2.split("\n"), e2 = 1 < t2.length && t2[0].length < i3[0].length;
          if (1 === i3.length || e2) return "\n";
          for (var r3 = 0, n3 = 0; n3 < i3.length; n3++) "\n" === i3[n3][0] && r3++;
          return r3 >= i3.length / 2 ? "\r\n" : "\r";
        };
      }
      function P(e) {
        return e.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
      }
      function b(C) {
        var S = (C = C || {}).delimiter, O = C.newline, x = C.comments, T = C.step, I = C.preview, A = C.fastMode, D = null, L = false, F = null == C.quoteChar ? '"' : C.quoteChar, z = F;
        if (void 0 !== C.escapeChar && (z = C.escapeChar), ("string" != typeof S || "" === S || -1 < w.BAD_DELIMITERS.indexOf(S)) && (S = ","), x === S) throw new Error("Comment character same as delimiter");
        true === x ? x = "#" : ("string" != typeof x || -1 < w.BAD_DELIMITERS.indexOf(x)) && (x = false), "\n" !== O && "\r" !== O && "\r\n" !== O && (O = "\n");
        var M = 0, j = false;
        this.parse = function(i2, t, r2) {
          if ("string" != typeof i2) throw new Error("Input must be a string");
          var n2 = i2.length, e = S.length, s2 = O.length, a2 = x.length, o2 = U(T), h2 = [], u2 = [], d2 = [], l2 = M = 0;
          if (!i2) return v();
          if (A || false !== A && -1 === i2.indexOf(F)) {
            for (var f2 = i2.split(O), c2 = 0; c2 < f2.length; c2++) {
              if (d2 = f2[c2], M += d2.length, c2 !== f2.length - 1) M += O.length;
              else if (r2) return v();
              if (!x || d2.substring(0, a2) !== x) {
                if (o2) {
                  if (h2 = [], k(d2.split(S)), R(), j) return v();
                } else k(d2.split(S));
                if (I && I <= c2) return h2 = h2.slice(0, I), v(true);
              }
            }
            return v();
          }
          for (var p2 = i2.indexOf(S, M), _2 = i2.indexOf(O, M), g2 = new RegExp(P(z) + P(F), "g"), m2 = i2.indexOf(F, M); ; ) if (i2[M] === F) for (m2 = M, M++; ; ) {
            if (-1 === (m2 = i2.indexOf(F, m2 + 1))) return r2 || u2.push({ type: "Quotes", code: "MissingQuotes", message: "Quoted field unterminated", row: h2.length, index: M }), b2();
            if (m2 === n2 - 1) return b2(i2.substring(M, m2).replace(g2, F));
            if (F === z && i2[m2 + 1] === z) m2++;
            else if (F === z || 0 === m2 || i2[m2 - 1] !== z) {
              -1 !== p2 && p2 < m2 + 1 && (p2 = i2.indexOf(S, m2 + 1));
              var y = w2(-1 === (_2 = -1 !== _2 && _2 < m2 + 1 ? i2.indexOf(O, m2 + 1) : _2) ? p2 : Math.min(p2, _2));
              if (i2.substr(m2 + 1 + y, e) === S) {
                d2.push(i2.substring(M, m2).replace(g2, F)), i2[M = m2 + 1 + y + e] !== F && (m2 = i2.indexOf(F, M)), -1 !== p2 && p2 < M && (p2 = i2.indexOf(S, M)), -1 !== _2 && _2 < M && (_2 = i2.indexOf(O, M));
                break;
              }
              y = w2(_2);
              if (i2.substring(m2 + 1 + y, m2 + 1 + y + s2) === O) {
                if (d2.push(i2.substring(M, m2).replace(g2, F)), E2(m2 + 1 + y + s2), -1 !== p2 && p2 < M && (p2 = i2.indexOf(S, M)), m2 = i2.indexOf(F, M), o2 && (R(), j)) return v();
                if (I && h2.length >= I) return v(true);
                break;
              }
              u2.push({ type: "Quotes", code: "InvalidQuotes", message: "Trailing quote on quoted field is malformed", row: h2.length, index: M }), m2++;
            }
          }
          else if (x && 0 === d2.length && i2.substring(M, M + a2) === x) {
            if (-1 === _2) return v();
            M = _2 + s2, _2 = i2.indexOf(O, M), -1 !== p2 && p2 < M && (p2 = i2.indexOf(S, M));
          } else if (-1 !== p2 && (p2 < _2 || -1 === _2)) d2.push(i2.substring(M, p2)), M = p2 + e, p2 = i2.indexOf(S, M);
          else {
            if (-1 === _2) break;
            if (d2.push(i2.substring(M, _2)), E2(_2 + s2), o2 && (R(), j)) return v();
            if (I && h2.length >= I) return v(true);
          }
          return b2();
          function k(e2) {
            h2.push(e2), l2 = M;
          }
          function w2(e2) {
            var t2 = 0;
            return t2 = -1 !== e2 && (e2 = i2.substring(m2 + 1, e2)) && "" === e2.trimStart() ? e2.length : t2;
          }
          function b2(e2) {
            return r2 || (void 0 === e2 && (e2 = i2.substring(M)), d2.push(e2), M = n2, k(d2), o2 && R()), v();
          }
          function E2(e2) {
            M = e2, k(d2), d2 = [], _2 = i2.indexOf(O, M);
          }
          function v(e2) {
            if (C.header && !t && h2.length && !L) {
              var s3 = h2[0], a3 = /* @__PURE__ */ Object.create(null), o3 = new Set(s3);
              let n3 = false;
              for (let r3 = 0; r3 < s3.length; r3++) {
                let i3 = q(s3[r3]);
                if (a3[i3 = U(C.transformHeader) ? C.transformHeader(i3, r3) : i3]) {
                  let e3, t2 = a3[i3];
                  for (; e3 = i3 + "_" + t2, t2++, o3.has(e3); ) ;
                  o3.add(e3), s3[r3] = e3, a3[i3] = t2, n3 = true, (D = null === D ? {} : D)[e3] = i3;
                } else a3[i3] = 1, s3[r3] = i3;
                o3.add(i3);
              }
              n3 && console.warn("Duplicate headers found and renamed."), L = true;
            }
            return { data: h2, errors: u2, meta: { delimiter: S, linebreak: O, aborted: j, truncated: !!e2, cursor: l2 + (t || 0), renamedHeaders: D } };
          }
          function R() {
            T(v()), h2 = [], u2 = [];
          }
        }, this.abort = function() {
          j = true;
        }, this.getCharIndex = function() {
          return M;
        };
      }
      function p(e) {
        var t = e.data, i2 = o[t.workerId], r2 = false;
        if (t.error) i2.userError(t.error, t.file);
        else if (t.results && t.results.data) {
          var n2 = { abort: function() {
            r2 = true, _(t.workerId, { data: [], errors: [], meta: { aborted: true } });
          }, pause: g, resume: g };
          if (U(i2.userStep)) {
            for (var s2 = 0; s2 < t.results.data.length && (i2.userStep({ data: t.results.data[s2], errors: t.results.errors, meta: t.results.meta }, n2), !r2); s2++) ;
            delete t.results;
          } else U(i2.userChunk) && (i2.userChunk(t.results, n2, t.file), delete t.results);
        }
        t.finished && !r2 && _(t.workerId, t.results);
      }
      function _(e, t) {
        var i2 = o[e];
        U(i2.userComplete) && i2.userComplete(t), i2.terminate(), delete o[e];
      }
      function g() {
        throw new Error("Not implemented.");
      }
      function E(e) {
        if ("object" != typeof e || null === e) return e;
        var t, i2 = Array.isArray(e) ? [] : {};
        for (t in e) i2[t] = E(e[t]);
        return i2;
      }
      function m(e, t) {
        return function() {
          e.apply(t, arguments);
        };
      }
      function U(e) {
        return "function" == typeof e;
      }
      return w.parse = function(e, t) {
        var i2 = (t = t || {}).dynamicTyping || false;
        U(i2) && (t.dynamicTypingFunction = i2, i2 = {});
        if (t.dynamicTyping = i2, t.transform = !!U(t.transform) && t.transform, void 0 !== t.downloadTimeout) {
          var i2 = parseInt(t.downloadTimeout);
          if (isNaN(i2)) throw new Error("Config downloadTimeout value (" + t.downloadTimeout + ") not parsable by parseInt(val).");
          t.downloadTimeout = i2;
        }
        if (!t.worker || !w.WORKERS_SUPPORTED) return i2 = null, w.NODE_STREAM_INPUT, "string" == typeof e ? (e = q(e), i2 = new (t.download ? d : f)(t)) : true === e.readable && U(e.read) && U(e.on) ? i2 = new c(t) : (n.File && e instanceof File || e instanceof Object) && (i2 = new l(t)), i2.stream(e);
        (i2 = (() => {
          var e2;
          return !!w.WORKERS_SUPPORTED && (e2 = (() => {
            var e3 = n.URL || n.webkitURL || null, t2 = r.toString();
            return w.BLOB_URL || (w.BLOB_URL = e3.createObjectURL(new Blob(["var global = (function() { if (typeof self !== 'undefined') { return self; } if (typeof window !== 'undefined') { return window; } if (typeof global !== 'undefined') { return global; } return {}; })(); global.IS_PAPA_WORKER=true; ", "(", t2, ")();"], { type: "text/javascript" })));
          })(), (e2 = new n.Worker(e2)).onmessage = p, e2.id = h++, o[e2.id] = e2);
        })()).userStep = t.step, i2.userChunk = t.chunk, i2.userComplete = t.complete, i2.userError = t.error, t.step = U(t.step), t.chunk = U(t.chunk), t.complete = U(t.complete), t.error = U(t.error), delete t.worker, i2.postMessage({ input: e, config: t, workerId: i2.id });
      }, w.unparse = function(e, t) {
        var s2 = false, g2 = true, m2 = ",", y = "\r\n", a2 = '"', o2 = a2 + a2, i2 = false, r2 = null, h2 = false, u2 = ((() => {
          if ("object" == typeof t) {
            if ("string" != typeof t.delimiter || w.BAD_DELIMITERS.filter(function(e2) {
              return -1 !== t.delimiter.indexOf(e2);
            }).length || (m2 = t.delimiter), "boolean" != typeof t.quotes && "function" != typeof t.quotes && !Array.isArray(t.quotes) || (s2 = t.quotes), "boolean" != typeof t.skipEmptyLines && "string" != typeof t.skipEmptyLines || (i2 = t.skipEmptyLines), "string" == typeof t.newline && (y = t.newline), "string" == typeof t.quoteChar && (a2 = t.quoteChar, o2 = a2 + a2), "boolean" == typeof t.header && (g2 = t.header), Array.isArray(t.columns)) {
              if (0 === t.columns.length) throw new Error("Option columns is empty");
              r2 = t.columns;
            }
            void 0 !== t.escapeChar && (o2 = t.escapeChar + a2), t.escapeFormulae instanceof RegExp ? h2 = t.escapeFormulae : "boolean" == typeof t.escapeFormulae && t.escapeFormulae && (h2 = /^[=+\-@\t\r].*$/);
          }
        })(), new RegExp(P(a2), "g"));
        "string" == typeof e && (e = JSON.parse(e));
        if (Array.isArray(e)) {
          if (!e.length) return n2(r2, e, i2);
          if (Array.isArray(e[0])) return n2(null, e, i2);
          if ("object" == typeof e[0]) return n2(r2 || Object.keys(e[0]), e, i2);
        } else if ("object" == typeof e) return "string" == typeof e.data && (e.data = JSON.parse(e.data)), Array.isArray(e.data) && (e.fields || (e.fields = e.meta && e.meta.fields || r2), e.fields || (e.fields = Array.isArray(e.data[0]) ? e.fields : "object" == typeof e.data[0] ? Object.keys(e.data[0]) : []), Array.isArray(e.data[0]) || "object" == typeof e.data[0] || (e.data = [e.data])), n2(e.fields || [], e.data || [], i2);
        throw new Error("Unable to serialize unrecognized input");
        function n2(e2, t2, i3) {
          var r3 = "", n3 = ("string" == typeof e2 && (e2 = JSON.parse(e2)), "string" == typeof t2 && (t2 = JSON.parse(t2)), Array.isArray(e2) && 0 < e2.length), s3 = !Array.isArray(t2[0]);
          if (n3 && g2) {
            for (var a3 = 0; a3 < e2.length; a3++) 0 < a3 && (r3 += m2), r3 += k(e2[a3], a3);
            0 < t2.length && (r3 += y);
          }
          for (var o3 = 0; o3 < t2.length; o3++) {
            var h3 = (n3 ? e2 : t2[o3]).length, u3 = false, d2 = n3 ? 0 === Object.keys(t2[o3]).length : 0 === t2[o3].length;
            if (i3 && !n3 && (u3 = "greedy" === i3 ? "" === t2[o3].join("").trim() : 1 === t2[o3].length && (null == t2[o3][0] || 0 === t2[o3][0].length)), "greedy" === i3 && n3) {
              for (var l2 = [], f2 = 0; f2 < h3; f2++) {
                var c2 = s3 ? e2[f2] : f2;
                l2.push(t2[o3][c2]);
              }
              u3 = "" === l2.join("").trim();
            }
            if (!u3) {
              for (var p2 = 0; p2 < h3; p2++) {
                0 < p2 && !d2 && (r3 += m2);
                var _2 = n3 && s3 ? e2[p2] : p2;
                r3 += k(t2[o3][_2], p2);
              }
              o3 < t2.length - 1 && (!i3 || 0 < h3 && !d2) && (r3 += y);
            }
          }
          return r3;
        }
        function k(e2, t2) {
          var i3, r3, n3;
          return null == e2 ? "" : e2.constructor === Date ? isNaN(e2.getTime()) ? "" : e2.toISOString() : (n3 = false, i3 = e2.toString(), h2 && "number" != typeof e2 && "bigint" != typeof e2 && "boolean" != typeof e2 && h2.test(i3) && (e2 = i3 = "'" + i3, n3 = true), r3 = i3.replace(u2, o2), (n3 = n3 || true === s2 || "function" == typeof s2 && s2(e2, t2) || Array.isArray(s2) && s2[t2] || ((e3, t3) => {
            for (var i4 = 0; i4 < t3.length; i4++) if (-1 < e3.indexOf(t3[i4])) return true;
            return false;
          })(r3, w.BAD_DELIMITERS) || -1 < r3.indexOf(m2) || -1 < i3.indexOf(a2) || " " === r3.charAt(0) || " " === r3.charAt(r3.length - 1)) ? a2 + r3 + a2 : r3);
        }
      }, w.RECORD_SEP = String.fromCharCode(30), w.UNIT_SEP = String.fromCharCode(31), w.BYTE_ORDER_MARK = "\uFEFF", w.BAD_DELIMITERS = ["\r", "\n", '"', w.BYTE_ORDER_MARK], w.WORKERS_SUPPORTED = !s && !!n.Worker, w.NODE_STREAM_INPUT = 1, w.LocalChunkSize = 10485760, w.RemoteChunkSize = 5242880, w.DefaultDelimiter = ",", w.Parser = b, w.ParserHandle = i, w.NetworkStreamer = d, w.FileStreamer = l, w.StringStreamer = f, w.ReadableStreamStreamer = c, a && (n.onmessage = function(e) {
        e = e.data;
        void 0 === w.WORKER_ID && e && (w.WORKER_ID = e.workerId);
        "string" == typeof e.input ? n.postMessage({ workerId: w.WORKER_ID, results: w.parse(e.input, e.config), finished: true }) : (n.File && e.input instanceof File || e.input instanceof Object) && (e = w.parse(e.input, e.config)) && n.postMessage({ workerId: w.WORKER_ID, results: e, finished: true });
      }), (d.prototype = Object.create(u.prototype)).constructor = d, (l.prototype = Object.create(u.prototype)).constructor = l, (f.prototype = Object.create(f.prototype)).constructor = f, (c.prototype = Object.create(u.prototype)).constructor = c, w;
    });
  }
});

// ../../../../../../../Workspace/yunfan-reco-1230/products/sheetforge/node_modules/chardet/lib/fs/browser.js
var require_browser = __commonJS({
  "../../../../../../../Workspace/yunfan-reco-1230/products/sheetforge/node_modules/chardet/lib/fs/browser.js"(exports) {
    "use strict";
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.default = () => {
      throw new Error("File system is not available");
    };
  }
});

// ../../../../../../../Workspace/yunfan-reco-1230/products/sheetforge/node_modules/chardet/lib/match.js
var require_match = __commonJS({
  "../../../../../../../Workspace/yunfan-reco-1230/products/sheetforge/node_modules/chardet/lib/match.js"(exports) {
    "use strict";
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.default = (ctx, rec, confidence) => ({
      confidence,
      name: rec.name(ctx),
      lang: rec.language ? rec.language() : void 0
    });
  }
});

// ../../../../../../../Workspace/yunfan-reco-1230/products/sheetforge/node_modules/chardet/lib/encoding/ascii.js
var require_ascii = __commonJS({
  "../../../../../../../Workspace/yunfan-reco-1230/products/sheetforge/node_modules/chardet/lib/encoding/ascii.js"(exports) {
    "use strict";
    var __importDefault = exports && exports.__importDefault || function(mod) {
      return mod && mod.__esModule ? mod : { "default": mod };
    };
    Object.defineProperty(exports, "__esModule", { value: true });
    var match_1 = __importDefault(require_match());
    var Ascii = class {
      name() {
        return "ASCII";
      }
      match(det) {
        const input = det.rawInput;
        for (let i = 0; i < det.rawLen; i++) {
          const b = input[i];
          if (b < 32 || b > 126) {
            return (0, match_1.default)(det, this, 0);
          }
        }
        return (0, match_1.default)(det, this, 100);
      }
    };
    exports.default = Ascii;
  }
});

// ../../../../../../../Workspace/yunfan-reco-1230/products/sheetforge/node_modules/chardet/lib/encoding/utf8.js
var require_utf8 = __commonJS({
  "../../../../../../../Workspace/yunfan-reco-1230/products/sheetforge/node_modules/chardet/lib/encoding/utf8.js"(exports) {
    "use strict";
    var __importDefault = exports && exports.__importDefault || function(mod) {
      return mod && mod.__esModule ? mod : { "default": mod };
    };
    Object.defineProperty(exports, "__esModule", { value: true });
    var match_1 = __importDefault(require_match());
    var Utf8 = class {
      name() {
        return "UTF-8";
      }
      match(det) {
        let hasBOM = false, numValid = 0, numInvalid = 0, trailBytes = 0, confidence;
        const input = det.rawInput;
        if (det.rawLen >= 3 && (input[0] & 255) == 239 && (input[1] & 255) == 187 && (input[2] & 255) == 191) {
          hasBOM = true;
        }
        for (let i = 0; i < det.rawLen; i++) {
          const b = input[i];
          if ((b & 128) == 0)
            continue;
          if ((b & 224) == 192) {
            trailBytes = 1;
          } else if ((b & 240) == 224) {
            trailBytes = 2;
          } else if ((b & 248) == 240) {
            trailBytes = 3;
          } else {
            numInvalid++;
            if (numInvalid > 5)
              break;
            trailBytes = 0;
          }
          for (; ; ) {
            i++;
            if (i >= det.rawLen)
              break;
            if ((input[i] & 192) != 128) {
              numInvalid++;
              break;
            }
            if (--trailBytes == 0) {
              numValid++;
              break;
            }
          }
        }
        confidence = 0;
        if (hasBOM && numInvalid == 0)
          confidence = 100;
        else if (hasBOM && numValid > numInvalid * 10)
          confidence = 80;
        else if (numValid > 3 && numInvalid == 0)
          confidence = 100;
        else if (numValid > 0 && numInvalid == 0)
          confidence = 80;
        else if (numValid == 0 && numInvalid == 0)
          confidence = 10;
        else if (numValid > numInvalid * 10)
          confidence = 25;
        else
          return null;
        return (0, match_1.default)(det, this, confidence);
      }
    };
    exports.default = Utf8;
  }
});

// ../../../../../../../Workspace/yunfan-reco-1230/products/sheetforge/node_modules/chardet/lib/encoding/unicode.js
var require_unicode = __commonJS({
  "../../../../../../../Workspace/yunfan-reco-1230/products/sheetforge/node_modules/chardet/lib/encoding/unicode.js"(exports) {
    "use strict";
    var __importDefault = exports && exports.__importDefault || function(mod) {
      return mod && mod.__esModule ? mod : { "default": mod };
    };
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.UTF_32LE = exports.UTF_32BE = exports.UTF_16LE = exports.UTF_16BE = void 0;
    var match_1 = __importDefault(require_match());
    var UTF_16BE = class {
      name() {
        return "UTF-16BE";
      }
      match(det) {
        const input = det.rawInput;
        if (input.length >= 2 && (input[0] & 255) == 254 && (input[1] & 255) == 255) {
          return (0, match_1.default)(det, this, 100);
        }
        return null;
      }
    };
    exports.UTF_16BE = UTF_16BE;
    var UTF_16LE = class {
      name() {
        return "UTF-16LE";
      }
      match(det) {
        const input = det.rawInput;
        if (input.length >= 2 && (input[0] & 255) == 255 && (input[1] & 255) == 254) {
          if (input.length >= 4 && input[2] == 0 && input[3] == 0) {
            return null;
          }
          return (0, match_1.default)(det, this, 100);
        }
        return null;
      }
    };
    exports.UTF_16LE = UTF_16LE;
    var UTF_32 = class {
      name() {
        return "UTF-32";
      }
      getChar(_input, _index) {
        return -1;
      }
      match(det) {
        let numValid = 0, numInvalid = 0, hasBOM = false, confidence = 0;
        const limit = det.rawLen / 4 * 4;
        const input = det.rawInput;
        if (limit == 0) {
          return null;
        }
        if (this.getChar(input, 0) == 65279) {
          hasBOM = true;
        }
        for (let i = 0; i < limit; i += 4) {
          const ch = this.getChar(input, i);
          if (ch < 0 || ch >= 1114111 || ch >= 55296 && ch <= 57343) {
            numInvalid += 1;
          } else {
            numValid += 1;
          }
        }
        if (hasBOM && numInvalid == 0) {
          confidence = 100;
        } else if (hasBOM && numValid > numInvalid * 10) {
          confidence = 80;
        } else if (numValid > 3 && numInvalid == 0) {
          confidence = 100;
        } else if (numValid > 0 && numInvalid == 0) {
          confidence = 80;
        } else if (numValid > numInvalid * 10) {
          confidence = 25;
        }
        return confidence == 0 ? null : (0, match_1.default)(det, this, confidence);
      }
    };
    var UTF_32BE = class extends UTF_32 {
      name() {
        return "UTF-32BE";
      }
      getChar(input, index) {
        return (input[index + 0] & 255) << 24 | (input[index + 1] & 255) << 16 | (input[index + 2] & 255) << 8 | input[index + 3] & 255;
      }
    };
    exports.UTF_32BE = UTF_32BE;
    var UTF_32LE = class extends UTF_32 {
      name() {
        return "UTF-32LE";
      }
      getChar(input, index) {
        return (input[index + 3] & 255) << 24 | (input[index + 2] & 255) << 16 | (input[index + 1] & 255) << 8 | input[index + 0] & 255;
      }
    };
    exports.UTF_32LE = UTF_32LE;
  }
});

// ../../../../../../../Workspace/yunfan-reco-1230/products/sheetforge/node_modules/chardet/lib/encoding/mbcs.js
var require_mbcs = __commonJS({
  "../../../../../../../Workspace/yunfan-reco-1230/products/sheetforge/node_modules/chardet/lib/encoding/mbcs.js"(exports) {
    "use strict";
    var __importDefault = exports && exports.__importDefault || function(mod) {
      return mod && mod.__esModule ? mod : { "default": mod };
    };
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.gb_18030 = exports.euc_kr = exports.euc_jp = exports.big5 = exports.sjis = void 0;
    var match_1 = __importDefault(require_match());
    function binarySearch(arr, searchValue) {
      const find = (arr2, searchValue2, left, right) => {
        if (right < left)
          return -1;
        const mid = Math.floor(left + right >>> 1);
        if (searchValue2 > arr2[mid])
          return find(arr2, searchValue2, mid + 1, right);
        if (searchValue2 < arr2[mid])
          return find(arr2, searchValue2, left, mid - 1);
        return mid;
      };
      return find(arr, searchValue, 0, arr.length - 1);
    }
    var IteratedChar = class {
      constructor() {
        this.charValue = 0;
        this.index = 0;
        this.nextIndex = 0;
        this.error = false;
        this.done = false;
      }
      reset() {
        this.charValue = 0;
        this.index = -1;
        this.nextIndex = 0;
        this.error = false;
        this.done = false;
      }
      nextByte(det) {
        if (this.nextIndex >= det.rawLen) {
          this.done = true;
          return -1;
        }
        const byteValue = det.rawInput[this.nextIndex++] & 255;
        return byteValue;
      }
    };
    var mbcs = class {
      constructor() {
        this.commonChars = [];
      }
      name() {
        return "mbcs";
      }
      match(det) {
        let doubleByteCharCount = 0, commonCharCount = 0, badCharCount = 0, totalCharCount = 0, confidence = 0;
        const iter = new IteratedChar();
        detectBlock: {
          for (iter.reset(); this.nextChar(iter, det); ) {
            totalCharCount++;
            if (iter.error) {
              badCharCount++;
            } else {
              const cv = iter.charValue & 4294967295;
              if (cv > 255) {
                doubleByteCharCount++;
                if (this.commonChars != null) {
                  if (binarySearch(this.commonChars, cv) >= 0) {
                    commonCharCount++;
                  }
                }
              }
            }
            if (badCharCount >= 2 && badCharCount * 5 >= doubleByteCharCount) {
              break detectBlock;
            }
          }
          if (doubleByteCharCount <= 10 && badCharCount == 0) {
            if (doubleByteCharCount == 0 && totalCharCount < 10) {
              confidence = 0;
            } else {
              confidence = 10;
            }
            break detectBlock;
          }
          if (doubleByteCharCount < 20 * badCharCount) {
            confidence = 0;
            break detectBlock;
          }
          if (this.commonChars == null) {
            confidence = 30 + doubleByteCharCount - 20 * badCharCount;
            if (confidence > 100) {
              confidence = 100;
            }
          } else {
            const maxVal = Math.log(doubleByteCharCount / 4);
            const scaleFactor = 90 / maxVal;
            confidence = Math.floor(Math.log(commonCharCount + 1) * scaleFactor + 10);
            confidence = Math.min(confidence, 100);
          }
        }
        return confidence == 0 ? null : (0, match_1.default)(det, this, confidence);
      }
      nextChar(_iter, _det) {
        return true;
      }
    };
    var sjis = class extends mbcs {
      constructor() {
        super(...arguments);
        this.commonChars = [
          33088,
          33089,
          33090,
          33093,
          33115,
          33129,
          33130,
          33141,
          33142,
          33440,
          33442,
          33444,
          33449,
          33450,
          33451,
          33453,
          33455,
          33457,
          33459,
          33461,
          33463,
          33469,
          33470,
          33473,
          33476,
          33477,
          33478,
          33480,
          33481,
          33484,
          33485,
          33500,
          33504,
          33511,
          33512,
          33513,
          33514,
          33520,
          33521,
          33601,
          33603,
          33614,
          33615,
          33624,
          33630,
          33634,
          33639,
          33653,
          33654,
          33673,
          33674,
          33675,
          33677,
          33683,
          36502,
          37882,
          38314
        ];
      }
      name() {
        return "Shift_JIS";
      }
      language() {
        return "ja";
      }
      nextChar(iter, det) {
        iter.index = iter.nextIndex;
        iter.error = false;
        const firstByte = iter.charValue = iter.nextByte(det);
        if (firstByte < 0)
          return false;
        if (firstByte <= 127 || firstByte > 160 && firstByte <= 223)
          return true;
        const secondByte = iter.nextByte(det);
        if (secondByte < 0)
          return false;
        iter.charValue = firstByte << 8 | secondByte;
        if (!(secondByte >= 64 && secondByte <= 127 || secondByte >= 128 && secondByte <= 255)) {
          iter.error = true;
        }
        return true;
      }
    };
    exports.sjis = sjis;
    var big5 = class extends mbcs {
      constructor() {
        super(...arguments);
        this.commonChars = [
          41280,
          41281,
          41282,
          41283,
          41287,
          41289,
          41333,
          41334,
          42048,
          42054,
          42055,
          42056,
          42065,
          42068,
          42071,
          42084,
          42090,
          42092,
          42103,
          42147,
          42148,
          42151,
          42177,
          42190,
          42193,
          42207,
          42216,
          42237,
          42304,
          42312,
          42328,
          42345,
          42445,
          42471,
          42583,
          42593,
          42594,
          42600,
          42608,
          42664,
          42675,
          42681,
          42707,
          42715,
          42726,
          42738,
          42816,
          42833,
          42841,
          42970,
          43171,
          43173,
          43181,
          43217,
          43219,
          43236,
          43260,
          43456,
          43474,
          43507,
          43627,
          43706,
          43710,
          43724,
          43772,
          44103,
          44111,
          44208,
          44242,
          44377,
          44745,
          45024,
          45290,
          45423,
          45747,
          45764,
          45935,
          46156,
          46158,
          46412,
          46501,
          46525,
          46544,
          46552,
          46705,
          47085,
          47207,
          47428,
          47832,
          47940,
          48033,
          48593,
          49860,
          50105,
          50240,
          50271
        ];
      }
      name() {
        return "Big5";
      }
      language() {
        return "zh";
      }
      nextChar(iter, det) {
        iter.index = iter.nextIndex;
        iter.error = false;
        const firstByte = iter.charValue = iter.nextByte(det);
        if (firstByte < 0)
          return false;
        if (firstByte <= 127 || firstByte == 255)
          return true;
        const secondByte = iter.nextByte(det);
        if (secondByte < 0)
          return false;
        iter.charValue = iter.charValue << 8 | secondByte;
        if (secondByte < 64 || secondByte == 127 || secondByte == 255)
          iter.error = true;
        return true;
      }
    };
    exports.big5 = big5;
    function eucNextChar(iter, det) {
      iter.index = iter.nextIndex;
      iter.error = false;
      let firstByte = 0;
      let secondByte = 0;
      let thirdByte = 0;
      buildChar: {
        firstByte = iter.charValue = iter.nextByte(det);
        if (firstByte < 0) {
          iter.done = true;
          break buildChar;
        }
        if (firstByte <= 141) {
          break buildChar;
        }
        secondByte = iter.nextByte(det);
        iter.charValue = iter.charValue << 8 | secondByte;
        if (firstByte >= 161 && firstByte <= 254) {
          if (secondByte < 161) {
            iter.error = true;
          }
          break buildChar;
        }
        if (firstByte == 142) {
          if (secondByte < 161) {
            iter.error = true;
          }
          break buildChar;
        }
        if (firstByte == 143) {
          thirdByte = iter.nextByte(det);
          iter.charValue = iter.charValue << 8 | thirdByte;
          if (thirdByte < 161) {
            iter.error = true;
          }
        }
      }
      return iter.done == false;
    }
    var euc_jp = class extends mbcs {
      constructor() {
        super(...arguments);
        this.commonChars = [
          41377,
          41378,
          41379,
          41382,
          41404,
          41418,
          41419,
          41430,
          41431,
          42146,
          42148,
          42150,
          42152,
          42154,
          42155,
          42156,
          42157,
          42159,
          42161,
          42163,
          42165,
          42167,
          42169,
          42171,
          42173,
          42175,
          42176,
          42177,
          42179,
          42180,
          42182,
          42183,
          42184,
          42185,
          42186,
          42187,
          42190,
          42191,
          42192,
          42206,
          42207,
          42209,
          42210,
          42212,
          42216,
          42217,
          42218,
          42219,
          42220,
          42223,
          42226,
          42227,
          42402,
          42403,
          42404,
          42406,
          42407,
          42410,
          42413,
          42415,
          42416,
          42419,
          42421,
          42423,
          42424,
          42425,
          42431,
          42435,
          42438,
          42439,
          42440,
          42441,
          42443,
          42448,
          42453,
          42454,
          42455,
          42462,
          42464,
          42465,
          42469,
          42473,
          42474,
          42475,
          42476,
          42477,
          42483,
          47273,
          47572,
          47854,
          48072,
          48880,
          49079,
          50410,
          50940,
          51133,
          51896,
          51955,
          52188,
          52689
        ];
        this.nextChar = eucNextChar;
      }
      name() {
        return "EUC-JP";
      }
      language() {
        return "ja";
      }
    };
    exports.euc_jp = euc_jp;
    var euc_kr = class extends mbcs {
      constructor() {
        super(...arguments);
        this.commonChars = [
          45217,
          45235,
          45253,
          45261,
          45268,
          45286,
          45293,
          45304,
          45306,
          45308,
          45496,
          45497,
          45511,
          45527,
          45538,
          45994,
          46011,
          46274,
          46287,
          46297,
          46315,
          46501,
          46517,
          46527,
          46535,
          46569,
          46835,
          47023,
          47042,
          47054,
          47270,
          47278,
          47286,
          47288,
          47291,
          47337,
          47531,
          47534,
          47564,
          47566,
          47613,
          47800,
          47822,
          47824,
          47857,
          48103,
          48115,
          48125,
          48301,
          48314,
          48338,
          48374,
          48570,
          48576,
          48579,
          48581,
          48838,
          48840,
          48863,
          48878,
          48888,
          48890,
          49057,
          49065,
          49088,
          49124,
          49131,
          49132,
          49144,
          49319,
          49327,
          49336,
          49338,
          49339,
          49341,
          49351,
          49356,
          49358,
          49359,
          49366,
          49370,
          49381,
          49403,
          49404,
          49572,
          49574,
          49590,
          49622,
          49631,
          49654,
          49656,
          50337,
          50637,
          50862,
          51151,
          51153,
          51154,
          51160,
          51173,
          51373
        ];
        this.nextChar = eucNextChar;
      }
      name() {
        return "EUC-KR";
      }
      language() {
        return "ko";
      }
    };
    exports.euc_kr = euc_kr;
    var gb_18030 = class extends mbcs {
      constructor() {
        super(...arguments);
        this.commonChars = [
          41377,
          41378,
          41379,
          41380,
          41392,
          41393,
          41457,
          41459,
          41889,
          41900,
          41914,
          45480,
          45496,
          45502,
          45755,
          46025,
          46070,
          46323,
          46525,
          46532,
          46563,
          46767,
          46804,
          46816,
          47010,
          47016,
          47037,
          47062,
          47069,
          47284,
          47327,
          47350,
          47531,
          47561,
          47576,
          47610,
          47613,
          47821,
          48039,
          48086,
          48097,
          48122,
          48316,
          48347,
          48382,
          48588,
          48845,
          48861,
          49076,
          49094,
          49097,
          49332,
          49389,
          49611,
          49883,
          50119,
          50396,
          50410,
          50636,
          50935,
          51192,
          51371,
          51403,
          51413,
          51431,
          51663,
          51706,
          51889,
          51893,
          51911,
          51920,
          51926,
          51957,
          51965,
          52460,
          52728,
          52906,
          52932,
          52946,
          52965,
          53173,
          53186,
          53206,
          53442,
          53445,
          53456,
          53460,
          53671,
          53930,
          53938,
          53941,
          53947,
          53972,
          54211,
          54224,
          54269,
          54466,
          54490,
          54754,
          54992
        ];
      }
      name() {
        return "GB18030";
      }
      language() {
        return "zh";
      }
      nextChar(iter, det) {
        iter.index = iter.nextIndex;
        iter.error = false;
        let firstByte = 0;
        let secondByte = 0;
        let thirdByte = 0;
        let fourthByte = 0;
        buildChar: {
          firstByte = iter.charValue = iter.nextByte(det);
          if (firstByte < 0) {
            iter.done = true;
            break buildChar;
          }
          if (firstByte <= 128) {
            break buildChar;
          }
          secondByte = iter.nextByte(det);
          iter.charValue = iter.charValue << 8 | secondByte;
          if (firstByte >= 129 && firstByte <= 254) {
            if (secondByte >= 64 && secondByte <= 126 || secondByte >= 80 && secondByte <= 254) {
              break buildChar;
            }
            if (secondByte >= 48 && secondByte <= 57) {
              thirdByte = iter.nextByte(det);
              if (thirdByte >= 129 && thirdByte <= 254) {
                fourthByte = iter.nextByte(det);
                if (fourthByte >= 48 && fourthByte <= 57) {
                  iter.charValue = iter.charValue << 16 | thirdByte << 8 | fourthByte;
                  break buildChar;
                }
              }
            }
            iter.error = true;
            break buildChar;
          }
        }
        return iter.done == false;
      }
    };
    exports.gb_18030 = gb_18030;
  }
});

// ../../../../../../../Workspace/yunfan-reco-1230/products/sheetforge/node_modules/chardet/lib/encoding/sbcs.js
var require_sbcs = __commonJS({
  "../../../../../../../Workspace/yunfan-reco-1230/products/sheetforge/node_modules/chardet/lib/encoding/sbcs.js"(exports) {
    "use strict";
    var __importDefault = exports && exports.__importDefault || function(mod) {
      return mod && mod.__esModule ? mod : { "default": mod };
    };
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.KOI8_R = exports.windows_874 = exports.windows_1258 = exports.windows_1257 = exports.windows_1256 = exports.windows_1251 = exports.ISO_8859_9 = exports.ISO_8859_8 = exports.ISO_8859_7 = exports.ISO_8859_6 = exports.ISO_8859_5 = exports.ISO_8859_2 = exports.ISO_8859_1 = void 0;
    var match_1 = __importDefault(require_match());
    var N_GRAM_MASK = 16777215;
    var NGramParser = class {
      constructor(theNgramList, theByteMap) {
        this.byteIndex = 0;
        this.ngram = 0;
        this.ngramCount = 0;
        this.hitCount = 0;
        this.spaceChar = 32;
        this.ngramList = theNgramList;
        this.byteMap = theByteMap;
      }
      search(table, value) {
        let index = 0;
        if (table[index + 32] <= value)
          index += 32;
        if (table[index + 16] <= value)
          index += 16;
        if (table[index + 8] <= value)
          index += 8;
        if (table[index + 4] <= value)
          index += 4;
        if (table[index + 2] <= value)
          index += 2;
        if (table[index + 1] <= value)
          index += 1;
        if (table[index] > value)
          index -= 1;
        if (index < 0 || table[index] != value)
          return -1;
        return index;
      }
      lookup(thisNgram) {
        this.ngramCount += 1;
        if (this.search(this.ngramList, thisNgram) >= 0) {
          this.hitCount += 1;
        }
      }
      addByte(b) {
        this.ngram = (this.ngram << 8) + (b & 255) & N_GRAM_MASK;
        this.lookup(this.ngram);
      }
      nextByte(det) {
        if (this.byteIndex >= det.inputLen)
          return -1;
        return det.inputBytes[this.byteIndex++] & 255;
      }
      parse(det, spaceCh) {
        let b, ignoreSpace = false;
        this.spaceChar = spaceCh;
        while ((b = this.nextByte(det)) >= 0) {
          const mb = this.byteMap[b];
          if (mb != 0) {
            if (!(mb == this.spaceChar && ignoreSpace)) {
              this.addByte(mb);
            }
            ignoreSpace = mb == this.spaceChar;
          }
        }
        this.addByte(this.spaceChar);
        const rawPercent = this.hitCount / this.ngramCount;
        if (rawPercent > 0.33)
          return 98;
        return Math.floor(rawPercent * 300);
      }
    };
    var NGramsPlusLang = class {
      constructor(la, ng) {
        this.fLang = la;
        this.fNGrams = ng;
      }
    };
    var isFlatNgrams = (val) => Array.isArray(val) && isFinite(val[0]);
    var sbcs = class {
      constructor() {
        this.spaceChar = 32;
        this.nGramLang = void 0;
      }
      ngrams() {
        return [];
      }
      byteMap() {
        return [];
      }
      name(_input) {
        return "sbcs";
      }
      language() {
        return this.nGramLang;
      }
      match(det) {
        this.nGramLang = void 0;
        const ngrams = this.ngrams();
        if (isFlatNgrams(ngrams)) {
          const parser = new NGramParser(ngrams, this.byteMap());
          const confidence = parser.parse(det, this.spaceChar);
          return confidence <= 0 ? null : (0, match_1.default)(det, this, confidence);
        }
        let bestConfidence = -1;
        for (let i = ngrams.length - 1; i >= 0; i--) {
          const ngl = ngrams[i];
          const parser = new NGramParser(ngl.fNGrams, this.byteMap());
          const confidence = parser.parse(det, this.spaceChar);
          if (confidence > bestConfidence) {
            bestConfidence = confidence;
            this.nGramLang = ngl.fLang;
          }
        }
        return bestConfidence <= 0 ? null : (0, match_1.default)(det, this, bestConfidence);
      }
    };
    var ISO_8859_1 = class extends sbcs {
      byteMap() {
        return [
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          0,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          97,
          98,
          99,
          100,
          101,
          102,
          103,
          104,
          105,
          106,
          107,
          108,
          109,
          110,
          111,
          112,
          113,
          114,
          115,
          116,
          117,
          118,
          119,
          120,
          121,
          122,
          32,
          32,
          32,
          32,
          32,
          32,
          97,
          98,
          99,
          100,
          101,
          102,
          103,
          104,
          105,
          106,
          107,
          108,
          109,
          110,
          111,
          112,
          113,
          114,
          115,
          116,
          117,
          118,
          119,
          120,
          121,
          122,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          170,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          181,
          32,
          32,
          32,
          32,
          186,
          32,
          32,
          32,
          32,
          32,
          224,
          225,
          226,
          227,
          228,
          229,
          230,
          231,
          232,
          233,
          234,
          235,
          236,
          237,
          238,
          239,
          240,
          241,
          242,
          243,
          244,
          245,
          246,
          32,
          248,
          249,
          250,
          251,
          252,
          253,
          254,
          223,
          224,
          225,
          226,
          227,
          228,
          229,
          230,
          231,
          232,
          233,
          234,
          235,
          236,
          237,
          238,
          239,
          240,
          241,
          242,
          243,
          244,
          245,
          246,
          32,
          248,
          249,
          250,
          251,
          252,
          253,
          254,
          255
        ];
      }
      ngrams() {
        return [
          new NGramsPlusLang("da", [
            2122086,
            2122100,
            2122853,
            2123118,
            2123122,
            2123375,
            2123873,
            2124064,
            2125157,
            2125671,
            2126053,
            2126697,
            2126708,
            2126953,
            2127465,
            6383136,
            6385184,
            6385252,
            6386208,
            6386720,
            6579488,
            6579566,
            6579570,
            6579572,
            6627443,
            6644768,
            6644837,
            6647328,
            6647396,
            6648352,
            6648421,
            6648608,
            6648864,
            6713202,
            6776096,
            6776174,
            6776178,
            6907749,
            6908960,
            6909543,
            7038240,
            7039845,
            7103858,
            7104871,
            7105637,
            7169380,
            7234661,
            7234848,
            7235360,
            7235429,
            7300896,
            7302432,
            7303712,
            7398688,
            7479396,
            7479397,
            7479411,
            7496992,
            7566437,
            7610483,
            7628064,
            7628146,
            7629164,
            7759218
          ]),
          new NGramsPlusLang("de", [
            2122094,
            2122101,
            2122341,
            2122849,
            2122853,
            2122857,
            2123113,
            2123621,
            2123873,
            2124142,
            2125161,
            2126691,
            2126693,
            2127214,
            2127461,
            2127471,
            2127717,
            2128501,
            6448498,
            6514720,
            6514789,
            6514804,
            6578547,
            6579566,
            6579570,
            6580581,
            6627428,
            6627443,
            6646126,
            6646132,
            6647328,
            6648352,
            6648608,
            6776174,
            6841710,
            6845472,
            6906728,
            6907168,
            6909472,
            6909541,
            6911008,
            7104867,
            7105637,
            7217249,
            7217252,
            7217267,
            7234592,
            7234661,
            7234848,
            7235360,
            7235429,
            7238757,
            7479396,
            7496805,
            7497065,
            7562088,
            7566437,
            7610468,
            7628064,
            7628142,
            7628146,
            7695972,
            7695975,
            7759218
          ]),
          new NGramsPlusLang("en", [
            2122016,
            2122094,
            2122341,
            2122607,
            2123375,
            2123873,
            2123877,
            2124142,
            2125153,
            2125670,
            2125938,
            2126437,
            2126689,
            2126708,
            2126952,
            2126959,
            2127720,
            6383972,
            6384672,
            6385184,
            6385252,
            6386464,
            6386720,
            6386789,
            6386793,
            6561889,
            6561908,
            6627425,
            6627443,
            6627444,
            6644768,
            6647412,
            6648352,
            6648608,
            6713202,
            6840692,
            6841632,
            6841714,
            6906912,
            6909472,
            6909543,
            6909806,
            6910752,
            7217249,
            7217268,
            7234592,
            7235360,
            7238688,
            7300640,
            7302688,
            7303712,
            7496992,
            7500576,
            7544929,
            7544948,
            7561577,
            7566368,
            7610484,
            7628146,
            7628897,
            7628901,
            7629167,
            7630624,
            7631648
          ]),
          new NGramsPlusLang("es", [
            2122016,
            2122593,
            2122607,
            2122853,
            2123116,
            2123118,
            2123123,
            2124142,
            2124897,
            2124911,
            2125921,
            2125935,
            2125938,
            2126197,
            2126437,
            2126693,
            2127214,
            2128160,
            6365283,
            6365284,
            6365285,
            6365292,
            6365296,
            6382441,
            6382703,
            6384672,
            6386208,
            6386464,
            6515187,
            6516590,
            6579488,
            6579564,
            6582048,
            6627428,
            6627429,
            6627436,
            6646816,
            6647328,
            6647412,
            6648608,
            6648692,
            6907246,
            6943598,
            7102752,
            7106419,
            7217253,
            7238757,
            7282788,
            7282789,
            7302688,
            7303712,
            7303968,
            7364978,
            7435621,
            7495968,
            7497075,
            7544932,
            7544933,
            7544944,
            7562528,
            7628064,
            7630624,
            7693600,
            15953440
          ]),
          new NGramsPlusLang("fr", [
            2122101,
            2122607,
            2122849,
            2122853,
            2122869,
            2123118,
            2123124,
            2124897,
            2124901,
            2125921,
            2125935,
            2125938,
            2126197,
            2126693,
            2126703,
            2127214,
            2154528,
            6385268,
            6386793,
            6513952,
            6516590,
            6579488,
            6579571,
            6583584,
            6627425,
            6627427,
            6627428,
            6627429,
            6627436,
            6627440,
            6627443,
            6647328,
            6647412,
            6648352,
            6648608,
            6648864,
            6649202,
            6909806,
            6910752,
            6911008,
            7102752,
            7103776,
            7103859,
            7169390,
            7217252,
            7234848,
            7238432,
            7238688,
            7302688,
            7302772,
            7304562,
            7435621,
            7479404,
            7496992,
            7544929,
            7544932,
            7544933,
            7544940,
            7544944,
            7610468,
            7628064,
            7629167,
            7693600,
            7696928
          ]),
          new NGramsPlusLang("it", [
            2122092,
            2122600,
            2122607,
            2122853,
            2122857,
            2123040,
            2124140,
            2124142,
            2124897,
            2125925,
            2125938,
            2127214,
            6365283,
            6365284,
            6365296,
            6365299,
            6386799,
            6514789,
            6516590,
            6579564,
            6580512,
            6627425,
            6627427,
            6627428,
            6627433,
            6627436,
            6627440,
            6627443,
            6646816,
            6646892,
            6647412,
            6648352,
            6841632,
            6889569,
            6889571,
            6889572,
            6889587,
            6906144,
            6908960,
            6909472,
            6909806,
            7102752,
            7103776,
            7104800,
            7105633,
            7234848,
            7235872,
            7237408,
            7238757,
            7282785,
            7282788,
            7282793,
            7282803,
            7302688,
            7302757,
            7366002,
            7495968,
            7496992,
            7563552,
            7627040,
            7628064,
            7629088,
            7630624,
            8022383
          ]),
          new NGramsPlusLang("nl", [
            2122092,
            2122341,
            2122849,
            2122853,
            2122857,
            2123109,
            2123118,
            2123621,
            2123877,
            2124142,
            2125153,
            2125157,
            2125680,
            2126949,
            2127457,
            2127461,
            2127471,
            2127717,
            2128489,
            6381934,
            6381938,
            6385184,
            6385252,
            6386208,
            6386720,
            6514804,
            6579488,
            6579566,
            6579570,
            6627426,
            6627446,
            6645102,
            6645106,
            6647328,
            6648352,
            6648435,
            6648864,
            6776174,
            6841716,
            6907168,
            6909472,
            6909543,
            6910752,
            7217250,
            7217252,
            7217253,
            7217256,
            7217263,
            7217270,
            7234661,
            7235360,
            7302756,
            7303026,
            7303200,
            7303712,
            7562088,
            7566437,
            7610468,
            7628064,
            7628142,
            7628146,
            7758190,
            7759218,
            7761775
          ]),
          new NGramsPlusLang("no", [
            2122100,
            2122102,
            2122853,
            2123118,
            2123122,
            2123375,
            2123873,
            2124064,
            2125157,
            2125671,
            2126053,
            2126693,
            2126699,
            2126703,
            2126708,
            2126953,
            2127465,
            2155808,
            6385252,
            6386208,
            6386720,
            6579488,
            6579566,
            6579572,
            6627443,
            6644768,
            6647328,
            6647397,
            6648352,
            6648421,
            6648864,
            6648948,
            6713202,
            6776174,
            6908779,
            6908960,
            6909543,
            7038240,
            7039845,
            7103776,
            7105637,
            7169380,
            7169390,
            7217267,
            7234848,
            7235360,
            7235429,
            7237221,
            7300896,
            7302432,
            7303712,
            7398688,
            7479411,
            7496992,
            7565165,
            7566437,
            7610483,
            7628064,
            7628142,
            7628146,
            7629164,
            7631904,
            7631973,
            7759218
          ]),
          new NGramsPlusLang("pt", [
            2122016,
            2122607,
            2122849,
            2122853,
            2122863,
            2123040,
            2123123,
            2125153,
            2125423,
            2125600,
            2125921,
            2125935,
            2125938,
            2126197,
            2126437,
            2126693,
            2127213,
            6365281,
            6365283,
            6365284,
            6365296,
            6382693,
            6382703,
            6384672,
            6386208,
            6386273,
            6386464,
            6516589,
            6516590,
            6578464,
            6579488,
            6582048,
            6582131,
            6627425,
            6627428,
            6647072,
            6647412,
            6648608,
            6648692,
            6906144,
            6906721,
            7169390,
            7238757,
            7238767,
            7282785,
            7282787,
            7282788,
            7282789,
            7282800,
            7303968,
            7364978,
            7435621,
            7495968,
            7497075,
            7544929,
            7544932,
            7544933,
            7544944,
            7566433,
            7628064,
            7630624,
            7693600,
            14905120,
            15197039
          ]),
          new NGramsPlusLang("sv", [
            2122100,
            2122102,
            2122853,
            2123118,
            2123510,
            2123873,
            2124064,
            2124142,
            2124655,
            2125157,
            2125667,
            2126053,
            2126699,
            2126703,
            2126708,
            2126953,
            2127457,
            2127465,
            2155634,
            6382693,
            6385184,
            6385252,
            6386208,
            6386804,
            6514720,
            6579488,
            6579566,
            6579570,
            6579572,
            6644768,
            6647328,
            6648352,
            6648864,
            6747762,
            6776174,
            6909036,
            6909543,
            7037216,
            7105568,
            7169380,
            7217267,
            7233824,
            7234661,
            7235360,
            7235429,
            7235950,
            7299944,
            7302432,
            7302688,
            7398688,
            7479393,
            7479411,
            7495968,
            7564129,
            7565165,
            7610483,
            7627040,
            7628064,
            7628146,
            7629164,
            7631904,
            7758194,
            14971424,
            16151072
          ])
        ];
      }
      name(input) {
        return input && input.c1Bytes ? "windows-1252" : "ISO-8859-1";
      }
    };
    exports.ISO_8859_1 = ISO_8859_1;
    var ISO_8859_2 = class extends sbcs {
      byteMap() {
        return [
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          0,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          97,
          98,
          99,
          100,
          101,
          102,
          103,
          104,
          105,
          106,
          107,
          108,
          109,
          110,
          111,
          112,
          113,
          114,
          115,
          116,
          117,
          118,
          119,
          120,
          121,
          122,
          32,
          32,
          32,
          32,
          32,
          32,
          97,
          98,
          99,
          100,
          101,
          102,
          103,
          104,
          105,
          106,
          107,
          108,
          109,
          110,
          111,
          112,
          113,
          114,
          115,
          116,
          117,
          118,
          119,
          120,
          121,
          122,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          177,
          32,
          179,
          32,
          181,
          182,
          32,
          32,
          185,
          186,
          187,
          188,
          32,
          190,
          191,
          32,
          177,
          32,
          179,
          32,
          181,
          182,
          183,
          32,
          185,
          186,
          187,
          188,
          32,
          190,
          191,
          224,
          225,
          226,
          227,
          228,
          229,
          230,
          231,
          232,
          233,
          234,
          235,
          236,
          237,
          238,
          239,
          240,
          241,
          242,
          243,
          244,
          245,
          246,
          32,
          248,
          249,
          250,
          251,
          252,
          253,
          254,
          223,
          224,
          225,
          226,
          227,
          228,
          229,
          230,
          231,
          232,
          233,
          234,
          235,
          236,
          237,
          238,
          239,
          240,
          241,
          242,
          243,
          244,
          245,
          246,
          32,
          248,
          249,
          250,
          251,
          252,
          253,
          254,
          32
        ];
      }
      ngrams() {
        return [
          new NGramsPlusLang("cs", [
            2122016,
            2122361,
            2122863,
            2124389,
            2125409,
            2125413,
            2125600,
            2125668,
            2125935,
            2125938,
            2126072,
            2126447,
            2126693,
            2126703,
            2126708,
            2126959,
            2127392,
            2127481,
            2128481,
            6365296,
            6513952,
            6514720,
            6627440,
            6627443,
            6627446,
            6647072,
            6647533,
            6844192,
            6844260,
            6910836,
            6972704,
            7042149,
            7103776,
            7104800,
            7233824,
            7268640,
            7269408,
            7269664,
            7282800,
            7300206,
            7301737,
            7304052,
            7304480,
            7304801,
            7368548,
            7368554,
            7369327,
            7403621,
            7562528,
            7565173,
            7566433,
            7566441,
            7566446,
            7628146,
            7630573,
            7630624,
            7676016,
            12477728,
            14773997,
            15296623,
            15540336,
            15540339,
            15559968,
            16278884
          ]),
          new NGramsPlusLang("hu", [
            2122016,
            2122106,
            2122341,
            2123111,
            2123116,
            2123365,
            2123873,
            2123887,
            2124147,
            2124645,
            2124649,
            2124790,
            2124901,
            2125153,
            2125157,
            2125161,
            2125413,
            2126714,
            2126949,
            2156915,
            6365281,
            6365291,
            6365293,
            6365299,
            6384416,
            6385184,
            6388256,
            6447470,
            6448494,
            6645625,
            6646560,
            6646816,
            6646885,
            6647072,
            6647328,
            6648421,
            6648864,
            6648933,
            6648948,
            6781216,
            6844263,
            6909556,
            6910752,
            7020641,
            7075450,
            7169383,
            7170414,
            7217249,
            7233899,
            7234923,
            7234925,
            7238688,
            7300985,
            7544929,
            7567973,
            7567988,
            7568097,
            7596391,
            7610465,
            7631904,
            7659891,
            8021362,
            14773792,
            15299360
          ]),
          new NGramsPlusLang("pl", [
            2122618,
            2122863,
            2124064,
            2124389,
            2124655,
            2125153,
            2125161,
            2125409,
            2125417,
            2125668,
            2125935,
            2125938,
            2126697,
            2127648,
            2127721,
            2127737,
            2128416,
            2128481,
            6365296,
            6365303,
            6385257,
            6514720,
            6519397,
            6519417,
            6582048,
            6584937,
            6627440,
            6627443,
            6627447,
            6627450,
            6645615,
            6646304,
            6647072,
            6647401,
            6778656,
            6906144,
            6907168,
            6907242,
            7037216,
            7039264,
            7039333,
            7170405,
            7233824,
            7235937,
            7235941,
            7282800,
            7305057,
            7305065,
            7368556,
            7369313,
            7369327,
            7369338,
            7502437,
            7502457,
            7563754,
            7564137,
            7566433,
            7825765,
            7955304,
            7957792,
            8021280,
            8022373,
            8026400,
            15955744
          ]),
          new NGramsPlusLang("ro", [
            2122016,
            2122083,
            2122593,
            2122597,
            2122607,
            2122613,
            2122853,
            2122857,
            2124897,
            2125153,
            2125925,
            2125938,
            2126693,
            2126819,
            2127214,
            2144873,
            2158190,
            6365283,
            6365284,
            6386277,
            6386720,
            6386789,
            6386976,
            6513010,
            6516590,
            6518048,
            6546208,
            6579488,
            6627425,
            6627427,
            6627428,
            6627440,
            6627443,
            6644e3,
            6646048,
            6646885,
            6647412,
            6648692,
            6889569,
            6889571,
            6889572,
            6889584,
            6907168,
            6908192,
            6909472,
            7102752,
            7103776,
            7106418,
            7107945,
            7234848,
            7238770,
            7303712,
            7365998,
            7496992,
            7497057,
            7501088,
            7594784,
            7628064,
            7631477,
            7660320,
            7694624,
            7695392,
            12216608,
            15625760
          ])
        ];
      }
      name(det) {
        return det && det.c1Bytes ? "windows-1250" : "ISO-8859-2";
      }
    };
    exports.ISO_8859_2 = ISO_8859_2;
    var ISO_8859_5 = class extends sbcs {
      byteMap() {
        return [
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          0,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          97,
          98,
          99,
          100,
          101,
          102,
          103,
          104,
          105,
          106,
          107,
          108,
          109,
          110,
          111,
          112,
          113,
          114,
          115,
          116,
          117,
          118,
          119,
          120,
          121,
          122,
          32,
          32,
          32,
          32,
          32,
          32,
          97,
          98,
          99,
          100,
          101,
          102,
          103,
          104,
          105,
          106,
          107,
          108,
          109,
          110,
          111,
          112,
          113,
          114,
          115,
          116,
          117,
          118,
          119,
          120,
          121,
          122,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          241,
          242,
          243,
          244,
          245,
          246,
          247,
          248,
          249,
          250,
          251,
          252,
          32,
          254,
          255,
          208,
          209,
          210,
          211,
          212,
          213,
          214,
          215,
          216,
          217,
          218,
          219,
          220,
          221,
          222,
          223,
          224,
          225,
          226,
          227,
          228,
          229,
          230,
          231,
          232,
          233,
          234,
          235,
          236,
          237,
          238,
          239,
          208,
          209,
          210,
          211,
          212,
          213,
          214,
          215,
          216,
          217,
          218,
          219,
          220,
          221,
          222,
          223,
          224,
          225,
          226,
          227,
          228,
          229,
          230,
          231,
          232,
          233,
          234,
          235,
          236,
          237,
          238,
          239,
          32,
          241,
          242,
          243,
          244,
          245,
          246,
          247,
          248,
          249,
          250,
          251,
          252,
          32,
          254,
          255
        ];
      }
      ngrams() {
        return [
          2150944,
          2151134,
          2151646,
          2152400,
          2152480,
          2153168,
          2153182,
          2153936,
          2153941,
          2154193,
          2154462,
          2154464,
          2154704,
          2154974,
          2154978,
          2155230,
          2156514,
          2158050,
          13688280,
          13689580,
          13884960,
          14015468,
          14015960,
          14016994,
          14017056,
          14164191,
          14210336,
          14211104,
          14216992,
          14407133,
          14407712,
          14413021,
          14536736,
          14538016,
          14538965,
          14538991,
          14540320,
          14540498,
          14557394,
          14557407,
          14557409,
          14602784,
          14602960,
          14603230,
          14604576,
          14605292,
          14605344,
          14606818,
          14671579,
          14672085,
          14672088,
          14672094,
          14733522,
          14734804,
          14803664,
          14803666,
          14803672,
          14806816,
          14865883,
          14868e3,
          14868192,
          14871584,
          15196894,
          15459616
        ];
      }
      name() {
        return "ISO-8859-5";
      }
      language() {
        return "ru";
      }
    };
    exports.ISO_8859_5 = ISO_8859_5;
    var ISO_8859_6 = class extends sbcs {
      byteMap() {
        return [
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          0,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          97,
          98,
          99,
          100,
          101,
          102,
          103,
          104,
          105,
          106,
          107,
          108,
          109,
          110,
          111,
          112,
          113,
          114,
          115,
          116,
          117,
          118,
          119,
          120,
          121,
          122,
          32,
          32,
          32,
          32,
          32,
          32,
          97,
          98,
          99,
          100,
          101,
          102,
          103,
          104,
          105,
          106,
          107,
          108,
          109,
          110,
          111,
          112,
          113,
          114,
          115,
          116,
          117,
          118,
          119,
          120,
          121,
          122,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          193,
          194,
          195,
          196,
          197,
          198,
          199,
          200,
          201,
          202,
          203,
          204,
          205,
          206,
          207,
          208,
          209,
          210,
          211,
          212,
          213,
          214,
          215,
          216,
          217,
          218,
          32,
          32,
          32,
          32,
          32,
          224,
          225,
          226,
          227,
          228,
          229,
          230,
          231,
          232,
          233,
          234,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32
        ];
      }
      ngrams() {
        return [
          2148324,
          2148326,
          2148551,
          2152932,
          2154986,
          2155748,
          2156006,
          2156743,
          13050055,
          13091104,
          13093408,
          13095200,
          13100064,
          13100227,
          13100231,
          13100232,
          13100234,
          13100236,
          13100237,
          13100239,
          13100243,
          13100249,
          13100258,
          13100261,
          13100264,
          13100266,
          13100320,
          13100576,
          13100746,
          13115591,
          13181127,
          13181153,
          13181156,
          13181157,
          13181160,
          13246663,
          13574343,
          13617440,
          13705415,
          13748512,
          13836487,
          14229703,
          14279913,
          14805536,
          14950599,
          14993696,
          15001888,
          15002144,
          15016135,
          15058720,
          15059232,
          15066656,
          15081671,
          15147207,
          15189792,
          15255524,
          15263264,
          15278279,
          15343815,
          15343845,
          15343848,
          15386912,
          15388960,
          15394336
        ];
      }
      name() {
        return "ISO-8859-6";
      }
      language() {
        return "ar";
      }
    };
    exports.ISO_8859_6 = ISO_8859_6;
    var ISO_8859_7 = class extends sbcs {
      byteMap() {
        return [
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          0,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          97,
          98,
          99,
          100,
          101,
          102,
          103,
          104,
          105,
          106,
          107,
          108,
          109,
          110,
          111,
          112,
          113,
          114,
          115,
          116,
          117,
          118,
          119,
          120,
          121,
          122,
          32,
          32,
          32,
          32,
          32,
          32,
          97,
          98,
          99,
          100,
          101,
          102,
          103,
          104,
          105,
          106,
          107,
          108,
          109,
          110,
          111,
          112,
          113,
          114,
          115,
          116,
          117,
          118,
          119,
          120,
          121,
          122,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          161,
          162,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          220,
          32,
          221,
          222,
          223,
          32,
          252,
          32,
          253,
          254,
          192,
          225,
          226,
          227,
          228,
          229,
          230,
          231,
          232,
          233,
          234,
          235,
          236,
          237,
          238,
          239,
          240,
          241,
          32,
          243,
          244,
          245,
          246,
          247,
          248,
          249,
          250,
          251,
          220,
          221,
          222,
          223,
          224,
          225,
          226,
          227,
          228,
          229,
          230,
          231,
          232,
          233,
          234,
          235,
          236,
          237,
          238,
          239,
          240,
          241,
          242,
          243,
          244,
          245,
          246,
          247,
          248,
          249,
          250,
          251,
          252,
          253,
          254,
          32
        ];
      }
      ngrams() {
        return [
          2154989,
          2154992,
          2155497,
          2155753,
          2156016,
          2156320,
          2157281,
          2157797,
          2158049,
          2158368,
          2158817,
          2158831,
          2158833,
          2159604,
          2159605,
          2159847,
          2159855,
          14672160,
          14754017,
          14754036,
          14805280,
          14806304,
          14807292,
          14807584,
          14936545,
          15067424,
          15069728,
          15147252,
          15199520,
          15200800,
          15278324,
          15327520,
          15330014,
          15331872,
          15393257,
          15393268,
          15525152,
          15540449,
          15540453,
          15540464,
          15589664,
          15725088,
          15725856,
          15790069,
          15790575,
          15793184,
          15868129,
          15868133,
          15868138,
          15868144,
          15868148,
          15983904,
          15984416,
          15987951,
          16048416,
          16048617,
          16050157,
          16050162,
          16050666,
          16052e3,
          16052213,
          16054765,
          16379168,
          16706848
        ];
      }
      name(det) {
        return det && det.c1Bytes ? "windows-1253" : "ISO-8859-7";
      }
      language() {
        return "el";
      }
    };
    exports.ISO_8859_7 = ISO_8859_7;
    var ISO_8859_8 = class extends sbcs {
      byteMap() {
        return [
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          0,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          97,
          98,
          99,
          100,
          101,
          102,
          103,
          104,
          105,
          106,
          107,
          108,
          109,
          110,
          111,
          112,
          113,
          114,
          115,
          116,
          117,
          118,
          119,
          120,
          121,
          122,
          32,
          32,
          32,
          32,
          32,
          32,
          97,
          98,
          99,
          100,
          101,
          102,
          103,
          104,
          105,
          106,
          107,
          108,
          109,
          110,
          111,
          112,
          113,
          114,
          115,
          116,
          117,
          118,
          119,
          120,
          121,
          122,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          181,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          224,
          225,
          226,
          227,
          228,
          229,
          230,
          231,
          232,
          233,
          234,
          235,
          236,
          237,
          238,
          239,
          240,
          241,
          242,
          243,
          244,
          245,
          246,
          247,
          248,
          249,
          250,
          32,
          32,
          32,
          32,
          32
        ];
      }
      ngrams() {
        return [
          new NGramsPlusLang("he", [
            2154725,
            2154727,
            2154729,
            2154746,
            2154985,
            2154990,
            2155744,
            2155749,
            2155753,
            2155758,
            2155762,
            2155769,
            2155770,
            2157792,
            2157796,
            2158304,
            2159340,
            2161132,
            14744096,
            14950624,
            14950625,
            14950628,
            14950636,
            14950638,
            14950649,
            15001056,
            15065120,
            15068448,
            15068960,
            15071264,
            15071776,
            15278308,
            15328288,
            15328762,
            15329773,
            15330592,
            15331104,
            15333408,
            15333920,
            15474912,
            15474916,
            15523872,
            15524896,
            15540448,
            15540449,
            15540452,
            15540460,
            15540462,
            15540473,
            15655968,
            15671524,
            15787040,
            15788320,
            15788525,
            15920160,
            16261348,
            16312813,
            16378912,
            16392416,
            16392417,
            16392420,
            16392428,
            16392430,
            16392441
          ]),
          new NGramsPlusLang("he", [
            2154725,
            2154732,
            2155753,
            2155756,
            2155758,
            2155760,
            2157040,
            2157810,
            2157817,
            2158053,
            2158057,
            2158565,
            2158569,
            2160869,
            2160873,
            2161376,
            2161381,
            2161385,
            14688484,
            14688492,
            14688493,
            14688506,
            14738464,
            14738916,
            14740512,
            14741024,
            14754020,
            14754029,
            14754042,
            14950628,
            14950633,
            14950636,
            14950637,
            14950639,
            14950648,
            14950650,
            15002656,
            15065120,
            15066144,
            15196192,
            15327264,
            15327520,
            15328288,
            15474916,
            15474925,
            15474938,
            15528480,
            15530272,
            15591913,
            15591920,
            15591928,
            15605988,
            15605997,
            15606010,
            15655200,
            15655968,
            15918112,
            16326884,
            16326893,
            16326906,
            16376864,
            16441376,
            16442400,
            16442857
          ])
        ];
      }
      name(det) {
        return det && det.c1Bytes ? "windows-1255" : "ISO-8859-8";
      }
      language() {
        return "he";
      }
    };
    exports.ISO_8859_8 = ISO_8859_8;
    var ISO_8859_9 = class extends sbcs {
      byteMap() {
        return [
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          0,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          97,
          98,
          99,
          100,
          101,
          102,
          103,
          104,
          105,
          106,
          107,
          108,
          109,
          110,
          111,
          112,
          113,
          114,
          115,
          116,
          117,
          118,
          119,
          120,
          121,
          122,
          32,
          32,
          32,
          32,
          32,
          32,
          97,
          98,
          99,
          100,
          101,
          102,
          103,
          104,
          105,
          106,
          107,
          108,
          109,
          110,
          111,
          112,
          113,
          114,
          115,
          116,
          117,
          118,
          119,
          120,
          121,
          122,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          170,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          181,
          32,
          32,
          32,
          32,
          186,
          32,
          32,
          32,
          32,
          32,
          224,
          225,
          226,
          227,
          228,
          229,
          230,
          231,
          232,
          233,
          234,
          235,
          236,
          237,
          238,
          239,
          240,
          241,
          242,
          243,
          244,
          245,
          246,
          32,
          248,
          249,
          250,
          251,
          252,
          105,
          254,
          223,
          224,
          225,
          226,
          227,
          228,
          229,
          230,
          231,
          232,
          233,
          234,
          235,
          236,
          237,
          238,
          239,
          240,
          241,
          242,
          243,
          244,
          245,
          246,
          32,
          248,
          249,
          250,
          251,
          252,
          253,
          254,
          255
        ];
      }
      ngrams() {
        return [
          2122337,
          2122345,
          2122357,
          2122849,
          2122853,
          2123621,
          2123873,
          2124140,
          2124641,
          2124655,
          2125153,
          2125676,
          2126689,
          2126945,
          2127461,
          2128225,
          6365282,
          6384416,
          6384737,
          6384993,
          6385184,
          6385405,
          6386208,
          6386273,
          6386429,
          6386685,
          6388065,
          6449522,
          6578464,
          6579488,
          6580512,
          6627426,
          6627435,
          6644841,
          6647328,
          6648352,
          6648425,
          6648681,
          6909029,
          6909472,
          6909545,
          6910496,
          7102830,
          7102834,
          7103776,
          7103858,
          7217249,
          7217250,
          7217259,
          7234657,
          7234661,
          7234848,
          7235872,
          7235950,
          7273760,
          7498094,
          7535982,
          7759136,
          7954720,
          7958386,
          16608800,
          16608868,
          16609021,
          16642301
        ];
      }
      name(det) {
        return det && det.c1Bytes ? "windows-1254" : "ISO-8859-9";
      }
      language() {
        return "tr";
      }
    };
    exports.ISO_8859_9 = ISO_8859_9;
    var windows_1251 = class extends sbcs {
      byteMap() {
        return [
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          0,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          97,
          98,
          99,
          100,
          101,
          102,
          103,
          104,
          105,
          106,
          107,
          108,
          109,
          110,
          111,
          112,
          113,
          114,
          115,
          116,
          117,
          118,
          119,
          120,
          121,
          122,
          32,
          32,
          32,
          32,
          32,
          32,
          97,
          98,
          99,
          100,
          101,
          102,
          103,
          104,
          105,
          106,
          107,
          108,
          109,
          110,
          111,
          112,
          113,
          114,
          115,
          116,
          117,
          118,
          119,
          120,
          121,
          122,
          32,
          32,
          32,
          32,
          32,
          144,
          131,
          32,
          131,
          32,
          32,
          32,
          32,
          32,
          32,
          154,
          32,
          156,
          157,
          158,
          159,
          144,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          154,
          32,
          156,
          157,
          158,
          159,
          32,
          162,
          162,
          188,
          32,
          180,
          32,
          32,
          184,
          32,
          186,
          32,
          32,
          32,
          32,
          191,
          32,
          32,
          179,
          179,
          180,
          181,
          32,
          32,
          184,
          32,
          186,
          32,
          188,
          190,
          190,
          191,
          224,
          225,
          226,
          227,
          228,
          229,
          230,
          231,
          232,
          233,
          234,
          235,
          236,
          237,
          238,
          239,
          240,
          241,
          242,
          243,
          244,
          245,
          246,
          247,
          248,
          249,
          250,
          251,
          252,
          253,
          254,
          255,
          224,
          225,
          226,
          227,
          228,
          229,
          230,
          231,
          232,
          233,
          234,
          235,
          236,
          237,
          238,
          239,
          240,
          241,
          242,
          243,
          244,
          245,
          246,
          247,
          248,
          249,
          250,
          251,
          252,
          253,
          254,
          255
        ];
      }
      ngrams() {
        return [
          2155040,
          2155246,
          2155758,
          2156512,
          2156576,
          2157280,
          2157294,
          2158048,
          2158053,
          2158305,
          2158574,
          2158576,
          2158816,
          2159086,
          2159090,
          2159342,
          2160626,
          2162162,
          14740968,
          14742268,
          14937632,
          15068156,
          15068648,
          15069682,
          15069728,
          15212783,
          15263008,
          15263776,
          15269664,
          15459821,
          15460384,
          15465709,
          15589408,
          15590688,
          15591653,
          15591679,
          15592992,
          15593186,
          15605986,
          15605999,
          15606001,
          15655456,
          15655648,
          15655918,
          15657248,
          15657980,
          15658016,
          15659506,
          15724267,
          15724773,
          15724776,
          15724782,
          15786210,
          15787492,
          15856352,
          15856354,
          15856360,
          15859488,
          15918571,
          15920672,
          15920880,
          15924256,
          16249582,
          16512288
        ];
      }
      name() {
        return "windows-1251";
      }
      language() {
        return "ru";
      }
    };
    exports.windows_1251 = windows_1251;
    var windows_1256 = class extends sbcs {
      byteMap() {
        return [
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          0,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          97,
          98,
          99,
          100,
          101,
          102,
          103,
          104,
          105,
          106,
          107,
          108,
          109,
          110,
          111,
          112,
          113,
          114,
          115,
          116,
          117,
          118,
          119,
          120,
          121,
          122,
          32,
          32,
          32,
          32,
          32,
          32,
          97,
          98,
          99,
          100,
          101,
          102,
          103,
          104,
          105,
          106,
          107,
          108,
          109,
          110,
          111,
          112,
          113,
          114,
          115,
          116,
          117,
          118,
          119,
          120,
          121,
          122,
          32,
          32,
          32,
          32,
          32,
          32,
          129,
          32,
          131,
          32,
          32,
          32,
          32,
          136,
          32,
          138,
          32,
          156,
          141,
          142,
          143,
          144,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          152,
          32,
          154,
          32,
          156,
          32,
          32,
          159,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          170,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          181,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          192,
          193,
          194,
          195,
          196,
          197,
          198,
          199,
          200,
          201,
          202,
          203,
          204,
          205,
          206,
          207,
          208,
          209,
          210,
          211,
          212,
          213,
          214,
          32,
          216,
          217,
          218,
          219,
          220,
          221,
          222,
          223,
          224,
          225,
          226,
          227,
          228,
          229,
          230,
          231,
          232,
          233,
          234,
          235,
          236,
          237,
          238,
          239,
          32,
          32,
          32,
          32,
          244,
          32,
          32,
          32,
          32,
          249,
          32,
          251,
          252,
          32,
          32,
          255
        ];
      }
      ngrams() {
        return [
          2148321,
          2148324,
          2148551,
          2153185,
          2153965,
          2154977,
          2155492,
          2156231,
          13050055,
          13091104,
          13093408,
          13095200,
          13099296,
          13099459,
          13099463,
          13099464,
          13099466,
          13099468,
          13099469,
          13099471,
          13099475,
          13099482,
          13099486,
          13099491,
          13099494,
          13099501,
          13099808,
          13100064,
          13100234,
          13115591,
          13181127,
          13181149,
          13181153,
          13181155,
          13181158,
          13246663,
          13574343,
          13617440,
          13705415,
          13748512,
          13836487,
          14295239,
          14344684,
          14544160,
          14753991,
          14797088,
          14806048,
          14806304,
          14885063,
          14927648,
          14928160,
          14935072,
          14950599,
          15016135,
          15058720,
          15124449,
          15131680,
          15474887,
          15540423,
          15540451,
          15540454,
          15583520,
          15585568,
          15590432
        ];
      }
      name() {
        return "windows-1256";
      }
      language() {
        return "ar";
      }
    };
    exports.windows_1256 = windows_1256;
    var windows_1257 = class extends sbcs {
      match(det) {
        return det.inputBytes.some((byte) => byte >= 128) ? super.match(det) : null;
      }
      byteMap() {
        const byteMap = new Array(256).fill(32);
        byteMap[39] = 0;
        for (let i = 65; i <= 90; i++)
          byteMap[i] = i + 32;
        for (let i = 97; i <= 122; i++)
          byteMap[i] = i;
        byteMap[142] = 142;
        byteMap[168] = byteMap[184] = 184;
        byteMap[170] = byteMap[186] = 186;
        byteMap[175] = byteMap[191] = 191;
        byteMap[181] = 181;
        for (let i = 192; i <= 214; i++)
          byteMap[i] = i + 32;
        for (let i = 216; i <= 222; i++)
          byteMap[i] = i + 32;
        byteMap[223] = 223;
        for (let i = 224; i <= 246; i++)
          byteMap[i] = i;
        for (let i = 248; i <= 254; i++)
          byteMap[i] = i;
        return byteMap;
      }
      ngrams() {
        return [
          new NGramsPlusLang("et", [
            2122090,
            2122098,
            2123109,
            2124135,
            2124385,
            2124641,
            2124645,
            2124649,
            2124655,
            2124661,
            2124897,
            2125417,
            2125678,
            2126441,
            2126693,
            2126949,
            6365281,
            6365290,
            6365291,
            6365292,
            6382112,
            6382624,
            6384499,
            6386549,
            6386785,
            6387297,
            6561908,
            6578464,
            6583667,
            6627435,
            6627443,
            6645100,
            6645107,
            6646816,
            6646885,
            6646900,
            6648608,
            6648692,
            6889579,
            6906912,
            6910570,
            6910752,
            6971680,
            7037299,
            7038309,
            7039346,
            7040879,
            7041893,
            7041908,
            7104875,
            7107616,
            7544929,
            7544939,
            7562528,
            7562604,
            7566437,
            7566441,
            7566708,
            7627115,
            7627124,
            7629088,
            7697184,
            7697253,
            7697505
          ]),
          new NGramsPlusLang("lv", [
            2122098,
            2122601,
            2122849,
            2124146,
            2124154,
            2124897,
            2125282,
            2125921,
            2125938,
            2126433,
            2126689,
            2126699,
            2126949,
            2127214,
            2127457,
            6365289,
            6365301,
            6365302,
            6382185,
            6383904,
            6384499,
            6384751,
            6385778,
            6386293,
            6386464,
            6386806,
            6449509,
            6452512,
            6515052,
            6515060,
            6578464,
            6578546,
            6583584,
            6584864,
            6644850,
            6646123,
            6646643,
            6647393,
            6648608,
            6680693,
            6889577,
            6907236,
            6907376,
            6908642,
            6909046,
            7041908,
            7102836,
            7106404,
            7233824,
            7300193,
            7496043,
            7501166,
            7544947,
            7544949,
            7544950,
            7566453,
            7566574,
            7632160,
            7632489,
            7676022,
            7695904,
            7697184,
            7758188,
            14840608
          ]),
          new NGramsPlusLang("lt", [
            2122089,
            2122341,
            2124146,
            2124641,
            2124905,
            2125167,
            2126433,
            2126689,
            2126699,
            2126709,
            2126945,
            2126949,
            2126965,
            2127457,
            2127465,
            6365300,
            6365424,
            6383904,
            6383988,
            6384112,
            6384738,
            6384993,
            6385268,
            6386274,
            6386292,
            6386976,
            6387050,
            6418553,
            6447392,
            6448489,
            6448494,
            6647401,
            6648949,
            6889569,
            6889577,
            6889579,
            6889581,
            6906217,
            6907246,
            6907252,
            6909543,
            6910496,
            6910752,
            6942827,
            6971757,
            6972704,
            7037289,
            7037292,
            7103073,
            7104869,
            7170419,
            7171947,
            7269152,
            7301733,
            7302009,
            7303968,
            7496176,
            7544937,
            7544939,
            7544950,
            7564129,
            7629088,
            7632246,
            7957356
          ])
        ];
      }
      name() {
        return "windows-1257";
      }
    };
    exports.windows_1257 = windows_1257;
    var windows_1258 = class extends sbcs {
      match(det) {
        return det.inputBytes.some((byte) => byte >= 128) ? super.match(det) : null;
      }
      byteMap() {
        const byteMap = new Array(256).fill(32);
        byteMap[39] = 0;
        for (let i = 65; i <= 90; i++)
          byteMap[i] = i + 32;
        for (let i = 97; i <= 122; i++)
          byteMap[i] = i;
        byteMap[131] = 131;
        byteMap[136] = 136;
        byteMap[140] = byteMap[156] = 156;
        byteMap[159] = 255;
        byteMap[170] = 170;
        byteMap[181] = 181;
        byteMap[186] = 186;
        for (let i = 192; i <= 203; i++)
          byteMap[i] = i + 32;
        byteMap[204] = 204;
        for (let i = 205; i <= 209; i++)
          byteMap[i] = i + 32;
        byteMap[210] = 210;
        for (let i = 211; i <= 214; i++)
          byteMap[i] = i + 32;
        for (let i = 216; i <= 221; i++)
          byteMap[i] = i + 32;
        byteMap[222] = 222;
        byteMap[223] = 223;
        for (let i = 224; i <= 246; i++)
          byteMap[i] = i;
        for (let i = 248; i <= 253; i++)
          byteMap[i] = i;
        byteMap[255] = 255;
        return byteMap;
      }
      ngrams() {
        return [
          2122600,
          2122721,
          2123625,
          2123887,
          2125415,
          2125928,
          2126952,
          2126953,
          2126962,
          2127465,
          2127584,
          6419060,
          6496355,
          6496374,
          6514720,
          6514925,
          6545763,
          6758504,
          6758510,
          6758516,
          6758518,
          6812782,
          6815198,
          6815221,
          6824052,
          6844402,
          6876526,
          6889582,
          6889588,
          6941394,
          6941420,
          6941426,
          7217251,
          7217262,
          7217268,
          7235360,
          7235572,
          7235581,
          7235616,
          7302759,
          7336547,
          7610483,
          7629053,
          7629290,
          7631471,
          7676020,
          7760362,
          7790624,
          13396256,
          13397607,
          14557288,
          14771048,
          15395950,
          15397492,
          15494759,
          15496224,
          15560296,
          15885088,
          15886624,
          15887904,
          15889440,
          16018976,
          16108649,
          16643532
        ];
      }
      name() {
        return "windows-1258";
      }
      language() {
        return "vi";
      }
    };
    exports.windows_1258 = windows_1258;
    var windows_874 = class extends sbcs {
      byteMap() {
        const byteMap = new Array(256).fill(32);
        byteMap[39] = 0;
        for (let i = 65; i <= 90; i++)
          byteMap[i] = i + 32;
        for (let i = 97; i <= 122; i++)
          byteMap[i] = i;
        for (let i = 161; i <= 218; i++)
          byteMap[i] = i;
        for (let i = 223; i <= 251; i++)
          byteMap[i] = i;
        return byteMap;
      }
      ngrams() {
        return [
          2138578,
          2138856,
          2146514,
          2148291,
          2154949,
          10604985,
          10605251,
          10669479,
          10671554,
          10799058,
          11064263,
          11195847,
          11200960,
          11200995,
          11910083,
          12042976,
          12042979,
          12047848,
          12132544,
          12165586,
          12173522,
          12305360,
          12314553,
          12636873,
          12828960,
          12829619,
          12829633,
          12832936,
          12832994,
          12837026,
          13091779,
          13095353,
          13095617,
          13096117,
          13226679,
          13226724,
          13293544,
          13477063,
          13674707,
          13689538,
          13744416,
          13805473,
          13812171,
          13812452,
          13812512,
          13812704,
          13814226,
          13821111,
          13879249,
          13940155,
          14009017,
          14010324,
          14149837,
          14721749,
          14728167,
          14796240,
          14860964,
          14920425,
          14924193,
          14989250,
          15258279,
          15262634,
          15319250,
          15328185
        ];
      }
      name() {
        return "windows-874";
      }
      language() {
        return "th";
      }
    };
    exports.windows_874 = windows_874;
    var KOI8_R = class extends sbcs {
      byteMap() {
        return [
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          0,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          97,
          98,
          99,
          100,
          101,
          102,
          103,
          104,
          105,
          106,
          107,
          108,
          109,
          110,
          111,
          112,
          113,
          114,
          115,
          116,
          117,
          118,
          119,
          120,
          121,
          122,
          32,
          32,
          32,
          32,
          32,
          32,
          97,
          98,
          99,
          100,
          101,
          102,
          103,
          104,
          105,
          106,
          107,
          108,
          109,
          110,
          111,
          112,
          113,
          114,
          115,
          116,
          117,
          118,
          119,
          120,
          121,
          122,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          163,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          163,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          32,
          192,
          193,
          194,
          195,
          196,
          197,
          198,
          199,
          200,
          201,
          202,
          203,
          204,
          205,
          206,
          207,
          208,
          209,
          210,
          211,
          212,
          213,
          214,
          215,
          216,
          217,
          218,
          219,
          220,
          221,
          222,
          223,
          192,
          193,
          194,
          195,
          196,
          197,
          198,
          199,
          200,
          201,
          202,
          203,
          204,
          205,
          206,
          207,
          208,
          209,
          210,
          211,
          212,
          213,
          214,
          215,
          216,
          217,
          218,
          219,
          220,
          221,
          222,
          223
        ];
      }
      ngrams() {
        return [
          2147535,
          2148640,
          2149313,
          2149327,
          2150081,
          2150085,
          2150338,
          2150607,
          2150610,
          2151105,
          2151375,
          2151380,
          2151631,
          2152224,
          2152399,
          2153153,
          2153684,
          2154196,
          12701385,
          12702936,
          12963032,
          12963529,
          12964820,
          12964896,
          13094688,
          13181136,
          13223200,
          13224224,
          13226272,
          13419982,
          13420832,
          13424846,
          13549856,
          13550880,
          13552069,
          13552081,
          13553440,
          13553623,
          13574352,
          13574355,
          13574359,
          13617103,
          13617696,
          13618392,
          13618464,
          13620180,
          13621024,
          13621185,
          13684684,
          13685445,
          13685449,
          13685455,
          13812183,
          13813188,
          13881632,
          13882561,
          13882569,
          13882583,
          13944268,
          13946656,
          13946834,
          13948960,
          14272544,
          14603471
        ];
      }
      name() {
        return "KOI8-R";
      }
      language() {
        return "ru";
      }
    };
    exports.KOI8_R = KOI8_R;
  }
});

// ../../../../../../../Workspace/yunfan-reco-1230/products/sheetforge/node_modules/chardet/lib/encoding/iso2022.js
var require_iso2022 = __commonJS({
  "../../../../../../../Workspace/yunfan-reco-1230/products/sheetforge/node_modules/chardet/lib/encoding/iso2022.js"(exports) {
    "use strict";
    var __importDefault = exports && exports.__importDefault || function(mod) {
      return mod && mod.__esModule ? mod : { "default": mod };
    };
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.ISO_2022_CN = exports.ISO_2022_KR = exports.ISO_2022_JP = void 0;
    var match_1 = __importDefault(require_match());
    var ISO_2022 = class {
      constructor() {
        this.escapeSequences = [];
      }
      name() {
        return "ISO_2022";
      }
      match(det) {
        let i, j;
        let escN;
        let hits = 0;
        let misses = 0;
        let shifts = 0;
        let confidence;
        const text3 = det.inputBytes;
        const textLen = det.inputLen;
        scanInput: for (i = 0; i < textLen; i++) {
          if (text3[i] == 27) {
            checkEscapes: for (escN = 0; escN < this.escapeSequences.length; escN++) {
              const seq = this.escapeSequences[escN];
              if (textLen - i < seq.length)
                continue checkEscapes;
              for (j = 1; j < seq.length; j++)
                if (seq[j] != text3[i + j])
                  continue checkEscapes;
              hits++;
              i += seq.length - 1;
              continue scanInput;
            }
            misses++;
          }
          if (text3[i] == 14 || text3[i] == 15)
            shifts++;
        }
        if (hits == 0)
          return null;
        confidence = (100 * hits - 100 * misses) / (hits + misses);
        if (hits + shifts < 5)
          confidence -= (5 - (hits + shifts)) * 10;
        return confidence <= 0 ? null : (0, match_1.default)(det, this, confidence);
      }
    };
    var ISO_2022_JP = class extends ISO_2022 {
      constructor() {
        super(...arguments);
        this.escapeSequences = [
          [27, 36, 40, 67],
          [27, 36, 40, 68],
          [27, 36, 64],
          [27, 36, 65],
          [27, 36, 66],
          [27, 38, 64],
          [27, 40, 66],
          [27, 40, 72],
          [27, 40, 73],
          [27, 40, 74],
          [27, 46, 65],
          [27, 46, 70]
        ];
      }
      name() {
        return "ISO-2022-JP";
      }
      language() {
        return "ja";
      }
    };
    exports.ISO_2022_JP = ISO_2022_JP;
    var ISO_2022_KR = class extends ISO_2022 {
      constructor() {
        super(...arguments);
        this.escapeSequences = [[27, 36, 41, 67]];
      }
      name() {
        return "ISO-2022-KR";
      }
      language() {
        return "kr";
      }
    };
    exports.ISO_2022_KR = ISO_2022_KR;
    var ISO_2022_CN = class extends ISO_2022 {
      constructor() {
        super(...arguments);
        this.escapeSequences = [
          [27, 36, 41, 65],
          [27, 36, 41, 71],
          [27, 36, 42, 72],
          [27, 36, 41, 69],
          [27, 36, 43, 73],
          [27, 36, 43, 74],
          [27, 36, 43, 75],
          [27, 36, 43, 76],
          [27, 36, 43, 77],
          [27, 78],
          [27, 79]
        ];
      }
      name() {
        return "ISO-2022-CN";
      }
      language() {
        return "zh";
      }
    };
    exports.ISO_2022_CN = ISO_2022_CN;
  }
});

// ../../../../../../../Workspace/yunfan-reco-1230/products/sheetforge/node_modules/chardet/lib/utils.js
var require_utils = __commonJS({
  "../../../../../../../Workspace/yunfan-reco-1230/products/sheetforge/node_modules/chardet/lib/utils.js"(exports) {
    "use strict";
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.isByteArray = void 0;
    var isByteArray = (input) => {
      if (input == null || typeof input != "object")
        return false;
      return isFinite(input.length) && input.length >= 0;
    };
    exports.isByteArray = isByteArray;
  }
});

// ../../../../../../../Workspace/yunfan-reco-1230/products/sheetforge/node_modules/chardet/lib/index.js
var require_lib = __commonJS({
  "../../../../../../../Workspace/yunfan-reco-1230/products/sheetforge/node_modules/chardet/lib/index.js"(exports) {
    "use strict";
    var __createBinding = exports && exports.__createBinding || (Object.create ? (function(o, m, k, k2) {
      if (k2 === void 0) k2 = k;
      var desc = Object.getOwnPropertyDescriptor(m, k);
      if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
        desc = { enumerable: true, get: function() {
          return m[k];
        } };
      }
      Object.defineProperty(o, k2, desc);
    }) : (function(o, m, k, k2) {
      if (k2 === void 0) k2 = k;
      o[k2] = m[k];
    }));
    var __setModuleDefault = exports && exports.__setModuleDefault || (Object.create ? (function(o, v) {
      Object.defineProperty(o, "default", { enumerable: true, value: v });
    }) : function(o, v) {
      o["default"] = v;
    });
    var __importStar = exports && exports.__importStar || /* @__PURE__ */ (function() {
      var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function(o2) {
          var ar = [];
          for (var k in o2) if (Object.prototype.hasOwnProperty.call(o2, k)) ar[ar.length] = k;
          return ar;
        };
        return ownKeys(o);
      };
      return function(mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) {
          for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        }
        __setModuleDefault(result, mod);
        return result;
      };
    })();
    var __importDefault = exports && exports.__importDefault || function(mod) {
      return mod && mod.__esModule ? mod : { "default": mod };
    };
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.detectFileSync = exports.detectFile = exports.analyse = exports.detect = void 0;
    var node_1 = __importDefault(require_browser());
    var ascii_1 = __importDefault(require_ascii());
    var utf8_1 = __importDefault(require_utf8());
    var unicode = __importStar(require_unicode());
    var mbcs = __importStar(require_mbcs());
    var sbcs = __importStar(require_sbcs());
    var iso2022 = __importStar(require_iso2022());
    var utils_1 = require_utils();
    var recognisers = [
      new utf8_1.default(),
      new unicode.UTF_16BE(),
      new unicode.UTF_16LE(),
      new unicode.UTF_32BE(),
      new unicode.UTF_32LE(),
      new mbcs.sjis(),
      new mbcs.big5(),
      new mbcs.euc_jp(),
      new mbcs.euc_kr(),
      new mbcs.gb_18030(),
      new iso2022.ISO_2022_JP(),
      new iso2022.ISO_2022_KR(),
      new iso2022.ISO_2022_CN(),
      new sbcs.ISO_8859_1(),
      new sbcs.ISO_8859_2(),
      new sbcs.ISO_8859_5(),
      new sbcs.ISO_8859_6(),
      new sbcs.ISO_8859_7(),
      new sbcs.ISO_8859_8(),
      new sbcs.ISO_8859_9(),
      new sbcs.windows_1251(),
      new sbcs.windows_1256(),
      new sbcs.windows_1257(),
      new sbcs.windows_1258(),
      new sbcs.windows_874(),
      new sbcs.KOI8_R(),
      new ascii_1.default()
    ];
    var detect = (buffer) => {
      const matches = (0, exports.analyse)(buffer);
      return matches.length > 0 ? matches[0].name : null;
    };
    exports.detect = detect;
    var analyse2 = (buffer) => {
      if (!(0, utils_1.isByteArray)(buffer)) {
        throw new Error("Input must be a byte array, e.g. Buffer or Uint8Array");
      }
      const byteStats = [];
      for (let i = 0; i < 256; i++)
        byteStats[i] = 0;
      for (let i = buffer.length - 1; i >= 0; i--)
        byteStats[buffer[i] & 255]++;
      let c1Bytes = false;
      for (let i = 128; i <= 159; i += 1) {
        if (byteStats[i] !== 0) {
          c1Bytes = true;
          break;
        }
      }
      const context = {
        byteStats,
        c1Bytes,
        rawInput: buffer,
        rawLen: buffer.length,
        inputBytes: buffer,
        inputLen: buffer.length
      };
      const matches = recognisers.map((rec) => {
        return rec.match(context);
      }).filter((match) => {
        return !!match;
      }).sort((a, b) => {
        return b.confidence - a.confidence;
      });
      return matches;
    };
    exports.analyse = analyse2;
    var detectFile = (filepath, opts = {}) => new Promise((resolve, reject) => {
      let fd;
      const fs = (0, node_1.default)();
      const handler = (err, buffer) => {
        if (fd) {
          fs.closeSync(fd);
        }
        if (err) {
          reject(err);
        } else if (buffer) {
          resolve((0, exports.detect)(buffer));
        } else {
          reject(new Error("No error and no buffer received"));
        }
      };
      const sampleSize = (opts === null || opts === void 0 ? void 0 : opts.sampleSize) || 0;
      if (sampleSize > 0) {
        fd = fs.openSync(filepath, "r");
        let sample = Buffer.allocUnsafe(sampleSize);
        fs.read(fd, sample, 0, sampleSize, opts.offset, (err, bytesRead) => {
          if (err) {
            handler(err, null);
          } else {
            if (bytesRead < sampleSize) {
              sample = sample.subarray(0, bytesRead);
            }
            handler(null, sample);
          }
        });
        return;
      }
      fs.readFile(filepath, handler);
    });
    exports.detectFile = detectFile;
    var detectFileSync = (filepath, opts = {}) => {
      const fs = (0, node_1.default)();
      if (opts && opts.sampleSize) {
        const fd = fs.openSync(filepath, "r");
        let sample = Buffer.allocUnsafe(opts.sampleSize);
        const bytesRead = fs.readSync(fd, sample, 0, opts.sampleSize, opts.offset);
        if (bytesRead < opts.sampleSize) {
          sample = sample.subarray(0, bytesRead);
        }
        fs.closeSync(fd);
        return (0, exports.detect)(sample);
      }
      return (0, exports.detect)(fs.readFileSync(filepath));
    };
    exports.detectFileSync = detectFileSync;
    exports.default = {
      analyse: exports.analyse,
      detect: exports.detect,
      detectFileSync: exports.detectFileSync,
      detectFile: exports.detectFile
    };
  }
});

// ../../../../../../../Workspace/yunfan-reco-1230/packages/kit-core/dist/host-policy.js
var NO_PURCHASE_HOSTS = /* @__PURE__ */ new Set(["codex", "chatgpt"]);
var purchaseAllowed = (host) => !NO_PURCHASE_HOSTS.has((host ?? "").trim().toLowerCase());

// ../../../../../../../Workspace/yunfan-reco-1230/packages/kit-core/dist/promo.js
var ID = /^[a-z0-9][a-z0-9_-]{0,63}$/;
var APP = /^[a-z][a-z0-9-]{0,31}$/;
var PLACEMENT = /^[a-z][a-z0-9_]{0,31}$/;
var TOKEN = /^[A-Za-z0-9_-]{1,16}$/;
var RATIO = /^[1-9]\d?:[1-9]\d?$/;
var SITE_HOSTS = /* @__PURE__ */ new Set(["zhiyuanv.com", "www.zhiyuanv.com"]);
var DATA_IMAGE = /^data:image\/(png|jpeg|webp);base64,[A-Za-z0-9+/=]+$/;
var finite = (value) => typeof value === "number" && Number.isFinite(value);
function isSiteUrl(raw) {
  if (typeof raw !== "string" || raw.length > 500)
    return false;
  try {
    const url = new URL(raw);
    return url.protocol === "https:" && SITE_HOSTS.has(url.hostname) && !url.username && !url.password && !url.port;
  } catch {
    return false;
  }
}
function text(raw, max) {
  if (typeof raw !== "string")
    return void 0;
  const value = raw.replace(/\s+/g, " ").trim();
  return value && value.length <= max ? value : void 0;
}
var date = (value) => typeof value === "string" && !Number.isNaN(Date.parse(value)) ? value : void 0;
var inRange = (value, min, max) => finite(value) && value >= min && value <= max;
function image(raw) {
  return typeof raw === "string" && (isSiteUrl(raw) || raw.length <= 4e5 && DATA_IMAGE.test(raw)) ? raw : void 0;
}
function list(raw, ok, max) {
  if (!Array.isArray(raw))
    return void 0;
  const out = raw.filter((v) => typeof v === "string" && ok(v)).slice(0, max);
  return out.length ? out : void 0;
}
function sanitizeAudience(raw) {
  if (!raw || typeof raw !== "object")
    return void 0;
  const a = raw;
  const out = {};
  if (inRange(a.minCompleted, 0, 1e3))
    out.minCompleted = Math.floor(a.minCompleted);
  if (inRange(a.sinceInstallDays, 0, 3650))
    out.sinceInstallDays = a.sinceInstallDays;
  if (inRange(a.minUseDays, 0, 3650) && a.minUseDays > 0)
    out.minUseDays = a.minUseDays;
  const excluded = list(a.excludeInstalled, (v) => APP.test(v), 16);
  if (excluded)
    out.excludeInstalled = excluded;
  return Object.keys(out).length ? out : void 0;
}
function sanitizeFrequency(raw) {
  if (!raw || typeof raw !== "object")
    return void 0;
  const f = raw;
  const out = {};
  if (inRange(f.maxShows, 1, 20))
    out.maxShows = Math.floor(f.maxShows);
  if (inRange(f.minIntervalDays, 0, 3650))
    out.minIntervalDays = f.minIntervalDays;
  if (inRange(f.cooldownAfterDismissDays, 0, 3650))
    out.cooldownAfterDismissDays = f.cooldownAfterDismissDays;
  if (inRange(f.maxDismissals, 1, 10))
    out.maxDismissals = Math.floor(f.maxDismissals);
  if (typeof f.retireOnClick === "boolean")
    out.retireOnClick = f.retireOnClick;
  return Object.keys(out).length ? out : void 0;
}
function sanitizeVariant(raw) {
  if (!raw || typeof raw !== "object")
    return void 0;
  const v = raw;
  if (typeof v.id !== "string" || !TOKEN.test(v.id) || !inRange(v.weight, 1, 1e3))
    return void 0;
  const out = { id: v.id, weight: Math.floor(v.weight) };
  const c = v.creative;
  if (c && typeof c === "object") {
    const creative = {};
    const title = text(c.title, 80);
    const body = text(c.body, 240);
    const cta = text(c.cta, 40);
    const img = image(c.image);
    if (title)
      creative.title = title;
    if (body)
      creative.body = body;
    if (cta)
      creative.cta = cta;
    if (img)
      creative.image = img;
    if (typeof c.imageRatio === "string" && RATIO.test(c.imageRatio))
      creative.imageRatio = c.imageRatio;
    if (Object.keys(creative).length)
      out.creative = creative;
  }
  return out;
}
function sanitizeExperiment(raw) {
  if (!raw || typeof raw !== "object")
    return void 0;
  const e = raw;
  if (typeof e.key !== "string" || !ID.test(e.key))
    return void 0;
  const out = { key: e.key };
  if (inRange(e.holdoutPercent, 0, 50) && e.holdoutPercent > 0)
    out.holdoutPercent = Math.floor(e.holdoutPercent);
  if (Array.isArray(e.variants)) {
    const variants = e.variants.slice(0, 6).map(sanitizeVariant).filter((v) => !!v);
    if (variants.length)
      out.variants = variants;
  }
  return out;
}
function sanitizePromoItems(raw) {
  if (!Array.isArray(raw))
    return [];
  const items = [];
  const seen = /* @__PURE__ */ new Set();
  for (const entry of raw.slice(0, 20)) {
    if (!entry || typeof entry !== "object")
      continue;
    const campaign = entry;
    const e = campaign.creative && typeof campaign.creative === "object" ? { ...campaign, ...campaign.creative } : campaign;
    const title = text(e.title, 80);
    const body = text(e.body, 240);
    if (typeof e.id !== "string" || !ID.test(e.id) || seen.has(e.id))
      continue;
    if (typeof e.app !== "string" || !APP.test(e.app) || !title || !body || !isSiteUrl(e.url))
      continue;
    const cta = text(e.cta, 40);
    const img = image(e.image);
    const maxShows = inRange(e.maxShows, 1, 20) ? Math.floor(e.maxShows) : void 0;
    const startsAt = date(e.startsAt);
    const endsAt = date(e.endsAt);
    const placements = list(e.placements, (v) => PLACEMENT.test(v), 8);
    const forms = list(e.forms, (v) => v === "popup" || v === "inline", 2);
    const audience = sanitizeAudience(e.audience);
    const frequency = sanitizeFrequency(e.frequency);
    const experiment = sanitizeExperiment(e.experiment);
    seen.add(e.id);
    items.push({
      id: e.id,
      app: e.app,
      title,
      body,
      url: e.url,
      ...typeof e.requestId === "string" && /^[a-f0-9]{24}$/.test(e.requestId) && { requestId: e.requestId },
      ...cta && { cta },
      ...img && { image: img },
      ...img && typeof e.imageRatio === "string" && RATIO.test(e.imageRatio) && { imageRatio: e.imageRatio },
      ...maxShows && { maxShows },
      ...startsAt && { startsAt },
      ...endsAt && { endsAt },
      ...finite(e.version) && e.version >= 0 && { version: Math.floor(e.version) },
      ...inRange(e.priority, -1e3, 1e3) && { priority: Math.floor(e.priority) },
      ...placements && { placements },
      ...forms && { forms },
      ...(e.template === "card" || e.template === "banner" || e.template === "row") && { template: e.template },
      ...audience && { audience },
      ...frequency && { frequency },
      ...experiment && { experiment }
    });
  }
  return items;
}
var PROMO_VIEW_PLACEMENT = "view_opened";
var PROMO_WELCOME_PLACEMENT = "first_open";
function promoIcon(item) {
  return item.imageRatio === "1:1" && item.image && DATA_IMAGE.test(item.image) ? item.image : void 0;
}
var PROMO_PAYWALL_PLACEMENT = "paywall";
function attributedUrl(item) {
  try {
    const url = new URL(item.url);
    if (!ID.test(item.id))
      return item.url;
    const tag = item.requestId && /^[0-9a-f]{24}$/.test(item.requestId) && item.id.length <= 38 ? item.id + "-r" + item.requestId : item.id;
    if (!url.search)
      url.searchParams.set("promo", tag);
    else if (!url.hash)
      url.hash = `promo=${tag}`;
    return url.href;
  } catch {
    return item.url;
  }
}

// ../../../../../../../Workspace/yunfan-reco-1230/packages/kit-core/dist/products.generated.js
var GENERATED_PRODUCTS = [
  { id: "actioninbox", name: "ActionInbox", homeDir: ".actioninbox" },
  { id: "aigccheck", name: "AigcCheck", homeDir: ".aigccheck" },
  { id: "archlens", name: "ArchLens", homeDir: ".archlens" },
  { id: "batchdoc", name: "BatchDoc", homeDir: ".batchdoc" },
  { id: "bidmatch", name: "BidMatch", homeDir: ".bidmatch" },
  { id: "briefcheck", name: "BriefCheck", homeDir: ".briefcheck" },
  { id: "citefolio", name: "CiteFolio", homeDir: ".citefolio" },
  { id: "citeproof", name: "CiteProof", homeDir: ".citeproof" },
  { id: "claimdiff", name: "ClaimDiff", homeDir: ".claimdiff" },
  { id: "collectcheck", name: "CollectCheck", homeDir: ".collectcheck" },
  { id: "copyreg", name: "CopyReg", homeDir: ".copyreg" },
  { id: "crosspost", name: "CrossPost", homeDir: ".crosspost" },
  { id: "cvtailor", name: "CVTailor", homeDir: ".cvtailor" },
  { id: "dataproof", name: "DataProof", homeDir: ".dataproof" },
  { id: "defensedeck", name: "DefenseDeck", homeDir: ".defensedeck" },
  { id: "demoredo", name: "DemoRedo", homeDir: ".demoredo" },
  { id: "diskradar", name: "DiskRadar", homeDir: ".diskradar" },
  { id: "docpeek", name: "DocPeek", homeDir: ".docpeek" },
  { id: "domcraft", name: "DomCraft", homeDir: ".domcraft" },
  { id: "dossierkit", name: "DossierKit", homeDir: ".dossierkit" },
  { id: "dubquill", name: "DubQuill", homeDir: ".dubquill" },
  { id: "exampress", name: "ExamPress", homeDir: ".exampress" },
  { id: "figurebridge", name: "FigureBridge", homeDir: ".figurebridge" },
  { id: "formulacheck", name: "FormulaCheck", homeDir: ".formulacheck" },
  { id: "glotgrid", name: "GlotGrid", homeDir: ".glotgrid" },
  { id: "gradenote", name: "GradeNote", homeDir: ".gradenote" },
  { id: "grantbudget", name: "GrantBudget", homeDir: ".grantbudget" },
  { id: "grantproof", name: "GrantProof", homeDir: ".grantproof" },
  { id: "granttrack", name: "GrantTrack", homeDir: ".granttrack" },
  { id: "inkmap", name: "Inkmap", homeDir: ".inkmap" },
  { id: "invosift", name: "InvoSift", homeDir: ".invosift" },
  { id: "keepfix", name: "KeepFix", homeDir: ".keepfix" },
  { id: "labreport", name: "LabReport", homeDir: ".labreport" },
  { id: "lecturetrace", name: "LectureTrace", homeDir: ".lecturetrace" },
  { id: "livegloss", name: "LiveGloss", homeDir: ".livegloss" },
  { id: "mockmend", name: "MockMend", homeDir: ".mockmend" },
  { id: "noterecall", name: "NoteHandoff", homeDir: ".noterecall" },
  { id: "pactpulse", name: "PactPulse", homeDir: ".pactpulse" },
  { id: "paperlucid", name: "PaperLucid", homeDir: ".paperlucid" },
  { id: "paperplot", name: "PaperPlot", homeDir: ".paperplot" },
  { id: "payslice", name: "PaySlice", homeDir: ".payslice" },
  { id: "penprint", name: "PenPrint", homeDir: ".penprint" },
  { id: "pixpeek", name: "PixPeek", homeDir: ".pixpeek" },
  { id: "plaintone", name: "PlainTone", homeDir: ".plaintone" },
  { id: "planvas", name: "Planvas", homeDir: ".planvas" },
  { id: "playpeek", name: "PlayPeek", homeDir: ".playpeek" },
  { id: "postguard", name: "PostGuard", homeDir: ".postguard" },
  { id: "projectdefense", name: "ProjectDefense", homeDir: ".projectdefense" },
  { id: "promptwake", name: "PromptWake", homeDir: ".promptwake" },
  { id: "proofstage", name: "ProofStage", homeDir: ".proofstage" },
  { id: "redmast", name: "RedMast", homeDir: ".redmast" },
  { id: "repropack", name: "ReproPack", homeDir: ".repropack" },
  { id: "researchmap", name: "ResearchMap", homeDir: ".researchmap" },
  { id: "revisioncheck", name: "RevisionCheck", homeDir: ".revisioncheck" },
  { id: "runwatch", name: "RunWatch", homeDir: ".runwatch" },
  { id: "schemadock", name: "SchemaDock", homeDir: ".schemadock" },
  { id: "scorelens", name: "ScoreLens", homeDir: ".scorelens" },
  { id: "sheetforge", name: "SheetForge", homeDir: ".sheetforge" },
  { id: "shipshield", name: "ShipShield", homeDir: ".shipshield" },
  { id: "statproof", name: "StatProof", homeDir: ".statproof" },
  { id: "subquill", name: "SubQuill", homeDir: ".subquill" },
  { id: "thesisfit", name: "ThesisFit", homeDir: ".thesisfit" },
  { id: "thesissync", name: "ThesisSync", homeDir: ".thesissync" },
  { id: "tokenlid", name: "TokenLid", homeDir: ".tokenlid" },
  { id: "toolscope", name: "ToolScope", homeDir: ".toolscope" },
  { id: "tutorreply", name: "TutorReply", homeDir: ".tutorreply" },
  { id: "undovault", name: "UndoVault", homeDir: ".undovault" },
  { id: "warmpass", name: "WarmPass", homeDir: ".warmpass" },
  { id: "welayout", name: "WeLayout", homeDir: ".welayout" },
  { id: "wiredag", name: "WireDag", homeDir: ".wiredag" }
];

// ../../../../../../../Workspace/yunfan-reco-1230/packages/kit-core/dist/products.js
var YUNFAN_PRODUCTS = GENERATED_PRODUCTS;

// ../../../../../../../Workspace/yunfan-reco-1230/packages/kit-core/dist/pii.js
var GAP = "\\s?(?:\u53F7\u7801|\u53F7|No\\.?|Number)?\\s*[:(\\[]?\\s*";
var label = (words2, value) => new RegExp(`(?<=(?:${words2})${GAP})${value}`, "gi");
var SEP = "[-\\s./\xB7_]{0,2}";
var PLACE = "(?:(?!\u8D1F\u8D23|\u4F4D\u4E8E|\u53C2\u4E0E|\u7BA1\u7406|\u7B79\u5907|\u8FD0\u8425|\u5B8C\u6210)[\\u4E00-\\u9FFF]){2,20}";
var ROOM = "(?:\\s?[\\u4E00-\\u9FFF]{2,8}(?=\\s?[\\dA-Za-z]{1,4}\\s?(?:\u5EA7|\u680B|\u5E62|\u53F7\u697C)))?(?:\\s?[\\dA-Za-z\u4E00\u4E8C\u4E09\u56DB\u4E94\u516D\u4E03\u516B\u4E5D\u5341-]{1,6}\\s?(?:\u53F7\u697C|\u697C|\u5C42|\u5355\u5143|\u5E62|\u680B|\u5EA7|\u5BA4|\u53F7)?){0,4}";
var RULES = [
  ["\u8EAB\u4EFD\u8BC1", /(?<![0-9A-Za-z])[1-9]\d{5}[ -]?(?:19|20)\d{2}(?:0[1-9]|1[0-2])(?:0[1-9]|[12]\d|3[01])[ -]?\d{3}[\dXx](?![0-9A-Za-z])/g],
  ["\u8EAB\u4EFD\u8BC1", label("\u8EAB\u4EFD\u8BC1\u4EF6?|\u516C\u6C11\u8EAB\u4EFD|\u8BC1\u4EF6|ID ?Card", "[1-9]\\d{14}(?:\\d{2}[\\dXx])?(?![0-9A-Za-z])")],
  ["\u62A4\u7167", label("\u62A4\u7167|\u901A\u884C\u8BC1|Passport", "[A-Z]{1,2}\\d{7,8}(?![0-9A-Za-z])")],
  ["\u8EAB\u4EFD\u8BC1", label("\u519B\u5B98\u8BC1|\u58EB\u5175\u8BC1|\u8B66\u5B98\u8BC1", "[\\u4E00-\\u9FFF]{0,3}\u5B57?\u7B2C?\\d{6,10}\u53F7?(?!\\d)")],
  ["\u8D26\u53F7", label("\u8D26\u53F7|\u5E10\u53F7|\u8D26\u6237|\u5E10\u6237|\u5361\u53F7|\u94F6\u884C\u5361|Account", "\\d(?:[ -]?\\d){9,24}(?!\\d)")],
  ["\u8D26\u53F7", /(?<![\d.])(?:62|4\d|5[1-5])\d{2}([ -])\d{4}\1\d{4}\1\d{4}(?:\1\d{1,3})?(?!\d)/g],
  ["\u90AE\u7BB1", /[A-Za-z0-9._%+-]+\s?(?:@|\(at\)|\[at\]) ?(?:\n ?)?[A-Za-z0-9-]+(?: ?(?:[.\u3002]|\(dot\)|\[dot\]) ?[A-Za-z0-9-]+)*(?:[.\u3002]| ?(?:\(dot\)|\[dot\]) ?)[A-Za-z]{2,}/gi],
  ["\u90AE\u7BB1", /[A-Za-z0-9._%+-]+ at [A-Za-z0-9-]+(?: dot [A-Za-z0-9-]+)* dot (?:com|net|org|edu|gov|cn|io|me|co|info|hk|tw|uk|de|jp|sg)(?![A-Za-z])/gi],
  ["\u90AE\u7BB1", label("\u90AE\u7BB1|\u90AE\u4EF6|E-?mail", "[A-Za-z0-9._%+-]+(?: [A-Za-z0-9._%+-]+)* ?@ ?[A-Za-z0-9-]+(?: ?\\. ?[A-Za-z0-9-]+)+")],
  ["\u624B\u673A", new RegExp(`(?<![\\d.])(?:\\(?\\+?(?:00)?86\\)?${SEP})?1[3-9]\\d(?:${SEP}\\d{4}${SEP}\\d{4}|${SEP}\\d{3}${SEP}\\d{5}|(?:[-\\s./_]\\d{2}){4})(?!\\d|\\.\\d)`, "g")],
  ["\u7535\u8BDD", /(?<![0-9A-Za-z]|[0-9A-Za-z][-_/]|\d,)\(?0\d{2,3}\)?[-\s]?\d{3,4}[-\s]?\d{4}(?:\s*(?:转|分机|ext\.?|-)\s*\d{1,6})?(?!\d)/gi],
  ["\u7535\u8BDD", /(?<![0-9A-Za-z])\([2-9]\d{2}\)[ -]?\d{3}[ -.]\d{4}(?!\d)/g],
  ["\u7535\u8BDD", /(?<![0-9A-Za-z+:.])\+\(?[1-9][\d\s().-]{6,16}\d(?!\d)/g],
  ["\u5FAE\u4FE1", label("\u5FAE\u4FE1|WeChat|VX", "(?=[A-Za-z0-9_-]*[0-9_])[A-Za-z][A-Za-z0-9_-]{5,19}(?![A-Za-z0-9_-])")],
  ["\u5FAE\u4FE1", /(?<=(?:微\s?信\s?号?|WeChat|VX|(?<![A-Za-z])wx)\s*[:(]\s*)[A-Za-z0-9_-]{5,20}(?![A-Za-z0-9_-])/gi],
  ["QQ", label("(?<![A-Za-z])QQ", "[1-9]\\d{4,11}(?!\\d)")],
  ["\u4F4F\u5740", /(?<=(?:家庭住址|现住址|现居住地|居住地址|通讯地址|联系地址|收件地址|住址|(?<![\u4E00-\u9FFF])地址|(?<![A-Za-z] ?)Address)\s*:\s*)(?!https?:|www\.|[^|;\n]*@)[^|;\n]{4,60}?(?=\s*(?:[|;\n]|\s{2,}|$|(?:电话|手机|邮箱|邮编|E-?mail|Phone|Tel)))/gi],
  ["\u4F4F\u5740", new RegExp(`${PLACE}(?:\u8DEF|\u8857|\u9053|\u5DF7|\u5F04|\u80E1\u540C|\u5C0F\u533A|\u82D1|\u82B1\u56ED|\u6751|\u5BB6\u56ED|\u516C\u5BD3|\u65B0\u6751)\\s?\\d{1,5}\\s?(?:\u53F7\u697C|\u53F7|\u5F04|\u5E62|\u680B)(?!\u95E8?\u5E97|\u4ED3|\u7EBF|\u673A|\u697C\u5C42|\u9879\u76EE)${ROOM}`, "g")],
  ["\u4F4F\u5740", /(?<![0-9A-Za-z])\d{1,5} (?:[NSEW]\.? )?[A-Z][A-Za-z]+(?: [A-Z][A-Za-z]+){0,2} (?:Street|St|Avenue|Ave|Road|Rd|Boulevard|Blvd|Lane|Ln|Drive|Dr|Court|Ct)\b\.?(?:,? (?:Apt|Suite|Unit|#)\.? ?\w{1,6})?(?:, [A-Z][A-Za-z ]{1,25}, [A-Z]{2} \d{5})?/g],
  ["\u4F4F\u5740", /(?<![A-Za-z])P\.? ?O\.? Box \d{1,6}/gi]
];

// ../../../../../../../Workspace/yunfan-reco-1230/packages/kit-core/dist/ai-label.js
var TOOL = "(?:AIGC|AI|\u4EBA\u5DE5\u667A\u80FD|\u5927\u8BED\u8A00\u6A21\u578B|\u5927\u6A21\u578B|\u751F\u6210\u5F0F|\u667A\u80FD\u52A9\u624B|DeepSeek|Chat ?GPT|GPT|\u8C46\u5305|Kimi|\u901A\u4E49\u5343\u95EE|\u901A\u4E49|\u5343\u95EE|Qwen|\u6587\u5FC3\u4E00\u8A00|\u6587\u5C0F\u8A00|\u5143\u5B9D|\u6DF7\u5143|\u667A\u8C31\u6E05\u8A00|ChatGLM|Claude|Gemini|Copilot|\u8BAF\u98DE\u661F\u706B|\u661F\u706B|\u5373\u68A6|\u53EF\u7075|Midjourney|Stable ?Diffusion|Grok|MiniMax|\u6D77\u87BA)";
var MAKE = "(?:\u751F\u6210|\u5408\u6210|\u8F85\u52A9|\u534F\u52A9|\u521B\u4F5C|\u64B0\u5199|\u5199\u4F5C|\u5236\u4F5C|\u7ED8\u5236|\u6DA6\u8272|\u6539\u5199|\u7FFB\u8BD1|\u6821\u5BF9)";
var THING = "(?:\u6587|\u8BBA\u6587|\u6587\u7AE0|\u5185\u5BB9|\u7BC7|\u56FE|\u6BB5|\u62A5\u544A|\u7A3F\u4EF6|\u7A3F|\u4F5C\u54C1|\u89C6\u9891|\u97F3\u9891|\u56FE\u7247|\u56FE\u50CF|\u63D2\u56FE|\u914D\u56FE|\u5C01\u9762|\u6587\u5B57|\u6587\u6848|\u6458\u8981|\u8BD1\u6587)";
var SELF = `(?:[\u672C\u8BE5\u6B64]${THING}|(?:\u4EE5\u4E0A|\u4EE5\u4E0B|\u4E0A\u8FF0|\u4E0B\u8FF0|\u6587\u4E2D|\u90E8\u5206|\u5168\u90E8)${THING}|(?:\u5185\u5BB9|\u56FE\u7247|\u56FE\u50CF|\u89C6\u9891|\u97F3\u9891|\u914D\u56FE|\u63D2\u56FE|\u5C01\u9762|\u6587\u6848))`;
var NOT_NOUN = "(?!\u7684)";
var LABELS = [
  // 本文由 AI 辅助生成、部分内容由 DeepSeek 润色、该图片由人工智能合成
  `${SELF}(?:\u4E2D|\u91CC)?(?:\u5747|\u90FD|\u5168\u90E8|\u90E8\u5206|\u4E3B\u8981|\u7CFB|\u662F|\u4E3A)*(?:\u7531|\u7ECF)[^\u3002\uFF01\uFF1F\\n]{0,12}?${TOOL}[^\u3002\uFF01\uFF1F\\n]{0,10}?${MAKE}${NOT_NOUN}`,
  // 本论文使用 ChatGPT 进行了语言润色、本文借助豆包翻译
  `\u672C(?:\u6587|\u8BBA\u6587|\u62A5\u544A|\u7A3F)(?:\u5728[^\u3002\uFF01\uFF1F\\n]{0,12})?(?:\u4F7F\u7528|\u501F\u52A9|\u5229\u7528|\u91C7\u7528|\u901A\u8FC7)\u4E86?[^\u3002\uFF01\uFF1F\\n]{0,8}?${TOOL}[^\u3002\uFF01\uFF1F\\n]{0,14}?(?:\u8F85\u52A9|\u534F\u52A9|\u6DA6\u8272|\u6539\u5199|\u7FFB\u8BD1|\u6821\u5BF9|\u64B0\u5199|\u5199\u4F5C)${NOT_NOUN}`,
  // 作者在写作过程中使用了 DeepSeek；声明：撰写时借助了生成式人工智能
  `(?:\u4F5C\u8005|\u672C\u4EBA|\u7B14\u8005|\u6211\u4EEC|\u6211|\u672C\u6587|\u672C\u8BBA\u6587|\u58F0\u660E[\uFF1A:\uFF0C,]?)[^\u3002\uFF01\uFF1F\\n]{0,16}?(?:\u5199\u4F5C|\u64B0\u5199|\u884C\u6587|\u6210\u6587|\u5199\u7A3F|\u8BBA\u6587\u51C6\u5907)[^\u3002\uFF01\uFF1F\\n]{0,10}?(?:\u4F7F\u7528|\u501F\u52A9|\u5229\u7528|\u91C7\u7528)[^\u3002\uFF01\uFF1F\\n]{0,16}?${TOOL}`,
  // 句首或整句：由豆包 AI 生成
  `(?<=^|[\u3002\uFF01\uFF1F\uFF1B;\\n\uFF08(\u3010\\[])\\s*[\u7531\u7ECF][^\u3002\uFF01\uFF1F\uFF0C,\\n]{0,6}?${TOOL}[^\u3002\uFF01\uFF1F\uFF0C,\\n]{0,8}?${MAKE}(?=\\s*(?:$|[\u3002\uFF01\uFF1F\uFF1B;\uFF0C,\\n\uFF09)\u3011\\]]))`,
  // 括号里：（AI生成）【内容由 AI 生成】
  `[\uFF08(\u3010\\[]\\s*(?:[^\uFF08()\uFF09\u3010\u3011\\[\\]\\n]{0,8}[\u7531\u7ECF])?\\s*${TOOL}\\s*(?:\u5DE5\u5177|\u6A21\u578B)?(?:\u8F85\u52A9|\u534F\u52A9)?(?:\u751F\u6210|\u5408\u6210|\u521B\u4F5C|\u5236\u4F5C|\u7ED8\u5236|\u5199\u4F5C|\u6DA6\u8272|\u7FFB\u8BD1)(?:\u5408\u6210)?(?:\u5185\u5BB9|\u56FE\u7247|\u56FE\u50CF|\u4F5C\u54C1)?[^\uFF08()\uFF09\u3010\u3011\\[\\]\\n]{0,10}[\uFF09)\u3011\\]]`,
  // 整段只有标识：AI生成；人工智能生成合成内容，仅供参考
  `^[\\s*_>#]*${TOOL}\\s*(?:\u8F85\u52A9|\u534F\u52A9)?(?:\u751F\u6210|\u5408\u6210|\u521B\u4F5C|\u5236\u4F5C)(?:\u5408\u6210)?(?:\u5185\u5BB9|\u56FE\u7247|\u56FE\u50CF|\u89C6\u9891|\u97F3\u9891|\u4F5C\u54C1)?(?:[\uFF0C,\u3001\\s]*(?:\u4EC5\u4F9B\u53C2\u8003|\u8BF7\u6CE8\u610F\u7504\u522B|\u8BF7\u4ED4\u7EC6\u7504\u522B|\u6CE8\u610F\u7504\u522B|\u8BF7\u8C28\u614E\u53C2\u8003))?[\\s*_\u3002.\uFF01!]*$`,
  // 一段写完的声明：人工智能使用声明：……
  `^[\\s*_>#\u3010\\[]*[^\u3002\uFF01\uFF1F\uFF1A:\\n]{0,12}?${TOOL}[^\u3002\uFF01\uFF1F\uFF1A:\\n]{0,10}?(?:\u4F7F\u7528\u58F0\u660E|\u4F7F\u7528\u8BF4\u660E|\u4F7F\u7528\u60C5\u51B5\u8BF4\u660E|\u4F7F\u7528\u62AB\u9732|\u8F85\u52A9\u58F0\u660E|\u7684\u58F0\u660E|\u6807\u8BC6)[\u3011\\]*_\\s]*[\uFF1A:]`
].map((source) => new RegExp(source, "giu"));
var NAMES_AI = new RegExp(TOOL, "iu");

// ../../../../../../../Workspace/yunfan-reco-1230/packages/kit-core/dist/paper.js
var CITATIONS = new RegExp(`${/\[\d[\d\s,，、–—~-]*\]|［\d[\d\s,，、–—~-]*］|〔\d[\d\s,，、–—~-]*〕/.source}`, "gu");

// ../../../../../../../Workspace/yunfan-reco-1230/packages/kit-core/dist/index.js
var DAY_MS = 24 * 60 * 60 * 1e3;
function hasAccess(state, now = Date.now()) {
  return state.pro || (state.trialUntil ?? 0) > now || state.freeQuota?.activeAllowed === true;
}
function trialDaysLeft(state, now = Date.now()) {
  const remaining = (state.trialUntil ?? 0) - now;
  return remaining > 0 ? Math.ceil(remaining / DAY_MS) : 0;
}

// ../../../../../../../Workspace/yunfan-reco-1230/packages/kit-web/dist/menu-visibility.js
function observePromoView(node, shown3, duration) {
  if (typeof window.IntersectionObserver !== "function")
    return () => {
    };
  let timer;
  let port;
  let since;
  let done = false, counted = false, total = 0, last = -1;
  const publish = (ms) => {
    const value = Math.min(6e5, Math.floor(ms));
    if (counted && duration && value > last) {
      last = value;
      duration(value);
    }
  };
  const pause = () => {
    if (since === void 0)
      return;
    total += performance.now() - since;
    since = void 0;
    publish(total);
  };
  const cancel = () => {
    clearTimeout(timer);
    port?.close();
    port = void 0;
    pause();
  };
  const commit = () => {
    if (!done && !counted && node.isConnected && !document.hidden && !node.closest("[hidden]")) {
      counted = true;
      shown3();
      if (!duration)
        stop();
    }
  };
  const check = () => {
    if (!node.isConnected)
      return stop();
    if (done || document.hidden)
      return cancel();
    const r = node.getBoundingClientRect();
    const x = r.left + r.width / 2, y = r.top + r.height / 2;
    const sample = (visible) => {
      clearTimeout(timer);
      port?.close();
      port = void 0;
      if (done)
        return;
      if (!visible)
        pause();
      else
        since ??= performance.now();
      if (since !== void 0 && performance.now() - since >= 1e3)
        commit();
      if (counted && since !== void 0 && duration) {
        const elapsed = total + performance.now() - since;
        if (last < 0 || elapsed - last >= 1e4)
          publish(elapsed);
      }
      if (!done)
        timer = setTimeout(check, visible ? 200 : 400);
    };
    const style = window.getComputedStyle(node);
    if (style.visibility !== "visible" || style.opacity === "0" || !node.contains(document.elementFromPoint(x, y)))
      return sample(false);
    if (window.parent === window || typeof MessageChannel !== "function")
      return sample(true);
    const channel = new MessageChannel();
    port = channel.port1;
    port.onmessage = (e) => {
      if (port === channel.port1)
        sample(e.data === true);
    };
    window.parent.postMessage({ type: "yunfan:panel-visible", x: x / innerWidth, y: y / innerHeight }, "*", [channel.port2]);
    timer = setTimeout(() => sample(true), 150);
  };
  const observer = new window.IntersectionObserver((entries) => {
    for (const entry of entries) {
      cancel();
      if (!done && entry.isIntersecting && entry.intersectionRatio >= 0.5)
        check();
    }
  }, { threshold: [0, 0.5] });
  const refresh = () => {
    cancel();
    observer.disconnect();
    if (!done && !document.hidden)
      observer.observe(node);
  };
  const click = (event) => {
    if (event.isTrusted) {
      commit();
      if (duration)
        publish(total + (since === void 0 ? 0 : performance.now() - since));
    }
  };
  function stop() {
    if (done)
      return;
    done = true;
    cancel();
    observer.disconnect();
    window.removeEventListener("pagehide", cancel);
    node.removeEventListener("click", click, true);
    document.removeEventListener("visibilitychange", refresh);
  }
  window.addEventListener("pagehide", cancel);
  node.addEventListener("click", click, true);
  document.addEventListener("visibilitychange", refresh);
  refresh();
  return stop;
}

// ../../../../../../../Workspace/yunfan-reco-1230/packages/kit-web/dist/notehandoff.js
var ZHIYUAN_SITE_APP = "zhiyuanv";
var NOTE_HANDOFF_APP = "noterecall";
var ZHIYUAN_SITE_PARTS = [
  ["rect", { x: "16", y: "16", width: "480", height: "480", rx: "114", fill: "#172554" }],
  ["path", { fill: "#1e3a8a", "fill-opacity": "0.6", d: "M130 16H382A114 114 0 0 1 496 130V232Q256 304 16 252V130A114 114 0 0 1 130 16Z" }],
  ["path", { fill: "#fff", d: "M244 96C249 96 254 100 256 107C266 178 264 256 252 332C251 338 246 342 240 342L130 350C122 351 117 343 120 336C160 254 202 172 236 102C238 98 241 96 244 96Z" }],
  ["path", { fill: "#93c5fd", "fill-opacity": "0.38", d: "M244 96C249 96 254 100 256 107C266 178 264 256 252 332C251 338 246 342 240 342L210 344C228 262 239 178 244 96Z" }],
  ["path", { fill: "#22d3ee", d: "M284 156C288 154 293 155 297 158C350 198 386 260 394 328C395 336 389 342 381 342H274C267 342 262 336 264 329C278 274 284 216 280 164C280 160 281 157 284 156Z" }],
  ["path", { fill: "#38bdf8", d: "M110 388C176 368 294 378 404 358C409 357 413 363 409 367C374 406 308 422 226 418C172 415 134 404 109 395C104 393 105 389 110 388Z" }],
  ["path", { fill: "#fbbf24", d: "M366 94C368 112 374 118 392 120C374 122 368 128 366 146C364 128 358 122 340 120C358 118 364 112 366 94Z" }]
];
var NOTE_HANDOFF_PARTS = [
  ["#111c3d", "M512 100C706 100 794 100 859 165C924 230 924 318 924 512C924 706 924 794 859 859C794 924 706 924 512 924C318 924 230 924 165 859C100 794 100 706 100 512C100 318 100 230 165 165C230 100 318 100 512 100Z"],
  ["#fff", "M272 272C356 272 428 292 485 326Q493 331 493 340V746C493 755 483 760 476 755C420 721 350 704 272 704A44 44 0 0 1 228 660V316A44 44 0 0 1 272 272Z"],
  ["#38bdf8", "M539 326C596 292 668 272 752 272A44 44 0 0 1 796 316V426A40 40 0 0 1 756 466C678 466 608 483 551 517C542 522 531 516 531 506V340Q531 331 539 326Z"],
  ["#2563eb", "M539 556C596 522 668 502 752 502A44 44 0 0 1 796 546V660A44 44 0 0 1 752 704C674 704 604 721 548 755C541 760 531 755 531 746V570Q531 561 539 556Z"]
];
var line = (stroke, d) => ["path", { d, fill: "none", stroke, "stroke-width": "22", "stroke-linecap": "round" }];
var pill = (fill2, y) => ["rect", { x: "344", y, width: "104", height: "64", rx: "32", fill: fill2 }];
var INKMAP_PARTS = [
  ["rect", { x: "16", y: "16", width: "480", height: "480", fill: "#1d4ed8" }],
  line("#38bdf8", "M244 256C304 256 298 134 356 134"),
  line("#34d399", "M244 256H352"),
  line("#fbbf24", "M244 256C304 256 298 378 356 378"),
  ["rect", { x: "64", y: "182", width: "194", height: "148", rx: "30", fill: "#fff" }],
  ["path", { fill: "#1e3a8a", d: "M89 296V216H105L128.7 253L152 216H168V296H151V248L128.7 278L106 248V296ZM197 216H214V256H233L205.5 298L178 256H197Z" }],
  pill("#38bdf8", "102"),
  pill("#34d399", "224"),
  pill("#fbbf24", "346")
];
function drawIcon(className, viewBox, parts) {
  const make = (tag, attributes) => {
    const node = document.createElementNS("http://www.w3.org/2000/svg", tag);
    for (const [name, value] of Object.entries(attributes))
      node.setAttribute(name, value);
    return node;
  };
  const svg = make("svg", { class: className, viewBox, width: "40", height: "40", "aria-hidden": "true" });
  svg.append(...parts.map(([tag, attributes]) => make(tag, attributes)));
  return svg;
}
function builtInIcon({ app, title }) {
  if (app === ZHIYUAN_SITE_APP)
    return drawIcon("bundle-card-icon", "16 16 480 480", ZHIYUAN_SITE_PARTS);
  if (app === NOTE_HANDOFF_APP)
    return drawIcon("bundle-card-icon", "100 100 824 824", NOTE_HANDOFF_PARTS.map(([fill2, d]) => ["path", { fill: fill2, d }]));
  if (app === "inkmap")
    return drawIcon("bundle-card-icon", "16 16 480 480", INKMAP_PARTS);
  const tile = document.createElement("span");
  tile.className = "bundle-card-icon bundle-card-letter";
  tile.setAttribute("aria-hidden", "true");
  tile.textContent = [...title.trim()][0]?.toUpperCase() ?? "";
  return tile;
}
function productIcon(product) {
  const src = promoIcon(product);
  if (!src)
    return builtInIcon(product);
  const img = document.createElement("img");
  img.className = "bundle-card-icon";
  img.alt = "";
  img.width = img.height = 40;
  img.addEventListener("error", () => img.replaceWith(builtInIcon(product)), { once: true });
  img.src = src;
  return img;
}
function fillProductCard(card, product, tag) {
  const span = (className, text4) => {
    const node = document.createElement("span");
    node.className = className;
    node.textContent = text4;
    return node;
  };
  const text3 = span("bundle-card-text", "");
  const title = document.createElement("strong");
  title.textContent = product.title;
  text3.append(span("bundle-card-tag", tag), title, span("", product.body));
  card.classList.add("bundle-card");
  card.replaceChildren(productIcon(product), text3);
}

// ../../../../../../../Workspace/yunfan-reco-1230/packages/kit-web/dist/promo.js
var LABELS2 = {
  zh: { sponsored: "\u63A8\u5E7F", close: "\u5173\u95ED", more: "\u66F4\u591A", dismissApp: "\u4E0D\u518D\u63A8\u8350\u8FD9\u4E2A\u4EA7\u54C1" },
  en: { sponsored: "Promoted", close: "Close", more: "More", dismissApp: "Don't recommend this product" }
};
var pageLocale = () => /^zh/i.test(document.documentElement.lang || navigator.language || "") ? "zh" : "en";
function promoLabels(locale = pageLocale()) {
  return { ...LABELS2[locale] };
}
function promoAnswer(raw) {
  if (!raw || typeof raw !== "object")
    return {};
  const { item, retryInMs } = raw;
  const wait = typeof retryInMs === "number" && Number.isFinite(retryInMs) && retryInMs > 0 ? Math.min(retryInMs, 12e4) : void 0;
  return { ...item && typeof item === "object" && { item }, ...wait && { retryInMs: wait } };
}
var dismissAppLabel = () => LABELS2[pageLocale()].dismissApp;
function el(tag, className, text3) {
  const node = document.createElement(tag);
  node.className = className;
  if (text3 !== void 0)
    node.textContent = text3;
  return node;
}
function showPromo(parent, view) {
  const { item, labels } = view;
  const root = el("aside", `yf-promo yf-promo-${view.form}`);
  root.setAttribute("role", "complementary");
  root.setAttribute("aria-label", labels.sponsored);
  const notify = (event, visibleMs) => {
    if (!item.requestId)
      return view.onEvent(event);
    view.onEvent(event, { requestId: item.requestId, position: 1, visibleMs });
  };
  let gone = false;
  let menuOpen = false;
  let stopView = () => {
  };
  const remove = () => {
    stopView();
    if (gone)
      return;
    gone = true;
    document.removeEventListener("pointerdown", outside, true);
    root.remove();
  };
  const go = el("button", "yf-promo-open");
  go.type = "button";
  go.setAttribute("aria-label", item.title);
  go.title = `${item.title}
${item.body}`;
  go.addEventListener("click", () => {
    notify("clicked");
    view.open(attributedUrl(item));
    remove();
  });
  const more = el("button", "yf-promo-more", "\u22EF");
  more.type = "button";
  more.title = labels.more ?? "More";
  more.setAttribute("aria-label", labels.more ?? "More");
  more.setAttribute("aria-haspopup", "menu");
  more.setAttribute("aria-expanded", "false");
  const menu = el("div", "yf-promo-menu");
  menu.setAttribute("role", "menu");
  menu.hidden = true;
  const entry = (label2, choose) => {
    const button = el("button", "yf-promo-menu-item", label2);
    button.type = "button";
    button.setAttribute("role", "menuitem");
    button.addEventListener("click", () => {
      choose();
      remove();
    });
    menu.append(button);
  };
  entry(labels.dismissApp || dismissAppLabel(), () => {
    notify("dismissed_app");
    view.onNever?.("app");
  });
  const setMenu = (open, focus = false) => {
    menuOpen = open;
    menu.hidden = !open;
    more.setAttribute("aria-expanded", String(open));
    if (open)
      menu.querySelector("button")?.focus();
    else if (focus)
      more.focus();
  };
  more.addEventListener("click", () => setMenu(!menuOpen));
  menu.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      event.stopPropagation();
      setMenu(false, true);
    }
  });
  function outside(event) {
    if (menuOpen && event.target instanceof Node && !menu.contains(event.target) && event.target !== more)
      setMenu(false);
  }
  document.addEventListener("pointerdown", outside, true);
  const close = el("button", "yf-promo-close", "\xD7");
  close.type = "button";
  close.title = labels.close;
  close.setAttribute("aria-label", labels.close);
  close.addEventListener("click", () => {
    notify("dismissed");
    remove();
  });
  const corner = el("div", "yf-promo-corner");
  corner.append(el("span", "yf-promo-tag", labels.sponsored), more, close, menu);
  const body = el("div", "yf-promo-body");
  body.append(corner, el("strong", "yf-promo-title", item.title), el("p", "yf-promo-text", item.body));
  if (parent.classList.contains("upgrade-promo"))
    body.append(el("span", "yf-promo-cta", (item.cta || item.title).replace(/\s*→$/, "") + " \u2192"));
  root.append(go, productIcon(item), body);
  parent.append(root);
  if (item.requestId && typeof window.IntersectionObserver === "function") {
    stopView = observePromoView(root, () => notify("shown"), (ms) => notify("visible", ms));
  } else if (item.placement === "tools_menu" || window.parent !== window && typeof window.IntersectionObserver === "function" && item.placement !== "paywall")
    stopView = observePromoView(root, () => notify("shown"));
  else
    notify("shown");
  return remove;
}
function fillToolEntry(card, tool, locale) {
  fillProductCard(card, tool, LABELS2[locale ?? pageLocale()].sponsored);
}

// ../../../../../../../Workspace/yunfan-reco-1230/packages/kit-web/dist/more-tools.js
var HEADING = { zh: "\u66F4\u591A\u5DE5\u5177", en: "More tools" };
function mountMoreTools(host, options = {}) {
  mountPaywallCard(host, options);
  const panel = document.querySelector("#account-panel");
  if (!panel)
    return;
  const label2 = options.label ?? HEADING[options.locale ?? (/^zh/i.test(document.documentElement.lang || navigator.language || "") ? "zh" : "en")];
  const fixed = panel.querySelector("#account-buy-bundle");
  if (fixed)
    fixed.style.display = "none";
  watchTools(panel, host, label2, options.signal, options.locale);
}
var activeMenus = /* @__PURE__ */ new WeakMap();
function mountPaidCatalog(panel, host) {
  return activeMenus.has(panel) ? () => {
  } : watchTools(panel, host);
}
function watchTools(panel, host, label2, signal, locale) {
  activeMenus.get(panel)?.();
  const paidOnly = label2 === void 0;
  let section;
  let drawn = "";
  let asked = 0;
  let views = [];
  const clear = () => {
    views.splice(0).forEach((stop2) => stop2());
    section?.remove();
    section = void 0;
    drawn = "";
  };
  const load = async () => {
    const turn = ++asked;
    const paid = panel.dataset.paid === "true";
    if (panel.hidden || section && section.dataset.paid !== String(paid))
      clear();
    if (panel.hidden || signal?.aborted || paidOnly && !paid)
      return;
    const result = await host.moreTools().catch(() => void 0);
    if (turn !== asked || panel.hidden || signal?.aborted || result === void 0)
      return;
    const entries = sanitizePromoItems(result);
    const catalog = paid ? entries.find((tool) => tool.app === "zhiyuanv") : void 0;
    const tools = entries.filter((tool) => (!paidOnly || tool.id.startsWith("rr-")) && (!catalog || tool.app !== catalog.app));
    const list3 = JSON.stringify([catalog, tools]);
    if (list3 === drawn)
      return;
    clear();
    drawn = list3;
    if (!catalog && !tools.length)
      return;
    section = document.createElement("div");
    section.id = "account-tools";
    section.className = "account-tools";
    section.dataset.paid = String(paid);
    if (catalog)
      appendCards(section, [catalog], host, locale, true);
    if (tools.length) {
      const heading = document.createElement("p");
      heading.textContent = label2 ?? HEADING[locale ?? (/^zh/i.test(document.documentElement.lang || navigator.language || "") ? "zh" : "en")];
      section.append(heading);
      appendCards(section, tools, host, locale);
    }
    const feedback = panel.querySelector("#account-feedback-bar");
    if (feedback)
      feedback.before(section);
    else
      panel.append(section);
    const displayed = catalog ? [catalog, ...tools] : tools;
    views = Array.from(section.querySelectorAll("button"), (button, i) => watchEntry(button, host, displayed[i], i + 1));
  };
  const observer = new window.MutationObserver(() => void load());
  const stop = () => {
    if (activeMenus.get(panel) !== stop)
      return;
    ++asked;
    observer.disconnect();
    activeMenus.delete(panel);
    clear();
  };
  activeMenus.set(panel, stop);
  observer.observe(panel, { attributes: true, attributeFilter: ["hidden", "data-paid", "data-promo-pref"] });
  signal?.addEventListener("abort", stop, { once: true });
  void load();
  return stop;
}
function mountPaywallCard(host, options) {
  const paywall = document.querySelector("#upgrade");
  const card = document.querySelector("#buy-bundle");
  if (!paywall || !card)
    return;
  let drawn = "";
  let shown3;
  let stopView = () => {
  };
  let asking = false;
  const load = async () => {
    if (paywall.hidden || card.hidden) {
      stopView();
      drawn = "";
      return;
    }
    if (asking)
      return;
    asking = true;
    const tools = await host.moreTools().catch(() => void 0);
    asking = false;
    if (!tools || options.signal?.aborted || paywall.hidden || card.hidden)
      return;
    shown3 = tools[0];
    card.style.display = shown3 ? "" : "none";
    const next = JSON.stringify(shown3 ?? null);
    if (next === drawn)
      return;
    stopView();
    if (!shown3) {
      drawn = "";
      delete card.dataset.promo;
      return;
    }
    const id = shown3.id;
    stopView = observePromoView(card, () => host.promoEvent(id, "shown", "popup"));
    drawn = next;
    fillToolEntry(card, shown3, options.locale);
    card.dataset.promo = shown3.id;
    card.href = attributedUrl(shown3);
  };
  card.addEventListener("click", () => {
    if (shown3)
      host.promoEvent(shown3.id, "clicked", "popup");
  }, options.signal && { signal: options.signal });
  const observer = new window.MutationObserver(() => void load());
  for (const one of [paywall, card])
    observer.observe(one, { attributes: true, attributeFilter: ["hidden"] });
  options.signal?.addEventListener("abort", () => {
    stopView();
    observer.disconnect();
  }, { once: true });
  void load();
}
function menuEvent(host, item, position, event, visibleMs) {
  if (item.requestId)
    host.promoEvent(item.id, event, "inline", { requestId: item.requestId, position, visibleMs });
  else if (event !== "visible")
    host.promoEvent(item.id, event, "inline");
}
function watchEntry(button, host, item, position) {
  return observePromoView(button, () => menuEvent(host, item, position, "shown"), item.requestId ? (ms) => menuEvent(host, item, position, "visible", ms) : void 0);
}
function appendCards(section, tools, host, locale, catalog = false) {
  for (const tool of tools) {
    const button = document.createElement("button");
    button.type = "button";
    fillToolEntry(button, tool, locale);
    if (catalog)
      button.classList.add("account-catalog");
    button.addEventListener("click", () => {
      menuEvent(host, tool, Array.from(section.querySelectorAll("button")).indexOf(button) + 1, "clicked");
      host.openExternalUrl(attributedUrl(tool));
    });
    section.append(button);
  }
}

// ../../../../../../../Workspace/yunfan-reco-1230/packages/kit-web/dist/paywall-promo.js
function loadPaywallPromo(slot, host, locale, visible) {
  let stopped = false;
  let remove;
  let observer;
  const stop = () => {
    stopped = true;
    observer?.disconnect();
    remove?.();
    slot.hidden = true;
  };
  async function load() {
    if (host.capabilities.promo === "none" || !host.paywallPromo || !host.promoEvent || !visible())
      return;
    const [item] = sanitizePromoItems([await host.paywallPromo()]);
    if (stopped || !visible() || !slot.isConnected || !item?.placements?.includes(PROMO_PAYWALL_PLACEMENT))
      return;
    if (item.forms && !item.forms.includes("inline"))
      return;
    let shown3 = false;
    const impression = () => {
      if (shown3 || stopped || !visible())
        return;
      shown3 = true;
      observer?.disconnect();
      host.promoEvent?.(item.id, "shown", "inline");
    };
    slot.hidden = false;
    remove = showPromo(slot, {
      item,
      form: "inline",
      labels: promoLabels(locale),
      open(url) {
        if (host.openExternalUrl)
          host.openExternalUrl(url);
        else
          window.open(url, "_blank", "noopener,noreferrer");
      },
      onEvent(event) {
        if (event === "shown") {
          if (typeof IntersectionObserver === "undefined")
            return impression();
          observer = new IntersectionObserver((entries) => {
            if (entries.some((entry) => entry.isIntersecting))
              impression();
          });
          observer.observe(slot);
          return;
        }
        impression();
        host.promoEvent?.(item.id, event, "inline");
        stop();
      }
    });
  }
  void load().catch(stop);
  return stop;
}

// ../../../../../../../Workspace/yunfan-reco-1230/packages/kit-web/dist/editor-frame.js
var EDITOR_OPEN_MESSAGE = "yunfan-open";
function editorOpener() {
  if (typeof window === "undefined" || window.parent === window)
    return void 0;
  const outer = window.location?.ancestorOrigins?.[0];
  if (!outer?.startsWith("vscode-webview://"))
    return void 0;
  return (url) => window.parent.postMessage({ type: EDITOR_OPEN_MESSAGE, url }, outer);
}
var EDITOR_COPY_MESSAGE = "yunfan-copy";
var EDITOR_COPIED_MESSAGE = "yunfan-copied";
async function copyText(text3) {
  const outer = typeof window === "undefined" || window.parent === window ? void 0 : window.location?.ancestorOrigins?.[0];
  if (!outer?.startsWith("vscode-webview://"))
    return navigator.clipboard.writeText(text3);
  return new Promise((resolve, reject) => {
    const id = crypto.randomUUID();
    const finish = (ok) => {
      window.clearTimeout(timer);
      window.removeEventListener("message", receive);
      if (ok)
        resolve();
      else
        reject(new Error("The editor did not copy the text"));
    };
    const receive = (event) => {
      if (event.source === window.parent && event.data?.type === EDITOR_COPIED_MESSAGE && event.data.id === id)
        finish(event.data.ok === true);
    };
    const timer = window.setTimeout(() => finish(false), 3e3);
    window.addEventListener("message", receive);
    window.parent.postMessage({ type: EDITOR_COPY_MESSAGE, id, text: text3 }, outer);
  });
}
var EDITOR_THEME_MESSAGE = "yunfan-theme";
function followColorScheme(signal) {
  const scheme = typeof window === "undefined" ? void 0 : window.matchMedia?.("(prefers-color-scheme: dark)");
  if (!scheme)
    return;
  let told;
  const apply = () => {
    const dark = told ?? scheme.matches;
    document.documentElement.classList.toggle("dark", dark);
    document.documentElement.classList.toggle("light", !dark);
  };
  const outer = window.parent === window ? void 0 : window.location?.ancestorOrigins?.[0];
  if (outer?.startsWith("vscode-webview://")) {
    window.addEventListener("message", (event) => {
      if (event.source !== window.parent || event.data?.type !== EDITOR_THEME_MESSAGE)
        return;
      told = event.data.dark === true;
      apply();
    }, signal ? { signal } : void 0);
    window.parent.postMessage({ type: EDITOR_THEME_MESSAGE }, outer);
  }
  apply();
  scheme.addEventListener?.("change", apply);
  signal?.addEventListener("abort", () => scheme.removeEventListener?.("change", apply), { once: true });
}

// ../../../../../../../Workspace/yunfan-reco-1230/packages/kit-web/dist/new-version.js
var SEEN = "yunfan.newVersion.seen";
function createNewVersionView(options) {
  const { t, panel, openDownload } = options;
  let drawn = "";
  let card;
  let line2;
  const seen = () => {
    try {
      return localStorage.getItem(SEEN);
    } catch {
      return null;
    }
  };
  function content(next) {
    const title = document.createElement("strong");
    title.textContent = t("newVersionTitle", { version: next.version });
    const text3 = document.createElement("span");
    text3.textContent = t(`newVersion.${next.how}`);
    const nodes = [title, text3];
    if (next.command) {
      const command = document.createElement("code");
      command.textContent = next.command;
      const copy = document.createElement("button");
      copy.type = "button";
      copy.textContent = t("newVersionCopy");
      copy.addEventListener("click", () => {
        void copyText(next.command).then(() => {
          copy.textContent = t("newVersionCopied");
        }, () => {
        });
      });
      nodes.push(command, copy);
    } else if (next.how === "reinstall" && openDownload) {
      const open = document.createElement("button");
      open.type = "button";
      open.textContent = t("newVersionDownload");
      open.addEventListener("click", openDownload);
      nodes.push(open);
    }
    return nodes;
  }
  function remove() {
    card?.remove();
    line2?.remove();
    card = line2 = void 0;
    drawn = "";
  }
  return {
    remove,
    show(next) {
      const key = next ? JSON.stringify(next) : "";
      if (key === drawn)
        return;
      remove();
      drawn = key;
      if (!next)
        return;
      line2 = document.createElement("div");
      line2.className = "account-new-version";
      line2.append(...content(next));
      const feedback = panel.querySelector("#account-feedback-bar");
      if (feedback)
        feedback.before(line2);
      else
        panel.append(line2);
      if (seen() === next.version)
        return;
      card = document.createElement("div");
      card.className = "new-version-card";
      card.setAttribute("role", "status");
      const close = document.createElement("button");
      close.type = "button";
      close.className = "new-version-close";
      close.textContent = "\xD7";
      close.setAttribute("aria-label", t("newVersionClose"));
      close.addEventListener("click", () => {
        try {
          localStorage.setItem(SEEN, next.version);
        } catch {
        }
        card?.remove();
        card = void 0;
      });
      card.append(...content(next), close);
      document.body.append(card);
    }
  };
}

// ../../../../../../../Workspace/yunfan-reco-1230/packages/kit-web/dist/feedback.js
var MAX_IMAGES = 4;
var MAX_IMAGE_BYTES = 512 * 1024;
var MAX_CANVAS_EDGE = 1600;
var ALLOWED_MIMES = /* @__PURE__ */ new Set(["image/webp", "image/png", "image/jpeg", "image/gif"]);
var DRAFT_KEY = "yunfan_feedback_draft_v1";
function arrayBufferToBase64(buf) {
  const bytes = new Uint8Array(buf);
  let binary = "";
  for (let i = 0; i < bytes.length; i += 32768) {
    binary += String.fromCharCode(...bytes.subarray(i, i + 32768));
  }
  return btoa(binary);
}
function estimateDataUrlBytes(dataUrl) {
  const comma = dataUrl.indexOf(",");
  if (comma < 0)
    return dataUrl.length;
  return Math.floor((dataUrl.length - comma - 1) * 3 / 4);
}
function loadImageElement(blob) {
  return new Promise((resolve, reject) => {
    const url = URL.createObjectURL(blob);
    const img = new Image();
    img.onload = () => {
      URL.revokeObjectURL(url);
      resolve(img);
    };
    img.onerror = () => {
      URL.revokeObjectURL(url);
      reject(new Error("decode failed"));
    };
    img.src = url;
  });
}
async function compressFeedbackImage(file, ui) {
  const mime = (file.type || "").toLowerCase();
  if (!ALLOWED_MIMES.has(mime)) {
    throw new Error(ui.t("feedbackImageTypeError"));
  }
  const probe = document.createElement("canvas");
  let ctx = null;
  try {
    ctx = probe.getContext("2d");
  } catch {
    ctx = null;
  }
  if (!ctx || mime === "image/gif" && file.size <= MAX_IMAGE_BYTES) {
    if (file.size > MAX_IMAGE_BYTES)
      throw new Error(ui.t("feedbackImageSizeError"));
    const buf = await file.arrayBuffer();
    return { data: `data:${mime};base64,${arrayBufferToBase64(buf)}`, mimeType: mime };
  }
  const img = await loadImageElement(file);
  const srcW = img.naturalWidth || img.width || 1;
  const srcH = img.naturalHeight || img.height || 1;
  for (const maxEdge of [MAX_CANVAS_EDGE, 1100, 800]) {
    const scale = Math.min(1, maxEdge / Math.max(srcW, srcH));
    probe.width = Math.max(1, Math.round(srcW * scale));
    probe.height = Math.max(1, Math.round(srcH * scale));
    const drawCtx = probe.getContext("2d");
    if (!drawCtx)
      break;
    drawCtx.clearRect(0, 0, probe.width, probe.height);
    drawCtx.drawImage(img, 0, 0, probe.width, probe.height);
    let dataUrl = probe.toDataURL("image/webp", 0.82);
    let outMime = "image/webp";
    if (!dataUrl.startsWith("data:image/webp")) {
      dataUrl = probe.toDataURL("image/jpeg", 0.78);
      outMime = "image/jpeg";
    }
    if (estimateDataUrlBytes(dataUrl) <= MAX_IMAGE_BYTES) {
      return { data: dataUrl, mimeType: outMime };
    }
  }
  throw new Error(ui.t("feedbackImageSizeError"));
}
function readDraft() {
  try {
    return sessionStorage.getItem(DRAFT_KEY) ?? "";
  } catch {
    return "";
  }
}
function writeDraft(text3) {
  try {
    if (text3)
      sessionStorage.setItem(DRAFT_KEY, text3);
    else
      sessionStorage.removeItem(DRAFT_KEY);
  } catch {
  }
}
function formatShortTime(iso, tag) {
  const date2 = new Date(iso);
  if (Number.isNaN(date2.getTime()))
    return iso.slice(0, 16).replace("T", " ");
  return new Intl.DateTimeFormat(tag, {
    month: "short",
    day: "numeric",
    hour: "2-digit",
    minute: "2-digit"
  }).format(date2);
}
function createFeedbackController(api, ui, options = {}) {
  const root = document.querySelector("#yunfan-feedback");
  const banner = document.querySelector("#yunfan-review-banner");
  const panelBar = document.querySelector("#account-feedback-bar");
  const panelBtn = document.querySelector("#account-feedback-btn");
  const panelUnread = document.querySelector("#account-feedback-unread");
  const avatarDot = document.querySelector("#account-unread-dot");
  const paywallWrap = document.querySelector("#upgrade-feedback-wrap");
  const paywallBtn = document.querySelector("#upgrade-feedback-btn");
  if (!root) {
    return {
      isOpen: () => false,
      open() {
      },
      close() {
      },
      showReviewBanner() {
      },
      syncAccount() {
      },
      async refreshUnread() {
      },
      dispose() {
      }
    };
  }
  ui.applyI18n(root);
  if (banner)
    ui.applyI18n(banner);
  if (panelBar)
    panelBar.hidden = false;
  if (paywallWrap)
    paywallWrap.hidden = false;
  const q = (sel) => root.querySelector(sel);
  const tabCompose = q("#yf-fb-tab-compose");
  const tabMine = q("#yf-fb-tab-mine");
  const mineBadge = q("#yf-fb-mine-badge");
  const closeBtn = q("#yf-fb-close");
  const composePane = q("#yf-fb-compose-pane");
  const dropzone = q("#yf-fb-dropzone");
  const contentInput = q("#yf-fb-content");
  const thumbsWrap = q("#yf-fb-thumbs");
  const addImgBtn = q("#yf-fb-add-img");
  const fileInput = q("#yf-fb-file");
  const contactField = q("#yf-fb-contact-field");
  const contactInput = q("#yf-fb-contact");
  const contactSigned = q("#yf-fb-contact-signed");
  const statusEl = q("#yf-fb-status");
  const submitBtn = q("#yf-fb-submit");
  const minePane = q("#yf-fb-mine-pane");
  const mineList = q("#yf-fb-mine-list");
  const threadView = q("#yf-fb-thread-view");
  const backBtn = q("#yf-fb-back");
  const threadMsgs = q("#yf-fb-thread-msgs");
  const replyForm = q("#yf-fb-reply-form");
  const replyText = q("#yf-fb-reply-text");
  const replyThumbs = q("#yf-fb-reply-thumbs");
  const replyAddImg = q("#yf-fb-reply-add-img");
  const replyFile = q("#yf-fb-reply-file");
  const replyStatus = q("#yf-fb-reply-status");
  const replySubmit = q("#yf-fb-reply-submit");
  const zoomOverlay = q("#yf-fb-zoom");
  const zoomImg = q("#yf-fb-zoom-img");
  let disposed = false;
  let activeTab = "compose";
  let category = "bug";
  let stagedCompose = [];
  let stagedReply = [];
  let tickets = [];
  let activeThread = null;
  let unreadCount = 0;
  let sending = false;
  let triggerEl = null;
  const cleanups = [];
  function listen(target, type, fn) {
    target.addEventListener(type, fn);
    cleanups.push(() => target.removeEventListener(type, fn));
  }
  contentInput.value = readDraft();
  function setStatus(el2, text3, kind = "error") {
    if (kind === "hide" || !text3) {
      el2.hidden = true;
      el2.textContent = "";
      return;
    }
    el2.dataset.state = kind === "ok" ? "buy" : "error";
    el2.textContent = text3;
    el2.hidden = false;
  }
  function updateUnreadBadges(count2) {
    unreadCount = Math.max(0, count2);
    const show = unreadCount > 0;
    const pillText = show ? ui.t("feedbackUnreadPill", { count: unreadCount }) : "";
    if (avatarDot)
      avatarDot.hidden = !show;
    if (panelUnread) {
      panelUnread.hidden = !show;
      panelUnread.textContent = pillText;
    }
    mineBadge.hidden = !show;
    mineBadge.textContent = pillText;
  }
  function openZoom(src) {
    if (!src)
      return;
    zoomImg.src = src;
    zoomOverlay.hidden = false;
  }
  function renderThumbs(container, list3, addBtn) {
    container.textContent = "";
    list3.forEach((img, index) => {
      const item = document.createElement("div");
      item.className = "yf-fb-thumb";
      const pic = document.createElement("img");
      pic.src = img.data;
      pic.alt = "";
      pic.addEventListener("click", () => openZoom(img.data));
      const del = document.createElement("button");
      del.type = "button";
      del.className = "yf-fb-thumb-del";
      del.textContent = "\xD7";
      del.title = ui.t("feedbackRemoveImage");
      del.setAttribute("aria-label", ui.t("feedbackRemoveImage"));
      del.addEventListener("click", () => {
        list3.splice(index, 1);
        renderThumbs(container, list3, addBtn);
      });
      item.append(pic, del);
      container.appendChild(item);
    });
    addBtn.hidden = list3.length >= MAX_IMAGES;
  }
  async function ingestFiles(files, list3, container, addBtn, errEl) {
    setStatus(errEl, "", "hide");
    for (const blob of files) {
      if (list3.length >= MAX_IMAGES) {
        setStatus(errEl, ui.t("feedbackImageLimitError"), "error");
        break;
      }
      try {
        const compressed = await compressFeedbackImage(blob, ui);
        if (disposed)
          return;
        list3.push(compressed);
        renderThumbs(container, list3, addBtn);
      } catch (err) {
        setStatus(errEl, err instanceof Error ? err.message : String(err), "error");
      }
    }
  }
  function bindImageInputs(textarea, zone, pickerBtn, picker, getList, thumbsEl, errEl) {
    listen(textarea, "paste", (event) => {
      const items = event.clipboardData?.items;
      if (!items)
        return;
      const blobs = [];
      for (let i = 0; i < items.length; i++) {
        const it = items[i];
        if (it.type.startsWith("image/")) {
          const file = it.getAsFile();
          if (file)
            blobs.push(file);
        }
      }
      if (blobs.length) {
        event.preventDefault();
        void ingestFiles(blobs, getList(), thumbsEl, pickerBtn, errEl);
      }
    });
    listen(zone, "dragover", (event) => {
      if (event.dataTransfer?.types.includes("Files")) {
        event.preventDefault();
        zone.classList.add("is-dragover");
      }
    });
    listen(zone, "dragleave", () => zone.classList.remove("is-dragover"));
    listen(zone, "drop", (event) => {
      zone.classList.remove("is-dragover");
      const files = event.dataTransfer?.files;
      if (!files?.length)
        return;
      const imgs = Array.from(files).filter((f) => f.type.startsWith("image/"));
      if (imgs.length) {
        event.preventDefault();
        void ingestFiles(imgs, getList(), thumbsEl, pickerBtn, errEl);
      }
    });
    listen(pickerBtn, "click", () => picker.click());
    listen(picker, "change", () => {
      if (picker.files?.length) {
        void ingestFiles(Array.from(picker.files), getList(), thumbsEl, pickerBtn, errEl);
      }
      picker.value = "";
    });
  }
  bindImageInputs(contentInput, dropzone, addImgBtn, fileInput, () => stagedCompose, thumbsWrap, statusEl);
  bindImageInputs(replyText, replyForm, replyAddImg, replyFile, () => stagedReply, replyThumbs, replyStatus);
  listen(contentInput, "input", () => writeDraft(contentInput.value));
  root.querySelectorAll("[data-fb-cat]").forEach((btn) => {
    listen(btn, "click", () => {
      category = btn.dataset.fbCat || "bug";
      root.querySelectorAll("[data-fb-cat]").forEach((b) => {
        b.classList.toggle("is-active", b === btn);
      });
    });
  });
  function categoryLabel(cat) {
    switch (cat) {
      case "feature":
        return ui.t("feedbackCatFeature");
      case "billing":
        return ui.t("feedbackCatBilling");
      case "ux":
        return ui.t("feedbackCatUx");
      default:
        return ui.t("feedbackCatBug");
    }
  }
  function renderMineList() {
    threadView.hidden = true;
    mineList.hidden = false;
    mineList.textContent = "";
    if (!tickets.length) {
      const empty = document.createElement("p");
      empty.className = "yf-fb-empty";
      empty.textContent = ui.t("feedbackMineEmpty");
      mineList.appendChild(empty);
      return;
    }
    for (const item of tickets) {
      const row = document.createElement("button");
      row.type = "button";
      row.className = `yf-fb-row${item.unread ? " is-unread" : ""}`;
      const top = document.createElement("div");
      top.className = "yf-fb-row-top";
      const statusSpan = document.createElement("span");
      statusSpan.className = `yf-fb-status-pill is-${item.status}`;
      statusSpan.textContent = ui.t(item.status === "closed" ? "feedbackStatusClosed" : "feedbackStatusOpen");
      const catSpan = document.createElement("span");
      catSpan.className = "yf-fb-cat-tag";
      catSpan.textContent = categoryLabel(item.category);
      top.append(statusSpan, catSpan);
      if (item.unread) {
        const unreadSpan = document.createElement("span");
        unreadSpan.className = "account-feedback-pill";
        unreadSpan.textContent = ui.t("feedbackNewReply");
        top.appendChild(unreadSpan);
      }
      const timeSpan = document.createElement("span");
      timeSpan.className = "yf-fb-time";
      timeSpan.textContent = formatShortTime(item.updatedAt || item.createdAt, ui.dateTag?.() ?? (ui.locale() === "zh" ? "zh-CN" : "en-US"));
      top.appendChild(timeSpan);
      const summary = document.createElement("p");
      summary.className = "yf-fb-row-text";
      summary.textContent = item.content;
      row.append(top, summary);
      if (item.lastReply) {
        const replyLine = document.createElement("p");
        replyLine.className = "yf-fb-row-reply";
        replyLine.textContent = `\u{1F4AC} ${item.lastReply}`;
        row.appendChild(replyLine);
      }
      row.addEventListener("click", () => void openThread(item.id));
      mineList.appendChild(row);
    }
  }
  function renderThread(ticket) {
    activeThread = ticket;
    mineList.hidden = true;
    threadView.hidden = false;
    threadMsgs.textContent = "";
    const msgs = ticket.messages?.length ? ticket.messages : [{ id: 0, senderType: "user", senderName: "", content: ticket.content, images: [], createdAt: ticket.createdAt }];
    for (const m of msgs) {
      const bubble = document.createElement("div");
      bubble.className = `yf-fb-msg is-${m.senderType}`;
      const meta = document.createElement("div");
      meta.className = "yf-fb-msg-meta";
      const who = document.createElement("strong");
      who.textContent = m.senderName || (m.senderType === "support" ? "Support" : "You");
      const when = document.createElement("span");
      when.textContent = formatShortTime(m.createdAt, ui.dateTag?.() ?? (ui.locale() === "zh" ? "zh-CN" : "en-US"));
      meta.append(who, when);
      bubble.appendChild(meta);
      if (m.content) {
        const body = document.createElement("p");
        body.className = "yf-fb-msg-text";
        body.textContent = m.content;
        bubble.appendChild(body);
      }
      if (m.images?.length) {
        const strip = document.createElement("div");
        strip.className = "yf-fb-msg-imgs";
        for (const url of m.images) {
          const img = document.createElement("img");
          img.src = url;
          img.alt = "";
          img.loading = "lazy";
          img.addEventListener("click", () => openZoom(url));
          strip.appendChild(img);
        }
        bubble.appendChild(strip);
      }
      threadMsgs.appendChild(bubble);
    }
    threadMsgs.scrollTop = threadMsgs.scrollHeight;
  }
  async function loadMine() {
    mineList.hidden = false;
    threadView.hidden = true;
    mineList.innerHTML = `<p class="yf-fb-empty"></p>`;
    mineList.querySelector("p").textContent = ui.t("feedbackMineLoading");
    try {
      const res = await api.list({ live: true });
      if (disposed)
        return;
      tickets = res.items ?? [];
      updateUnreadBadges(res.unreadCount ?? 0);
      renderMineList();
    } catch (err) {
      if (disposed)
        return;
      mineList.innerHTML = `<p class="yf-fb-empty"></p>`;
      mineList.querySelector("p").textContent = err instanceof Error ? err.message : String(err);
    }
  }
  async function openThread(id) {
    setStatus(replyStatus, "", "hide");
    try {
      const full = await api.get(id);
      if (disposed)
        return;
      const idx = tickets.findIndex((t) => t.id === id);
      if (idx >= 0) {
        tickets[idx] = { ...tickets[idx], ...full, unread: false };
      }
      updateUnreadBadges(tickets.filter((t) => t.unread).length);
      renderThread(full);
    } catch (err) {
      if (!disposed)
        options.toast?.(err instanceof Error ? err.message : String(err));
    }
  }
  function switchTab(tab, fetchMine = true) {
    activeTab = tab;
    const isCompose = tab === "compose";
    tabCompose.classList.toggle("is-active", isCompose);
    tabCompose.setAttribute("aria-selected", String(isCompose));
    tabMine.classList.toggle("is-active", !isCompose);
    tabMine.setAttribute("aria-selected", String(!isCompose));
    composePane.hidden = !isCompose;
    minePane.hidden = isCompose;
    if (!isCompose) {
      if (fetchMine)
        void loadMine();
    } else {
      contentInput.focus();
    }
  }
  listen(tabCompose, "click", () => switchTab("compose"));
  listen(tabMine, "click", () => switchTab("mine"));
  listen(backBtn, "click", () => {
    activeThread = null;
    renderMineList();
  });
  listen(composePane, "submit", (event) => {
    event.preventDefault();
    if (sending)
      return;
    const text3 = contentInput.value.trim();
    const images = stagedCompose.map((x) => ({ data: x.data, mimeType: x.mimeType }));
    if (!text3 && !images.length) {
      setStatus(statusEl, ui.t("feedbackEmptyError"), "error");
      contentInput.focus();
      return;
    }
    sending = true;
    submitBtn.disabled = true;
    submitBtn.textContent = ui.t("feedbackSubmitting");
    setStatus(statusEl, "", "hide");
    void api.submit({
      category,
      content: text3,
      ...contactInput.value.trim() && { contact: contactInput.value.trim() },
      ...images.length && { images }
    }).then((created) => {
      if (disposed)
        return;
      contentInput.value = "";
      writeDraft("");
      stagedCompose = [];
      renderThumbs(thumbsWrap, stagedCompose, addImgBtn);
      tickets = [created, ...tickets.filter((t) => t.id !== created.id)];
      options.toast?.(ui.t("feedbackSubmitted"));
      setStatus(statusEl, ui.t("feedbackSubmitted"), "ok");
      switchTab("mine", false);
      renderThread(created);
    }).catch((err) => {
      if (!disposed)
        setStatus(statusEl, err instanceof Error ? err.message : String(err), "error");
    }).finally(() => {
      if (disposed)
        return;
      sending = false;
      submitBtn.disabled = false;
      submitBtn.textContent = ui.t("feedbackSubmit");
    });
  });
  listen(replyForm, "submit", (event) => {
    event.preventDefault();
    if (sending || !activeThread)
      return;
    const text3 = replyText.value.trim();
    const images = stagedReply.map((x) => ({ data: x.data, mimeType: x.mimeType }));
    if (!text3 && !images.length) {
      setStatus(replyStatus, ui.t("feedbackEmptyError"), "error");
      replyText.focus();
      return;
    }
    sending = true;
    replySubmit.disabled = true;
    setStatus(replyStatus, "", "hide");
    void api.reply(activeThread.id, { content: text3, ...images.length && { images } }).then((updated) => {
      if (disposed)
        return;
      replyText.value = "";
      stagedReply = [];
      renderThumbs(replyThumbs, stagedReply, replyAddImg);
      const idx = tickets.findIndex((t) => t.id === updated.id);
      if (idx >= 0)
        tickets[idx] = updated;
      renderThread(updated);
    }).catch((err) => {
      if (!disposed)
        setStatus(replyStatus, err instanceof Error ? err.message : String(err), "error");
    }).finally(() => {
      if (disposed)
        return;
      sending = false;
      replySubmit.disabled = false;
    });
  });
  function open(tab, trigger) {
    if (disposed)
      return;
    if (root.hidden) {
      triggerEl = trigger ?? (document.activeElement instanceof HTMLElement ? document.activeElement : null);
      options.track?.("feedback_open");
    }
    if (banner)
      banner.hidden = true;
    setStatus(statusEl, "", "hide");
    root.hidden = false;
    options.onModalToggle?.(true);
    const targetTab = tab ?? (unreadCount > 0 ? "mine" : "compose");
    switchTab(targetTab);
  }
  function close(restoreFocus = false) {
    if (!zoomOverlay.hidden) {
      zoomOverlay.hidden = true;
      zoomImg.removeAttribute("src");
      return;
    }
    if (root.hidden)
      return;
    root.hidden = true;
    options.onModalToggle?.(false);
    if (restoreFocus && triggerEl?.getClientRects().length) {
      triggerEl.focus();
    }
    triggerEl = null;
  }
  listen(closeBtn, "click", () => close(true));
  listen(root, "pointerdown", (e) => {
    if (e.target === root)
      close(true);
  });
  listen(zoomOverlay, "click", () => {
    zoomOverlay.hidden = true;
    zoomImg.removeAttribute("src");
  });
  if (panelBtn)
    listen(panelBtn, "click", () => open(void 0, panelBtn));
  if (paywallBtn)
    listen(paywallBtn, "click", () => open("compose", paywallBtn));
  if (banner) {
    const goodBtn = banner.querySelector("#yf-rev-good");
    const fbBtn = banner.querySelector("#yf-rev-feedback");
    const revClose = banner.querySelector("#yf-rev-close");
    if (goodBtn) {
      listen(goodBtn, "click", () => {
        banner.hidden = true;
        options.track?.("review_star_click");
        void api.openReview?.();
      });
    }
    if (fbBtn) {
      listen(fbBtn, "click", () => {
        banner.hidden = true;
        options.track?.("review_feedback_click");
        open("compose", fbBtn);
      });
    }
    if (revClose) {
      listen(revClose, "click", () => {
        banner.hidden = true;
      });
    }
  }
  async function refreshUnread() {
    try {
      const res = await api.list();
      if (disposed)
        return;
      tickets = res.items ?? [];
      updateUnreadBadges(res.unreadCount ?? 0);
    } catch {
    }
  }
  return {
    isOpen: () => !root.hidden,
    open,
    close,
    showReviewBanner() {
      if (disposed || !banner || !root.hidden)
        return;
      banner.hidden = false;
      options.track?.("review_prompt_view");
    },
    syncAccount(accountLabel, isSignedIn) {
      if (isSignedIn && accountLabel) {
        contactField.hidden = true;
        contactSigned.hidden = false;
        contactSigned.textContent = ui.t("feedbackContactSignedIn", { account: accountLabel });
      } else {
        contactField.hidden = false;
        contactSigned.hidden = true;
      }
    },
    refreshUnread,
    dispose() {
      if (disposed)
        return;
      disposed = true;
      root.hidden = true;
      zoomOverlay.hidden = true;
      if (banner)
        banner.hidden = true;
      for (const undo of cleanups.splice(0))
        undo();
    }
  };
}

// ../../../../../../../Workspace/yunfan-reco-1230/packages/kit-web/dist/phone-sign-in.js
function createPhoneSignIn({ t, applyI18n, locale, hasDomesticWechat }, api, onSignedIn, magicLinkMode = false, appleMode = false, onWebPayment) {
  const template = document.querySelector("#phone-sign-in-template");
  const form = template.content.firstElementChild.cloneNode(true);
  const title = form.querySelector("#phone-sign-in-title");
  const subtitle = form.querySelector(".phone-sign-in-sub");
  const phone = form.querySelector("#sign-in-phone");
  const code = form.querySelector("#sign-in-code");
  const wechatTxField = form.querySelector("#wechat-tx-field");
  const wechatTxInput = form.querySelector("#sign-in-wechat-tx");
  const toggleWechatTx = form.querySelector("#toggle-wechat-tx");
  const webPayment = form.querySelector("#sign-in-web-payment");
  const send = form.querySelector("#send-phone-code");
  const submit = form.querySelector("button[type=submit]");
  const cancel = form.querySelector("#cancel-phone-sign-in");
  const status = form.querySelector("#phone-sign-in-status");
  const emailRow = send.parentElement;
  const codeField = code.parentElement;
  let busy = false;
  let verifying = false;
  let forPurchase = false;
  let forBindEmail = false;
  let showWechatTx = false;
  let onVerified;
  let retryAt = 0;
  let codeSent = false;
  let timer = 0;
  let trigger;
  let request = 0;
  let lastAutoSubmitted = "";
  let lastNotProKey = "";
  let message;
  function render() {
    window.clearTimeout(timer);
    const seconds = Math.max(0, Math.ceil((retryAt - Date.now()) / 1e3));
    title.textContent = t(forBindEmail ? "bindEmailTitle" : forPurchase ? "phoneSignInForPay" : "phoneSignIn");
    subtitle.textContent = t(forBindEmail ? "bindEmailSub" : forPurchase ? "phoneSignInForPaySub" : magicLinkMode ? "phoneSignInSubMagic" : "phoneSignInSub");
    submit.textContent = t(forBindEmail ? "bindEmailSubmit" : forPurchase ? "phoneVerifyAndPay" : "phoneVerifySubmit");
    const allowTxRecovery = !forPurchase && !forBindEmail && !appleMode && locale() === "zh" && hasDomesticWechat?.() !== false && Boolean(wechatTxField && toggleWechatTx);
    if (toggleWechatTx) {
      toggleWechatTx.hidden = !allowTxRecovery;
      toggleWechatTx.disabled = busy;
      toggleWechatTx.textContent = t(showWechatTx ? "wechatTxToggleHide" : "wechatTxToggle");
    }
    if (webPayment) {
      webPayment.hidden = !onWebPayment || forPurchase || forBindEmail || appleMode;
      webPayment.disabled = busy;
    }
    if (wechatTxField)
      wechatTxField.hidden = !(allowTxRecovery && showWechatTx);
    if (wechatTxInput)
      wechatTxInput.readOnly = busy;
    send.textContent = seconds ? t("resendPhoneCode", { seconds }) : t(codeSent ? "resendPhoneCodeNow" : "sendPhoneCode");
    send.disabled = busy || seconds > 0;
    const home = codeSent || seconds > 0 ? codeField : emailRow;
    if (send.parentElement !== home) {
      const focused = document.activeElement === send;
      home.append(send);
      if (focused && !send.disabled)
        send.focus();
    }
    submit.disabled = busy;
    cancel.disabled = verifying;
    phone.readOnly = code.readOnly = busy;
    status.hidden = !message;
    if (message) {
      status.textContent = t(message.key);
      status.dataset.state = message.state;
    }
    if (form.isConnected && seconds)
      timer = window.setTimeout(render, 1e3);
  }
  function refreshLanguage() {
    applyI18n(form);
    cancel.setAttribute("aria-label", t("close"));
    render();
  }
  function close(restoreFocus = false) {
    if (!form.isConnected)
      return;
    request++;
    form.remove();
    form.reset();
    window.clearTimeout(timer);
    busy = false;
    verifying = false;
    forPurchase = false;
    forBindEmail = false;
    showWechatTx = false;
    if (wechatTxInput)
      wechatTxInput.value = "";
    codeSent = false;
    onVerified = void 0;
    lastAutoSubmitted = "";
    lastNotProKey = "";
    message = void 0;
    if (restoreFocus)
      trigger?.focus();
    trigger = void 0;
  }
  function failure(reason, isVerify) {
    if (reason === "rateLimited")
      retryAt = Date.now() + 6e4;
    message = {
      key: reason === "rateLimited" ? "phoneRateLimited" : reason === "unavailable" ? isVerify ? "phoneSignInUnfinished" : "phoneSignInUnavailable" : reason === "orderNotFound" ? "wechatTxNotFound" : reason === "orderAlreadyLinked" ? "wechatTxAlreadyLinked" : reason === "notPro" ? appleMode ? "applePhoneNotPro" : "phoneNotPro" : isVerify ? "phoneCodeInvalid" : "phoneInvalid",
      state: reason === "notPro" ? "info" : "error"
    };
  }
  function isValidEmailAddress(email) {
    const at = email.indexOf("@");
    if (email.length > 254 || at < 1 || at > 64 || email.indexOf("@", at + 1) !== -1 || /[\s"]/.test(email)) {
      return false;
    }
    const local = email.slice(0, at);
    if (local.startsWith(".") || local.endsWith(".") || local.includes(".."))
      return false;
    const domain = email.slice(at + 1);
    if (domain.length < 4 || domain.length > 253)
      return false;
    const labels = domain.split(".");
    if (labels.length < 2 || !labels.every((l) => /^[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?$/.test(l)))
      return false;
    const tld = labels[labels.length - 1];
    return /^(?:[a-z]{2,63}|xn--[a-z0-9-]{1,58}[a-z0-9])$/.test(tld);
  }
  function normalizedPhone(silent = false) {
    const raw = phone.value.normalize("NFKC").trim();
    if (raw.includes("@")) {
      const email = raw.toLowerCase();
      if (isValidEmailAddress(email))
        return email;
      if (!silent) {
        failure("invalid", false);
        render();
        phone.focus();
      }
      return;
    }
    if (hasDomesticWechat?.() !== false) {
      const number2 = raw.replace(/[\s\-–‑]/g, "").replace(/^(?:\+86|0086|86(?=1\d{10}$))/, "");
      if (/^1[3-9]\d{9}$/.test(number2))
        return number2;
    }
    if (!silent) {
      failure("invalid", false);
      render();
      phone.focus();
    }
  }
  async function verifyCode(silentPhoneCheck = false) {
    if (busy)
      return;
    const number2 = normalizedPhone(silentPhoneCheck);
    if (!number2)
      return;
    const digits = code.value.replace(/\D+/g, "").slice(0, 6);
    if (digits.length !== 6) {
      if (!silentPhoneCheck) {
        failure("invalid", true);
        render();
        code.focus();
      }
      return;
    }
    const rawWxTx = showWechatTx && wechatTxInput ? wechatTxInput.value.replace(/\s+/g, "") : "";
    if (showWechatTx && rawWxTx && (rawWxTx.length < 8 || !/^[A-Za-z0-9_:-]+$/.test(rawWxTx))) {
      if (!silentPhoneCheck) {
        message = { key: "wechatTxInvalid", state: "error" };
        render();
        wechatTxInput?.focus();
      }
      return;
    }
    const key = `${number2}:${digits}:${rawWxTx}`;
    if (!silentPhoneCheck && key === lastNotProKey) {
      failure("notPro", true);
      render();
      return;
    }
    const id = ++request;
    busy = verifying = true;
    message = void 0;
    render();
    const result = await api.verify(number2, digits, rawWxTx || void 0).catch(() => ({ ok: false, reason: "unavailable" }));
    if (id !== request)
      return;
    busy = verifying = false;
    if (result.ok) {
      lastNotProKey = "";
      const nextCallback = onVerified;
      close();
      onSignedIn(result.value);
      nextCallback?.(result.value);
      return;
    }
    lastNotProKey = result.reason === "notPro" ? key : "";
    failure(result.reason, true);
    render();
    if (result.reason !== "notPro")
      code.select();
  }
  send.addEventListener("click", async () => {
    const number2 = normalizedPhone();
    if (!number2 || busy || Date.now() < retryAt)
      return;
    const id = ++request;
    busy = true;
    lastAutoSubmitted = "";
    lastNotProKey = "";
    message = void 0;
    render();
    const result = await api.send(number2).catch(() => ({ ok: false, reason: "unavailable" }));
    if (result.ok || result.reason === "rateLimited")
      retryAt = Date.now() + 6e4;
    if (id !== request)
      return;
    busy = false;
    if (result.ok) {
      codeSent = true;
      const useMagicHint = magicLinkMode && !forPurchase && !forBindEmail && number2.includes("@");
      message = { key: useMagicHint ? "phoneCodeSentMagic" : "phoneCodeSent", state: "" };
      code.focus();
    } else {
      failure(result.reason, false);
    }
    render();
  });
  form.addEventListener("keydown", (event) => {
    if (event.key === "Enter" && (event.isComposing || event.keyCode === 229)) {
      event.preventDefault();
      event.stopPropagation();
    }
  });
  form.addEventListener("submit", (event) => {
    event.preventDefault();
    void verifyCode(false);
  });
  submit.addEventListener("click", (event) => {
    event.preventDefault();
    void verifyCode(false);
  });
  phone.addEventListener("input", () => {
    lastAutoSubmitted = "";
  });
  code.addEventListener("input", () => {
    const digits = code.value.replace(/\D+/g, "").slice(0, 6);
    if (code.value !== digits)
      code.value = digits;
    if (digits.length < 6) {
      lastAutoSubmitted = "";
      return;
    }
    const key = `${phone.value.trim()}:${digits}`;
    const wxReady = !showWechatTx || Boolean(wechatTxInput && wechatTxInput.value.trim().length >= 8);
    if (digits.length === 6 && !busy && wxReady && key !== lastAutoSubmitted && normalizedPhone(true)) {
      lastAutoSubmitted = key;
      void verifyCode(true);
    }
  });
  webPayment?.addEventListener("click", () => {
    if (!busy)
      onWebPayment?.();
  });
  toggleWechatTx?.addEventListener("click", () => {
    if (busy)
      return;
    showWechatTx = !showWechatTx;
    lastAutoSubmitted = "";
    message = void 0;
    render();
    if (showWechatTx)
      wechatTxInput?.focus();
  });
  wechatTxInput?.addEventListener("input", () => {
    lastAutoSubmitted = "";
  });
  cancel.addEventListener("click", () => close(true));
  return {
    /** Shows the form in `slot`; `prefill` is the address last used on this computer, ready to send a code to. */
    open(slot, button, options) {
      close();
      trigger = button;
      cancel.hidden = options?.closable === false;
      forPurchase = Boolean(options?.forPurchase);
      forBindEmail = Boolean(options?.forBindEmail);
      onVerified = options?.onVerified;
      if (options?.prefill)
        phone.value = options.prefill;
      slot.append(form);
      refreshLanguage();
      (options?.prefill && !send.disabled ? send : phone).focus({ preventScroll: options?.closable === false });
    },
    close,
    isOpen: () => form.isConnected,
    /** False for the paywall's form, which has no cancel button of its own: it goes when the dialog around it is closed. */
    isClosable: () => !cancel.hidden,
    isVerifying: () => verifying
  };
}

// ../../../../../../../Workspace/yunfan-reco-1230/packages/kit-web/dist/card-form.js
var SESSION = /^https:\/\/(?:test\.)?checkout\.dodopayments\.com\/session\/cks_[A-Za-z0-9_-]+$/;
var RESIZE = "[dodo-iframe-resize]";
var SILENT_MS = 15e3;
var SLOW_MS = 6e4;
function pageCanHoldForm() {
  const above = Array.from(window.location.ancestorOrigins ?? []);
  const own = window.location.protocol;
  if (!/^https?:$/.test(own) && !(/^(?:about|blob|data):$/.test(own) && above.length > 0))
    return false;
  return above.every((origin) => /^https?:\/\//.test(origin));
}
var canHoldCardForm = pageCanHoldForm;
var canEmbedCardForm = (url) => SESSION.test(url) && pageCanHoldForm();
function mountCardForm(slot, url, title, onEvent) {
  const address = new URL(url);
  const origin = address.origin;
  address.pathname = `/inline${address.pathname}`;
  address.searchParams.set("manualRedirect", "true");
  const frame = document.createElement("iframe");
  frame.className = "card-pay-frame";
  frame.title = title;
  frame.referrerPolicy = "no-referrer";
  frame.allow = "payment *";
  frame.setAttribute("sandbox", "allow-same-origin allow-scripts allow-forms allow-popups allow-popups-to-escape-sandbox allow-top-navigation-by-user-activation");
  let heard = false;
  let alive = false;
  const giveUp = () => {
    if (!heard)
      onEvent({ type: "unavailable" });
  };
  let silent = window.setTimeout(giveUp, SILENT_MS);
  const ping = () => frame.contentWindow?.postMessage({ kind: RESIZE, type: "parent-ping" }, origin);
  const onMessage = (event) => {
    if (event.origin !== origin || event.source !== frame.contentWindow)
      return;
    const data = event.data;
    if (!data || typeof data !== "object")
      return;
    if (data.kind === RESIZE) {
      if (!alive) {
        alive = true;
        window.clearTimeout(silent);
        silent = window.setTimeout(giveUp, SLOW_MS);
        onEvent({ type: "loading" });
      }
      if (data.type === "child-ready")
        frame.contentWindow?.postMessage({ kind: RESIZE, type: "parent-ack" }, origin);
      if (data.type === "size" && Number.isFinite(data.height)) {
        const h = Math.ceil(data.height);
        frame.style.height = `${Math.min(2400, Math.max(240, h))}px`;
        if (!heard && h >= 260) {
          heard = true;
          window.clearTimeout(silent);
          onEvent({ type: "ready" });
        }
      }
      return;
    }
    const message = data.data?.message ?? {};
    if (data.event_type === "checkout.form_ready") {
      heard = true;
      onEvent({ type: "ready" });
    } else if (data.event_type === "checkout.status" && message.status === "succeeded") {
      onEvent({ type: "paid" });
    } else if (data.event_type === "checkout.redirect_requested" || data.event_type === "checkout.redirect") {
      const to = message.redirect_to;
      if (typeof to === "string" && /^https:\/\//i.test(to))
        onEvent({ type: "bank", url: to });
    } else if (data.event_type === "checkout.link_expired") {
      onEvent({ type: "expired" });
    }
  };
  const onBlocked = (event) => {
    if (!/^(?:frame-src|child-src|default-src)$/.test(event.effectiveDirective) || !event.blockedURI.startsWith(origin))
      return;
    remove();
    onEvent({ type: "unavailable" });
  };
  function remove() {
    window.clearTimeout(silent);
    window.removeEventListener("message", onMessage);
    document.removeEventListener("securitypolicyviolation", onBlocked);
    frame.remove();
  }
  window.addEventListener("message", onMessage);
  document.addEventListener("securitypolicyviolation", onBlocked);
  frame.addEventListener("load", ping);
  frame.src = address.href;
  slot.append(frame);
  return remove;
}

// ../../../../../../../Workspace/yunfan-reco-1230/packages/kit-web/dist/wechat-pay.js
function formatMoney(symbol, minor) {
  if (!Number.isFinite(minor) || minor <= 0)
    return `${symbol}0`;
  const rounded = Math.round(minor);
  const cents = rounded % 100;
  return `${symbol}${Math.floor(rounded / 100)}${cents ? "." + String(cents).padStart(2, "0").replace(/0+$/, "") : ""}`;
}
function formatRmb(fen) {
  return formatMoney("\xA5", fen);
}
function formatUsd(cents, tag) {
  if (!/^(?:zh-CN|en)\b/.test(tag))
    return new Intl.NumberFormat(tag, { style: "currency", currency: "USD" }).format(cents / 100);
  return formatMoney("$", cents);
}
function createWechatPay(ui, orderPro, checkLicense, getAccount, onPaid, openCardUrl, startBuy, onSwitchToSignIn, track) {
  const { t, applyI18n, locale } = ui;
  const dateTag = ui.dateTag ?? (() => locale() === "zh" ? "zh-CN" : "en-US");
  const template = document.querySelector("#wechat-pay-template");
  const view = template.content.firstElementChild.cloneNode(true);
  const titleEl = view.querySelector("#wechat-pay-title");
  const subEl = view.querySelector(".wechat-pay-sub");
  const accountEl = view.querySelector("#wechat-pay-account");
  const amountEl = view.querySelector("#wechat-pay-amount");
  const qrStage = view.querySelector("#wechat-pay-stage");
  const qrImg = view.querySelector("#wechat-pay-qr");
  const expiredBox = view.querySelector("#wechat-pay-expired");
  const refreshBtn = view.querySelector("#refresh-wechat-pay");
  const cardStage = view.querySelector("#card-pay-stage");
  const cardBtn = view.querySelector("#card-pay-btn");
  const cardForm = view.querySelector("#card-pay-form");
  const cardLoading = view.querySelector("#card-pay-loading");
  const expiresEl = view.querySelector("#wechat-pay-expires");
  const productLabelEl = view.querySelector('[data-i18n="wechatPayProduct"]');
  const noteEl = view.querySelector(".wechat-pay-note");
  const expiredLabelEl = view.querySelector('[data-i18n="wechatPayExpired"]');
  const switchBtn = view.querySelector("#wechat-pay-switch");
  const signInLinkBtn = view.querySelector("#wechat-pay-sign-in");
  const closeBtn = view.querySelector("#close-wechat-pay");
  let current;
  let payLocale;
  let trigger;
  let pollTimer = 0;
  let expiryTimer = 0;
  let session = 0;
  let refreshing = false;
  let cardStep = "browser";
  let bankUrl = "";
  let onParkedExpired;
  let pressedAt = 0;
  function countCardOutcome() {
    if (!pressedAt || parked)
      return;
    if (cardStep === "ready") {
      track?.(Date.now() - pressedAt <= 3e3 ? "card_form_ready_fast" : "card_form_ready_slow");
      track?.("checkout_shown");
    } else if (cardStep === "browser")
      track?.("card_form_fallback");
    else
      return;
    pressedAt = 0;
  }
  let removeForm;
  let parked = false;
  const PARKED_STYLE = "height:1px;min-height:0;margin:0;padding:0;border:0;overflow:hidden;opacity:0;pointer-events:none";
  function unpark() {
    parked = false;
    view.classList.replace("wechat-pay-parked", "wechat-pay");
    view.removeAttribute("style");
    view.inert = false;
    view.removeAttribute("aria-hidden");
  }
  let formGeneration = 0;
  function dropForm() {
    formGeneration++;
    delete view.dataset.alive;
    removeForm?.();
    removeForm = void 0;
  }
  function showCardForm(url) {
    dropForm();
    bankUrl = "";
    if (!canEmbedCardForm(url)) {
      cardStep = "browser";
      return;
    }
    cardStep = "loading";
    const id = formGeneration;
    removeForm = mountCardForm(cardForm, url, t("cardPayTitle"), (event) => {
      if (id !== formGeneration || cardStep === "paid")
        return;
      if (event.type === "loading") {
        view.dataset.alive = "true";
        if (cardStep === "browser" && !parked) {
          cardStep = "loading";
          render();
          scheduleTimers();
        }
        return;
      }
      if (event.type === "expired") {
        const expire = parked ? onParkedExpired : void 0;
        const wasParked = parked;
        close();
        if (wasParked)
          expire?.();
        else
          startBuy?.();
        return;
      }
      if (cardStep === "bank" && event.type !== "paid" && event.type !== "bank")
        return;
      if (event.type === "bank" && parked)
        return;
      if (event.type === "bank") {
        bankUrl = event.url;
        openCardUrl(bankUrl);
      }
      cardStep = event.type === "paid" ? "paid" : event.type === "bank" ? "bank" : event.type === "ready" ? "ready" : "browser";
      if (parked) {
        if (cardStep === "browser")
          cardStep = "loading";
        return;
      }
      countCardOutcome();
      render();
      scheduleTimers();
    });
  }
  let raisedPanel;
  let qrCounted = false;
  let exposure;
  let layout;
  function stopQr() {
    exposure?.disconnect();
    exposure = void 0;
    layout?.disconnect();
    layout = void 0;
    document.removeEventListener("visibilitychange", observeQr);
    raisedPanel?.removeAttribute("popover");
    raisedPanel = void 0;
  }
  function qrReady() {
    return current && current.mode !== "card" && !qrCounted && !document.hidden && qrImg.isConnected && qrImg.complete && qrImg.naturalWidth > 0 && expiredBox.hidden && !isExpired(current);
  }
  function observeQr() {
    exposure?.disconnect();
    exposure = void 0;
    if (!qrReady() || !window.IntersectionObserver)
      return;
    const observer = new window.IntersectionObserver((entries) => {
      const entry = entries[entries.length - 1];
      if (observer !== exposure || !qrReady() || !entry.isIntersecting || entry.intersectionRatio < 0.999 || qrImg.checkVisibility?.({ checkOpacity: true, checkVisibilityCSS: true }) === false)
        return;
      const { left, top, width, height } = entry.boundingClientRect;
      if (!width || !height || document.elementFromPoint(left + width / 2, top + height / 2) !== qrImg)
        return;
      qrCounted = true;
      observer.disconnect();
      document.removeEventListener("visibilitychange", observeQr);
      track?.("checkout_shown");
    }, { threshold: 0.999 });
    exposure = observer;
    observer.observe(qrImg);
  }
  qrImg.addEventListener("load", observeQr);
  function presentQr() {
    const panel = view.closest("#account-panel, .upgrade-card");
    if (!panel)
      return;
    if (panel.id === "account-panel" && panel.showPopover) {
      panel.popover = "manual";
      panel.showPopover();
      raisedPanel = panel;
    }
    panel.scrollTop = 0;
    if (window.ResizeObserver) {
      layout = new window.ResizeObserver(() => {
        if (!view.isConnected || current?.mode === "card")
          return;
        const box = panel.getBoundingClientRect();
        const code = qrStage.getBoundingClientRect();
        if (code.top < box.top || code.bottom > box.bottom) {
          panel.scrollTop += (code.top + code.bottom - box.top - box.bottom) / 2;
        }
      });
      layout.observe(panel);
      layout.observe(view);
    }
    document.addEventListener("visibilitychange", observeQr);
  }
  function render() {
    if (!current)
      return;
    const isCard = current.mode === "card";
    const activeLoc = isCard ? "en" : "zh";
    const tPay = (key, vars) => ui.tLocale && locale() !== activeLoc ? ui.tLocale(activeLoc, key, vars) : t(key, vars);
    const enteringQr = !isCard && view.dataset.mode !== "qr";
    if (isCard && view.dataset.mode === "qr")
      stopQr();
    view.dataset.mode = isCard ? "card" : "qr";
    titleEl.textContent = tPay(isCard ? "cardPayTitle" : "wechatPayTitle");
    subEl.textContent = tPay(isCard ? "cardPaySub" : "wechatPaySub");
    if (productLabelEl)
      productLabelEl.textContent = tPay("wechatPayProduct");
    if (noteEl) {
      let noteText2 = tPay("wechatPayNote");
      if (current.mode !== "card" && current.amountFen > 0) {
        const livePrice = formatRmb(current.amountFen);
        const staticTag = ui.tLocale ? ui.tLocale("zh", "proPriceTag") : tPay("proPriceTag");
        const staticPrice = /^¥\d+(?:\.\d+)?/.exec(staticTag.trim())?.[0];
        if (staticPrice && staticPrice !== livePrice)
          noteText2 = noteText2.replace(staticPrice, livePrice);
      }
      noteEl.textContent = noteText2;
    }
    if (expiredLabelEl)
      expiredLabelEl.textContent = tPay("wechatPayExpired");
    refreshBtn.textContent = tPay("wechatPayRefresh");
    const account = getAccount();
    accountEl.hidden = !account;
    if (account)
      accountEl.textContent = tPay("wechatPayAccount", { account });
    if (signInLinkBtn) {
      signInLinkBtn.hidden = isCard || Boolean(account) || !onSwitchToSignIn;
      signInLinkBtn.textContent = tPay("wechatPayExistingSignIn");
    }
    if (switchBtn) {
      const canWechat = Boolean(ui.hasDomesticWechat?.());
      const canCard = ui.cardAmountCents > 0;
      const offerSwitch = isCard ? canWechat : canCard;
      switchBtn.hidden = !offerSwitch;
      switchBtn.disabled = refreshing;
      if (offerSwitch) {
        const targetPrice = isCard ? ui.tLocale ? ui.tLocale("zh", "proPriceTag") : "" : ui.tLocale ? ui.tLocale("en", "proPriceTag") : formatUsd(ui.cardAmountCents, "en-US");
        const zh = locale() === "zh";
        const price = String(targetPrice).replace(/\s*·\s*One year$/i, zh ? " / \u5E74" : " \xB7 One year").replace(/\/ (?:year|年)$/, zh ? "/ \u5E74" : "/ year").replace(/\/ (?:month|月)$/, zh ? "/ \u6708" : "/ month");
        switchBtn.textContent = t(isCard ? "wechatPaySwitchToQr" : "wechatPaySwitchToCard", { price });
      }
    }
    if (current.mode === "card") {
      const cardTag = locale() === "zh" ? "en-US" : dateTag();
      amountEl.textContent = formatUsd(current.amountCents ?? ui.cardAmountCents, cardTag);
      qrStage.hidden = true;
      cardStage.hidden = false;
      view.dataset.step = cardStep;
      cardLoading.hidden = cardStep !== "loading";
      cardLoading.textContent = tPay("cardPayLoading");
      const main = cardStep === "browser" || cardStep === "bank";
      cardBtn.className = main ? "buy" : "link-btn card-pay-link";
      cardBtn.hidden = cardStep === "paid";
      cardBtn.textContent = tPay(cardStep === "bank" ? "cardPayBank" : main ? "cardPayBtn" : "cardPayBrowser");
      cardForm.hidden = cardStep === "bank" || cardStep === "paid";
      expiresEl.textContent = tPay(cardStep === "paid" ? "cardPayConfirming" : cardStep === "bank" ? "cardPayBankWaiting" : "cardPayWaiting");
      return;
    }
    amountEl.textContent = formatRmb(current.amountFen);
    qrStage.hidden = false;
    cardStage.hidden = true;
    if (qrImg.getAttribute("src") !== current.qr)
      qrImg.src = current.qr;
    const expiryMs = current.expiresAt ? Date.parse(current.expiresAt) : NaN;
    const isExpired2 = Number.isFinite(expiryMs) && expiryMs <= Date.now();
    expiredBox.hidden = !isExpired2;
    if (enteringQr)
      presentQr();
    observeQr();
    refreshBtn.disabled = refreshing;
    if (isExpired2) {
      expiresEl.textContent = tPay("wechatPayExpired");
    } else if (Number.isFinite(expiryMs)) {
      const time = new Intl.DateTimeFormat(locale() === "zh" ? dateTag() : "zh-CN", {
        hour: "2-digit",
        minute: "2-digit"
      }).format(expiryMs);
      expiresEl.textContent = tPay("wechatPayWaiting", { time });
    } else {
      expiresEl.textContent = tPay("wechatPayWaitingSimple");
    }
  }
  function isExpired(data) {
    const expiryMs = data.mode !== "card" && data.expiresAt ? Date.parse(data.expiresAt) : NaN;
    return Number.isFinite(expiryMs) && expiryMs <= Date.now();
  }
  function scheduleTimers() {
    window.clearTimeout(pollTimer);
    window.clearTimeout(expiryTimer);
    if (!view.isConnected || !current)
      return;
    const id = session;
    if (current.mode !== "card") {
      const expiryMs = current.expiresAt ? Date.parse(current.expiresAt) : NaN;
      if (Number.isFinite(expiryMs)) {
        const remain = expiryMs - Date.now();
        if (remain <= 0) {
          render();
          return;
        }
        expiryTimer = window.setTimeout(() => {
          if (id === session)
            render();
        }, remain + 50);
      }
    }
    pollTimer = window.setTimeout(async () => {
      if (id !== session || !view.isConnected || !current)
        return;
      try {
        const next = await checkLicense();
        if (id !== session || !view.isConnected)
          return;
        if (next.pro) {
          close();
          onPaid(next);
          return;
        }
        if (current.mode !== "card" && !isExpired(current)) {
          const res = await orderPro(payLocale);
          if (id !== session || !view.isConnected)
            return;
          if (res.status === "active") {
            close();
            onPaid(res.state);
            return;
          }
          if (res.status === "qr" && (payLocale === "zh" || locale() === "zh")) {
            current = { mode: "qr", ...res };
            render();
          }
        }
      } catch {
      }
      if (id === session && view.isConnected)
        scheduleTimers();
    }, cardStep === "paid" && current.mode === "card" ? 1e3 : 2500);
  }
  function refreshLanguage() {
    applyI18n(view);
    closeBtn.setAttribute("aria-label", t("close"));
    render();
  }
  function close(restoreFocus = false) {
    stopQr();
    qrCounted = false;
    delete view.dataset.mode;
    if (!view.isConnected)
      return;
    session++;
    window.clearTimeout(pollTimer);
    window.clearTimeout(expiryTimer);
    dropForm();
    view.remove();
    if (parked)
      unpark();
    onParkedExpired = void 0;
    pressedAt = 0;
    current = void 0;
    payLocale = void 0;
    refreshing = false;
    if (restoreFocus && trigger?.getClientRects().length)
      trigger.focus();
    trigger = void 0;
  }
  refreshBtn.addEventListener("click", async () => {
    if (refreshing)
      return;
    const id = ++session;
    refreshing = true;
    render();
    try {
      const res = await orderPro(payLocale);
      if (id !== session || !view.isConnected)
        return;
      if (res.status === "active") {
        close();
        onPaid(res.state);
        return;
      }
      if (res.status === "qr" && (payLocale === "zh" || locale() === "zh"))
        current = { mode: "qr", ...res };
      else if (res.status === "needsPhone" || res.status === "redirect") {
        const override = payLocale;
        close();
        startBuy?.(override);
        return;
      }
    } catch {
    } finally {
      if (id === session) {
        refreshing = false;
        render();
        scheduleTimers();
      }
    }
  });
  cardBtn.addEventListener("click", () => {
    if (current?.mode === "card") {
      track?.(cardStep === "bank" ? "card_bank_retry" : "card_external_open");
      openCardUrl(cardStep === "bank" ? bankUrl : current.url);
    }
  });
  switchBtn?.addEventListener("click", async () => {
    if (refreshing || !current)
      return;
    const targetLocale = current.mode === "card" ? "zh" : "en";
    const id = ++session;
    refreshing = true;
    render();
    try {
      const res = await orderPro(targetLocale);
      if (id !== session || !view.isConnected)
        return;
      if (res.status === "active") {
        close();
        onPaid(res.state);
        return;
      }
      if (targetLocale === "zh" && res.status === "qr") {
        dropForm();
        pressedAt = 0;
        payLocale = "zh";
        current = { mode: "qr", ...res };
        track?.("pay_switch_wechat");
      } else if (targetLocale === "en" && res.status === "redirect") {
        payLocale = "en";
        current = { mode: "card", url: res.url, amountCents: ui.cardAmountCents };
        pressedAt = canEmbedCardForm(res.url) ? Date.now() : 0;
        showCardForm(res.url);
        if (cardStep === "browser") {
          track?.("card_external_open");
          openCardUrl(res.url);
        }
        track?.("pay_switch_card");
      } else if (res.status === "needsPhone") {
        close();
        startBuy?.(targetLocale);
        return;
      }
    } catch {
    } finally {
      if (id === session) {
        refreshing = false;
        render();
        scheduleTimers();
      }
    }
  });
  signInLinkBtn?.addEventListener("click", () => {
    close();
    onSwitchToSignIn?.();
  });
  closeBtn.addEventListener("click", () => close(true));
  return {
    open(slot, button, data) {
      if (parked && data.mode === "card" && current?.mode === "card" && current.url === data.url && view.parentElement === slot) {
        const silent = !view.dataset.alive && cardStep !== "ready";
        unpark();
        onParkedExpired = void 0;
        trigger = button;
        current = data;
        pressedAt = Date.now();
        if (silent)
          showCardForm(data.url);
        countCardOutcome();
        refreshLanguage();
        scheduleTimers();
        closeBtn.focus();
        return;
      }
      close();
      session++;
      trigger = button;
      current = data;
      if (data.mode === "qr" && ui.cardAmountCents === 0 && ui.hasDomesticWechat?.())
        payLocale = "zh";
      slot.append(view);
      if (data.mode === "card") {
        pressedAt = canEmbedCardForm(data.url) ? Date.now() : 0;
        showCardForm(data.url);
        if (cardStep === "browser") {
          track?.("card_external_open");
          openCardUrl(data.url);
        }
      }
      refreshLanguage();
      scheduleTimers();
      (data.mode === "card" && cardStep === "browser" ? cardBtn : closeBtn).focus();
    },
    close,
    /**
     * Puts the card form of an order made before the buy button is pressed into `slot`, out of sight, so that it
     * loads while the person reads (payment providers advise the same for their scripts: load on view, not on
     * click). `open` with the same address in the same slot then only uncovers it. `onExpired`: the order ended
     * while waiting. Does nothing while a payment view is open, or for an address that cannot be shown here.
     */
    park(slot, data, onExpired) {
      if (view.isConnected && !parked)
        return;
      if (parked && current?.mode === "card" && current.url === data.url && view.parentElement === slot)
        return;
      if (!canEmbedCardForm(data.url))
        return;
      close();
      session++;
      parked = true;
      onParkedExpired = onExpired;
      current = data;
      view.classList.replace("wechat-pay", "wechat-pay-parked");
      view.style.cssText = PARKED_STYLE;
      view.inert = true;
      view.setAttribute("aria-hidden", "true");
      slot.append(view);
      showCardForm(data.url);
      render();
    },
    refreshLanguage,
    isOpen: () => view.isConnected && !parked
  };
}

// ../../../../../../../Workspace/yunfan-reco-1230/packages/kit-web/dist/pro.js
var $ = (sel) => document.querySelector(sel);
var bundlePage = (app, locale) => app === "inkmap" ? `https://www.zhiyuanv.com/${locale === "en" ? "en/" : ""}inkmap.html` : app === "noterecall" ? `https://www.zhiyuanv.com/${locale === "en" ? "en/" : ""}notehandoff.html` : `https://www.zhiyuanv.com/software.html${locale === "en" ? "?lang=en" : ""}`;
async function createPro(host, ui, showToast2, options = {}) {
  const { t, locale } = ui;
  const dateTag = () => ui.dateTag?.() ?? (locale() === "zh" ? "zh-CN" : "en-US");
  const FEATURES2 = [.../* @__PURE__ */ new Set([...ui.topFeatures ?? [], ...ui.features])];
  let state = { pro: false };
  const counted = /* @__PURE__ */ new Set();
  function countOnce(event) {
    if (counted.has(event))
      return;
    counted.add(event);
    host.track?.(event);
  }
  let licenseKnown = false;
  const listeners = [];
  let expiryTimer = 0;
  let disposed = false;
  const cleanups = [];
  function listen(target, type, handler, capture = false) {
    target.addEventListener(type, handler, capture);
    cleanups.push(() => target.removeEventListener(type, handler, capture));
  }
  const toast = (text3) => {
    if (!disposed)
      showToast2?.(text3);
  };
  const proBtn = $("#pro");
  const account = $("#account");
  const panel = $("#account-panel");
  const badge = $("#account-badge");
  const accountHeading = $("#account-heading");
  const accountText = $("#account-text");
  const planStatus = $("#account-plan-status");
  const planTitle = $("#account-plan-title");
  const planDetail = $("#account-plan-detail");
  const accountUsage = document.querySelector("#account-usage");
  const accountPerks = $("#account-perks");
  const accountActions = $("#account-actions");
  const accountMsg = $("#account-message");
  const accountBindEmail = document.querySelector("#account-bind-email");
  const accountBuy = $("#account-buy");
  const accountProductPage = document.querySelector("#account-product-page");
  const accountBuyBundle = document.querySelector("#account-buy-bundle");
  const accountRestoreApple = document.querySelector("#account-restore-apple");
  const signIn = $("#account-sign-in");
  const switchAccount = $("#switch-account");
  const signOutBtn = $("#sign-out");
  const cancelRenewalBtn = document.querySelector("#cancel-renewal");
  const cancelRenewalText = document.querySelector("#cancel-renewal-text");
  const dialog = $("#upgrade");
  const toolbar = $("#bar");
  const card = dialog.querySelector(".upgrade-card");
  const proPill = dialog.querySelector(".pro-pill");
  const checkoutMsg = $("#checkout-msg");
  const buy = $("#buy-pro");
  const upgradeProductPage = document.querySelector("#upgrade-product-page");
  const promoSlot = card.querySelector(".upgrade-promo");
  let clearPromo;
  cleanups.push(() => clearPromo?.());
  const buyBundle = document.querySelector("#buy-bundle");
  if (ui.bundleApp === "inkmap" || ui.bundleApp === "noterecall") {
    for (const card2 of [accountBuyBundle, buyBundle])
      card2?.querySelector(".bundle-card-icon")?.replaceWith(productIcon({ app: ui.bundleApp, title: "", body: "" }));
  }
  const restoreApple = document.querySelector("#restore-apple");
  const upgradeSignIn = $("#upgrade-sign-in");
  const upgradeActions = $("#upgrade-account-actions");
  const upgradeAccount = $("#upgrade-account");
  const upgradeSwitch = $("#upgrade-switch-account");
  const upgradeSignOut = $("#upgrade-sign-out");
  const upgradeFallbackWrap = document.querySelector("#upgrade-fallback-wrap");
  const upgradeFallbackBtn = document.querySelector("#upgrade-fallback-btn");
  const trialStatus = $("#trial-status");
  const expiredMessage = $("#trial-expired-message");
  const upgradeUsage = document.querySelector("#upgrade-usage");
  const closeButton = $(".upgrade-close");
  const list3 = $(".upgrade-features");
  const isApple = host.capabilities.account === "apple";
  const canBuy = host.capabilities.account === "purchase" || isApple;
  const canSignIn = host.capabilities.account !== "none";
  if (canBuy && !isApple && host.capabilities.promo !== "none" && host.moreTools && host.promoEvent) {
    cleanups.push(mountPaidCatalog(panel, {
      moreTools: () => host.moreTools(),
      promoEvent: (...args) => host.promoEvent(...args),
      openExternalUrl(url) {
        if (host.openExternalUrl)
          host.openExternalUrl(url);
        else
          window.open(url, "_blank", "noopener,noreferrer");
      }
    }));
  }
  if (!isApple && host.capabilities.promo !== "none" && host.promoPreference) {
    const label2 = document.createElement("label");
    label2.className = "account-promo-pref";
    const caption = document.createElement("span");
    const select = document.createElement("select");
    label2.append(caption, select);
    label2.hidden = true;
    const feedback = panel.querySelector("#account-feedback-bar");
    if (feedback)
      feedback.before(label2);
    else
      panel.append(label2);
    let sequence = 0;
    const load = async () => {
      if (panel.hidden)
        return;
      const turn = ++sequence;
      const value = await host.promoPreference().catch(() => void 0);
      if (turn !== sequence || !value)
        return;
      const zh = locale() === "zh";
      caption.textContent = zh ? "\u672C\u673A\u63D2\u4EF6\u63A8\u8350" : "Recommendations on this device";
      select.replaceChildren();
      const choices = zh ? ["\u4E2A\u6027\u5316\u63A8\u8350", "\u901A\u7528\u63A8\u8350", "\u5173\u95ED\u63A8\u8350"] : ["Personalized", "Standard", "Off"];
      ["personal", "standard", "off"].forEach((id, i) => {
        const option = document.createElement("option");
        option.value = id;
        option.textContent = choices[i];
        select.append(option);
      });
      select.value = value;
      label2.hidden = false;
    };
    select.onchange = async () => {
      select.disabled = true;
      try {
        const saved = await host.promoPreference(select.value);
        select.value = saved;
        panel.dataset.promoPref = saved;
      } catch {
        await load();
      } finally {
        select.disabled = false;
      }
    };
    const watch = new window.MutationObserver(() => void load());
    watch.observe(panel, { attributes: true, attributeFilter: ["hidden"] });
    void load();
    cleanups.push(() => {
      sequence++;
      watch.disconnect();
      label2.remove();
    });
  }
  const wechatOnly = () => ui.cardAmountCents === 0 && ui.hasDomesticWechat?.() === true;
  const isFreeProduct = () => ui.freeProduct?.() === true;
  const topFeatures = canBuy ? ui.topFeatures?.length ? ui.topFeatures : ui.features.slice(0, 4) : void 0;
  let allFeatures = false;
  let askedFeature;
  const priceTag = document.createElement("p");
  const assure = document.createElement("p");
  const moreFeatures = document.createElement("button");
  let applePrice = ui.applePrice?.[locale()] ?? "";
  const syncPurchase = document.createElement("button");
  syncPurchase.id = "account-sync-purchase";
  syncPurchase.type = "button";
  syncPurchase.className = "account-menu-item";
  syncPurchase.hidden = true;
  if (canSignIn && canBuy && !isApple && host.phoneSignIn)
    signIn.after(syncPurchase);
  listen(syncPurchase, "click", () => {
    if (syncPurchase.hidden || busy || signedIn() || phoneSignIn?.isVerifying())
      return;
    host.track?.("web_sync_click");
    void checkout("restore", accountMsg);
  });
  cleanups.push(() => syncPurchase.remove());
  const actions = [
    syncPurchase,
    accountBuy,
    ...accountBindEmail ? [accountBindEmail] : [],
    signIn,
    switchAccount,
    signOutBtn,
    ...cancelRenewalBtn ? [cancelRenewalBtn] : [],
    buy,
    upgradeSignIn,
    upgradeSwitch,
    upgradeSignOut,
    ...accountRestoreApple ? [accountRestoreApple] : [],
    ...restoreApple ? [restoreApple] : []
  ];
  let busy = false;
  let upgradeTrigger = null;
  let offered = false;
  const lockedOpen = () => !hasAccess(state) && options.canClose?.() === false;
  const signedIn = () => Boolean(state.connected || state.account || !isApple && state.pro);
  const focusAction = () => [buy, upgradeSignIn, upgradeSwitch].find((button) => button.getClientRects().length && !button.disabled) ?? card;
  const phoneSignIn = host.phoneSignIn && createPhoneSignIn(ui, host.phoneSignIn, (next) => {
    licenseKnown = true;
    setState(next);
    if (!panel.hidden)
      proBtn.focus();
    else if (!dialog.hidden)
      focusAction().focus();
  }, !canBuy, isApple, canSignIn ? () => void checkout("restore", $("#account-phone-slot").childElementCount ? accountMsg : checkoutMsg) : void 0);
  let lastPayment;
  const wechatPay = host.orderPro && createWechatPay(ui, (localeOverride) => host.orderPro(localeOverride ? { locale: localeOverride } : void 0), () => host.license(), () => state.account, (next) => {
    licenseKnown = true;
    setState(next);
  }, (url) => {
    if (host.openExternalUrl)
      host.openExternalUrl(url);
    else
      window.open(url, "_blank", "noopener,noreferrer");
  }, (localeOverride) => {
    if (lastPayment)
      void startBuy(lastPayment.button, lastPayment.slot, lastPayment.message, false, localeOverride);
  }, canSignIn ? () => {
    if (lastPayment) {
      const targetBtn = lastPayment.slot === "#account-phone-slot" ? signIn : upgradeSignIn;
      openSignIn(targetBtn, lastPayment.slot, lastPayment.message);
    }
  } : void 0, (event) => host.track?.(event));
  const ahaBanner = document.getElementById("yunfan-aha-nudge");
  const ahaText = document.getElementById("yf-aha-text");
  const ahaBuy = document.getElementById("yf-aha-buy");
  const ahaClose = document.getElementById("yf-aha-close");
  let ahaShown = false;
  const hideAha = () => {
    if (ahaBanner)
      ahaBanner.hidden = true;
  };
  if (ahaBuy)
    listen(ahaBuy, "click", () => {
      hideAha();
      openUpgrade();
    });
  if (ahaClose)
    listen(ahaClose, "click", hideAha);
  const feedbackUi = host.feedback && createFeedbackController(host.feedback, ui, {
    track: (event) => host.track?.(event),
    toast,
    onModalToggle(open) {
      if (open)
        setPanel(false);
      updateModalAccessibility(hasAccess(state));
    }
  });
  card.tabIndex = -1;
  panel.tabIndex = -1;
  list3.hidden = !canBuy;
  function refreshFeatures() {
    for (const f of FEATURES2) {
      let li = list3.querySelector(`[data-feature="${f}"]`);
      if (!li) {
        li = document.createElement("li");
        li.dataset.feature = f;
        list3.append(li);
      }
      li.textContent = t(`feature.${f}`);
    }
    syncShortPaywall();
  }
  function mountShortPaywall() {
    if (!topFeatures)
      return;
    card.classList.add("upgrade-card--short");
    priceTag.className = "upgrade-price";
    assure.className = "upgrade-assure";
    moreFeatures.className = "link-btn upgrade-more";
    moreFeatures.type = "button";
    listen(moreFeatures, "click", () => {
      allFeatures = !allFeatures;
      syncShortPaywall();
    });
    list3.after(moreFeatures);
    const footer = $(".upgrade-buy");
    footer.prepend(priceTag);
    buy.after(assure);
    footer.after(...[upgradeProductPage, promoSlot, buyBundle, upgradeFallbackWrap].filter((el2) => el2 !== null));
  }
  function syncShortPaywall() {
    if (!topFeatures)
      return;
    const shown3 = /* @__PURE__ */ new Set([...topFeatures, ...askedFeature ? [askedFeature] : []]);
    for (const li of list3.querySelectorAll("li"))
      li.hidden = !allFeatures && !shown3.has(li.dataset.feature ?? "");
    const allShown = FEATURES2.every((f) => shown3.has(f));
    moreFeatures.hidden = allShown;
    moreFeatures.textContent = allShown ? "" : t(allFeatures ? "paywallLess" : "paywallMore", { count: FEATURES2.length });
    moreFeatures.setAttribute("aria-expanded", String(allFeatures));
    priceTag.hidden = assure.hidden = isApple || state.pro;
    if (isApple)
      return;
    priceTag.textContent = t("proPriceTag");
    assure.textContent = wechatOnly() && locale() === "en" ? "WeChat Pay in mainland China" : t("paywallAssure");
    buy.textContent = t("buyPro").replace(/\s*[（(][^（()）]*[）)]\s*$/, "");
  }
  function localizeMembership() {
    if (proPill)
      proPill.hidden = isFreeProduct();
    if (!canBuy) {
      $("#upgrade-title").textContent = t("accountTitle");
      $(".upgrade-sub").textContent = t(canSignIn ? "accountSync" : "accountUnavailable");
    }
  }
  const newVersionView = createNewVersionView({
    t: (key, params) => t(key, params),
    panel,
    ...ui.productUrl && {
      openDownload: () => {
        const url = typeof ui.productUrl === "string" ? ui.productUrl : ui.productUrl[locale() === "zh" ? "zh" : "en"];
        if (host.openExternalUrl)
          host.openExternalUrl(url);
        else
          window.open(url, "_blank", "noopener,noreferrer");
      }
    }
  });
  mountShortPaywall();
  refreshFeatures();
  localizeMembership();
  function setBusy(next) {
    busy = next;
    for (const button of actions)
      button.disabled = next;
  }
  function failureReason(error) {
    const raw = String(error instanceof Error ? error.message : error);
    return /^(Unable to |Invalid .*response|The operation was aborted|fetch failed|Failed to fetch|NetworkError|Load failed|HTTP \d|Request failed)/i.test(raw) ? t("signInPageUnavailable") : raw;
  }
  function showMessage(target, text3, status, fallbackUrl) {
    target.textContent = text3;
    if (fallbackUrl) {
      const actions2 = document.createElement("div");
      actions2.className = "popup-fallback-actions";
      const link = document.createElement("a");
      link.className = "popup-fallback-link";
      link.href = fallbackUrl;
      link.target = "_blank";
      link.rel = "noopener noreferrer";
      link.textContent = `${t("openLoginLink")} \u2197`;
      const copy = document.createElement("button");
      copy.type = "button";
      copy.className = "popup-copy-link";
      copy.textContent = t("copyLink");
      copy.addEventListener("click", () => {
        void copyText(fallbackUrl).then(() => {
          copy.textContent = t("linkCopied");
          window.setTimeout(() => {
            copy.textContent = t("copyLink");
          }, 1800);
        }, () => {
        });
      });
      actions2.append(link, copy);
      target.append(actions2);
    }
    target.dataset.state = status;
    target.hidden = false;
    target.scrollIntoView?.({ block: "nearest" });
  }
  function showFailure(message, key, error, status) {
    const fallbackUrl = ui.popupFallbackUrl(error);
    if (fallbackUrl)
      return showMessage(message, t("openPageYourself"), status, fallbackUrl);
    const raw = failureReason(error);
    const prefix = t(key, { error: "" }).replace(/[：:\s]+$/, "");
    showMessage(message, raw.startsWith(prefix) ? raw : t(key, { error: raw }), "error");
  }
  async function checkout(mode, message) {
    if (busy || phoneSignIn?.isVerifying() || (mode === "buy" ? !canBuy : !canSignIn))
      return false;
    const trigger = document.activeElement;
    setBusy(true);
    message.hidden = true;
    try {
      await host.checkout(mode);
      if (mode === "buy" ? !state.pro : !signedIn()) {
        showMessage(message, t(mode === "buy" ? "checkoutOpened" : "signInOpened"), mode === "buy" ? "buy" : "signIn");
      }
      return true;
    } catch (error) {
      showFailure(message, mode === "restore" ? "signInFailed" : "checkoutFailed", error, mode === "buy" ? "buy" : "signIn");
      return false;
    } finally {
      setBusy(false);
      if (trigger instanceof HTMLElement && trigger.getClientRects().length && (document.activeElement === document.body || document.activeElement === card))
        trigger.focus();
    }
  }
  let cancelArmed;
  function disarmCancel() {
    clearTimeout(cancelArmed);
    cancelArmed = void 0;
    if (cancelRenewalText)
      cancelRenewalText.textContent = t("cancelRenewal");
  }
  async function cancelRenewal() {
    if (busy || !host.cancelSubscription || !cancelRenewalBtn)
      return;
    if (cancelArmed === void 0) {
      if (cancelRenewalText)
        cancelRenewalText.textContent = t("cancelRenewalConfirm");
      cancelArmed = setTimeout(disarmCancel, 6e3);
      return;
    }
    disarmCancel();
    setBusy(true);
    accountMsg.hidden = true;
    try {
      const result = await host.cancelSubscription();
      if (result.ok) {
        setState(result.value);
        toast(t("renewalCancelled"));
      } else {
        showMessage(accountMsg, t(result.reason === "none" ? "cancelRenewalNone" : result.reason === "signedOut" ? "cancelRenewalSignedOut" : "cancelRenewalFailed"), "error");
        if (result.reason !== "unavailable")
          setState(await host.license().catch(() => state));
      }
    } catch {
      showMessage(accountMsg, t("cancelRenewalFailed"), "error");
    } finally {
      setBusy(false);
    }
  }
  let signOutArmed;
  const signOutLabelEl = signOutBtn.querySelector("[data-i18n='signOut']") ?? signOutBtn;
  function disarmSignOut() {
    clearTimeout(signOutArmed);
    signOutArmed = void 0;
    signOutLabelEl.textContent = t("signOut");
    if (upgradeSignOut)
      upgradeSignOut.textContent = t("signOut");
  }
  async function signOut(message) {
    if (busy || phoneSignIn?.isVerifying() || !canSignIn)
      return;
    if (state.pro && state.needsEmailLink === true && signOutArmed === void 0) {
      signOutLabelEl.textContent = t("signOutUnboundConfirm");
      if (upgradeSignOut)
        upgradeSignOut.textContent = t("signOutUnboundConfirm");
      showMessage(message, t("signOutUnboundWarn"), "signIn");
      signOutArmed = setTimeout(disarmSignOut, 6e3);
      return;
    }
    disarmSignOut();
    newVersionView.remove();
    phoneSignIn?.close();
    wechatPay?.close();
    setBusy(true);
    message.hidden = true;
    try {
      await host.signOut();
      const next = await host.license().catch(() => ({ pro: false, trialUntil: state.trialUntil }));
      setState(next);
      toast(t("signedOut"));
    } catch (error) {
      showMessage(message, t("signOutFailed", { error: String(error instanceof Error ? error.message : error) }), "error");
    } finally {
      setBusy(false);
      if (!signedIn())
        (dialog.hidden ? signIn : upgradeSignIn).focus();
    }
  }
  function openSignIn(button, slot, message) {
    if (busy || phoneSignIn?.isVerifying())
      return;
    wechatPay?.close();
    if (phoneSignIn) {
      message.hidden = true;
      phoneSignIn.open($(slot), button, { prefill: state.lastSignIn });
    } else
      void checkout("restore", message);
  }
  async function startAppleBuy(message) {
    if (busy || !isApple || !host.appleIap)
      return;
    setBusy(true);
    message.hidden = true;
    try {
      const res = await host.appleIap.purchase();
      if (res.cancelled)
        return;
      if (res.ok) {
        licenseKnown = true;
        const wasPro = state.pro;
        const next = res.state ?? await host.license();
        setState(next);
        if (wasPro && next.pro)
          toast(t("proUnlocked"));
        return;
      }
      showMessage(message, t("checkoutFailed", { error: res.error || t("appleIapUnavailable") }), "error");
    } catch (error) {
      showMessage(message, t("checkoutFailed", { error: String(error instanceof Error ? error.message : error) }), "error");
    } finally {
      setBusy(false);
    }
  }
  async function startAppleRestore(message) {
    if (busy || !isApple || !host.appleIap)
      return;
    setBusy(true);
    message.hidden = true;
    try {
      const res = await host.appleIap.restore();
      if (res.ok) {
        licenseKnown = true;
        const wasPro = state.pro;
        const next = res.state ?? await host.license();
        setState(next);
        if (next.pro) {
          if (wasPro)
            toast(t("proUnlocked"));
        } else
          showMessage(message, t("appleRestoreNone"), "signIn");
        return;
      }
      showMessage(message, res.error || t("appleRestoreNone"), "error");
    } catch (error) {
      showMessage(message, String(error instanceof Error ? error.message : error), "error");
    } finally {
      setBusy(false);
    }
  }
  const PREPARED_MS = 30 * 6e4;
  let prepared;
  let preparing;
  function prepareCardOrder(slot) {
    if (!wechatPay || !host.orderPro || isApple || !canBuy || !licenseKnown || state.pro || state.item?.chosen === false || wechatOnly() || locale() !== "en" || !canHoldCardForm())
      return;
    if (preparing || wechatPay.isOpen() || phoneSignIn?.isOpen())
      return;
    const pay = wechatPay;
    const park = () => {
      const mine = prepared;
      if (!mine || mine.result.status !== "redirect" || pay.isOpen() || phoneSignIn?.isOpen() || !$(slot).isConnected || $(slot).closest("[hidden]"))
        return;
      pay.park($(slot), { mode: "card", url: mine.result.url, amountCents: ui.cardAmountCents }, () => {
        if (prepared === mine)
          prepared = void 0;
      });
    };
    if (prepared && Date.now() - prepared.at < PREPARED_MS)
      return park();
    prepared = void 0;
    preparing = host.orderPro({ prepared: true }).then((result) => {
      if (result.status !== "redirect" || !canEmbedCardForm(result.url))
        return;
      prepared = { result, at: Date.now() };
      park();
    }).catch(() => {
    }).finally(() => {
      preparing = void 0;
    });
  }
  function prepareCardOrderInSight() {
    if (!dialog.hidden)
      prepareCardOrder("#upgrade-phone-slot");
    else if (!panel.hidden)
      prepareCardOrder("#account-phone-slot");
  }
  async function orderOrPrepared() {
    await preparing;
    prepared = void 0;
    return host.orderPro();
  }
  async function startBuy(button, slot, message, afterVerify = false, localeOverride) {
    if (busy || phoneSignIn?.isVerifying() || !canBuy)
      return;
    if (isApple)
      return startAppleBuy(message);
    if (!host.orderPro)
      return checkout("buy", message);
    setBusy(true);
    message.hidden = true;
    try {
      if (wechatOnly())
        localeOverride = "zh";
      const effectiveLocale = localeOverride ?? locale();
      let result = localeOverride ? await host.orderPro({ locale: localeOverride }) : await orderOrPrepared();
      if (!localeOverride && (effectiveLocale === "en" && result.status === "qr" || effectiveLocale === "zh" && result.status === "redirect")) {
        result = await host.orderPro({ locale: effectiveLocale });
      }
      if (result.status === "active") {
        licenseKnown = true;
        const wasPro = state.pro;
        setState(result.state);
        if (wasPro && result.state.pro)
          toast(t("proUnlocked"));
        return;
      }
      if (result.status === "qr") {
        if (effectiveLocale === "en") {
          showMessage(message, t("cardComingSoon"), "error");
          return;
        }
        phoneSignIn?.close();
        lastPayment = { button, slot, message };
        wechatPay?.open($(slot), button, { mode: "qr", ...result });
        return;
      }
      if (result.status === "needsPhone" && phoneSignIn) {
        if (afterVerify) {
          phoneSignIn.close();
          showMessage(message, t("checkoutFailed", { error: t("signInPageUnavailable") }), "error");
          return;
        }
        wechatPay?.close();
        phoneSignIn.open($(slot), button, {
          forPurchase: true,
          prefill: state.lastSignIn,
          onVerified: (verified) => {
            if (!verified.pro)
              void startBuy(button, slot, message, true, localeOverride);
          }
        });
        return;
      }
      if (result.status === "redirect") {
        if (effectiveLocale === "zh") {
          showMessage(message, t("checkoutFailed", { error: t("signInPageUnavailable") }), "error");
          return;
        }
        phoneSignIn?.close();
        if (wechatPay && result.url !== "about:blank") {
          lastPayment = { button, slot, message };
          wechatPay.open($(slot), button, { mode: "card", url: result.url, amountCents: ui.cardAmountCents });
        } else {
          showMessage(message, t("checkoutOpened"), "buy");
        }
        return;
      }
    } catch (error) {
      showFailure(message, "checkoutFailed", error, "buy");
    } finally {
      setBusy(false);
    }
  }
  function openBindEmail(button) {
    if (busy || phoneSignIn?.isVerifying() || !phoneSignIn)
      return;
    wechatPay?.close();
    accountMsg.hidden = true;
    phoneSignIn.open($("#account-phone-slot"), button, { forBindEmail: true, prefill: state.lastSignIn });
  }
  listen(accountBuy, "click", () => {
    host.track?.("account_buy_click");
    void startBuy(accountBuy, "#account-phone-slot", accountMsg);
  });
  if (accountBindEmail)
    listen(accountBindEmail, "click", () => openBindEmail(accountBindEmail));
  if (accountRestoreApple)
    listen(accountRestoreApple, "click", () => void startAppleRestore(accountMsg));
  listen(signIn, "click", () => openSignIn(signIn, "#account-phone-slot", accountMsg));
  listen(switchAccount, "click", () => openSignIn(switchAccount, "#account-phone-slot", accountMsg));
  listen(signOutBtn, "click", () => void signOut(accountMsg));
  if (cancelRenewalBtn)
    listen(cancelRenewalBtn, "click", () => void cancelRenewal());
  listen(buy, "click", () => {
    host.track?.("checkout_click");
    void startBuy(buy, "#upgrade-phone-slot", checkoutMsg);
  });
  for (const link of [accountProductPage, upgradeProductPage, accountBuyBundle, buyBundle]) {
    if (!link)
      continue;
    listen(link, "click", (event) => {
      if (!host.openExternalUrl)
        return;
      event.preventDefault();
      host.openExternalUrl(link.href);
    });
  }
  if (restoreApple)
    listen(restoreApple, "click", () => void startAppleRestore(checkoutMsg));
  listen(upgradeSignIn, "click", () => openSignIn(upgradeSignIn, "#upgrade-phone-slot", checkoutMsg));
  listen(upgradeSwitch, "click", () => openSignIn(upgradeSwitch, "#upgrade-phone-slot", checkoutMsg));
  listen(upgradeSignOut, "click", () => void signOut(checkoutMsg));
  if (upgradeFallbackBtn && options.fallbackAction) {
    listen(upgradeFallbackBtn, "click", () => options.fallbackAction?.run());
  }
  function setPanel(open, focus = false) {
    if (panel.hidden === !open)
      return;
    if (!open && panel.querySelector(".phone-sign-in") && phoneSignIn?.isVerifying())
      return;
    panel.hidden = !open;
    if (open) {
      panel.style.right = "";
      const left = panel.getBoundingClientRect().left;
      if (left < 8)
        panel.style.right = `${Math.round(left - 8)}px`;
      prepareCardOrder("#account-phone-slot");
    }
    if (!open && panel.querySelector(".phone-sign-in"))
      phoneSignIn?.close();
    if (!open && panel.querySelector(".wechat-pay"))
      wechatPay?.close();
    if (!open) {
      disarmCancel();
      disarmSignOut();
    }
    proBtn.setAttribute("aria-expanded", String(open));
    if (!open && focus)
      proBtn.focus();
  }
  listen(proBtn, "click", () => setPanel(Boolean(panel.hidden)));
  listen(document, "pointerdown", (event) => {
    if (event.target instanceof Node && !account.contains(event.target))
      setPanel(false);
  });
  listen(account, "focusout", (event) => {
    if (event.relatedTarget instanceof Node && event.relatedTarget !== document.body && !account.contains(event.relatedTarget)) {
      setPanel(false);
    }
  });
  function closeUpgrade() {
    if (lockedOpen() || dialog.hidden || !state.pro && card.querySelector(".phone-sign-in") && phoneSignIn?.isVerifying())
      return;
    if (card.querySelector(".phone-sign-in"))
      phoneSignIn?.close();
    if (card.querySelector(".wechat-pay"))
      wechatPay?.close();
    dialog.hidden = true;
    clearPromo?.();
    updateModalAccessibility(true);
    if (window.parent === window || document.hasFocus())
      (upgradeTrigger?.getClientRects().length ? upgradeTrigger : proBtn).focus();
    upgradeTrigger = null;
  }
  listen(window, "keydown", (event) => {
    if (feedbackUi?.isOpen()) {
      if (event.key === "Escape") {
        event.preventDefault();
        event.stopImmediatePropagation();
        feedbackUi.close(true);
      }
      return;
    }
    if (event.key === "Escape" && wechatPay?.isOpen()) {
      event.preventDefault();
      event.stopImmediatePropagation();
      wechatPay.close(true);
      return;
    }
    if (event.key === "Escape" && phoneSignIn?.isOpen()) {
      event.preventDefault();
      event.stopImmediatePropagation();
      if (phoneSignIn.isVerifying())
        return;
      if (phoneSignIn.isClosable())
        phoneSignIn.close(true);
      else
        closeUpgrade();
      return;
    }
    if (event.key === "Escape" && !panel.hidden) {
      event.preventDefault();
      event.stopImmediatePropagation();
      setPanel(false, true);
      return;
    }
    if (dialog.hidden)
      return;
    if (event.key === "Escape") {
      const menu = promoSlot?.querySelector('.yf-promo-more[aria-expanded="true"]');
      if (menu) {
        event.preventDefault();
        event.stopImmediatePropagation();
        menu.click();
        menu.focus();
        return;
      }
      event.preventDefault();
      event.stopImmediatePropagation();
      closeUpgrade();
      return;
    }
    const blocked = !hasAccess(state);
    if (!(event.target instanceof Node && (dialog.contains(event.target) || blocked && account.contains(event.target)))) {
      event.preventDefault();
      focusAction().focus();
    }
    if (event.key === "Tab") {
      const selector = "button:not(:disabled), input:not(:disabled), select";
      const controls = [
        ...blocked ? account.querySelectorAll(selector) : [],
        ...card.querySelectorAll(selector)
      ].filter((el2) => el2.getClientRects().length > 0);
      const edge = event.shiftKey ? controls[0] : controls.at(-1);
      if (edge && (document.activeElement === edge || document.activeElement === card)) {
        event.preventDefault();
        (event.shiftKey ? controls.at(-1) : controls[0])?.focus();
      }
    }
    event.stopImmediatePropagation();
  }, true);
  listen(dialog, "pointerdown", (e) => {
    if (e.target === dialog)
      closeUpgrade();
  });
  listen(closeButton, "click", closeUpgrade);
  function updateModalAccessibility(accessible) {
    const feedbackDialog = document.getElementById("yunfan-feedback");
    const reviewBanner = document.getElementById("yunfan-review-banner");
    const fbOpen = Boolean(feedbackUi?.isOpen());
    card?.setAttribute("aria-modal", String(!dialog?.hidden && !fbOpen));
    for (const child of document.body.children) {
      if (child instanceof HTMLElement && child !== dialog && child !== feedbackDialog && child !== reviewBanner && child !== ahaBanner && child.tagName !== "SCRIPT") {
        child.inert = fbOpen || !dialog.hidden && (accessible || child !== toolbar);
      }
    }
    dialog.inert = fbOpen;
  }
  function openUpgrade(feature) {
    hideAha();
    const accessible = hasAccess(state);
    const verifying = phoneSignIn?.isVerifying();
    const free = isFreeProduct();
    const usesGone = state.freeQuota?.remaining === 0;
    const freeNeedsSignIn = free && canSignIn && !signedIn();
    if (state.pro || accessible && (verifying || !canBuy && !usesGone && !freeNeedsSignIn))
      return;
    const opening = dialog.hidden;
    if (opening) {
      upgradeTrigger = document.activeElement instanceof HTMLElement ? document.activeElement : null;
      host.track?.("paywall_view");
    }
    setPanel(false);
    const locked = $(".upgrade-locked");
    locked.hidden = free || !feature || accessible;
    if (feature) {
      const reason = t(`lockedReason.${feature}`);
      locked.textContent = reason === `lockedReason.${feature}` ? t("locked", { feature: t(`featureName.${feature}`) }) : reason;
    }
    list3.querySelectorAll("li").forEach((li) => li.classList.toggle("highlight", li.dataset.feature === feature));
    askedFeature = feature;
    allFeatures = false;
    syncShortPaywall();
    checkoutMsg.hidden = true;
    dialog.hidden = false;
    if (opening && promoSlot && canBuy && !isApple && !free) {
      clearPromo?.();
      clearPromo = loadPaywallPromo(promoSlot, host, locale(), () => !disposed && !dialog.hidden && !state.pro && !card.querySelector(".phone-sign-in, .wechat-pay"));
    }
    prepareCardOrder("#upgrade-phone-slot");
    updateModalAccessibility(accessible);
    card.scrollTop = 0;
    const elsewhere = window.parent !== window && !document.hasFocus();
    if (!verifying && !elsewhere)
      focusAction().focus({ preventScroll: true });
    showPaywallForm();
    card.scrollTop = 0;
  }
  const offersOthers = () => (canBuy || isFreeProduct()) && !isApple && !state.pro && Boolean(t("buyBundle"));
  const wantsPaywallForm = () => (!hasAccess(state) || isFreeProduct()) && !canBuy && canSignIn && Boolean(phoneSignIn) && !signedIn();
  function showPaywallForm() {
    if (wantsPaywallForm() && !dialog.hidden && !phoneSignIn.isOpen()) {
      phoneSignIn.open($("#upgrade-phone-slot"), upgradeSignIn, { prefill: state.lastSignIn, closable: false });
    }
  }
  const mayAutoOpen = () => typeof options.autoOpen !== "function" || options.autoOpen();
  function renderState() {
    clearTimeout(expiryTimer);
    const now = Date.now();
    const accessible = hasAccess(state, now);
    document.documentElement.classList.toggle("trial-expired", !accessible);
    document.documentElement.classList.toggle("pro", accessible);
    document.documentElement.classList.toggle("pro-member", state.pro);
    const days = trialDaysLeft(state, now);
    const free = isFreeProduct();
    localizeMembership();
    const trial = !state.pro && (state.trialUntil ?? 0) > now;
    const fq = !state.pro && !trial && !isApple && state.freeQuota && state.freeQuota.total > 0 ? state.freeQuota : void 0;
    const fqVars = fq ? { total: fq.total, used: fq.used, remaining: fq.remaining } : void 0;
    const fqQuiet = Boolean(ui.quietFreeUses && fq && (fq.activeAllowed || fq.remaining > 0));
    const piece = state.item && !state.item.owned ? state.item : void 0;
    const nothingToBuy = piece?.chosen === false;
    const quiet = Boolean(ui.quietTrial && !state.pro && !piece);
    const wasProExpired = !state.pro && !piece && !trial && !isApple && signedIn() && state.expired === true;
    const status = quiet ? "" : piece ? t(state.pro ? "pieceBadge" : piece.count ? "pieceBadgeCount" : "pieceBadgeNone", { count: piece.count }) : state.pro ? t("proBadge") : wasProExpired ? t("proExpiredBadge") : trial ? t("trialBadge", { days }) : isApple ? t("appleFreeBadge") : fq && !fqQuiet ? t(fq.activeAllowed ? fq.remaining > 0 ? "freeQuotaBadge" : "freeQuotaLastBadge" : fq.remaining > 0 ? "freeQuotaReadyBadge" : "freeQuotaEndedBadge", fqVars) : t("trialEnded", { days });
    const trialDate = trial ? new Intl.DateTimeFormat(dateTag(), {
      year: "numeric",
      month: "short",
      day: "numeric",
      hour: "numeric",
      minute: "2-digit"
    }).format(state.trialUntil) : "";
    const trialEnd = quiet ? "" : trial ? t("trialUntil", { date: trialDate, days }) : fq?.activeAllowed ? t(fq.remaining > 0 ? "freeQuotaDetail" : "freeQuotaLastDetail", fqVars) : "";
    badge.hidden = quiet;
    badge.textContent = status;
    proBtn.setAttribute("aria-label", [t(signedIn() ? "accountHeading" : "accountTitle"), status].filter(Boolean).join(" \xB7 "));
    proBtn.hidden = !canBuy && !canSignIn && state.pro;
    account.dataset.plan = state.pro ? "pro" : free ? "trial" : trial ? days <= 2 ? "ending" : "trial" : fqQuiet ? "trial" : fq ? fq.activeAllowed ? fq.remaining <= 1 ? "ending" : "trial" : fq.remaining > 0 ? "trial" : "ending" : "ending";
    account.dataset.signedIn = String(signedIn());
    accountText.textContent = state.account || t(signedIn() ? "accountConnected" : state.pro && isApple ? "proBadge" : "accountSignedOut");
    accountHeading.textContent = t(state.pro && state.needsEmailLink && canSignIn ? "bindEmailBadge" : signedIn() ? "accountHeading" : isApple && state.pro ? "appleBindAccountSub" : canBuy ? "accountSignedOutSub" : "accountSignedOutRestoreSub");
    planStatus.hidden = quiet || free && !(state.pro && state.signInAgain);
    planTitle.textContent = quiet ? "" : piece ? t(state.pro ? "pieceActive" : piece.chosen ? "pieceLocked" : piece.count ? "pieceCount" : "pieceNone", { count: piece.count }) : state.pro ? t("proActive") : wasProExpired ? t("proExpiredTitle") : trial ? t("trialPlan") : isApple ? t("appleFreePlan") : fq && !fqQuiet ? t(fq.activeAllowed ? fq.remaining > 0 ? "freeQuotaPlan" : "freeQuotaLastPlan" : fq.remaining > 0 ? "freeQuotaPlan" : "freeQuotaEndedBadge", fqVars) : t("trialEnded");
    const paidUntil = state.pro && state.expiresAt !== void 0 && !state.signInAgain ? t(state.trial ? state.renews ? "proTrialChargesOn" : "proTrialEndsOn" : state.renews ? "proRenewsOn" : "proEndsOn", { date: new Intl.DateTimeFormat(dateTag(), { year: "numeric", month: "short", day: "numeric" }).format(state.expiresAt) }) : "";
    const basePlanDetail = paidUntil ? paidUntil : state.pro ? t(state.signInAgain ? "signInAgainDetail" : "proActiveDetail") : wasProExpired ? t("proExpiredDetail") : trial ? trialEnd : isApple ? t("applePaywallNote", { price: applePrice }) : fqQuiet ? t("freeQuotaRule", fqVars) : fq ? fq.activeAllowed ? trialEnd : fq.remaining > 0 ? t("freeQuotaReadyDetail", fqVars) : t("noProOnAccount") : t("noProOnAccount");
    const bindNote = state.pro && state.needsEmailLink && canSignIn && !state.signInAgain ? t("bindEmailPlanNote") : "";
    const notKeptNote = signedIn() && state.signInNotKept === true && !state.signInAgain ? t("signInNotKept") : "";
    planDetail.textContent = quiet ? "" : basePlanDetail + bindNote + (notKeptNote && ` \xB7 ${notKeptNote}`);
    if (isApple) {
      const buyLabel = t("appleBuyPro", { price: applePrice });
      accountBuy.textContent = buyLabel;
      buy.textContent = buyLabel;
      const perksPrice = panel.querySelector(".account-perks-price");
      if (perksPrice)
        perksPrice.textContent = applePrice;
      const updatesPerk = panel.querySelector('[data-i18n="perk.updates"]');
      if (updatesPerk)
        updatesPerk.textContent = t("applePerkUpdates");
    } else if (canBuy && !piece) {
      const buyLabel = t(wasProExpired ? "proExpiredBuy" : "buyPro");
      accountBuy.textContent = buyLabel;
      buy.textContent = buyLabel;
    }
    const productHref = typeof ui.productUrl === "string" ? ui.productUrl : ui.productUrl?.[locale()];
    const showProductLink = Boolean(canBuy && !isApple && !state.pro && productHref && t("productPageLink"));
    const paid = String(state.pro && !state.trial && !isApple && !isFreeProduct());
    if (panel.dataset.paid !== paid)
      panel.dataset.paid = paid;
    if (upgradeProductPage) {
      if (productHref)
        upgradeProductPage.href = productHref;
      upgradeProductPage.hidden = !showProductLink || isFreeProduct();
    }
    if (accountProductPage) {
      if (productHref)
        accountProductPage.href = productHref;
      accountProductPage.hidden = !showProductLink;
    }
    const bundleHref = typeof ui.bundleUrl === "string" ? ui.bundleUrl : ui.bundleUrl?.[locale()] ?? bundlePage(ui.bundleApp, locale());
    if (accountBuyBundle)
      accountBuyBundle.href = bundleHref;
    if (buyBundle && !buyBundle.dataset.promo)
      buyBundle.href = bundleHref;
    if (accountBindEmail)
      accountBindEmail.hidden = !(canSignIn && Boolean(phoneSignIn) && state.pro && state.needsEmailLink === true);
    accountBuy.hidden = !canBuy || state.pro || nothingToBuy;
    if (accountBuyBundle)
      accountBuyBundle.hidden = !offersOthers();
    if (accountRestoreApple)
      accountRestoreApple.hidden = !isApple || state.pro;
    accountPerks.hidden = !canBuy || state.pro || nothingToBuy;
    const signInKey = isApple ? state.pro ? "appleBindAccountBtn" : "appleSignInExisting" : canBuy ? "signInSecondary" : phoneSignIn ? "phoneSignIn" : "signIn";
    const paywallForm = wantsPaywallForm();
    for (const button of [signIn, upgradeSignIn])
      button.textContent = t(signInKey);
    signIn.hidden = !canSignIn || signedIn();
    syncPurchase.textContent = t("webPaymentSync");
    syncPurchase.hidden = signIn.hidden || !syncPurchase.isConnected || state.pro;
    switchAccount.hidden = !canSignIn || !signedIn();
    accountActions.hidden = !canSignIn || !signedIn();
    if (cancelRenewalBtn) {
      const renewing = locale() !== "zh" && signedIn() && state.pro && state.renews === true && state.expiresAt !== void 0 && Boolean(host.cancelSubscription);
      if (cancelRenewalBtn.hidden === renewing || !renewing || cancelArmed === void 0)
        disarmCancel();
      cancelRenewalBtn.hidden = !renewing;
    }
    feedbackUi?.syncAccount(state.account, signedIn());
    if (!canSignIn && !state.pro)
      showMessage(accountMsg, t("accountUnavailable"), "signIn");
    if (trial) {
      const wait = Math.min(Math.max(50, state.trialUntil - now + 25), 60 * 60 * 1e3);
      expiryTimer = window.setTimeout(() => {
        renderState();
        listeners.forEach((fn) => fn(state));
      }, wait);
    }
    closeButton.hidden = lockedOpen();
    if (upgradeFallbackWrap && upgradeFallbackBtn) {
      const fbLabel = lockedOpen() && options.fallbackAction ? options.fallbackAction.label().trim() : "";
      upgradeFallbackWrap.hidden = !fbLabel;
      if (fbLabel)
        upgradeFallbackBtn.textContent = fbLabel;
    }
    const fqExhausted = Boolean(fq && fq.remaining <= 0 && !fq.activeAllowed);
    const fqReadyBanner = fq && !fq.activeAllowed && fq.remaining > 0 ? t("freeQuotaReadyDetail", fqVars) : "";
    if (fq?.activeAllowed && !state.pro)
      countOnce("free_quota_open");
    else if (fqExhausted && !state.pro)
      countOnce("free_quota_exhausted");
    trialStatus.hidden = quiet || free || !(trial || !fqQuiet && (Boolean(fq?.activeAllowed) || Boolean(fqReadyBanner)));
    trialStatus.textContent = trial || fq?.activeAllowed ? trialEnd : fqReadyBanner;
    const freeSignInForm = free && canSignIn && !signedIn();
    expiredMessage.hidden = !wasProExpired && quiet && canBuy || freeSignInForm || accessible || Boolean(fq && !fqExhausted) || Boolean(piece && canBuy);
    expiredMessage.textContent = wasProExpired && canBuy ? t("trialExpiredWasPro") : quiet && canBuy ? "" : isApple ? t("applePaywallNote", { price: applePrice }) : fqExhausted ? t(topFeatures ? "paywallQuotaGone" : canBuy ? signedIn() ? "freeQuotaExpiredSignedIn" : "freeQuotaExpired" : !canSignIn ? "freeQuotaExpiredNoAccount" : signedIn() ? "freeQuotaExpiredNoPro" : "freeQuotaExpiredSignIn", fqVars) : t(canBuy ? signedIn() ? "trialExpiredSignedIn" : "trialExpired" : !canSignIn ? "trialExpiredNoAccount" : signedIn() ? "trialExpiredNoPro" : "trialExpiredSignIn");
    const opens = !free && !state.pro && typeof state.usage?.opens === "number" && state.usage.opens > 0 ? state.usage.opens : 0;
    const edits = !free && !state.pro && typeof state.usage?.edits === "number" && state.usage.edits > 0 ? state.usage.edits : 0;
    const usageText = opens > 0 && edits > 0 ? t("usageRecapBoth", { opens, edits }) : opens > 0 ? t("usageRecapOpens", { opens }) : edits > 0 ? t("usageRecapEdits", { edits }) : "";
    for (const el2 of [accountUsage, upgradeUsage]) {
      if (!el2)
        continue;
      el2.hidden = !usageText;
      if (usageText)
        el2.textContent = usageText;
    }
    buy.hidden = !canBuy || state.pro;
    if (buyBundle)
      buyBundle.hidden = !offersOthers() || Boolean(host.paywallPromo && !isFreeProduct());
    if (restoreApple)
      restoreApple.hidden = !isApple || state.pro;
    upgradeSignIn.hidden = !canSignIn || signedIn() || paywallForm;
    upgradeActions.hidden = accessible || !canSignIn || !signedIn();
    upgradeSwitch.hidden = upgradeActions.hidden;
    upgradeAccount.hidden = upgradeActions.hidden;
    upgradeAccount.textContent = state.account || t("accountConnected");
    syncShortPaywall();
    $(".upgrade-buy").hidden = buy.hidden && upgradeSignIn.hidden;
    updateModalAccessibility(accessible);
    if (accessible)
      offered = false;
    if (state.pro)
      closeUpgrade();
    else if (!accessible && !offered && mayAutoOpen()) {
      offered = true;
      if (options.autoOpen !== false && dialog.hidden)
        openUpgrade();
    }
    showPaywallForm();
  }
  let stateApplied = false;
  let lastPricingKey;
  function setState(next, known = true) {
    if (disposed)
      return;
    if (stateApplied && JSON.stringify(next) === JSON.stringify(state)) {
      if (known)
        licenseKnown = true;
      if (state.pro && !dialog.hidden)
        closeUpgrade();
      return;
    }
    const wasKnown = licenseKnown;
    const prevFreeUsed = state.freeQuota?.used ?? 0;
    stateApplied = true;
    if (known)
      licenseKnown = true;
    const wasSignedIn = signedIn();
    const wasPro = state.pro;
    state = next;
    if (licenseKnown && !state.pro)
      queueMicrotask(prepareCardOrderInSight);
    newVersionView.show(next.newVersion);
    const pricingKey = next.pricing ? JSON.stringify(next.pricing) : void 0;
    if (next.pricing && pricingKey !== lastPricingKey) {
      lastPricingKey = pricingKey;
      ui.applyPricing?.(next.pricing);
      ui.applyI18n(account);
      ui.applyI18n(dialog);
      refreshFeatures();
      localizeMembership();
      if (wechatPay?.isOpen())
        wechatPay.refreshLanguage();
    }
    const autoCompletedViaMagicLink = !wasSignedIn && signedIn() && Boolean(phoneSignIn?.isOpen()) && !phoneSignIn?.isVerifying();
    const userActivating = Boolean(phoneSignIn?.isOpen() || wechatPay?.isOpen());
    if (autoCompletedViaMagicLink) {
      phoneSignIn?.close();
    }
    if (state.pro && wechatPay?.isOpen()) {
      wechatPay.close();
    }
    if ((wasKnown || userActivating) && !wasPro && state.pro) {
      const unlocked = t(isApple && !signedIn() && canSignIn ? "appleProUnlockedBindHint" : state.needsEmailLink && canSignIn ? "bindEmailUnlockedToast" : "proUnlocked");
      toast(state.signInNotKept === true && signedIn() ? `${unlocked} \xB7 ${t("signInNotKept")}` : unlocked);
    } else if (autoCompletedViaMagicLink) {
      toast(t("magicSignedIn"));
    }
    renderState();
    if (state.pro || !dialog.hidden)
      hideAha();
    else if (wasKnown && !ahaShown && canBuy && !isApple && !ui.quietFreeUses && ahaBanner && ahaText && ahaBuy && next.freeQuota && next.freeQuota.total > 0 && next.freeQuota.used > prevFreeUsed) {
      ahaShown = true;
      ahaText.textContent = t("ahaNudgeText", { used: next.freeQuota.used, remaining: next.freeQuota.remaining, total: next.freeQuota.total });
      ahaBuy.textContent = t("ahaNudgeAction");
      ahaBanner.hidden = false;
      host.track?.("aha_nudge_view");
    }
    if ((wasKnown || userActivating) && !wasPro && state.pro && state.needsEmailLink && canSignIn && phoneSignIn && !state.item) {
      setPanel(true);
    }
    if (state.reviewPrompt)
      feedbackUi?.showReviewBanner();
    if (!wasSignedIn && signedIn()) {
      void feedbackUi?.refreshUnread();
      for (const message of [accountMsg, checkoutMsg]) {
        if (message.dataset.state === "signIn")
          message.hidden = true;
      }
      if (!panel.hidden && document.activeElement === document.body)
        proBtn.focus();
      if (!dialog.hidden && panel.hidden && !card.contains(document.activeElement))
        focusAction().focus();
    }
    listeners.forEach((fn) => fn(state));
  }
  function dispose() {
    if (disposed)
      return;
    disposed = true;
    clearTimeout(expiryTimer);
    clearTimeout(cancelArmed);
    clearTimeout(signOutArmed);
    for (const undo of cleanups.splice(0))
      undo();
    phoneSignIn?.close();
    wechatPay?.close();
    feedbackUi?.dispose();
    hideAha();
    if (!dialog.hidden) {
      dialog.hidden = true;
      clearPromo?.();
      updateModalAccessibility(true);
    }
    panel.hidden = true;
    document.documentElement.classList.remove("trial-expired", "pro", "pro-member");
    listeners.length = 0;
  }
  let receivedUpdate = false;
  let late = false;
  const unsubscribe = host.onLicenseChange((next) => {
    receivedUpdate = true;
    setState(next);
  });
  if (typeof unsubscribe === "function")
    cleanups.push(unsubscribe);
  host.onOpenAccountRequest?.(() => {
    if (disposed)
      return;
    if (!hasAccess(state))
      openUpgrade();
    else
      setPanel(true, true);
  });
  if (options.signal?.aborted)
    dispose();
  else if (options.signal)
    listen(options.signal, "abort", dispose);
  let initialKnown = true;
  const answer = host.license().catch(() => {
    initialKnown = false;
    return state;
  });
  const patience = options.firstStateMs;
  let timer;
  const initial = await (patience === void 0 ? answer : Promise.race([answer, new Promise((resolve) => {
    timer = setTimeout(() => resolve(void 0), patience);
  })]));
  clearTimeout(timer);
  if (!initial) {
    late = true;
    void answer.then((next) => {
      late = false;
      if (!disposed && !receivedUpdate)
        setState(next, initialKnown);
    });
  }
  if (isApple && host.appleIap) {
    const prod = await host.appleIap.getProduct().catch(() => void 0);
    if (prod?.formattedPrice)
      applePrice = prod.formattedPrice;
  }
  if (disposed) {
  } else {
    if (initial && !receivedUpdate)
      setState(initial, initialKnown);
    else if (isApple)
      renderState();
    void feedbackUi?.refreshUnread();
  }
  return {
    isPro: () => hasAccess(state),
    isPaidPro: () => Boolean(state.pro),
    allow(feature) {
      if (hasAccess(state) || late && !receivedUpdate)
        return true;
      if (!disposed)
        openUpgrade(feature);
      return false;
    },
    openUpgrade(feature) {
      if (!disposed)
        openUpgrade(feature);
    },
    openFeedback(tab) {
      if (!disposed)
        feedbackUi?.open(tab);
    },
    onChange(fn) {
      listeners.push(fn);
      if (stateApplied && state.reviewPrompt) {
        const snapshot = state;
        state = { ...state, reviewPrompt: void 0 };
        fn(snapshot);
      }
    },
    dispose
  };
}

// ../../../../../../../Workspace/yunfan-reco-1230/packages/kit-web/dist/markup.js
var ACCOUNT_HTML = '    <div id="account">\n      <button id="pro" type="button" aria-expanded="false" aria-controls="account-panel" hidden>\n        <span class="account-avatar" aria-hidden="true"><svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.55" stroke-linecap="round" stroke-linejoin="round"><circle cx="8" cy="5.5" r="2.6"/><path d="M3.2 13.4c.7-2.2 2.5-3.4 4.8-3.4s4.1 1.2 4.8 3.4"/></svg><span id="account-unread-dot" class="account-unread-dot" hidden></span></span>\n        <span id="account-badge"></span>\n      </button>\n      <section id="account-panel" aria-labelledby="account-heading" hidden>\n        <div class="account-identity">\n          <span class="account-avatar" aria-hidden="true"><svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><circle cx="8" cy="5.5" r="2.6"/><path d="M3.2 13.4c.7-2.2 2.5-3.4 4.8-3.4s4.1 1.2 4.8 3.4"/></svg></span>\n          <div class="account-identity-meta">\n            <p id="account-text"></p>\n            <h2 id="account-heading" data-i18n="accountHeading"></h2>\n          </div>\n        </div>\n        <div class="account-plan">\n          <div id="account-plan-status" class="account-plan-status">\n            <div class="account-plan-head">\n              <span class="account-plan-dot" aria-hidden="true"></span>\n              <strong id="account-plan-title"></strong>\n            </div>\n            <p id="account-plan-detail"></p>\n            <p id="account-usage" class="account-usage" hidden></p>\n          </div>\n          <div id="account-perks" class="account-perks" hidden>\n            <div class="account-perks-head">\n              <span class="account-perks-label"><span class="pro-mini-badge">PRO</span><span data-i18n="proPerksTitle"></span></span>\n              <span class="account-perks-price" data-i18n="proPriceTag"></span>\n            </div>\n            <ul class="account-perks-list">%PERKS%\n            </ul>\n            <a id="account-product-page" class="product-showcase-link" href="https://www.zhiyuanv.com/software.html" target="_blank" rel="noopener noreferrer" data-i18n="productPageLink" hidden></a>\n          </div>\n        </div>\n        <div class="account-primary">\n          <button id="account-bind-email" class="buy" type="button" data-i18n="bindEmailBtn" hidden></button>\n          <button id="account-buy" class="buy" type="button" data-i18n="buyPro" hidden></button>\n          <button id="account-restore-apple" class="account-menu-item" type="button" data-i18n="restoreApple" hidden></button>\n          <button id="account-sign-in" class="buy" type="button" data-i18n="signIn" hidden></button>\n          <a id="account-buy-bundle" class="bundle-card" href="https://www.zhiyuanv.com/software.html" target="_blank" rel="noopener noreferrer" hidden>\n        <svg class="bundle-card-icon" viewBox="16 16 480 480" width="40" height="40" aria-hidden="true"><rect x="16" y="16" width="480" height="480" rx="114" fill="#172554"/><path fill="#1e3a8a" fill-opacity="0.6" d="M130 16H382A114 114 0 0 1 496 130V232Q256 304 16 252V130A114 114 0 0 1 130 16Z"/><path fill="#fff" d="M244 96C249 96 254 100 256 107C266 178 264 256 252 332C251 338 246 342 240 342L130 350C122 351 117 343 120 336C160 254 202 172 236 102C238 98 241 96 244 96Z"/><path fill="#93c5fd" fill-opacity="0.38" d="M244 96C249 96 254 100 256 107C266 178 264 256 252 332C251 338 246 342 240 342L210 344C228 262 239 178 244 96Z"/><path fill="#22d3ee" d="M284 156C288 154 293 155 297 158C350 198 386 260 394 328C395 336 389 342 381 342H274C267 342 262 336 264 329C278 274 284 216 280 164C280 160 281 157 284 156Z"/><path fill="#38bdf8" d="M110 388C176 368 294 378 404 358C409 357 413 363 409 367C374 406 308 422 226 418C172 415 134 404 109 395C104 393 105 389 110 388Z"/><path fill="#fbbf24" d="M366 94C368 112 374 118 392 120C374 122 368 128 366 146C364 128 358 122 340 120C358 118 364 112 366 94Z"/></svg>\n        <span class="bundle-card-text"><span class="bundle-card-tag" data-i18n="bundleTag"></span><strong data-i18n="bundleTitle"></strong><span data-i18n="bundleBody"></span></span>\n      </a>\n        </div>\n        <div id="account-feedback-bar" class="account-feedback-bar" hidden>\n          <button id="account-feedback-btn" class="account-menu-item account-feedback-btn" type="button"><svg width="14" height="14" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M2.5 3.8A1.3 1.3 0 0 1 3.8 2.5h8.4a1.3 1.3 0 0 1 1.3 1.3v5.6a1.3 1.3 0 0 1-1.3 1.3H6.4l-3.1 2.5v-2.5H3.8a1.3 1.3 0 0 1-1.3-1.3Z"/></svg><span data-i18n="feedbackMenu"></span><span id="account-feedback-unread" class="account-feedback-pill" hidden></span></button>\n        </div>\n        <div id="account-actions" class="account-actions" hidden>\n          <button id="switch-account" class="account-menu-item" type="button"><svg width="14" height="14" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M11 2.5 13.5 5 11 7.5"/><path d="M2.5 5h11"/><path d="M5 13.5 2.5 11 5 8.5"/><path d="M13.5 11h-11"/></svg><span data-i18n="switchAccount"></span></button>\n          <button id="cancel-renewal" class="account-menu-item" type="button" hidden><svg width="14" height="14" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="8" cy="8" r="5.5"/><path d="M4.2 11.8 11.8 4.2"/></svg><span id="cancel-renewal-text"></span></button>\n          <button id="sign-out" class="account-menu-item danger" type="button"><svg width="14" height="14" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 2.5H3.8A1.3 1.3 0 0 0 2.5 3.8v8.4c0 .72.58 1.3 1.3 1.3H6"/><path d="M10.5 11 13.5 8l-3-3"/><path d="M13.5 8H6.5"/></svg><span data-i18n="signOut"></span></button>\n        </div>\n        <div id="account-phone-slot"></div>\n        <p id="account-message" class="billing-message" role="status" hidden></p>\n      </section>\n    </div>\n';
var DIALOGS_HTML = '  <div id="upgrade" hidden>\n    <div class="upgrade-card" role="dialog" aria-modal="true" aria-labelledby="upgrade-title">\n      <button class="upgrade-close" data-i18n-title="close">\xD7</button>\n      <div class="upgrade-head">\n        <span class="pro-pill">PRO</span>\n        <h2 id="upgrade-title" data-i18n="proTitle"></h2>\n      </div>\n      <p class="upgrade-sub" data-i18n="proSubtitle"></p>\n      <p id="trial-status" hidden></p>\n      <p id="trial-expired-message" data-i18n="trialExpired" hidden></p>\n      <p id="upgrade-usage" class="upgrade-usage" hidden></p>\n      <p class="upgrade-locked" hidden></p>\n      <p id="upgrade-account" hidden></p>\n      <ul class="upgrade-features"></ul>\n      <div class="upgrade-buy">\n        <button id="buy-pro" class="buy" type="button" data-i18n="buyPro" hidden></button>\n        <button id="upgrade-sign-in" class="buy" type="button" data-i18n="signIn" hidden></button>\n        <button id="restore-apple" class="link-btn" type="button" data-i18n="restoreApple" hidden></button>\n      </div>\n      <div id="upgrade-account-actions" class="account-actions" hidden>\n        <button id="upgrade-switch-account" class="link-btn" type="button" data-i18n="switchAccount"></button>\n        <button id="upgrade-sign-out" class="link-btn danger" type="button" data-i18n="signOut"></button>\n      </div>\n      <div id="upgrade-phone-slot"></div>\n      <p id="checkout-msg" class="billing-message" role="status" hidden></p>\n      <a id="upgrade-product-page" class="product-showcase-link" href="https://www.zhiyuanv.com/software.html" target="_blank" rel="noopener noreferrer" data-i18n="productPageLink" hidden></a>\n      <div class="upgrade-promo" hidden></div>\n      <a id="buy-bundle" class="bundle-card" href="https://www.zhiyuanv.com/software.html" target="_blank" rel="noopener noreferrer" hidden>\n        <svg class="bundle-card-icon" viewBox="16 16 480 480" width="40" height="40" aria-hidden="true"><rect x="16" y="16" width="480" height="480" rx="114" fill="#172554"/><path fill="#1e3a8a" fill-opacity="0.6" d="M130 16H382A114 114 0 0 1 496 130V232Q256 304 16 252V130A114 114 0 0 1 130 16Z"/><path fill="#fff" d="M244 96C249 96 254 100 256 107C266 178 264 256 252 332C251 338 246 342 240 342L130 350C122 351 117 343 120 336C160 254 202 172 236 102C238 98 241 96 244 96Z"/><path fill="#93c5fd" fill-opacity="0.38" d="M244 96C249 96 254 100 256 107C266 178 264 256 252 332C251 338 246 342 240 342L210 344C228 262 239 178 244 96Z"/><path fill="#22d3ee" d="M284 156C288 154 293 155 297 158C350 198 386 260 394 328C395 336 389 342 381 342H274C267 342 262 336 264 329C278 274 284 216 280 164C280 160 281 157 284 156Z"/><path fill="#38bdf8" d="M110 388C176 368 294 378 404 358C409 357 413 363 409 367C374 406 308 422 226 418C172 415 134 404 109 395C104 393 105 389 110 388Z"/><path fill="#fbbf24" d="M366 94C368 112 374 118 392 120C374 122 368 128 366 146C364 128 358 122 340 120C358 118 364 112 366 94Z"/></svg>\n        <span class="bundle-card-text"><span class="bundle-card-tag" data-i18n="bundleTag"></span><strong data-i18n="bundleTitle"></strong><span data-i18n="bundleBody"></span></span>\n      </a>\n      <div id="upgrade-fallback-wrap" class="upgrade-fallback-wrap" hidden>\n        <button id="upgrade-fallback-btn" type="button" class="link-btn upgrade-fallback-link"></button>\n      </div>\n      <div id="upgrade-feedback-wrap" class="upgrade-feedback-wrap" hidden>\n        <button id="upgrade-feedback-btn" type="button" class="link-btn upgrade-feedback-link" data-i18n="paywallFeedback"></button>\n      </div>\n    </div>\n  </div>\n\n  <div id="yunfan-feedback" hidden>\n    <div class="yf-fb-card" role="dialog" aria-modal="true" aria-labelledby="yunfan-feedback-title">\n      <div class="yf-fb-head">\n        <h2 id="yunfan-feedback-title" data-i18n="feedbackTitle"></h2>\n        <div class="yf-fb-tabs" role="tablist">\n          <button id="yf-fb-tab-compose" type="button" role="tab" aria-selected="true" class="yf-fb-tab is-active" data-i18n="feedbackTabCompose"></button>\n          <button id="yf-fb-tab-mine" type="button" role="tab" aria-selected="false" class="yf-fb-tab"><span data-i18n="feedbackTabMine"></span><span id="yf-fb-mine-badge" class="account-feedback-pill" hidden></span></button>\n        </div>\n        <button id="yf-fb-close" type="button" class="upgrade-close" data-i18n-title="close" aria-label="Close">\xD7</button>\n      </div>\n      <form id="yf-fb-compose-pane" class="yf-fb-body">\n        <div class="yf-fb-cats" role="radiogroup">\n          <button type="button" class="yf-fb-cat is-active" data-fb-cat="bug" data-i18n="feedbackCatBug"></button>\n          <button type="button" class="yf-fb-cat" data-fb-cat="feature" data-i18n="feedbackCatFeature"></button>\n          <button type="button" class="yf-fb-cat" data-fb-cat="billing" data-i18n="feedbackCatBilling"></button>\n          <button type="button" class="yf-fb-cat" data-fb-cat="ux" data-i18n="feedbackCatUx"></button>\n        </div>\n        <div id="yf-fb-dropzone" class="yf-fb-dropzone">\n          <textarea id="yf-fb-content" rows="4" maxlength="4000" data-i18n-placeholder="feedbackPlaceholder"></textarea>\n          <div class="yf-fb-media-bar">\n            <div id="yf-fb-thumbs" class="yf-fb-thumbs"></div>\n            <button id="yf-fb-add-img" type="button" class="yf-fb-add-img"><svg width="13" height="13" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="2" y="2.5" width="12" height="11" rx="1.8"/><circle cx="5.6" cy="6" r="1.1"/><path d="m2.5 11.5 3.4-3.2 2.6 2.4 2.1-1.9 2.9 2.7"/></svg><span data-i18n="feedbackAddImage"></span></button>\n            <input id="yf-fb-file" type="file" accept="image/png,image/jpeg,image/webp,image/gif" multiple hidden>\n          </div>\n        </div>\n        <div id="yf-fb-contact-field" class="yf-fb-field">\n          <label for="yf-fb-contact" data-i18n="feedbackContactLabel"></label>\n          <input id="yf-fb-contact" type="text" maxlength="200" data-i18n-placeholder="feedbackContactPlaceholder">\n        </div>\n        <p id="yf-fb-contact-signed" class="yf-fb-note" hidden></p>\n        <p class="yf-fb-note" data-i18n="feedbackEnvNote"></p>\n        <p id="yf-fb-status" class="billing-message" role="status" hidden></p>\n        <button id="yf-fb-submit" type="submit" class="buy" data-i18n="feedbackSubmit"></button>\n      </form>\n      <div id="yf-fb-mine-pane" class="yf-fb-body" hidden>\n        <div id="yf-fb-mine-list" class="yf-fb-list"></div>\n        <div id="yf-fb-thread-view" class="yf-fb-thread-view" hidden>\n          <button id="yf-fb-back" type="button" class="link-btn yf-fb-back" data-i18n="feedbackBackToList"></button>\n          <div id="yf-fb-thread-msgs" class="yf-fb-msgs"></div>\n          <form id="yf-fb-reply-form" class="yf-fb-reply-form">\n            <textarea id="yf-fb-reply-text" rows="2" maxlength="4000" data-i18n-placeholder="feedbackReplyPlaceholder"></textarea>\n            <div class="yf-fb-media-bar">\n              <div id="yf-fb-reply-thumbs" class="yf-fb-thumbs"></div>\n              <button id="yf-fb-reply-add-img" type="button" class="yf-fb-add-img"><span data-i18n="feedbackAddImage"></span></button>\n              <input id="yf-fb-reply-file" type="file" accept="image/png,image/jpeg,image/webp,image/gif" multiple hidden>\n              <button id="yf-fb-reply-submit" type="submit" class="buy yf-fb-reply-btn" data-i18n="feedbackReplySend"></button>\n            </div>\n            <p id="yf-fb-reply-status" class="billing-message" role="status" hidden></p>\n          </form>\n        </div>\n      </div>\n    </div>\n    <div id="yf-fb-zoom" class="yf-fb-zoom" hidden>\n      <img id="yf-fb-zoom-img" alt="">\n    </div>\n  </div>\n\n  <aside id="yunfan-review-banner" class="yf-review-banner" role="status" hidden>\n    <span class="yf-review-ask" data-i18n="reviewBannerAsk"></span>\n    <div class="yf-review-actions">\n      <button id="yf-rev-good" type="button" class="yf-rev-btn yf-rev-btn--good" data-i18n="reviewBannerGood"></button>\n      <button id="yf-rev-feedback" type="button" class="yf-rev-btn" data-i18n="reviewBannerFeedback"></button>\n      <button id="yf-rev-close" type="button" class="yf-rev-close" data-i18n-title="close" aria-label="Close">\xD7</button>\n    </div>\n  </aside>\n\n  <aside id="yunfan-aha-nudge" class="yf-review-banner yf-aha-nudge" role="status" hidden>\n    <span id="yf-aha-text" class="yf-review-ask"></span>\n    <div class="yf-review-actions">\n      <button id="yf-aha-buy" type="button" class="yf-rev-btn yf-rev-btn--good"></button>\n      <button id="yf-aha-close" type="button" class="yf-rev-close" data-i18n-title="close" aria-label="Close">\xD7</button>\n    </div>\n  </aside>\n\n  <template id="phone-sign-in-template">\n    <form class="phone-sign-in" aria-labelledby="phone-sign-in-title">\n      <div class="phone-sign-in-head">\n        <div class="phone-sign-in-brand">\n          <span class="phone-sign-in-badge" aria-hidden="true">\n            <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><rect x="1.8" y="3.2" width="12.4" height="9.6" rx="2"/><path d="m2.5 4.4 5.5 4 5.5-4"/></svg>\n          </span>\n          <div>\n            <h3 id="phone-sign-in-title" data-i18n="phoneSignIn"></h3>\n            <p class="phone-sign-in-sub" data-i18n="phoneSignInSub"></p>\n          </div>\n        </div>\n        <button id="cancel-phone-sign-in" type="button" class="phone-sign-in-close" data-i18n-title="close" aria-label="Close">\n          <svg width="14" height="14" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" aria-hidden="true"><path d="M4.2 4.2l7.6 7.6M11.8 4.2l-7.6 7.6"/></svg>\n        </button>\n      </div>\n      <div class="phone-field">\n        <label for="sign-in-phone" data-i18n="phoneNumber"></label>\n        <div class="phone-code-row phone-email-row">\n          <svg class="phone-input-icon" width="14" height="14" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="1.8" y="3.2" width="12.4" height="9.6" rx="1.8"/><path d="m2.4 4.2 5.6 4.2 5.6-4.2"/></svg>\n          <input id="sign-in-phone" type="text" inputmode="email" autocomplete="email" maxlength="254" required data-i18n-placeholder="phonePlaceholder">\n          <button id="send-phone-code" type="button"></button>\n        </div>\n      </div>\n      <div class="phone-field">\n        <label for="sign-in-code" data-i18n="phoneCode"></label>\n        <input id="sign-in-code" type="text" inputmode="numeric" autocomplete="one-time-code" maxlength="6" pattern="[0-9]{6}" required data-i18n-placeholder="phoneCodePlaceholder">\n      </div>\n      <div id="wechat-tx-field" class="phone-field" hidden>\n        <label for="sign-in-wechat-tx" data-i18n="wechatTxLabel"></label>\n        <input id="sign-in-wechat-tx" type="text" autocomplete="off" maxlength="64" data-i18n-placeholder="wechatTxPlaceholder">\n      </div>\n      <p id="phone-sign-in-status" class="billing-message" role="status" aria-live="polite" hidden></p>\n      <button class="buy" type="submit" data-i18n="phoneVerifySubmit"></button>\n      <button id="sign-in-web-payment" type="button" class="link-btn" data-i18n="webPaymentSync" hidden></button>\n      <button id="toggle-wechat-tx" type="button" class="link-btn phone-wechat-tx-toggle" data-i18n="wechatTxToggle" hidden></button>\n      <p class="phone-sign-in-hint" data-i18n="phoneSignInHint"></p>\n    </form>\n  </template>\n\n  <template id="wechat-pay-template">\n    <section class="wechat-pay" aria-labelledby="wechat-pay-title">\n      <div class="wechat-pay-head">\n        <div class="wechat-pay-brand">\n          <span class="wechat-pay-icon" aria-hidden="true">\n            <svg width="16" height="16" viewBox="0 0 20 20" fill="none"><path d="M10 1.8 3.2 4.6v4.9c0 4.4 2.9 7.8 6.8 8.7 3.9-.9 6.8-4.3 6.8-8.7V4.6L10 1.8Z" fill="currentColor" fill-opacity=".18" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/><path d="m7.2 10.1 2 2 3.8-3.9" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>\n          </span>\n          <div>\n            <h3 id="wechat-pay-title" data-i18n="wechatPayTitle"></h3>\n            <p class="wechat-pay-sub" data-i18n="wechatPaySub"></p>\n          </div>\n        </div>\n        <button id="close-wechat-pay" type="button" class="phone-sign-in-close" data-i18n-title="close" aria-label="Close">\n          <svg width="14" height="14" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" aria-hidden="true"><path d="M4.2 4.2l7.6 7.6M11.8 4.2l-7.6 7.6"/></svg>\n        </button>\n      </div>\n      <div class="wechat-pay-meta">\n        <div class="wechat-pay-meta-info">\n          <span class="wechat-pay-product"><span class="pro-mini-badge">PRO</span><span data-i18n="wechatPayProduct"></span></span>\n          <span id="wechat-pay-account" class="wechat-pay-account" hidden></span>\n        </div>\n        <strong id="wechat-pay-amount" class="wechat-pay-amount"></strong>\n      </div>\n      <div id="wechat-pay-stage" class="wechat-pay-stage">\n        <img id="wechat-pay-qr" width="168" height="168" alt="WeChat Pay QR code">\n        <div id="wechat-pay-expired" class="wechat-pay-expired" hidden>\n          <span data-i18n="wechatPayExpired"></span>\n          <button id="refresh-wechat-pay" type="button" class="wechat-refresh-btn" data-i18n="wechatPayRefresh"></button>\n        </div>\n      </div>\n      <div id="card-pay-stage" class="card-pay-stage" hidden>\n        <p id="card-pay-loading" class="card-pay-loading" role="status" hidden></p>\n        <div id="card-pay-form" class="card-pay-form"></div>\n        <button id="card-pay-btn" type="button" class="buy" data-i18n="cardPayBtn"></button>\n      </div>\n      <div class="wechat-pay-status">\n        <span class="wechat-pay-dot" aria-hidden="true"></span>\n        <span id="wechat-pay-expires"></span>\n      </div>\n      <p class="wechat-pay-note" data-i18n="wechatPayNote"></p>\n      <button id="wechat-pay-switch" type="button" class="link-btn wechat-pay-switch" hidden></button>\n      <button id="wechat-pay-sign-in" type="button" class="link-btn wechat-pay-sign-in" data-i18n="wechatPayExistingSignIn" hidden></button>\n    </section>\n  </template>';
function nodesAfter(parent, before) {
  const nodes = [];
  for (let node = before ? before.nextSibling : parent.firstChild; node; node = node.nextSibling)
    nodes.push(node);
  return nodes;
}
function mountAccountMarkup(accountSlot, perkKeys) {
  const perks = perkKeys.map((key) => `
              <li data-i18n="${key.replace(/[^\w.]/g, "")}"></li>`).join("");
  const slotBefore = accountSlot.lastChild;
  const bodyBefore = document.body.lastChild;
  accountSlot.insertAdjacentHTML("beforeend", ACCOUNT_HTML.replace("%PERKS%", perks));
  const inSlot = nodesAfter(accountSlot, slotBefore);
  document.body.insertAdjacentHTML("beforeend", DIALOGS_HTML);
  const added = [...inSlot, ...nodesAfter(document.body, bodyBefore)];
  return () => {
    for (const node of added)
      node.parentNode?.removeChild(node);
  };
}

// ../../../../../../../Workspace/yunfan-reco-1230/packages/kit-web/dist/strings.js
var TEMPLATES = {
  "zh": {
    "accountConnected": "\u5DF2\u767B\u5F55",
    "accountHeading": "\u5DF2\u767B\u5F55",
    "accountSignedOut": "\u672A\u767B\u5F55",
    "accountSignedOutRestoreSub": "\u9A8C\u8BC1\u90AE\u7BB1\u4EE5\u540C\u6B65\u6216\u5F00\u901A Pro \u6743\u76CA",
    "accountSignedOutSub": "\u8FDE\u7EED\u5305\u6708 \xB7 \u5168\u5E73\u53F0\u4E00\u8D26\u901A\u7528",
    "accountSync": "\u9A8C\u8BC1\u90AE\u7BB1\u540E\u81EA\u52A8\u540C\u6B65 Pro \u6743\u76CA\uFF08\u90AE\u4EF6\u5185\u9644\u4E13\u5C5E\u5F00\u901A\u901A\u9053\uFF09",
    "accountTitle": "%APP% \u8D26\u53F7",
    "accountUnavailable": "\u6B64\u9762\u677F\u6682\u4E0D\u652F\u6301\u8FDE\u63A5\u8D26\u53F7\u3002",
    "buyBundle": "40+ \u6B3E\u7701\u5FC3 AI \u5DE5\u5177 \xB7 \u6D4F\u89C8\u667A\u5143\u89C6\u754C\u4EA7\u54C1\u5B98\u7F51 \u2192",
    "bundleTitle": "40+ \u6B3E\u7701\u5FC3 AI \u5DE5\u5177 \xB7 \u667A\u5143\u89C6\u754C",
    "bundleBody": "\u51E0\u79D2\u641E\u5B9A\u6700\u8017\u795E\u7684\u6838\u5BF9\u3001\u6392\u7248\u4E0E\u6574\u7406\uFF0C\u5C11\u6298\u817E\u5C11\u8FD4\u5DE5\uFF1B\u654F\u611F\u6587\u4EF6\u5168\u7A0B\u4E0D\u79BB\u7535\u8111\uFF0C\u514D\u767B\u5F55\u5C31\u80FD\u514D\u8D39\u6311\u5230\u8D81\u624B\u597D\u5DE5\u5177",
    "bundleTag": "\u63A8\u5E7F",
    "productPageLink": "\u{1F310} \u67E5\u770B %APP% \u5B98\u7F51\u5B8C\u6574\u529F\u80FD\u6F14\u793A\u4E0E\u5BA2\u6237\u7AEF\u4E0B\u8F7D\xA0\u2192",
    "buyPro": "\u5F00\u901A Pro\uFF08%PRICE%%PER%%TRIAL_OFFER%\uFF09",
    "cardComingSoon": "\u6D77\u5916\u94F6\u884C\u5361\u652F\u4ED8\u5373\u5C06\u4E0A\u7EBF\u3002",
    "cardPayBtn": "\u5728\u6D4F\u89C8\u5668\u4E2D\u4ED8\u6B3E \u2197",
    "newVersionTitle": "%APP% \u6709\u65B0\u7248 {version}",
    "newVersion.harness": "\u5173\u6389\u8FD9\u4E2A\u9762\u677F\uFF0C\u51E0\u5206\u949F\u5185\u4F1A\u81EA\u52A8\u6362\u6210\u65B0\u7248\u3002\u6CA1\u6709\u6362\u7684\u8BDD\uFF0C\u5230 Harness \u7684\u201C\u8BBE\u7F6E \u2192 \u63D2\u4EF6\u201D\u91CC\u66F4\u65B0\u3002",
    "newVersion.command": "\u5728\u7EC8\u7AEF\u8FD0\u884C\u4E0B\u9762\u7684\u547D\u4EE4\uFF0C\u518D\u91CD\u542F\u5E94\u7528\uFF1A",
    "newVersion.market": "\u5230\u8FD9\u4E2A\u5E94\u7528\u7684\u63D2\u4EF6\u5E02\u573A\u91CC\u66F4\u65B0\u3002",
    "newVersion.reinstall": "\u4E0B\u8F7D\u65B0\u7248\u91CD\u65B0\u5B89\u88C5\uFF0C\u767B\u5F55\u548C\u6570\u636E\u90FD\u4F1A\u4FDD\u7559\u3002",
    "newVersionCopy": "\u590D\u5236\u547D\u4EE4",
    "newVersionCopied": "\u5DF2\u590D\u5236",
    "newVersionDownload": "\u4E0B\u8F7D\u65B0\u7248 \u2197",
    "newVersionClose": "\u5173\u95ED\u63D0\u793A",
    "cardPayBrowser": "\u8868\u5355\u6CA1\u6709\u663E\u793A\uFF1F\u5728\u6D4F\u89C8\u5668\u4E2D\u4ED8\u6B3E \u2197",
    "cardPayLoading": "\u6B63\u5728\u8F7D\u5165\u5237\u5361\u8868\u5355\u2026",
    "cardPayConfirming": "\u5DF2\u4ED8\u6B3E\uFF0C\u6B63\u5728\u89E3\u9501 Pro\u2026",
    "cardPayBank": "\u524D\u5F80\u53D1\u5361\u94F6\u884C\u9A8C\u8BC1 \u2197",
    "cardPayBankWaiting": "\u8BF7\u5728\u6D4F\u89C8\u5668\u4E2D\u5B8C\u6210\u94F6\u884C\u9A8C\u8BC1\uFF0C\u5B8C\u6210\u540E\u8FD9\u91CC\u81EA\u52A8\u89E3\u9501",
    "cardPaySub": "\u652F\u4ED8\u5B8C\u6210\u540E\u5F53\u524D\u9762\u677F\u81EA\u52A8\u89E3\u9501 Pro",
    "cardPayTitle": "\u5B89\u5168\u94F6\u884C\u5361\u7ED3\u8D26",
    "cardPayWaiting": "\u7B49\u5F85\u652F\u4ED8\u786E\u8BA4\uFF0C\u5B8C\u6210\u540E\u81EA\u52A8\u89E3\u9501\u2026",
    "checkoutFailed": "\u65E0\u6CD5\u53D1\u8D77\u652F\u4ED8\uFF1A{error}",
    "checkoutOpened": "\u8BF7\u5728\u5F39\u51FA\u7684\u7ED3\u8D26\u7A97\u53E3\u5B8C\u6210\u652F\u4ED8\uFF0C\u5B8C\u6210\u540E\u81EA\u52A8\u89E3\u9501 Pro\u3002",
    "close": "\u5173\u95ED",
    "copyLink": "\u590D\u5236\u94FE\u63A5",
    "linkCopied": "\u5DF2\u590D\u5236",
    "locked": "\u300C{feature}\u300D\u662F Pro \u529F\u80FD",
    "magicSignedIn": "\u2713 \u90AE\u7BB1\u5DF2\u81EA\u52A8\u9A8C\u8BC1\u767B\u5F55\uFF0C\u6B63\u5728\u540C\u6B65\u6743\u76CA",
    "noProOnAccount": "Pro \u5C1A\u672A\u5F00\u901A",
    "proExpiredBadge": "Pro \u5DF2\u5230\u671F",
    "proExpiredTitle": "Pro \u5DF2\u5230\u671F",
    "proExpiredDetail": "\u6709\u6548\u671F\u5DF2\u7ED3\u675F\uFF08\u5230\u671F\u672A\u81EA\u52A8\u6263\u8D39\uFF09\uFF0C\u91CD\u65B0\u5F00\u901A\u5373\u53EF\u7EE7\u7EED\u4F7F\u7528",
    "proExpiredBuy": "\u7EED\u671F Pro\uFF08%PRICE%%PER%\uFF09",
    "trialExpiredWasPro": "\u5F53\u524D\u8D26\u53F7\u7684 Pro \u6709\u6548\u671F\u5DF2\u7ED3\u675F\uFF08\u672A\u81EA\u52A8\u6263\u8D39\uFF09\u3002\u91CD\u65B0\u5F00\u901A\uFF08%PRICE%%PER%\uFF09\u5373\u53EF\u7EE7\u7EED\u4F7F\u7528\uFF0C\u6216\u5207\u6362\u5230\u5176\u4ED6\u5DF2\u5F00\u901A\u8D26\u53F7\u3002",
    "openLoginLink": "\u7EE7\u7EED\u64CD\u4F5C",
    "openPageYourself": "\u6D4F\u89C8\u5668\u6CA1\u6709\u81EA\u52A8\u6253\u5F00\uFF0C\u8BF7\u70B9\u201C\u7EE7\u7EED\u64CD\u4F5C\u201D\uFF0C\u5728\u6D4F\u89C8\u5668\u91CC\u5B8C\u6210\u3002",
    "phoneCode": "\u90AE\u7BB1\u9A8C\u8BC1\u7801\uFF08\u8F93\u5165 6 \u4F4D\u81EA\u52A8\u9A8C\u8BC1\uFF09",
    "phoneCodeInvalid": "\u9A8C\u8BC1\u7801\u9519\u8BEF\u6216\u5DF2\u8FC7\u671F\uFF0C\u8BF7\u68C0\u67E5\u540E\u91CD\u8BD5\u3002",
    "phoneCodePlaceholder": "\u8BF7\u8F93\u5165 6 \u4F4D\u6570\u5B57\u9A8C\u8BC1\u7801",
    "phoneCodeSent": "\u9A8C\u8BC1\u7801\u5DF2\u53D1\u9001\uFF0C10 \u5206\u949F\u5185\u6709\u6548\uFF0C\u8F93\u6EE1 6 \u4F4D\u81EA\u52A8\u9A8C\u8BC1\u3002",
    "phoneCodeSentMagic": "\u9A8C\u8BC1\u90AE\u4EF6\u5DF2\u53D1\u51FA\uFF01\u5C1A\u672A\u5F00\u901A Pro \u8BF7\u76F4\u63A5\u70B9\u90AE\u4EF6\u5185\u6309\u94AE\u5B8C\u6210\u5F00\u901A\uFF0C\u652F\u4ED8\u540E\u672C\u7A97\u53E3\u81EA\u52A8\u89E3\u9501\uFF08\u65E0\u9700\u8F93\u9A8C\u8BC1\u7801\uFF09\uFF1B\u5DF2\u5F00\u901A Pro \u53EF\u76F4\u63A5\u8F93\u5165 6 \u4F4D\u9A8C\u8BC1\u7801\u3002",
    "phoneInvalid": "\u8BF7\u8F93\u5165\u6709\u6548\u7684\u90AE\u7BB1\u5730\u5740\u3002",
    "phoneNotPro": "\u5DF2\u786E\u8BA4\u8BE5\u90AE\u7BB1\uFF0C\u5F53\u524D\u5C1A\u672A\u5F00\u901A Pro\u3002\u8BF7\u70B9\u51FB\u521A\u624D\u6536\u5230\u7684\u90AE\u4EF6\u5185\u6309\u94AE\u5B8C\u6210\u5F00\u901A\uFF0C\u652F\u4ED8\u540E\u672C\u7A97\u53E3\u4F1A\u81EA\u52A8\u89E3\u9501\uFF0C\u65E0\u9700\u91CD\u8F93\u9A8C\u8BC1\u7801\u3002",
    "phoneNumber": "\u90AE\u7BB1\u5730\u5740",
    "phonePlaceholder": "name@example.com",
    "phoneRateLimited": "\u8BF7\u6C42\u8FC7\u4E8E\u9891\u7E41\uFF0C\u8BF7\u7A0D\u540E\u91CD\u8BD5\u3002",
    "phoneSignIn": "\u90AE\u7BB1\u9A8C\u8BC1\u767B\u5F55",
    "phoneSignInForPay": "\u7B2C 1 \u6B65\uFF1A\u9A8C\u8BC1\u90AE\u7BB1\u4EE5\u7ED1\u5B9A Pro \u6743\u76CA",
    "phoneSignInForPaySub": "\u9A8C\u8BC1\u901A\u8FC7\u540E\u7ACB\u5373\u663E\u793A\u5FAE\u4FE1\u5F00\u901A\u4E8C\u7EF4\u7801",
    "phoneSignInHint": "\u591A\u7AEF\u81EA\u52A8\u6F2B\u6E38\u540C\u6B65",
    "phoneSignInSub": "\u9996\u6B21\u9A8C\u8BC1\u81EA\u52A8\u6CE8\u518C\uFF0C\u65E0\u9700\u5BC6\u7801",
    "phoneSignInSubMagic": "\u53D1\u9001\u90AE\u4EF6\u540E\u70B9\u51FB\u90AE\u4EF6\u5185\u6309\u94AE\u5373\u53EF\u5F00\u901A\u6216\u540C\u6B65 Pro\uFF0C\u65E0\u9700\u5BC6\u7801",
    "phoneSignInUnavailable": "\u90AE\u4EF6\u670D\u52A1\u6682\u4E0D\u53EF\u7528\uFF0C\u8BF7\u7A0D\u540E\u91CD\u8BD5\u3002",
    "phoneSignInUnfinished": "\u767B\u5F55\u6CA1\u6709\u5B8C\u6210\uFF0C\u8BF7\u91CD\u65B0\u83B7\u53D6\u9A8C\u8BC1\u7801\u518D\u8BD5\u3002",
    "phoneVerifyAndPay": "\u9A8C\u8BC1\u5E76\u7EE7\u7EED\uFF08%PRICE%%PER%\uFF09",
    "phoneVerifySubmit": "\u9A8C\u8BC1\u5E76\u767B\u5F55",
    "proActive": "Pro \u4F1A\u5458",
    "proActiveDetail": "\u4F1A\u5458\u6743\u76CA\u5DF2\u751F\u6548",
    "proBadge": "PRO",
    "proPerksTitle": "Pro \u4F1A\u5458\u6743\u76CA",
    "proPriceTag": "%PRICE%%PER%",
    "proSubtitle": "%TRIAL_LEAD%\u6BCF\u6708\u81EA\u52A8\u7EED\u8D39\uFF0C\u53EF\u968F\u65F6\u53D6\u6D88\uFF0C\u53D6\u6D88\u540E\u7528\u5230\u5DF2\u4ED8\u8D39\u7684\u5468\u671F\u7ED3\u675F",
    "proTitle": "%APP% Pro \u4F1A\u5458",
    "proUnlocked": "%APP% Pro \u4F1A\u5458\u5DF2\u5F00\u901A",
    "appleProUnlockedBindHint": "%APP% Pro \u5DF2\u6FC0\u6D3B \xB7 \u70B9\u53F3\u4E0A\u89D2\u300CPRO\u300D\u7ED1\u5B9A\u8D26\u53F7\u5373\u53EF\u5728 %APP% \u5404\u63D2\u4EF6\u540C\u6B65\u6743\u76CA",
    "resendPhoneCode": "{seconds}s \u540E\u91CD\u53D1",
    "resendPhoneCodeNow": "\u91CD\u65B0\u53D1\u9001\u9A8C\u8BC1\u7801",
    "sendPhoneCode": "\u83B7\u53D6\u9A8C\u8BC1\u7801",
    "signIn": "\u767B\u5F55",
    "signInAgainDetail": "\u767B\u5F55\u5DF2\u8FC7\u671F\uFF0C\u8BF7\u91CD\u65B0\u767B\u5F55\u4EE5\u4FDD\u6301 Pro \u6743\u76CA\u540C\u6B65",
    "signInNotKept": "\u5F53\u524D\u73AF\u5883\u4E0D\u5141\u8BB8\u4FDD\u5B58\u767B\u5F55\uFF0C\u4E0B\u6B21\u6253\u5F00\u53EF\u80FD\u8981\u91CD\u65B0\u767B\u5F55\u3002\u5728\u7CFB\u7EDF\u7EC8\u7AEF\u91CC\u6253\u5F00\u5E76\u767B\u5F55\u4E00\u6B21\uFF0C\u5373\u53EF\u957F\u671F\u4FDD\u5B58\u3002",
    "signInFailed": "\u767B\u5F55\u5931\u8D25\uFF1A{error}",
    "signInOpened": "\u8BF7\u5728\u9A8C\u8BC1\u7A97\u53E3\u5B8C\u6210\u767B\u5F55\uFF0C\u5DF2\u6709 Pro \u6743\u76CA\u5C06\u81EA\u52A8\u540C\u6B65\u3002",
    "signInPageUnavailable": "\u6682\u65F6\u8FDE\u4E0D\u4E0A\u670D\u52A1\uFF0C\u8BF7\u68C0\u67E5\u7F51\u7EDC\u540E\u91CD\u8BD5\u3002",
    "signInSecondary": "\u5DF2\u5F00\u901A\uFF1F\u767B\u5F55\u540C\u6B65",
    "cancelRenewal": "\u53D6\u6D88\u81EA\u52A8\u7EED\u8D39",
    "cancelRenewalConfirm": "\u518D\u70B9\u4E00\u6B21\u786E\u8BA4\u53D6\u6D88\uFF08\u5DF2\u4ED8\u8D39\u7684\u5468\u671F\u4ECD\u53EF\u7528\uFF09",
    "cancelRenewalFailed": "\u6682\u65F6\u65E0\u6CD5\u53D6\u6D88\uFF0C\u6CA1\u6709\u4EFB\u4F55\u6539\u52A8\u3002\u8BF7\u7A0D\u540E\u518D\u8BD5\u3002",
    "cancelRenewalNone": "\u8FD9\u4E2A\u8D26\u53F7\u6CA1\u6709\u6B63\u5728\u7EED\u8D39\u7684\u8BA2\u9605\u3002",
    "cancelRenewalSignedOut": "\u767B\u5F55\u5DF2\u5931\u6548\uFF0C\u8BF7\u91CD\u65B0\u767B\u5F55\u540E\u518D\u53D6\u6D88\u3002",
    "renewalCancelled": "\u5DF2\u53D6\u6D88\u81EA\u52A8\u7EED\u8D39\uFF0C\u4E0D\u4F1A\u518D\u6263\u6B3E",
    "proRefundWindow": "\u6C38\u4E45\u6709\u6548",
    "refundOrder": "\u8054\u7CFB\u6211\u4EEC\u5904\u7406\u8BA2\u5355",
    "refundOrderConfirm": "\u786E\u8BA4\u63D0\u4EA4",
    "refundOrderDone": "\u8BA2\u5355\u5DF2\u5904\u7406",
    "refundOrderProcessing": "\u6B63\u5728\u5904\u7406\u8BA2\u5355",
    "refundOrderExpired": "\u8FD9\u7B14\u8BA2\u5355\u4E0D\u80FD\u81EA\u52A9\u5904\u7406\uFF0C\u8BF7\u7528\u201C\u610F\u89C1\u53CD\u9988\u201D\u8054\u7CFB\u6211\u4EEC\u3002",
    "refundOrderAlreadyUsed": "\u8FD9\u7B14\u8BA2\u5355\u4E0D\u80FD\u81EA\u52A9\u5904\u7406\uFF0C\u8BF7\u7528\u201C\u610F\u89C1\u53CD\u9988\u201D\u8054\u7CFB\u6211\u4EEC\u3002",
    "refundOrderNone": "\u5F53\u524D\u8D26\u53F7\u6CA1\u6709\u53EF\u81EA\u52A9\u5904\u7406\u7684\u8BA2\u5355\u3002",
    "refundOrderSignedOut": "\u767B\u5F55\u5DF2\u5931\u6548\uFF0C\u8BF7\u91CD\u65B0\u767B\u5F55\u3002",
    "refundOrderFailed": "\u6682\u65F6\u65E0\u6CD5\u5904\u7406\u8BA2\u5355\uFF0C\u8BF7\u7A0D\u540E\u518D\u8BD5\u3002",
    "signOut": "\u9000\u51FA\u767B\u5F55",
    "signOutFailed": "\u9000\u51FA\u5931\u8D25\uFF1A{error}",
    "signedOut": "\u5DF2\u9000\u51FA\u8D26\u53F7",
    "switchAccount": "\u5207\u6362\u8D26\u53F7",
    "trialBadge": "\u8BD5\u7528 {days}\u5929",
    "trialEnded": "\u8BD5\u7528\u5DF2\u7ED3\u675F",
    "trialExpired": "%TRIAL_DAYS% \u5929\u514D\u8D39\u8BD5\u7528\u5DF2\u7ED3\u675F\u3002\u5F00\u901A Pro\uFF08%PRICE%%PER%\uFF0C\u81EA\u52A8\u7EED\u8D39\uFF0C\u53EF\u968F\u65F6\u53D6\u6D88\uFF09\u5373\u53EF\u7EE7\u7EED\u4F7F\u7528\uFF1B\u82E5\u5DF2\u5F00\u901A\u8BF7\u76F4\u63A5\u767B\u5F55\u3002",
    "trialExpiredNoAccount": "%TRIAL_DAYS% \u5929\u514D\u8D39\u8BD5\u7528\u5DF2\u7ED3\u675F\u3002\u8BF7\u5728\u652F\u6301\u8D26\u53F7\u767B\u5F55\u7684\u5BA2\u6237\u7AEF\u4E2D\u540C\u6B65 Pro \u6743\u76CA\u3002",
    "trialExpiredNoPro": "%TRIAL_DAYS% \u5929\u514D\u8D39\u8BD5\u7528\u5DF2\u7ED3\u675F\u3002\u8BF7\u67E5\u770B\u9A8C\u8BC1\u90AE\u4EF6\u4E2D\u7684\u4E13\u5C5E\u5F00\u901A\u94FE\u63A5\uFF0C\u6216\u5207\u6362\u5230\u5DF2\u5F00\u901A Pro \u7684\u90AE\u7BB1\u3002",
    "trialExpiredSignIn": "%TRIAL_DAYS% \u5929\u514D\u8D39\u8BD5\u7528\u5DF2\u7ED3\u675F\u3002\u83B7\u53D6\u9A8C\u8BC1\u7801\u540E\u4F1A\u6536\u5230\u5F00\u901A\u90AE\u4EF6\uFF1A\u5728\u90AE\u4EF6\u91CC\u5B8C\u6210\u5F00\u901A\uFF0C\u8FD9\u91CC\u4F1A\u81EA\u52A8\u89E3\u9501 Pro\uFF0C\u65E0\u9700\u8F93\u5165\u9A8C\u8BC1\u7801\uFF1B\u5DF2\u5F00\u901A Pro \u7684\u90AE\u7BB1\u8F93\u5165\u9A8C\u8BC1\u7801\u5373\u53EF\u767B\u5F55\u3002",
    "trialExpiredSignedIn": "%TRIAL_DAYS% \u5929\u514D\u8D39\u8BD5\u7528\u5DF2\u7ED3\u675F\u3002\u5F00\u901A Pro\uFF08%PRICE%%PER%\uFF09\u6216\u5207\u6362\u5230\u5DF2\u5F00\u901A\u7684\u8D26\u53F7\u3002",
    "trialPlan": "%TRIAL_DAYS% \u5929\u514D\u8D39\u8BD5\u7528",
    "trialUntil": "\u514D\u8D39\u8BD5\u7528\u81F3 {date}",
    "usageRecapBoth": "\u{1F4CA} \u4F60\u7684\u4F7F\u7528\u8BB0\u5F55\uFF1A\u5DF2\u6253\u5F00 {opens} \u6B21 \xB7 \u5B8C\u6210 {edits} \u6B21\u6838\u5FC3\u64CD\u4F5C",
    "usageRecapEdits": "\u{1F4CA} \u4F60\u7684\u4F7F\u7528\u8BB0\u5F55\uFF1A\u5DF2\u5B8C\u6210 {edits} \u6B21\u6838\u5FC3\u64CD\u4F5C",
    "usageRecapOpens": "\u{1F4CA} \u4F60\u7684\u4F7F\u7528\u8BB0\u5F55\uFF1A\u5DF2\u6253\u5F00\u4F7F\u7528 {opens} \u6B21",
    "wechatPayAccount": "\u7ED1\u5B9A\u8D26\u53F7\uFF1A{account}",
    "wechatPayExpired": "\u4E8C\u7EF4\u7801\u5DF2\u8FC7\u671F",
    "wechatPayNote": "%PRICE%%PER% \xB7 %TRIAL_NOTE%\u6BCF\u6708\u81EA\u52A8\u7EED\u8D39 \xB7 \u6263\u8D39\u524D\u901A\u77E5 \xB7 \u53EF\u968F\u65F6\u53D6\u6D88",
    "wechatPayProduct": "%APP% Pro \u8FDE\u7EED\u5305\u6708",
    "wechatPayRefresh": "\u5237\u65B0\u4E8C\u7EF4\u7801",
    "wechatPaySub": "\u5FAE\u4FE1\u626B\u4E00\u626B\u786E\u8BA4\u5F00\u901A\u81EA\u52A8\u7EED\u8D39 \xB7 \u786E\u8BA4\u540E\u5373\u523B\u81EA\u52A8\u89E3\u9501",
    "wechatPayTitle": "\u5FAE\u4FE1\u626B\u7801\u5F00\u901A Pro",
    "wechatPayWaiting": "\u7B49\u5F85\u5FAE\u4FE1\u626B\u7801\u786E\u8BA4 \xB7 \u6709\u6548\u81F3 {time}",
    "wechatPayWaitingSimple": "\u7B49\u5F85\u5FAE\u4FE1\u626B\u7801\u786E\u8BA4\u2026",
    "wechatPaySwitchToQr": "\u6539\u7528\u5FAE\u4FE1\u626B\u7801\u652F\u4ED8\uFF08{price}\uFF09 \u2192",
    "wechatPaySwitchToCard": "\u6539\u7528\u6D77\u5916\u94F6\u884C\u5361\u652F\u4ED8\uFF08{price}\uFF09 \u2192",
    "ahaNudgeText": "\u5DF2\u5B8C\u6210\u9996\u6B21\u4F53\u9A8C\uFF08\u5269\u4F59 {remaining}/{total} \u6B21\u514D\u8D39\u989D\u5EA6\uFF09\xB7 \u5F00\u901A Pro\uFF08%PRICE%%PER%\uFF09\u4E0D\u9650\u6B21\u4F7F\u7528",
    "ahaNudgeAction": "\u5F00\u901A Pro",
    "restoreApple": "\u6062\u590D Apple \u8D2D\u4E70",
    "appleFreeBadge": "\u89E3\u9501 Pro",
    "appleFreePlan": "\u514D\u8D39\u4E0B\u8F7D\u4F53\u9A8C\u7248",
    "appleBuyPro": "\u901A\u8FC7 Apple \u8D2D\u4E70\u7EC8\u8EAB\u7248\uFF08{price}\uFF09",
    "applePaywallNote": "\u514D\u8D39\u4E0B\u8F7D\u53EF\u9884\u89C8\u5185\u7F6E\u793A\u4F8B \xB7 \u4E00\u6B21\u6027\u4E70\u65AD\uFF08{price}\uFF09\u6C38\u4E45\u89E3\u9501\u5168\u90E8\u529F\u80FD\u3002\u4EA4\u6613\u4E0E\u552E\u540E\u9000\u6B3E\u53D7 Apple App Store \u5B98\u65B9\u653F\u7B56\u4FDD\u969C\u3002",
    "appleSignInExisting": "\u5DF2\u6709 %APP% Pro \u8D26\u53F7\uFF1F\u767B\u5F55\u540C\u6B65",
    "appleBindAccountSub": "\u7ED1\u5B9A\u4E91\u5E06\u8D26\u53F7\uFF0C\u5728 %APP% \u5404\u63D2\u4EF6\u5171\u4EAB Pro \u6743\u76CA",
    "appleBindAccountBtn": "\u7ED1\u5B9A\u4E91\u5E06\u8D26\u53F7\uFF08\u8DE8\u7AEF\u5171\u4EAB %APP% Pro\uFF09",
    "applePhoneNotPro": "\u5DF2\u9A8C\u8BC1\u8BE5\u90AE\u7BB1\uFF0C\u5F53\u524D\u5C1A\u672A\u5F00\u901A %APP% Pro\uFF08\u4E0D\u540C\u4EA7\u54C1\u7684 Pro \u6743\u76CA\u4E92\u4E0D\u901A\u7528\uFF09\u3002\u73B0\u5728\u70B9\u51FB\u4E0A\u65B9\u6309\u94AE\u901A\u8FC7 Apple \u8D2D\u4E70\uFF0C\u5C06\u81EA\u52A8\u7ED1\u5B9A\u81F3\u6B64\u90AE\u7BB1\u5E76\u540C\u6B65\u81F3\u63D2\u4EF6\u7AEF\uFF1B\u4E5F\u53EF\u5207\u6362\u81F3\u5DF2\u5F00\u901A\u8D26\u53F7\u3002",
    "appleRestoreNone": "\u672A\u67E5\u627E\u5230\u5F53\u524D Apple \u8D26\u53F7\u7684 %APP% Pro \u8D2D\u4E70\u8BB0\u5F55\u3002",
    "appleIapUnavailable": "\u6682\u65F6\u65E0\u6CD5\u8FDE\u63A5 App Store\uFF0C\u8BF7\u68C0\u67E5\u7F51\u7EDC\u6216\u786E\u8BA4\u5DF2\u767B\u5F55 Mac App Store\u3002",
    "applePerkUpdates": "\u4E00\u6B21\u4E70\u65AD\u6C38\u4E45\u514D\u8D39\u5347\u7EA7 \xB7 Apple \u5B98\u65B9\u6536\u6B3E\u4E0E\u552E\u540E\u4FDD\u969C",
    "feedbackMenu": "\u610F\u89C1\u53CD\u9988 / \u62A5 Bug",
    "feedbackUnreadPill": "{count} \u6761\u65B0\u56DE\u590D",
    "paywallQuotaGone": "{total} \u6B21\u514D\u8D39\u4F7F\u7528\u5DF2\u7528\u5B8C\uFF0C\u5F00\u901A Pro \u540E\u7EE7\u7EED\u4F7F\u7528\u3002",
    "paywallAssure": "\u5FAE\u4FE1\u626B\u7801\u4ED8\u6B3E\uFF0C\u65E0\u9700\u6CE8\u518C%REFUND_SUB%",
    "paywallMore": "\u67E5\u770B\u5168\u90E8 {count} \u9879 Pro \u529F\u80FD",
    "paywallLess": "\u6536\u8D77",
    "paywallFeedback": "\u8BD5\u7528\u9047\u5230\u95EE\u9898\u6216\u6709\u529F\u80FD\u5EFA\u8BAE\uFF1F\u76F4\u63A5\u544A\u8BC9\u5F00\u53D1\u8005 \u203A",
    "feedbackTitle": "%APP% \u610F\u89C1\u53CD\u9988",
    "feedbackTabCompose": "\u5199\u53CD\u9988",
    "feedbackTabMine": "\u6211\u7684\u53CD\u9988",
    "feedbackCatBug": "\u529F\u80FD\u5F02\u5E38",
    "feedbackCatFeature": "\u529F\u80FD\u5EFA\u8BAE",
    "feedbackCatBilling": "\u8D26\u53F7\u4E0E\u652F\u4ED8",
    "feedbackCatUx": "\u4F53\u9A8C\u4F18\u5316",
    "feedbackPlaceholder": "\u63CF\u8FF0\u4F60\u9047\u5230\u7684\u95EE\u9898\u6216\u5EFA\u8BAE\u2026 \u652F\u6301\u76F4\u63A5 Ctrl/Cmd + V \u7C98\u8D34\u622A\u56FE\uFF0C\u6216\u62D6\u62FD\u56FE\u7247\u5230\u8FD9\u91CC",
    "feedbackAddImage": "\u6DFB\u52A0\u56FE\u7247\uFF08\u652F\u6301\u76F4\u63A5\u7C98\u8D34\u622A\u56FE\uFF0C\u6700\u591A 4 \u5F20\uFF09",
    "feedbackRemoveImage": "\u79FB\u9664\u56FE\u7247",
    "feedbackContactLabel": "\u8054\u7CFB\u65B9\u5F0F\uFF08\u9009\u586B\uFF09",
    "feedbackContactPlaceholder": "\u9009\u586B\u90AE\u7BB1\u6216\u5FAE\u4FE1\uFF0C\u65B9\u4FBF\u4FEE\u590D\u540E\u901A\u77E5\u4F60",
    "feedbackContactSignedIn": "\u56DE\u590D\u5C06\u901A\u77E5\u81F3\u767B\u5F55\u8D26\u53F7\uFF08{account}\uFF09\uFF0C\u4E5F\u53EF\u5728\u300C\u6211\u7684\u53CD\u9988\u300D\u67E5\u770B",
    "feedbackEnvNote": "\u81EA\u52A8\u9644\u5E26\u57FA\u7840\u73AF\u5883\u4FE1\u606F\uFF08\u63D2\u4EF6\u7248\u672C\u4E0E\u7CFB\u7EDF\uFF0C\u4E0D\u542B\u4EFB\u4F55\u4EE3\u7801\u6216\u6587\u6863\u5185\u5BB9\uFF09",
    "feedbackSubmit": "\u63D0\u4EA4\u53CD\u9988",
    "feedbackSubmitting": "\u6B63\u5728\u63D0\u4EA4\u2026",
    "feedbackSubmitted": "\u611F\u8C22\u53CD\u9988\uFF01\u5F00\u53D1\u8005\u56DE\u590D\u540E\u5C06\u5728\u300C\u6211\u7684\u53CD\u9988\u300D\u63D0\u9192\u4F60\u3002",
    "feedbackEmptyError": "\u8BF7\u586B\u5199\u53CD\u9988\u8BF4\u660E\u6216\u7C98\u8D34\u81F3\u5C11\u4E00\u5F20\u622A\u56FE\u3002",
    "feedbackImageTypeError": "\u4EC5\u652F\u6301 PNG\u3001JPEG\u3001WebP \u6216 GIF \u56FE\u7247\u3002",
    "feedbackImageLimitError": "\u5355\u6B21\u6700\u591A\u9644\u5E26 4 \u5F20\u56FE\u7247\u3002",
    "feedbackImageSizeError": "\u56FE\u7247\u4F53\u79EF\u8FC7\u5927\uFF08\u538B\u7F29\u540E\u9700\u5C0F\u4E8E 512KB\uFF09\uFF0C\u8BF7\u88C1\u526A\u540E\u91CD\u8BD5\u3002",
    "feedbackMineEmpty": "\u8FD8\u6CA1\u6709\u63D0\u4EA4\u8FC7\u53CD\u9988\u8BB0\u5F55",
    "feedbackMineLoading": "\u6B63\u5728\u52A0\u8F7D\u53CD\u9988\u8BB0\u5F55\u2026",
    "feedbackStatusOpen": "\u5904\u7406\u4E2D",
    "feedbackStatusClosed": "\u5DF2\u5904\u7406",
    "feedbackNewReply": "\u65B0\u56DE\u590D",
    "feedbackBackToList": "\u2190 \u8FD4\u56DE\u5217\u8868",
    "feedbackReplyPlaceholder": "\u8865\u5145\u8BF4\u660E\u6216\u7EE7\u7EED\u8FFD\u95EE\uFF08\u652F\u6301\u76F4\u63A5\u7C98\u8D34\u622A\u56FE\uFF09\u2026",
    "feedbackReplySend": "\u53D1\u9001\u8FFD\u95EE",
    "reviewBannerAsk": "\u89C9\u5F97 %APP% \u597D\u7528\u5417\uFF1F",
    "reviewBannerGood": "\u{1F44D} \u5F88\u68D2\uFF0C\u53BB\u597D\u8BC4",
    "reviewBannerFeedback": "\u{1F4AC} \u6709\u69FD\u70B9 / \u63D0\u5EFA\u8BAE",
    "bindEmailBtn": "\u7ED1\u5B9A\u8DE8\u7AEF\u540C\u6B65\u90AE\u7BB1\uFF08\u9632\u6362\u673A\u4E22\u5931\uFF09",
    "bindEmailBadge": "Pro \u5DF2\u6FC0\u6D3B \xB7 \u7A7A\u95F2\u65F6\u8BF7\u7ED1\u5B9A\u90AE\u7BB1",
    "bindEmailTitle": "\u7ED1\u5B9A\u8DE8\u7AEF\u540C\u6B65\u90AE\u7BB1",
    "bindEmailSub": "\u9A8C\u8BC1\u540E\uFF0C\u5F53\u524D\u5DF2\u5F00\u901A\u7684 Pro \u6743\u76CA\u5C06\u5173\u8054\u81F3\u8BE5\u90AE\u7BB1\uFF0C\u6362\u7535\u8111\u6216\u591A\u7AEF\u53EF\u4E00\u952E\u6062\u590D",
    "bindEmailSubmit": "\u9A8C\u8BC1\u5E76\u7ED1\u5B9A\u90AE\u7BB1",
    "bindEmailUnlockedToast": "\u2713 %APP% Pro \u5DF2\u89E3\u9501\uFF01\u5EFA\u8BAE\u987A\u624B\u7ED1\u5B9A\u90AE\u7BB1\u4EE5\u4FBF\u591A\u53F0\u7535\u8111\u540C\u6B65",
    "bindEmailPlanNote": " \xB7 \u5EFA\u8BAE\u7ED1\u5B9A\u90AE\u7BB1\u4EE5\u4FBF\u6362\u7535\u8111\u540C\u6B65",
    "signOutUnboundConfirm": "\u672A\u7ED1\u90AE\u7BB1\uFF0C\u518D\u70B9\u786E\u8BA4\u9000\u51FA",
    "signOutUnboundWarn": "\u8BF7\u5148\u7ED1\u5B9A\u90AE\u7BB1\uFF0C\u518D\u9000\u51FA\uFF0C\u540E\u7EED\u4F7F\u7528\u90AE\u7BB1\u767B\u5F55\u3002",
    "webPaymentSync": "\u521A\u5728\u5B98\u7F51\u4ED8\u8FC7\u6B3E\uFF1F\u4E00\u952E\u540C\u6B65\uFF0C\u4E0D\u7528\u9A8C\u8BC1\u7801 \u203A",
    "wechatTxToggle": "\u672A\u7ED1\u90AE\u7BB1\uFF1F\u51ED\u5FAE\u4FE1\u652F\u4ED8\u8D26\u5355\u5355\u53F7\u627E\u56DE \u203A",
    "wechatTxToggleHide": "\u6536\u8D77\u5FAE\u4FE1\u652F\u4ED8\u5355\u53F7\u627E\u56DE",
    "wechatTxLabel": "\u5FAE\u4FE1\u652F\u4ED8\u4EA4\u6613\u5355\u53F7\uFF08\u5FAE\u4FE1 \u2192 \u6211 \u2192 \u670D\u52A1 \u2192 \u94B1\u5305 \u2192 \u8D26\u5355\u8BE6\u60C5\u4E2D\u7684 28 \u4F4D\u5355\u53F7\uFF09",
    "wechatTxPlaceholder": "\u7C98\u8D34\u5FAE\u4FE1\u8D26\u5355\u8BE6\u60C5\u4E2D\u7684\u4EA4\u6613\u5355\u53F7",
    "wechatTxInvalid": "\u8BF7\u8F93\u5165\u5FAE\u4FE1\u652F\u4ED8\u8D26\u5355\u8BE6\u60C5\u4E2D\u7684\u6709\u6548\u4EA4\u6613\u5355\u53F7\uFF0828 \u4F4D\u6570\u5B57\uFF09\u3002",
    "wechatTxNotFound": "\u672A\u627E\u5230\u8BE5\u5FAE\u4FE1\u652F\u4ED8\u5355\u53F7\u5BF9\u5E94\u7684\u6709\u6548\u8BA2\u5355\uFF0C\u8BF7\u6838\u5BF9\u5FAE\u4FE1\u8D26\u5355\u8BE6\u60C5\u4E2D\u7684\u300C\u4EA4\u6613\u5355\u53F7\u300D\u3002",
    "wechatTxAlreadyLinked": "\u8BE5\u5FAE\u4FE1\u652F\u4ED8\u8BA2\u5355\u5DF2\u7ED1\u5B9A\u5176\u4ED6\u90AE\u7BB1\uFF0C\u8BF7\u76F4\u63A5\u4F7F\u7528\u539F\u7ED1\u5B9A\u90AE\u7BB1\u9A8C\u8BC1\u767B\u5F55\u3002",
    "wechatPayExistingSignIn": "\u5DF2\u8D2D\u4E70\u8FC7\uFF1F\u9A8C\u8BC1\u90AE\u7BB1 / \u51ED\u5FAE\u4FE1\u8D26\u5355\u5355\u53F7\u6062\u590D \u203A",
    "freeQuotaReadyBadge": "\u514D\u8D39\u4F53\u9A8C {remaining}/{total}",
    "freeQuotaBadge": "\u514D\u8D39\u4F53\u9A8C\u5269\u4F59 {remaining}/{total}",
    "freeQuotaLastBadge": "\u6700\u540E 1 \u6B21\u514D\u8D39\u4F53\u9A8C",
    "freeQuotaEndedBadge": "\u514D\u8D39\u4F53\u9A8C\u5DF2\u7528\u5B8C",
    "freeQuotaPlan": "\u514D\u767B\u5F55\u5B8C\u6574\u4F53\u9A8C\uFF08\u5269\u4F59 {remaining}/{total} \u6B21\uFF09",
    "freeQuotaLastPlan": "\u672C\u6B21\u4E3A\u6700\u540E 1 \u6B21\u514D\u8D39\u5B8C\u6574\u4F53\u9A8C\uFF08\u7B2C {total}/{total} \u6B21\uFF09",
    "freeQuotaReadyDetail": "\u5185\u7F6E\u793A\u4F8B\u53EF\u65E0\u9650\u4F53\u9A8C\uFF1B\u6253\u5F00\u4F60\u81EA\u5DF1\u7684\u6587\u6863\u8FD8\u53EF\u514D\u767B\u5F55\u5B8C\u6574\u4F53\u9A8C {total} \u6B21\u3002",
    "freeQuotaDetail": "\u514D\u767B\u5F55\u53EF\u5B8C\u6574\u4F53\u9A8C {total} \u6B21\u81EA\u5DF1\u7684\u6587\u6863\uFF08\u5F53\u524D\u7B2C {used}/{total} \u6B21\uFF0C\u5269\u4F59 {remaining} \u6B21\uFF09\u3002",
    "freeQuotaLastDetail": "\u5F53\u524D\u6587\u6863\u672C\u6B21\u53EF\u7EE7\u7EED\u5B8C\u6574\u4F7F\u7528\u5168\u90E8\u529F\u80FD\uFF1B\u4E0B\u6B21\u6253\u5F00\u81EA\u6709\u6587\u6863\u9700\u5F00\u901A Pro\u3002",
    "freeQuotaRule": "\u5185\u7F6E\u793A\u4F8B\u4E0D\u9650\u6B21\u3002\u4F60\u81EA\u5DF1\u7684\u6587\u6863\u53EF\u514D\u8D39\u6253\u5F00 {total} \u6B21\uFF0C\u529F\u80FD\u4E0D\u53D7\u9650\uFF1B\u540C\u4E00\u6587\u6863\u6BCF\u6253\u5F00\u4E00\u6B21\u90FD\u7B97\u4E00\u6B21\u3002",
    "freeQuotaExpired": "{total} \u6B21\u81EA\u6709\u6587\u6863\u514D\u8D39\u5B8C\u6574\u4F53\u9A8C\u5DF2\u7528\u5B8C\u3002\u5F00\u901A Pro\uFF08%PRICE%%PER%%TRIAL_OFFER%\uFF09\u5373\u53EF\u7EE7\u7EED\u65E0\u9650\u4F7F\u7528\uFF1B\u82E5\u5DF2\u5F00\u901A\u8BF7\u76F4\u63A5\u767B\u5F55\u3002",
    "freeQuotaExpiredSignedIn": "{total} \u6B21\u81EA\u6709\u6587\u6863\u514D\u8D39\u5B8C\u6574\u4F53\u9A8C\u5DF2\u7528\u5B8C\u3002\u5F00\u901A Pro\uFF08%PRICE%%PER%%TRIAL_OFFER%\uFF09\u6216\u5207\u6362\u5230\u5DF2\u5F00\u901A\u7684\u8D26\u53F7\u3002",
    "freeQuotaExpiredSignIn": "{total} \u6B21\u81EA\u6709\u6587\u6863\u514D\u8D39\u5B8C\u6574\u4F53\u9A8C\u5DF2\u7528\u5B8C\u3002\u83B7\u53D6\u9A8C\u8BC1\u7801\u540E\u4F1A\u6536\u5230\u5F00\u901A\u90AE\u4EF6\uFF1A\u5728\u90AE\u4EF6\u91CC\u5B8C\u6210\u5F00\u901A\uFF0C\u8FD9\u91CC\u4F1A\u81EA\u52A8\u89E3\u9501 Pro\uFF1B\u5DF2\u5F00\u901A Pro \u7684\u90AE\u7BB1\u8F93\u5165\u9A8C\u8BC1\u7801\u5373\u53EF\u767B\u5F55\u3002",
    "freeQuotaExpiredNoPro": "{total} \u6B21\u81EA\u6709\u6587\u6863\u514D\u8D39\u5B8C\u6574\u4F53\u9A8C\u5DF2\u7528\u5B8C\u3002\u8BF7\u67E5\u770B\u9A8C\u8BC1\u90AE\u4EF6\u4E2D\u7684\u4E13\u5C5E\u5F00\u901A\u94FE\u63A5\uFF0C\u6216\u5207\u6362\u5230\u5DF2\u5F00\u901A Pro \u7684\u90AE\u7BB1\u3002",
    "freeQuotaExpiredNoAccount": "{total} \u6B21\u81EA\u6709\u6587\u6863\u514D\u8D39\u5B8C\u6574\u4F53\u9A8C\u5DF2\u7528\u5B8C\u3002\u8BF7\u5728\u652F\u6301\u8D26\u53F7\u767B\u5F55\u7684\u5BA2\u6237\u7AEF\u4E2D\u540C\u6B65 Pro \u6743\u76CA\u3002"
  },
  "en": {
    "accountConnected": "Signed in",
    "accountHeading": "Signed in",
    "accountSignedOut": "Signed out",
    "accountSignedOutRestoreSub": "Verify email to sync or activate Pro",
    "accountSignedOutSub": "Membership \xB7 Synced across all platforms",
    "accountSync": "Sign in with email to sync Pro access (verification email includes a one-click upgrade link).",
    "accountTitle": "%APP% account",
    "accountUnavailable": "Account connection is not available in this panel.",
    "buyBundle": "40+ Local AI Tools \xB7 Browse ZhiyuanV Catalog \u2192",
    "bundleTitle": "40+ Local AI Tools \xB7 ZhiyuanV",
    "bundleBody": "Turn tedious checks, formatting & cleanup into seconds. Files never leave your machine\u2014try free, no sign-in.",
    "bundleTag": "Promoted",
    "productPageLink": "\u{1F310} Explore %APP% official showcase, docs & downloads\xA0\u2192",
    "buyPro": "Subscribe (%PRICE%%PER%%TRIAL_OFFER%)",
    "cardComingSoon": "International card checkout (%PRICE%) is coming soon.",
    "cardPayBtn": "Pay in your browser \u2197",
    "newVersionTitle": "%APP% {version} is out",
    "newVersion.harness": "Close this panel and it updates itself within a few minutes. If it does not, update it under Settings \u2192 Plugins in Harness.",
    "newVersion.command": "Run this in a terminal, then restart the app:",
    "newVersion.market": "Update it in this app's plugin market.",
    "newVersion.reinstall": "Download the new version and install it again. Your sign-in and data stay.",
    "newVersionCopy": "Copy command",
    "newVersionCopied": "Copied",
    "newVersionDownload": "Download \u2197",
    "newVersionClose": "Dismiss",
    "cardPayBrowser": "Form not showing? Pay in your browser \u2197",
    "cardPayLoading": "Loading the card form\u2026",
    "cardPayConfirming": "Payment received. Unlocking Pro\u2026",
    "cardPayBank": "Continue to your bank's check \u2197",
    "cardPayBankWaiting": "Finish your bank's check in the browser. Pro unlocks here by itself.",
    "cardPaySub": "%PRICE%%PER% \xB7 Unlocks Pro in this panel automatically",
    "cardPayTitle": "Secure Card Checkout (%PRICE%%PER%)",
    "cardPayWaiting": "Waiting for payment confirmation\u2026",
    "checkoutFailed": "Could not start checkout: {error}",
    "checkoutOpened": "Finish in the checkout window \u2014 Pro unlocks automatically.",
    "close": "Close",
    "copyLink": "Copy link",
    "linkCopied": "Copied",
    "locked": "\u201C{feature}\u201D is a Pro feature",
    "magicSignedIn": "\u2713 Email verified & signed in automatically",
    "noProOnAccount": "Pro is inactive",
    "proExpiredBadge": "Pro expired",
    "proExpiredTitle": "Pro expired",
    "proExpiredDetail": "Your previous Pro access has ended (no auto-renewal). Renew to continue",
    "proExpiredBuy": "Renew Pro (%PRICE%%PER%)",
    "trialExpiredWasPro": "Pro on this account has ended (it did not auto-renew). Renew (%PRICE%%PER%) to continue, or switch accounts.",
    "openLoginLink": "Continue in browser",
    "openPageYourself": "The browser did not open by itself. Click \u201CContinue in browser\u201D to finish there.",
    "phoneCode": "Verification code (auto-verifies at 6 digits)",
    "phoneCodeInvalid": "The code is incorrect or expired. Check it and try again.",
    "phoneCodePlaceholder": "Enter 6-digit code",
    "phoneCodeSent": "Code sent (valid for 10 min). Auto-verifies once entered.",
    "phoneCodeSentMagic": "Email sent! To activate Pro, click the button in the email \u2014 this window unlocks automatically once paid (no code needed). Already Pro? Enter the 6-digit code.",
    "phoneInvalid": "Enter a valid email address.",
    "phoneNotPro": "Email confirmed \u2014 this account doesn't have Pro yet. Click the button in the email we just sent to activate Pro; this window unlocks automatically once paid, no code needed.",
    "phoneNumber": "Email address",
    "phonePlaceholder": "you@example.com",
    "phoneRateLimited": "Too many attempts. Try again in a moment.",
    "phoneSignIn": "Sign in with Email",
    "phoneSignInForPay": "Step 1: Verify email to bind your Pro license",
    "phoneSignInForPaySub": "Proceeds immediately to checkout (%PRICE%%PER%) once verified",
    "phoneSignInHint": "Syncs Pro across all devices",
    "phoneSignInSub": "New emails register automatically \u2014 no password needed",
    "phoneSignInSubMagic": "Click the link in the email to activate or sync Pro \u2014 no password needed",
    "phoneSignInUnavailable": "Email verification is temporarily unavailable. Try again shortly.",
    "phoneSignInUnfinished": "Sign-in didn't finish. Get a new code and try again.",
    "phoneVerifyAndPay": "Verify & Continue (%PRICE%%PER%)",
    "phoneVerifySubmit": "Verify & Sign in",
    "proActive": "Pro member",
    "proActiveDetail": "Pro membership is active",
    "proBadge": "PRO",
    "proPerksTitle": "Pro Membership Perks",
    "proPriceTag": "%PRICE%%PER%",
    "proSubtitle": "%TRIAL_LEAD%Renews automatically until you cancel; after cancelling, access lasts to the end of the paid period",
    "proTitle": "%APP% Pro Membership",
    "proUnlocked": "%APP% Pro membership is active",
    "appleProUnlockedBindHint": "%APP% Pro is active \xB7 Click 'PRO' in the toolbar to link your email for %APP% plugins",
    "resendPhoneCode": "Resend in {seconds}s",
    "resendPhoneCodeNow": "Resend code",
    "sendPhoneCode": "Send code",
    "signIn": "Sign in",
    "signInAgainDetail": "Your sign-in expired. Sign in again to keep Pro in sync.",
    "signInNotKept": "Your sign-in could not be saved here, so you may have to sign in again next time. Open it from your system terminal and sign in once to keep it.",
    "signInFailed": "Could not sign in: {error}",
    "signInOpened": "Finish signing in \u2014 any existing Pro access will sync automatically.",
    "signInPageUnavailable": "The service can't be reached right now. Check your connection and try again.",
    "signInSecondary": "Already subscribed? Sign in",
    "cancelRenewal": "Cancel renewal",
    "cancelRenewalConfirm": "Click again to cancel (the paid period stays)",
    "cancelRenewalFailed": "Could not cancel right now, and nothing was changed. Please try again later.",
    "cancelRenewalNone": "This account has no subscription that is still renewing.",
    "cancelRenewalSignedOut": "Your sign-in has expired. Sign in again, then cancel.",
    "renewalCancelled": "Renewal cancelled: you will not be charged again",
    "proRefundWindow": "Lifetime access",
    "refundOrder": "Get help with this order",
    "refundOrderConfirm": "Confirm",
    "refundOrderDone": "Order updated",
    "refundOrderProcessing": "Order is being processed",
    "refundOrderExpired": "This order cannot be handled here. Please contact us with the feedback form.",
    "refundOrderAlreadyUsed": "This order cannot be handled here. Please contact us with the feedback form.",
    "refundOrderNone": "No self-service order was found on this account.",
    "refundOrderSignedOut": "Your sign-in has expired. Sign in again.",
    "refundOrderFailed": "Could not update this order right now. Please try again later.",
    "signOut": "Sign out",
    "signOutFailed": "Could not sign out: {error}",
    "signedOut": "Signed out",
    "switchAccount": "Switch account",
    "trialBadge": "{days}d trial",
    "trialEnded": "Trial ended",
    "trialExpired": "Your %TRIAL_DAYS%-day trial has ended. Subscribe to Pro (%PRICE%%PER%, cancel any time) to continue, or sign in if you already subscribed.",
    "trialExpiredNoAccount": "Your %TRIAL_DAYS%-day trial has ended. Open %APP% in a client that supports account sign-in.",
    "trialExpiredNoPro": "Your %TRIAL_DAYS%-day trial has ended. Use the one-click purchase link in your verification email, or switch accounts.",
    "trialExpiredSignIn": "Your %TRIAL_DAYS%-day trial has ended. Get a code to receive the upgrade email: pay from that email and Pro unlocks here automatically, no code needed. If this email already has Pro, enter the code to sign in.",
    "trialExpiredSignedIn": "Your %TRIAL_DAYS%-day trial has ended. Subscribe to Pro (%PRICE%%PER%) or switch to an account that has it.",
    "trialPlan": "%TRIAL_DAYS%-day free trial",
    "trialUntil": "Free trial ends {date}",
    "usageRecapBoth": "\u{1F4CA} Your activity: {opens} opened \xB7 {edits} actions completed",
    "usageRecapEdits": "\u{1F4CA} Your activity: {edits} actions completed",
    "usageRecapOpens": "\u{1F4CA} Your activity: {opens} sessions opened",
    "wechatPayAccount": "Account: {account}",
    "wechatPayExpired": "Session expired",
    "wechatPayNote": "%PRICE%%PER% \xB7 %TRIAL_NOTE%Renews automatically \xB7 Cancel any time",
    "wechatPayProduct": "%APP% Pro \xB7 Membership",
    "wechatPayRefresh": "Refresh",
    "wechatPaySub": "Scan to confirm auto-renewal \xB7 Unlocks Pro automatically",
    "wechatPayTitle": "WeChat Pay",
    "wechatPayWaiting": "Waiting for confirmation \xB7 Valid until {time}",
    "wechatPayWaitingSimple": "Waiting for confirmation\u2026",
    "wechatPaySwitchToQr": "\u5FAE\u4FE1\u626B\u7801\u652F\u4ED8\uFF08{price}\uFF09 \xB7 WeChat Pay \u2192",
    "wechatPaySwitchToCard": "Pay by card ({price}) \u2192",
    "ahaNudgeText": "First run complete ({remaining}/{total} free left) \xB7 Subscribe to Pro (%PRICE%%PER%) for unlimited access",
    "ahaNudgeAction": "Get Pro",
    "restoreApple": "Restore Purchases",
    "appleFreeBadge": "Unlock Pro",
    "appleFreePlan": "Free Download Preview",
    "appleBuyPro": "Buy Lifetime Pro with Apple ({price})",
    "applePaywallNote": "Free download includes starter preview \xB7 One-time purchase ({price}) unlocks full access. Billing & refund requests are handled by Apple App Store.",
    "appleSignInExisting": "Already own %APP% Pro? Sign in to sync",
    "appleBindAccountSub": "Link a Yunfan account to share %APP% Pro across your %APP% plugins",
    "appleBindAccountBtn": "Link Yunfan Account (Sync %APP% Pro)",
    "applePhoneNotPro": "Email verified \u2014 this account does not have %APP% Pro yet (Pro licenses are separate per product). Purchase above with Apple now to auto-link %APP% Pro to this email, or switch accounts.",
    "appleRestoreNone": "No previous %APP% Pro purchase was found on this Apple Account.",
    "appleIapUnavailable": "Unable to connect to the App Store. Please check your connection and App Store sign-in.",
    "applePerkUpdates": "Free lifetime upgrades \xB7 Official Apple App Store purchase protection",
    "feedbackMenu": "Send Feedback / Report Bug",
    "feedbackUnreadPill": "{count} new",
    "paywallQuotaGone": "You've used all {total} free uses. Get Pro to continue.",
    "paywallAssure": "Pay by card, no sign-up needed%REFUND_SUB%",
    "paywallMore": "See all {count} Pro features",
    "paywallLess": "Show less",
    "paywallFeedback": "Hit an issue or have a suggestion? Tell the developer \u203A",
    "feedbackTitle": "%APP% Feedback",
    "feedbackTabCompose": "Write",
    "feedbackTabMine": "My Feedback",
    "feedbackCatBug": "Bug",
    "feedbackCatFeature": "Feature",
    "feedbackCatBilling": "Billing",
    "feedbackCatUx": "UX",
    "feedbackPlaceholder": "Describe the issue or idea\u2026 Press Ctrl/Cmd + V to paste screenshots, or drag images here",
    "feedbackAddImage": "Add image (or paste screenshot, max 4)",
    "feedbackRemoveImage": "Remove image",
    "feedbackContactLabel": "Contact (optional)",
    "feedbackContactPlaceholder": "Optional email so we can notify you when fixed",
    "feedbackContactSignedIn": "Replies notify {account} and appear in My Feedback",
    "feedbackEnvNote": "Includes basic app version & OS info (never your code or documents)",
    "feedbackSubmit": "Send Feedback",
    "feedbackSubmitting": "Sending\u2026",
    "feedbackSubmitted": "Thanks! You'll be notified in My Feedback when we reply.",
    "feedbackEmptyError": "Please enter a message or paste at least one screenshot.",
    "feedbackImageTypeError": "Only PNG, JPEG, WebP, and GIF images are supported.",
    "feedbackImageLimitError": "You can attach at most 4 images.",
    "feedbackImageSizeError": "Image is too large (must be under 512 KB after compression).",
    "feedbackMineEmpty": "No feedback submitted yet",
    "feedbackMineLoading": "Loading feedback\u2026",
    "feedbackStatusOpen": "Open",
    "feedbackStatusClosed": "Resolved",
    "feedbackNewReply": "New reply",
    "feedbackBackToList": "\u2190 Back",
    "feedbackReplyPlaceholder": "Add details or reply (paste screenshots supported)\u2026",
    "feedbackReplySend": "Send Reply",
    "reviewBannerAsk": "Enjoying %APP% so far?",
    "reviewBannerGood": "\u{1F44D} Love it, rate 5\u2605",
    "reviewBannerFeedback": "\u{1F4AC} Share feedback",
    "bindEmailBtn": "Link email for cross-device sync",
    "bindEmailBadge": "Pro active \xB7 link email later",
    "bindEmailTitle": "Link email for cross-device sync",
    "bindEmailSub": "Link your email so you can restore Pro on other computers anytime",
    "bindEmailSubmit": "Verify & Link Email",
    "bindEmailUnlockedToast": "\u2713 %APP% Pro unlocked! Link an email anytime to sync across devices",
    "bindEmailPlanNote": " \xB7 Link an email for multi-device sync",
    "signOutUnboundConfirm": "Unlinked \xB7 Click again to sign out",
    "signOutUnboundWarn": "Link an email first, then sign out. You\u2019ll sign in with that email from now on.",
    "webPaymentSync": "Just paid on our website? Sync in one click, no code \u203A",
    "wechatTxToggle": "Paid via WeChat without email? Recover by transaction ID \u203A",
    "wechatTxToggleHide": "Hide WeChat transaction ID recovery",
    "wechatTxLabel": "WeChat Pay transaction ID (28-digit ID in your WeChat receipt)",
    "wechatTxPlaceholder": "Paste your WeChat Pay transaction ID",
    "wechatTxInvalid": "Enter a valid WeChat Pay transaction ID from your WeChat receipt.",
    "wechatTxNotFound": "No paid order matched that WeChat transaction ID. Check the ID in your WeChat receipt.",
    "wechatTxAlreadyLinked": "That WeChat purchase is already linked to another email. Sign in with that email directly.",
    "wechatPayExistingSignIn": "Already purchased? Sign in or recover by receipt ID \u203A",
    "freeQuotaReadyBadge": "Free {remaining}/{total}",
    "freeQuotaBadge": "Free {remaining}/{total} left",
    "freeQuotaLastBadge": "Last free use",
    "freeQuotaEndedBadge": "Free uses ended",
    "freeQuotaPlan": "Free full access ({remaining}/{total} left)",
    "freeQuotaLastPlan": "Final free full-access session ({total}/{total})",
    "freeQuotaReadyDetail": "The starter demo is always free, plus {total} full-featured sessions on your own files.",
    "freeQuotaDetail": "Enjoy {total} full-featured sessions on your own files without sign-in (session {used}/{total}, {remaining} left).",
    "freeQuotaLastDetail": "Full features remain active for this session; opening your next file requires Pro.",
    "freeQuotaRule": "The built-in demo is always free. Your own files open {total} times for free with every feature; each opening counts, the same file included.",
    "freeQuotaExpired": "You've used all {total} free full-featured sessions on your own files. Subscribe to Pro (%PRICE%%PER%%TRIAL_OFFER%) for unlimited access, or sign in if you already have Pro.",
    "freeQuotaExpiredSignedIn": "You've used all {total} free sessions on your own files. Subscribe to Pro (%PRICE%%PER%%TRIAL_OFFER%) or switch to an account that has it.",
    "freeQuotaExpiredSignIn": "You've used all {total} free sessions on your own files. Get a code to receive the upgrade email \u2014 Pro unlocks here automatically once completed, or enter the code if you already own Pro.",
    "freeQuotaExpiredNoPro": "You've used all {total} free sessions on your own files. Use the one-click link in your verification email, or switch accounts.",
    "freeQuotaExpiredNoAccount": "You've used all {total} free sessions on your own files. Open %APP% in a client that supports account sign-in."
  }
};
var USAGE_TEMPLATES = {
  zh: {
    trialBadge: "\u8BD5\u7528 \xB7 \u5269 {days} \u4E2A\u4F7F\u7528\u65E5",
    trialPlan: "\u514D\u8D39\u8BD5\u7528 \xB7 \u5171 %TRIAL_DAYS% \u4E2A\u4F7F\u7528\u65E5",
    trialUntil: "\u8FD8\u5269 {days} \u4E2A\u4F7F\u7528\u65E5\uFF08\u7528\u5230 %APP% \u7684\u90A3\u5929\u624D\u7B97\u4E00\u5929\uFF09"
  },
  en: {
    trialBadge: "Trial \xB7 {days}d of use left",
    trialPlan: "Free trial \xB7 %TRIAL_DAYS% days of use",
    trialUntil: "Days of use left: {days}. Only a day on which you use %APP% counts."
  }
};
var USAGE_ENDED = {
  zh: ["%TRIAL_DAYS% \u5929\u514D\u8D39\u8BD5\u7528\u5DF2\u7ED3\u675F\u3002", "%TRIAL_DAYS% \u4E2A\u4F7F\u7528\u65E5\u7684\u514D\u8D39\u8BD5\u7528\u5DF2\u7ED3\u675F\u3002"],
  en: ["Your %TRIAL_DAYS%-day trial has ended.", "Your free trial (%TRIAL_DAYS% days of use) has ended."]
};
var SUBSCRIPTION_TEMPLATES = {
  zh: {
    paywallAssure: "\u5FAE\u4FE1\u626B\u7801\u4ED8\u6B3E\uFF0C\u65E0\u9700\u6CE8\u518C \xB7 %TRIAL_LEAD%\u6BCF\u6708\u81EA\u52A8\u7EED\u8D39\uFF0C\u53EF\u968F\u65F6\u53D6\u6D88",
    proRenewsOn: "\u4E0B\u6B21\u7EED\u8D39\uFF1A{date}",
    proEndsOn: "\u5DF2\u53D6\u6D88\u81EA\u52A8\u7EED\u8D39\uFF0C\u53EF\u7528\u5230 {date}",
    proTrialChargesOn: "\u514D\u8D39\u8BD5\u7528\u4E2D \xB7 {date} \u8D77\u81EA\u52A8\u6263\u8D39",
    proTrialEndsOn: "\u5DF2\u53D6\u6D88\u81EA\u52A8\u7EED\u8D39\uFF0C\u8BD5\u7528\u53EF\u7528\u5230 {date}"
  },
  en: {
    paywallAssure: "Pay by card, no sign-up needed. %TRIAL_LEAD%Renews automatically until you cancel",
    proRenewsOn: "Renews on {date}",
    proEndsOn: "Renewal cancelled \xB7 access until {date}",
    proTrialChargesOn: "Free trial \xB7 first charge on {date}",
    proTrialEndsOn: "Renewal cancelled \xB7 trial lasts until {date}"
  }
};
var NO_LOCAL_TRIAL_TEMPLATES = {
  zh: {
    trialEnded: "\u672A\u5F00\u901A Pro",
    trialExpired: "\u8FD9\u662F Pro \u529F\u80FD\u3002\u5F00\u901A Pro\uFF08%PRICE%%PER%%TRIAL_OFFER%\uFF0C\u81EA\u52A8\u7EED\u8D39\uFF0C\u53EF\u968F\u65F6\u53D6\u6D88\uFF09\u5373\u53EF\u4F7F\u7528\uFF1B\u82E5\u5DF2\u5F00\u901A\u8BF7\u76F4\u63A5\u767B\u5F55\u3002",
    trialExpiredNoAccount: "\u8FD9\u662F Pro \u529F\u80FD\u3002\u8BF7\u5728\u652F\u6301\u8D26\u53F7\u767B\u5F55\u7684\u5BA2\u6237\u7AEF\u4E2D\u540C\u6B65 Pro \u6743\u76CA\u3002",
    trialExpiredNoPro: "\u8FD9\u662F Pro \u529F\u80FD\u3002\u8BF7\u67E5\u770B\u9A8C\u8BC1\u90AE\u4EF6\u4E2D\u7684\u4E13\u5C5E\u5F00\u901A\u94FE\u63A5\uFF0C\u6216\u5207\u6362\u5230\u5DF2\u5F00\u901A Pro \u7684\u90AE\u7BB1\u3002",
    trialExpiredSignIn: "\u8FD9\u662F Pro \u529F\u80FD\u3002\u83B7\u53D6\u9A8C\u8BC1\u7801\u540E\u4F1A\u6536\u5230\u5F00\u901A\u90AE\u4EF6\uFF1A\u5728\u90AE\u4EF6\u91CC\u5B8C\u6210\u5F00\u901A\uFF0C\u8FD9\u91CC\u4F1A\u81EA\u52A8\u89E3\u9501 Pro\uFF0C\u65E0\u9700\u8F93\u5165\u9A8C\u8BC1\u7801\uFF1B\u5DF2\u5F00\u901A Pro \u7684\u90AE\u7BB1\u8F93\u5165\u9A8C\u8BC1\u7801\u5373\u53EF\u767B\u5F55\u3002",
    trialExpiredSignedIn: "\u5F53\u524D\u8D26\u53F7\u5C1A\u672A\u5F00\u901A Pro\u3002\u53EF\u7ACB\u5373\u5F00\u901A\uFF08%PRICE%%PER%%TRIAL_OFFER%\uFF09\u6216\u5207\u6362\u5230\u5DF2\u5F00\u901A\u7684\u8D26\u53F7\u3002"
  },
  en: {
    trialEnded: "Free plan",
    trialExpired: "This is a Pro feature. Subscribe to Pro (%PRICE%%PER%%TRIAL_OFFER%, cancel any time) to use it, or sign in if you already subscribed.",
    trialExpiredNoAccount: "This is a Pro feature. Open %APP% in a client that supports account sign-in.",
    trialExpiredNoPro: "This is a Pro feature. Use the one-click link in your verification email, or switch accounts.",
    trialExpiredSignIn: "This is a Pro feature. Get a code to receive the upgrade email: subscribe from that email and Pro unlocks here automatically, no code needed. If this email already has Pro, enter the code to sign in.",
    trialExpiredSignedIn: "This account has no Pro yet. Subscribe (%PRICE%%PER%%TRIAL_OFFER%) or switch to an account that has it."
  }
};
var LIFETIME_TEMPLATES = {
  zh: {
    paywallAssure: "\u5FAE\u4FE1\u626B\u7801\u4ED8\u6B3E\uFF0C\u65E0\u9700\u6CE8\u518C%REFUND_SUB%",
    accountSignedOutSub: "\u7EC8\u8EAB\u4E70\u65AD \xB7 \u5168\u5E73\u53F0\u4E00\u8D26\u901A\u7528",
    buyPro: "\u5F00\u901A Pro\uFF08%PRICE% \u7EC8\u8EAB\u4E70\u65AD%REFUND_TAG%\uFF09",
    phoneSignInForPaySub: "\u9A8C\u8BC1\u901A\u8FC7\u540E\u7ACB\u5373\u663E\u793A\u5FAE\u4FE1\u652F\u4ED8\u4E8C\u7EF4\u7801",
    phoneVerifyAndPay: "\u9A8C\u8BC1\u5E76\u7EE7\u7EED\uFF08%PRICE%\uFF09",
    proPriceTag: "%PRICE% \xB7 \u7EC8\u8EAB",
    proSubtitle: "\u4E00\u6B21\u4E70\u65AD\u6C38\u4E45\u6709\u6548\uFF0C\u65E0\u81EA\u52A8\u7EED\u8D39%REFUND_SUB%",
    trialExpired: "%TRIAL_DAYS% \u5929\u514D\u8D39\u8BD5\u7528\u5DF2\u7ED3\u675F\u3002\u5F00\u901A Pro\uFF08%PRICE% \u7EC8\u8EAB\u4E70\u65AD%REFUND_TAG%\uFF09\u5373\u53EF\u6C38\u4E45\u4F7F\u7528\uFF1B\u82E5\u5DF2\u5F00\u901A\u8BF7\u76F4\u63A5\u767B\u5F55\u3002",
    trialExpiredSignedIn: "%TRIAL_DAYS% \u5929\u514D\u8D39\u8BD5\u7528\u5DF2\u7ED3\u675F\u3002\u5F00\u901A Pro\uFF08%PRICE% \u7EC8\u8EAB\u4E70\u65AD%REFUND_TAG%\uFF09\u6216\u5207\u6362\u5230\u5DF2\u5F00\u901A\u7684\u8D26\u53F7\u3002",
    freeQuotaExpired: "{total} \u6B21\u81EA\u6709\u6587\u6863\u514D\u8D39\u5B8C\u6574\u4F53\u9A8C\u5DF2\u7528\u5B8C\u3002\u70B9\u51FB\u4E0B\u65B9\u6309\u94AE\u5FAE\u4FE1\u626B\u7801\uFF08%PRICE% \u7EC8\u8EAB\u4E70\u65AD%REFUND_TAG%\uFF09\u5373\u523B\u6C38\u4E45\u89E3\u9501\u65E0\u9650\u4F7F\u7528\uFF1B\u82E5\u5DF2\u8D2D\u4E70\u8BF7\u767B\u5F55\u6062\u590D\u3002",
    freeQuotaExpiredSignedIn: "{total} \u6B21\u81EA\u6709\u6587\u6863\u514D\u8D39\u5B8C\u6574\u4F53\u9A8C\u5DF2\u7528\u5B8C\u3002\u53EF\u7ACB\u5373\u5F00\u901A\uFF08%PRICE% \u7EC8\u8EAB\u4E70\u65AD%REFUND_TAG%\uFF09\u6216\u5207\u6362\u5230\u5DF2\u8D2D\u4E70\u7684\u8D26\u53F7\u3002",
    bindEmailSub: "\u9A8C\u8BC1\u540E\uFF0C\u5F53\u524D\u5FAE\u4FE1\u5DF2\u8D2D\u7684 Pro \u7EC8\u8EAB\u6743\u76CA\u5C06\u6C38\u4E45\u5173\u8054\u81F3\u8BE5\u90AE\u7BB1\uFF0C\u6362\u7535\u8111\u6216\u591A\u7AEF\u53EF\u4E00\u952E\u6062\u590D",
    bindEmailUnlockedToast: "\u2713 %APP% Pro \u5DF2\u6C38\u4E45\u89E3\u9501\uFF01\u5EFA\u8BAE\u987A\u624B\u7ED1\u5B9A\u90AE\u7BB1\u4EE5\u4FBF\u591A\u53F0\u7535\u8111\u540C\u6B65",
    wechatPayNote: "%PRICE% \u7EC8\u8EAB\u4E70\u65AD \xB7 %REFUND_NOTE%",
    wechatPayProduct: "%APP% Pro \u7EC8\u8EAB\u4F1A\u5458",
    wechatPaySub: "\u5FAE\u4FE1\u626B\u4E00\u626B\u652F\u4ED8 \xB7 \u4ED8\u6B3E\u540E\u5373\u523B\u6C38\u4E45\u89E3\u9501",
    ahaNudgeText: "\u5DF2\u5B8C\u6210\u9996\u6B21\u4F53\u9A8C\uFF08\u5269\u4F59 {remaining}/{total} \u6B21\u514D\u8D39\u989D\u5EA6\uFF09\xB7 %PRICE% \u7EC8\u8EAB\u4E70\u65AD%REFUND_TAG%\uFF0C\u65E0\u9650\u5904\u7406\u81EA\u6709\u5185\u5BB9"
  },
  en: {
    paywallAssure: "Pay by card, no sign-up needed%REFUND_SUB%",
    accountSignedOutSub: "Lifetime access \xB7 Synced across all platforms",
    buyPro: "Unlock Pro (%PRICE% \xB7 Lifetime%REFUND_TAG%)",
    cardPaySub: "%PRICE% \xB7 Lifetime \xB7 Unlocks Pro in this panel automatically",
    phoneSignInForPaySub: "Proceeds immediately to checkout (%PRICE%) once verified",
    phoneVerifyAndPay: "Verify & Continue (%PRICE%)",
    proPriceTag: "%PRICE% \xB7 Lifetime",
    proSubtitle: "One-time purchase \xB7 Lifetime access \xB7 No subscription%REFUND_SUB%",
    signInSecondary: "Already purchased? Sign in",
    trialExpired: "Your %TRIAL_DAYS%-day trial has ended. Unlock Pro (%PRICE% one-time%REFUND_TAG%) to continue, or sign in if you already purchased.",
    trialExpiredSignedIn: "Your %TRIAL_DAYS%-day trial has ended. Unlock Pro (%PRICE% one-time%REFUND_TAG%) or switch to an account that has it.",
    freeQuotaExpired: "You've used all {total} free full-featured sessions on your own files. Unlock Pro (%PRICE% one-time%REFUND_TAG%) for unlimited lifetime access, or sign in if you already purchased.",
    freeQuotaExpiredSignedIn: "You've used all {total} free sessions on your own files. Unlock Pro (%PRICE% one-time%REFUND_TAG%) or switch to an account that has it.",
    wechatPayNote: "%PRICE% one-time \xB7 %REFUND_NOTE%",
    wechatPayProduct: "%APP% Pro \xB7 Lifetime",
    ahaNudgeText: "First run complete ({remaining}/{total} free left) \xB7 %PRICE% one-time%REFUND_TAG% for unlimited lifetime access"
  }
};
var LIFETIME_NO_LOCAL_TRIAL_TEMPLATES = {
  zh: {
    trialEnded: "\u672A\u5F00\u901A Pro",
    trialExpired: "\u8FD9\u662F Pro \u529F\u80FD\u3002\u5F00\u901A Pro\uFF08%PRICE% \u7EC8\u8EAB\u4E70\u65AD%REFUND_TAG%\uFF09\u5373\u53EF\u6C38\u4E45\u4F7F\u7528\uFF1B\u82E5\u5DF2\u5F00\u901A\u8BF7\u76F4\u63A5\u767B\u5F55\u3002",
    trialExpiredNoAccount: "\u8FD9\u662F Pro \u529F\u80FD\u3002\u8BF7\u5728\u652F\u6301\u8D26\u53F7\u767B\u5F55\u7684\u5BA2\u6237\u7AEF\u4E2D\u540C\u6B65 Pro \u6743\u76CA\u3002",
    trialExpiredNoPro: "\u8FD9\u662F Pro \u529F\u80FD\u3002\u8BF7\u67E5\u770B\u9A8C\u8BC1\u90AE\u4EF6\u4E2D\u7684\u4E13\u5C5E\u5F00\u901A\u94FE\u63A5\uFF0C\u6216\u5207\u6362\u5230\u5DF2\u5F00\u901A Pro \u7684\u90AE\u7BB1\u3002",
    trialExpiredSignIn: "\u8FD9\u662F Pro \u529F\u80FD\u3002\u83B7\u53D6\u9A8C\u8BC1\u7801\u540E\u4F1A\u6536\u5230\u5F00\u901A\u90AE\u4EF6\uFF1A\u5728\u90AE\u4EF6\u91CC\u5B8C\u6210\u5F00\u901A\uFF0C\u8FD9\u91CC\u4F1A\u81EA\u52A8\u89E3\u9501 Pro\uFF0C\u65E0\u9700\u8F93\u5165\u9A8C\u8BC1\u7801\uFF1B\u5DF2\u5F00\u901A Pro \u7684\u90AE\u7BB1\u8F93\u5165\u9A8C\u8BC1\u7801\u5373\u53EF\u767B\u5F55\u3002",
    trialExpiredSignedIn: "\u5F53\u524D\u8D26\u53F7\u5C1A\u672A\u5F00\u901A Pro\u3002\u53EF\u7ACB\u5373\u5F00\u901A\uFF08%PRICE% \u7EC8\u8EAB\u4E70\u65AD%REFUND_TAG%\uFF09\u6216\u5207\u6362\u5230\u5DF2\u5F00\u901A\u7684\u8D26\u53F7\u3002"
  },
  en: {
    trialEnded: "Free plan",
    trialExpired: "This is a Pro feature. Unlock Pro (%PRICE% one-time%REFUND_TAG%) to use it, or sign in if you already purchased.",
    trialExpiredNoAccount: "This is a Pro feature. Open %APP% in a client that supports account sign-in.",
    trialExpiredNoPro: "This is a Pro feature. Use the one-click link in your verification email, or switch accounts.",
    trialExpiredSignIn: "This is a Pro feature. Get a code to receive the upgrade email: pay from that email and Pro unlocks here automatically, no code needed. If this email already has Pro, enter the code to sign in.",
    trialExpiredSignedIn: "This account has no Pro yet. Unlock Pro (%PRICE% one-time%REFUND_TAG%) or switch to an account that has it."
  }
};
var PASS_WORDING_ZH = [
  ["%PRICE% \u7EC8\u8EAB\u4E70\u65AD", "%PRICE% / \u5E74"],
  ["\u5373\u53EF\u6C38\u4E45\u4F7F\u7528", "\u5373\u53EF\u4F7F\u7528"],
  ["\u5373\u523B\u6C38\u4E45\u89E3\u9501\u65E0\u9650\u4F7F\u7528", "\u5373\u523B\u89E3\u9501\u4E00\u5E74"],
  ["\u5373\u523B\u6C38\u4E45\u89E3\u9501", "\u5373\u523B\u89E3\u9501\u4E00\u5E74"]
];
var PASS_WORDING_EN = [
  ["%PRICE% \xB7 Lifetime", "%PRICE% \xB7 One year"],
  ["%PRICE% one-time", "%PRICE% for one year"],
  [" for unlimited lifetime access", " and use it without limits"]
];
var PASS_ONCE_EN = {
  paywallAssure: "Pay by card, no sign-up needed \xB7 Does not renew%REFUND_SUB%",
  accountSignedOutSub: "One payment for one year \xB7 Synced across all platforms",
  proSubtitle: "One payment for one year \xB7 Does not renew%REFUND_SUB%",
  wechatPayNote: "%PRICE% for one year \xB7 Does not renew%REFUND_SUB%",
  wechatPayProduct: "%APP% Pro \xB7 One year",
  proExpiredBuy: "Renew for 1 year (%PRICE%)",
  trialExpiredWasPro: "Your 1-year Pro pass on this account has ended (no auto-renewal). Renew for 1 year (%PRICE%) or switch accounts."
};
var PASS_TEMPLATES = {
  zh: {
    paywallAssure: "\u5FAE\u4FE1\u626B\u7801\u4ED8\u6B3E\uFF0C\u65E0\u9700\u6CE8\u518C \xB7 \u5230\u671F\u4E0D\u81EA\u52A8\u7EED\u8D39%REFUND_SUB%",
    accountSignedOutSub: "\u4E00\u6B21\u4ED8\u6B3E\u7528\u4E00\u5E74 \xB7 \u5168\u5E73\u53F0\u4E00\u8D26\u901A\u7528",
    phoneVerifyAndPay: "\u9A8C\u8BC1\u5E76\u7EE7\u7EED\uFF08%PRICE% / \u5E74\uFF09",
    proPriceTag: "%PRICE% / \u5E74",
    proSubtitle: "\u4E00\u6B21\u4ED8\u6B3E\u7528\u4E00\u5E74\uFF0C\u5230\u671F\u4E0D\u81EA\u52A8\u7EED\u8D39%REFUND_SUB%",
    proEndsOn: "\u6709\u6548\u671F\u81F3 {date} \xB7 \u5230\u671F\u4E0D\u81EA\u52A8\u7EED\u8D39",
    proExpiredBuy: "\u7EED\u671F\u4E00\u5E74\uFF08%PRICE% / \u5E74\uFF09",
    trialExpiredWasPro: "\u5F53\u524D\u8D26\u53F7\u7684 Pro \u4E00\u5E74\u6709\u6548\u671F\u5DF2\u7ED3\u675F\uFF08\u5230\u671F\u672A\u81EA\u52A8\u6263\u8D39\uFF09\u3002\u7EED\u671F\u4E00\u5E74\uFF08%PRICE% / \u5E74\uFF09\u5373\u53EF\u7EE7\u7EED\u4F7F\u7528\uFF0C\u6216\u5207\u6362\u5230\u5176\u4ED6\u5DF2\u5F00\u901A\u8D26\u53F7\u3002",
    bindEmailSub: "\u9A8C\u8BC1\u540E\uFF0C\u5F53\u524D\u5DF2\u5F00\u901A\u7684 Pro \u5C06\u5173\u8054\u81F3\u8BE5\u90AE\u7BB1\uFF0C\u6362\u7535\u8111\u6216\u591A\u7AEF\u53EF\u4E00\u952E\u6062\u590D",
    bindEmailUnlockedToast: "\u2713 %APP% Pro \u5DF2\u89E3\u9501\uFF01\u5EFA\u8BAE\u987A\u624B\u7ED1\u5B9A\u90AE\u7BB1\u4EE5\u4FBF\u591A\u53F0\u7535\u8111\u540C\u6B65",
    wechatPayNote: "%PRICE% \u4E00\u5E74 \xB7 \u5230\u671F\u4E0D\u81EA\u52A8\u7EED\u8D39%REFUND_SUB%",
    wechatPayProduct: "%APP% Pro \u4E00\u5E74",
    refundOrderNone: "\u5F53\u524D\u8D26\u53F7\u6CA1\u6709\u53EF\u81EA\u52A9\u5904\u7406\u7684\u8BA2\u5355\u3002"
  },
  en: {
    proEndsOn: "Access until {date} \xB7 does not renew"
  }
};
var PIECE_TEMPLATES = {
  zh: {
    accountSignedOutSub: "\u6309\u7BC7\u4ED8\u8D39 \xB7 \u6362\u7535\u8111\u767B\u5F55\u540C\u4E00\u90AE\u7BB1\u5373\u53EF\u7EE7\u7EED\u7528",
    accountSignedOutRestoreSub: "\u9A8C\u8BC1\u90AE\u7BB1\u4EE5\u540C\u6B65\u5DF2\u4ED8\u8D39\u7684\u5185\u5BB9",
    accountSync: "\u9A8C\u8BC1\u90AE\u7BB1\u540E\u81EA\u52A8\u540C\u6B65\u5DF2\u4ED8\u8D39\u7684\u5185\u5BB9",
    buyPro: "\u4ED8\u6B3E\u89E3\u9501\uFF08%PRICE%\uFF09",
    cardPayConfirming: "\u5DF2\u4ED8\u6B3E\uFF0C\u6B63\u5728\u89E3\u9501\u2026",
    cardPaySub: "\u652F\u4ED8\u5B8C\u6210\u540E\u8FD9\u91CC\u81EA\u52A8\u89E3\u9501",
    checkoutOpened: "\u8BF7\u5728\u5F39\u51FA\u7684\u7ED3\u8D26\u7A97\u53E3\u5B8C\u6210\u652F\u4ED8\uFF0C\u5B8C\u6210\u540E\u8FD9\u91CC\u81EA\u52A8\u89E3\u9501\u3002",
    locked: "\u300C{feature}\u300D\u9700\u8981\u4ED8\u6B3E\u89E3\u9501",
    phoneCodeSentMagic: "\u9A8C\u8BC1\u90AE\u4EF6\u5DF2\u53D1\u51FA\uFF01\u8FD8\u6CA1\u4ED8\u6B3E\u8BF7\u70B9\u90AE\u4EF6\u5185\u6309\u94AE\u4ED8\u6B3E\uFF0C\u4ED8\u6B3E\u540E\u672C\u7A97\u53E3\u81EA\u52A8\u89E3\u9501\uFF08\u65E0\u9700\u8F93\u9A8C\u8BC1\u7801\uFF09\uFF1B\u4ED8\u8FC7\u6B3E\u8BF7\u76F4\u63A5\u8F93\u5165 6 \u4F4D\u9A8C\u8BC1\u7801\u3002",
    phoneNotPro: "\u5DF2\u786E\u8BA4\u8BE5\u90AE\u7BB1\uFF0C\u5B83\u8FD8\u6CA1\u6709\u4ED8\u8FC7\u6B3E\u3002\u8BF7\u70B9\u521A\u624D\u6536\u5230\u7684\u90AE\u4EF6\u5185\u6309\u94AE\u4ED8\u6B3E\uFF0C\u4ED8\u6B3E\u540E\u672C\u7A97\u53E3\u4F1A\u81EA\u52A8\u89E3\u9501\uFF0C\u65E0\u9700\u91CD\u8F93\u9A8C\u8BC1\u7801\u3002",
    phoneSignInForPay: "\u7B2C 1 \u6B65\uFF1A\u9A8C\u8BC1\u90AE\u7BB1\u4EE5\u7ED1\u5B9A\u4ED8\u6B3E",
    phoneSignInForPaySub: "\u9A8C\u8BC1\u901A\u8FC7\u540E\u7ACB\u5373\u663E\u793A\u5FAE\u4FE1\u652F\u4ED8\u4E8C\u7EF4\u7801",
    phoneSignInSubMagic: "\u53D1\u9001\u90AE\u4EF6\u540E\u70B9\u51FB\u90AE\u4EF6\u5185\u6309\u94AE\u5373\u53EF\u4ED8\u6B3E\u6216\u540C\u6B65\uFF0C\u65E0\u9700\u5BC6\u7801",
    phoneVerifyAndPay: "\u9A8C\u8BC1\u5E76\u7EE7\u7EED\uFF08%PRICE%\uFF09",
    noProOnAccount: "\u6BCF\u7BC7 %PRICE%\uFF0C\u4ED8\u4E00\u6B21\u7528\u4E00\u5E74\uFF0C\u4E0D\u81EA\u52A8\u7EED\u8D39",
    pieceActive: "\u8FD9\u4E00\u7BC7\u5DF2\u89E3\u9501",
    pieceBadge: "\u5DF2\u89E3\u9501",
    pieceBadgeCount: "\u5DF2\u4ED8\u8D39 {count} \u7BC7",
    pieceBadgeNone: "\u8D26\u53F7",
    pieceLocked: "\u8FD9\u4E00\u7BC7\u8FD8\u6CA1\u6709\u89E3\u9501",
    pieceCount: "\u5DF2\u4ED8\u8D39 {count} \u7BC7",
    pieceNone: "\u8FD8\u6CA1\u6709\u4ED8\u8D39\u7684\u5185\u5BB9",
    proPerksTitle: "\u4ED8\u6B3E\u540E\u53EF\u4EE5",
    proPriceTag: "%PRICE% / \u7BC7",
    proSubtitle: "\u4ED8\u4E00\u6B21\uFF0C\u8FD9\u4E00\u7BC7\u4E00\u5E74\u5185\u4E0D\u9650\u6B21\u6570\uFF0C\u4E0D\u81EA\u52A8\u7EED\u8D39%REFUND_SUB%",
    proTitle: "\u89E3\u9501\u8FD9\u4E00\u7BC7",
    proUnlocked: "\u2713 \u5DF2\u4ED8\u6B3E\uFF0C\u8FD9\u4E00\u7BC7\u5DF2\u89E3\u9501",
    proEndsOn: "\u53EF\u7528\u5230 {date} \xB7 \u5230\u671F\u4E0D\u81EA\u52A8\u7EED\u8D39",
    paywallMore: "\u67E5\u770B\u5168\u90E8 {count} \u9879",
    refundOrder: "\u8054\u7CFB\u6211\u4EEC\u5904\u7406\u8BA2\u5355",
    refundOrderNone: "\u5F53\u524D\u8D26\u53F7\u6CA1\u6709\u53EF\u81EA\u52A9\u5904\u7406\u7684\u8BA2\u5355\u3002",
    signInAgainDetail: "\u767B\u5F55\u5DF2\u8FC7\u671F\uFF0C\u8BF7\u91CD\u65B0\u767B\u5F55\u4EE5\u7EE7\u7EED\u4F7F\u7528\u5DF2\u4ED8\u8D39\u7684\u5185\u5BB9",
    signInOpened: "\u8BF7\u5728\u9A8C\u8BC1\u7A97\u53E3\u5B8C\u6210\u767B\u5F55\uFF0C\u5DF2\u4ED8\u8D39\u7684\u5185\u5BB9\u5C06\u81EA\u52A8\u540C\u6B65\u3002",
    signInSecondary: "\u4ED8\u8FC7\u6B3E\uFF1F\u767B\u5F55\u540C\u6B65",
    trialEnded: "\u672A\u4ED8\u6B3E",
    trialExpired: "",
    trialExpiredSignedIn: "",
    trialExpiredNoAccount: "\u8BF7\u5728\u652F\u6301\u8D26\u53F7\u767B\u5F55\u7684\u5BA2\u6237\u7AEF\u4E2D\u540C\u6B65\u5DF2\u4ED8\u8D39\u7684\u5185\u5BB9\u3002",
    trialExpiredNoPro: "\u8FD9\u4E2A\u90AE\u7BB1\u8FD8\u6CA1\u6709\u4E3A\u8FD9\u4E00\u7BC7\u4ED8\u8FC7\u6B3E\u3002\u8BF7\u70B9\u9A8C\u8BC1\u90AE\u4EF6\u91CC\u7684\u4ED8\u6B3E\u94FE\u63A5\uFF0C\u6216\u5207\u6362\u5230\u4ED8\u8FC7\u6B3E\u7684\u90AE\u7BB1\u3002",
    trialExpiredSignIn: "\u83B7\u53D6\u9A8C\u8BC1\u7801\u540E\u4F1A\u6536\u5230\u4E00\u5C01\u90AE\u4EF6\uFF1A\u5728\u90AE\u4EF6\u91CC\u4ED8\u6B3E\uFF0C\u8FD9\u91CC\u4F1A\u81EA\u52A8\u89E3\u9501\uFF0C\u65E0\u9700\u8F93\u5165\u9A8C\u8BC1\u7801\uFF1B\u4ED8\u8FC7\u6B3E\u7684\u90AE\u7BB1\u8F93\u5165\u9A8C\u8BC1\u7801\u5373\u53EF\u767B\u5F55\u3002",
    bindEmailBadge: "\u5DF2\u89E3\u9501 \xB7 \u7A7A\u95F2\u65F6\u8BF7\u7ED1\u5B9A\u90AE\u7BB1",
    bindEmailPlanNote: " \xB7 \u5EFA\u8BAE\u7ED1\u5B9A\u90AE\u7BB1\u4EE5\u4FBF\u6362\u7535\u8111\u540C\u6B65",
    bindEmailSub: "\u9A8C\u8BC1\u540E\uFF0C\u4ED8\u8FC7\u7684\u6B3E\u4F1A\u5173\u8054\u5230\u8BE5\u90AE\u7BB1\uFF0C\u6362\u7535\u8111\u4E5F\u80FD\u6062\u590D",
    bindEmailUnlockedToast: "\u2713 \u5DF2\u4ED8\u6B3E\uFF0C\u8FD9\u4E00\u7BC7\u5DF2\u89E3\u9501\uFF01\u5EFA\u8BAE\u987A\u624B\u7ED1\u5B9A\u90AE\u7BB1\uFF0C\u6362\u7535\u8111\u4E5F\u80FD\u7528",
    wechatPayNote: "%PRICE% / \u7BC7 \xB7 \u4E00\u5E74\u6709\u6548 \xB7 \u4E0D\u81EA\u52A8\u7EED\u8D39%REFUND_SUB%",
    wechatPayProduct: "%APP%\uFF081 \u7BC7\uFF09",
    wechatPaySub: "\u5FAE\u4FE1\u626B\u4E00\u626B\u652F\u4ED8 \xB7 \u4ED8\u6B3E\u540E\u81EA\u52A8\u89E3\u9501",
    wechatPayTitle: "\u5FAE\u4FE1\u626B\u7801\u4ED8\u6B3E"
  },
  en: {
    accountSignedOutSub: "Pay per piece \xB7 Sign in with the same email on another computer",
    accountSignedOutRestoreSub: "Verify your email to sync what you paid for",
    accountSync: "Verify your email to sync what you paid for",
    buyPro: "Unlock (%PRICE%)",
    cardPayConfirming: "Paid. Unlocking\u2026",
    cardPaySub: "%PRICE% \xB7 Unlocks here automatically once paid",
    checkoutOpened: "Finish paying in the checkout window. This unlocks by itself afterwards.",
    locked: "\u201C{feature}\u201D is unlocked by paying",
    phoneCodeSentMagic: "Email sent. Not paid yet? Use the button in the email; this window unlocks by itself once paid. Already paid? Enter the 6-digit code.",
    phoneNotPro: "Email verified, but nothing has been paid for with it yet. Use the button in the email we sent; this window unlocks by itself once paid.",
    phoneSignInForPay: "Step 1: verify your email for the receipt",
    phoneSignInForPaySub: "Goes on to checkout (%PRICE%) once verified",
    phoneSignInSubMagic: "Use the button in the email to pay or sync, no password needed",
    phoneVerifyAndPay: "Verify & Continue (%PRICE%)",
    noProOnAccount: "%PRICE% each, paid once for a year, does not renew",
    pieceActive: "This one is unlocked",
    pieceBadge: "Unlocked",
    pieceBadgeCount: "{count} paid",
    pieceBadgeNone: "Account",
    pieceLocked: "This one is not unlocked yet",
    pieceCount: "{count} paid for",
    pieceNone: "Nothing paid for yet",
    proPerksTitle: "What you get",
    proPriceTag: "%PRICE%",
    proSubtitle: "One payment, unlimited use of this one for a year, does not renew%REFUND_SUB%",
    proTitle: "Unlock this one",
    proUnlocked: "\u2713 Paid and unlocked",
    proEndsOn: "Yours until {date} \xB7 does not renew",
    paywallMore: "See all {count}",
    refundOrder: "Get help with this order",
    refundOrderNone: "No self-service order was found on this account.",
    signInAgainDetail: "Your sign-in expired. Sign in again to keep using what you paid for",
    signInOpened: "Finish signing in; what you paid for syncs automatically.",
    signInSecondary: "Already paid? Sign in",
    trialEnded: "Not paid",
    trialExpired: "",
    trialExpiredSignedIn: "",
    trialExpiredNoAccount: "Open %APP% in a client that supports account sign-in to sync what you paid for.",
    trialExpiredNoPro: "This one has not been paid for with this email. Use the payment link in the verification email, or switch accounts.",
    trialExpiredSignIn: "Get a code to receive an email: pay from it and this unlocks by itself, no code needed. If you already paid with this email, enter the code to sign in.",
    bindEmailBadge: "Unlocked \xB7 link email later",
    bindEmailPlanNote: " \xB7 Link an email to use it on other computers",
    bindEmailSub: "Link your email so you can restore what you paid for on other computers",
    bindEmailUnlockedToast: "\u2713 Paid and unlocked! Link an email anytime to use it on other computers",
    wechatPayNote: "%PRICE% each \xB7 valid for a year \xB7 does not renew%REFUND_SUB%",
    wechatPayProduct: "%APP% (one)"
  }
};
var FREE_USES_TEMPLATES = {
  zh: {
    freeQuotaBadge: "\u514D\u8D39\u5269\u4F59 {remaining}/{total} \u6B21",
    freeQuotaLastBadge: "\u514D\u8D39\u6B21\u6570\u5DF2\u7528\u5B8C",
    freeQuotaEndedBadge: "\u514D\u8D39\u6B21\u6570\u5DF2\u7528\u5B8C",
    freeQuotaPlan: "\u514D\u767B\u5F55\u514D\u8D39\u4F7F\u7528\uFF08\u5269\u4F59 {remaining}/{total} \u6B21\uFF09",
    freeQuotaLastPlan: "{total} \u6B21\u514D\u8D39\u4F7F\u7528\u5DF2\u5168\u90E8\u5F00\u59CB",
    freeQuotaReadyDetail: "\u5185\u7F6E\u793A\u4F8B\u4E0D\u8BA1\u6B21\uFF1B\u5904\u7406\u4F60\u81EA\u5DF1\u7684\u5185\u5BB9\u53EF\u514D\u8D39\u4F7F\u7528 {total} \u6B21\uFF0C\u65E0\u9700\u767B\u5F55\u3002",
    freeQuotaDetail: "\u5904\u7406\u4F60\u81EA\u5DF1\u7684\u5185\u5BB9\u53EF\u514D\u8D39\u4F7F\u7528 {total} \u6B21\uFF0C\u65E0\u9700\u767B\u5F55\uFF0C\u8FD8\u5269 {remaining} \u6B21\u3002\u5185\u7F6E\u793A\u4F8B\u4E0D\u8BA1\u6B21\u3002",
    freeQuotaLastDetail: "{total} \u6B21\u514D\u8D39\u4F7F\u7528\u5DF2\u5168\u90E8\u5F00\u59CB\u3002\u6B63\u5728\u5904\u7406\u7684\u5185\u5BB9\u53EF\u4EE5\u7EE7\u7EED\u505A\u5B8C\u5E76\u5BFC\u51FA\uFF0C\u5904\u7406\u65B0\u5185\u5BB9\u9700\u8981\u5F00\u901A Pro\u3002",
    freeQuotaExpired: "{total} \u6B21\u514D\u8D39\u4F7F\u7528\u5DF2\u7528\u5B8C\u3002\u5F00\u901A Pro\uFF08%PRICE%%PER%%TRIAL_OFFER%\uFF09\u540E\u53EF\u7EE7\u7EED\u4F7F\u7528\uFF1B\u5DF2\u5F00\u901A\u8BF7\u76F4\u63A5\u767B\u5F55\u3002",
    freeQuotaExpiredSignedIn: "{total} \u6B21\u514D\u8D39\u4F7F\u7528\u5DF2\u7528\u5B8C\u3002\u53EF\u5F00\u901A Pro\uFF08%PRICE%%PER%%TRIAL_OFFER%\uFF09\uFF0C\u6216\u5207\u6362\u5230\u5DF2\u5F00\u901A\u7684\u8D26\u53F7\u3002",
    freeQuotaExpiredSignIn: "{total} \u6B21\u514D\u8D39\u4F7F\u7528\u5DF2\u7528\u5B8C\u3002\u5DF2\u5F00\u901A Pro \u7684\u90AE\u7BB1\uFF0C\u8F93\u5165\u9A8C\u8BC1\u7801\u767B\u5F55\u540E\u5373\u53EF\u7EE7\u7EED\u4F7F\u7528\u3002",
    freeQuotaExpiredNoPro: "{total} \u6B21\u514D\u8D39\u4F7F\u7528\u5DF2\u7528\u5B8C\uFF0C\u5F53\u524D\u8D26\u53F7\u6CA1\u6709 Pro\u3002\u8BF7\u5207\u6362\u5230\u5DF2\u5F00\u901A Pro \u7684\u8D26\u53F7\u3002",
    freeQuotaExpiredNoAccount: "{total} \u6B21\u514D\u8D39\u4F7F\u7528\u5DF2\u7528\u5B8C\u3002\u8BF7\u5728\u652F\u6301\u8D26\u53F7\u767B\u5F55\u7684\u5BA2\u6237\u7AEF\u4E2D\u540C\u6B65 Pro \u6743\u76CA\u3002"
  },
  en: {
    freeQuotaBadge: "Free: {remaining}/{total} left",
    freeQuotaLastBadge: "Free uses used up",
    freeQuotaPlan: "Free uses ({remaining}/{total} left)",
    freeQuotaLastPlan: "All {total} free uses started",
    freeQuotaReadyDetail: "The built-in example is always free. Use it on your own content {total} times, no sign-in needed.",
    freeQuotaDetail: "{total} free uses on your own content, no sign-in needed; {remaining} left. The built-in example does not count.",
    freeQuotaLastDetail: "All {total} free uses have started. You can finish and export what you are working on; new content needs Pro.",
    freeQuotaExpired: "You've used all {total} free uses. Get Pro (%PRICE%%PER%%TRIAL_OFFER%) to continue, or sign in if you already have it.",
    freeQuotaExpiredSignedIn: "You've used all {total} free uses. Get Pro (%PRICE%%PER%%TRIAL_OFFER%) or switch to an account that has it.",
    freeQuotaExpiredSignIn: "You've used all {total} free uses. If your email already has Pro, enter the code to sign in and continue.",
    freeQuotaExpiredNoPro: "You've used all {total} free uses and this account has no Pro. Switch to an account that has it.",
    freeQuotaExpiredNoAccount: "You've used all {total} free uses. Open %APP% in a client that supports account sign-in."
  }
};
var FREE_USES_LIFETIME_TEMPLATES = {
  zh: {
    freeQuotaExpired: "{total} \u6B21\u514D\u8D39\u4F7F\u7528\u5DF2\u7528\u5B8C\u3002\u5FAE\u4FE1\u626B\u7801\u5F00\u901A Pro\uFF08%PRICE% \u7EC8\u8EAB\u4E70\u65AD%REFUND_TAG%\uFF09\u540E\u7ACB\u5373\u53EF\u7528\uFF0C\u65E0\u9700\u5148\u767B\u5F55\uFF1B\u5DF2\u8D2D\u4E70\u8BF7\u767B\u5F55\u3002",
    freeQuotaExpiredSignedIn: "{total} \u6B21\u514D\u8D39\u4F7F\u7528\u5DF2\u7528\u5B8C\u3002\u53EF\u5F00\u901A Pro\uFF08%PRICE% \u7EC8\u8EAB\u4E70\u65AD%REFUND_TAG%\uFF09\uFF0C\u6216\u5207\u6362\u5230\u5DF2\u8D2D\u4E70\u7684\u8D26\u53F7\u3002"
  },
  en: {
    freeQuotaExpired: "You've used all {total} free uses. Get Pro (%PRICE% one-time%REFUND_TAG%) to continue, or sign in if you already purchased.",
    freeQuotaExpiredSignedIn: "You've used all {total} free uses. Get Pro (%PRICE% one-time%REFUND_TAG%) or switch to an account that has it."
  }
};
var stringMeta = /* @__PURE__ */ new WeakMap();
function accountStrings(facts, overrides = {}) {
  const cardPeriod = facts.cardBillingPeriod ?? (facts.billingPeriod ? "year" : "once");
  const subTrial = facts.subscriptionTrialDays ?? 7;
  const refundDays = 0;
  const table = (locale, price) => {
    const zh = locale === "zh";
    const isSub = zh ? Boolean(facts.billingPeriod) : cardPeriod !== "once";
    const texts = { ...TEMPLATES[locale], ...SUBSCRIPTION_TEMPLATES[locale] };
    if (!isSub)
      Object.assign(texts, LIFETIME_TEMPLATES[locale]);
    if (facts.trialKind === "usage") {
      const [calendar, usage] = USAGE_ENDED[locale];
      for (const key of Object.keys(texts)) {
        if (texts[key].startsWith(calendar))
          texts[key] = usage + texts[key].slice(calendar.length);
      }
      Object.assign(texts, USAGE_TEMPLATES[locale]);
    }
    if (!facts.trialPeriod && facts.trialDays === 0) {
      Object.assign(texts, isSub ? NO_LOCAL_TRIAL_TEMPLATES[locale] : LIFETIME_NO_LOCAL_TRIAL_TEMPLATES[locale]);
    }
    if (facts.freeUses)
      Object.assign(texts, FREE_USES_TEMPLATES[locale], !isSub && FREE_USES_LIFETIME_TEMPLATES[locale]);
    if (facts.passPeriod === "year") {
      if (zh) {
        for (const key of Object.keys(texts))
          for (const [lifetime, year] of PASS_WORDING_ZH)
            texts[key] = texts[key].replaceAll(lifetime, year);
      }
      if (!zh && !isSub) {
        for (const key of Object.keys(texts))
          for (const [lifetime, year] of PASS_WORDING_EN)
            texts[key] = texts[key].replaceAll(lifetime, year);
        Object.assign(texts, PASS_ONCE_EN);
      }
      Object.assign(texts, PASS_TEMPLATES[locale]);
    }
    if (facts.pieces)
      Object.assign(texts, PIECE_TEMPLATES[locale]);
    Object.assign(texts, overrides[locale]);
    if (facts.trialPeriod === "month") {
      const restore = zh ? "\u8BF7\u767B\u5F55\u5DF2\u5F00\u901A Pro \u7684\u8D26\u53F7\u3002" : "Sign in with an account that has Pro.";
      for (const key of Object.keys(texts)) {
        if (key.startsWith("trialExpired"))
          texts[key] = restore;
      }
      if (zh && facts.passPeriod === "year")
        texts.paywallAssure = "\u5FAE\u4FE1\u626B\u7801\u652F\u4ED8\uFF0C\u4E00\u6B21\u4ED8\u6B3E\u4F7F\u7528\u4E00\u5E74\uFF0C\u4E0D\u81EA\u52A8\u7EED\u8D39";
    }
    if (zh && facts.billingPeriod === "year") {
      texts.paywallAssure = "\u9A8C\u8BC1\u90AE\u7BB1\u540E\u4F7F\u7528\u5FAE\u4FE1\u7B7E\u7EA6\uFF0C\u6BCF\u5E74\u81EA\u52A8\u7EED\u8D39\uFF0C\u53EF\u968F\u65F6\u53D6\u6D88";
      for (const key of Object.keys(texts))
        texts[key] = texts[key].replaceAll("\u8FDE\u7EED\u5305\u6708", "\u8FDE\u7EED\u5305\u5E74").replaceAll("\u6BCF\u6708\u81EA\u52A8\u7EED\u8D39", "\u6BCF\u5E74\u81EA\u52A8\u7EED\u8D39");
    }
    const per = zh ? facts.billingPeriod === "year" ? " / \u5E74" : isSub ? " / \u6708" : "" : !isSub ? "" : cardPeriod === "year" ? " / year" : " / month";
    const offer = isSub && subTrial > 0 ? zh ? `\uFF0C\u65B0\u7528\u6237\u514D\u8D39\u8BD5\u7528 ${subTrial} \u5929` : `, ${subTrial}-day free trial for new subscribers` : "";
    const lead = isSub && subTrial > 0 ? zh ? `\u65B0\u7528\u6237\u514D\u8D39\u8BD5\u7528 ${subTrial} \u5929\uFF1B\u4E4B\u540E` : `${subTrial}-day free trial for new subscribers. ` : "";
    const note = isSub && subTrial > 0 ? zh ? `\u65B0\u7528\u6237\u514D\u8D39\u8BD5\u7528 ${subTrial} \u5929 \xB7 ` : `${subTrial}-day free trial \xB7 ` : "";
    const refundTag = "";
    const refundSub = "";
    const refundNote = zh ? "\u6C38\u4E45\u6709\u6548 \xB7 \u65E0\u81EA\u52A8\u7EED\u8D39" : "Lifetime access \xB7 No renewal";
    const effectiveRefundDays = String(refundDays);
    return Object.fromEntries(Object.entries(texts).map(([key, text3]) => [
      key,
      text3.replaceAll("%APP%", facts.appName).replaceAll("%PRICE%", price).replaceAll("%TRIAL_DAYS%", String(facts.trialDays)).replaceAll("%PER%", per).replaceAll("%TRIAL_OFFER%", offer).replaceAll("%TRIAL_LEAD%", lead).replaceAll("%TRIAL_NOTE%", note).replaceAll("%REFUND_DAYS%", effectiveRefundDays).replaceAll("%REFUND_TAG%", refundTag).replaceAll("%REFUND_SUB%", refundSub).replaceAll("%REFUND_NOTE%", refundNote)
    ]));
  };
  const out = { zh: table("zh", facts.priceZh), en: table("en", facts.priceEn) };
  stringMeta.set(out, { facts, overrides });
  return out;
}
function applyLivePricingToStrings(target, pricing, fallbackFacts, fallbackOverrides) {
  const meta = stringMeta.get(target);
  const baseFacts = meta?.facts ?? fallbackFacts;
  if (!baseFacts)
    return false;
  const baseOverrides = meta?.overrides ?? fallbackOverrides ?? {};
  const nextFacts = {
    ...baseFacts,
    priceZh: pricing.priceZh || baseFacts.priceZh,
    priceEn: pricing.priceEn ?? baseFacts.priceEn,
    billingPeriod: pricing.billingPeriod,
    passPeriod: pricing.passPeriod,
    cardBillingPeriod: pricing.cardBillingPeriod ?? (pricing.billingPeriod ? "year" : "once"),
    subscriptionTrialDays: pricing.trialDays ?? 0,
    refundDays: pricing.refundDays ?? 0
  };
  const nextOverrides = {
    ...baseOverrides.zh || pricing.copy?.zh ? { zh: { ...baseOverrides.zh, ...pricing.copy?.zh } } : {},
    ...baseOverrides.en || pricing.copy?.en ? { en: { ...baseOverrides.en, ...pricing.copy?.en } } : {}
  };
  const rebuilt = accountStrings(nextFacts, nextOverrides);
  Object.assign(target.zh, rebuilt.zh);
  Object.assign(target.en, rebuilt.en);
  stringMeta.set(target, { facts: nextFacts, overrides: baseOverrides });
  return true;
}
function hasDomesticPrice(source) {
  const facts = stringMeta.get(source)?.facts;
  if (facts)
    return Boolean(facts.priceZh.trim());
  return Boolean(source.zh?.proPriceTag && /\d/.test(source.zh.proPriceTag));
}
function defaultProductUrl(source) {
  const appName = typeof source === "string" ? source : stringMeta.get(source)?.facts.appName;
  if (!appName)
    return void 0;
  const normalized = appName.trim().toLowerCase();
  const matched = YUNFAN_PRODUCTS.find((p) => p.name.toLowerCase() === normalized || p.id === normalized);
  if (!matched || matched.id === "planvas" || matched.id === "bothpage")
    return void 0;
  return {
    zh: `https://www.zhiyuanv.com/${matched.id}.html`,
    en: `https://www.zhiyuanv.com/${matched.id}.html?lang=en`
  };
}

// ../../../../../../../Workspace/yunfan-reco-1230/packages/kit-web/dist/account-host.js
var PopupBlockedError = class extends Error {
  url;
  constructor(message, url) {
    super(message);
    this.url = url;
    this.name = "PopupBlockedError";
  }
};
function popupFallbackUrl(error) {
  return error instanceof PopupBlockedError ? error.url : void 0;
}
var AccountRequestError = class extends Error {
  status;
  constructor(message, status) {
    super(message);
    this.status = status;
    this.name = "AccountRequestError";
  }
};
var HTTPS = /^https:\/\//i;
function createAccountHost(given) {
  const openUrl = given.openUrl ?? editorOpener();
  const options = { ...given, ...openUrl && { openUrl } };
  const account = options.accountMode ?? "purchase";
  const query = new URLSearchParams(options.query);
  if (options.hostName)
    query.set("host", options.hostName);
  if (account !== "purchase")
    query.set("account", "restore");
  const address = (path, extraQuery) => {
    const merged = new URLSearchParams(query);
    if (extraQuery) {
      for (const [k, v] of Object.entries(extraQuery))
        merged.set(k, v);
    }
    return options.base + path + (merged.size ? `?${merged}` : "");
  };
  const locale = () => options.locale ? { locale: options.locale() } : {};
  async function request(path, body, extraQuery) {
    const send = options.fetch ?? globalThis.fetch;
    const res = await send(address(path, extraQuery), {
      method: body ? "POST" : "GET",
      headers: { ...options.headers, ...body && { "content-type": "application/json" } },
      ...body && { body: JSON.stringify(body) }
    });
    const answer = await res.json().catch(() => ({}));
    if (!res.ok)
      throw new AccountRequestError(typeof answer.error === "string" ? answer.error : `HTTP ${res.status}`, res.status);
    return answer;
  }
  const license = () => request("state");
  const listeners = /* @__PURE__ */ new Set();
  let events;
  let pushed = 0;
  const tell = (state) => listeners.forEach((listener) => listener(state));
  const ask = () => {
    const before = pushed;
    void license().then((state) => {
      if (pushed === before)
        tell(state);
    }).catch(() => {
    });
  };
  const onFocus = ask;
  const hidden = () => typeof document !== "undefined" && document.hidden;
  function disconnect() {
    events?.close();
    events = void 0;
  }
  function connect() {
    const Source = options.EventSource === void 0 ? globalThis.EventSource : options.EventSource;
    if (!Source || events)
      return;
    events = new Source(address("events"));
    events.addEventListener("license", (event) => {
      try {
        const state = JSON.parse(event.data);
        pushed++;
        tell(state);
      } catch {
      }
    });
  }
  const onVisibility = () => {
    if (hidden())
      return disconnect();
    if (!events) {
      connect();
      ask();
    }
  };
  const onPageShow = (event) => {
    if (event.persisted && listeners.size) {
      startListening();
      ask();
    }
  };
  function stopListening() {
    disconnect();
    if (typeof window !== "undefined") {
      window.removeEventListener("focus", onFocus);
      window.removeEventListener("pagehide", stopListening);
      window.removeEventListener("pageshow", onPageShow);
    }
    if (typeof document !== "undefined")
      document.removeEventListener("visibilitychange", onVisibility);
  }
  function startListening() {
    if (!hidden())
      connect();
    if (typeof window !== "undefined") {
      window.addEventListener("focus", onFocus);
      window.addEventListener("pagehide", stopListening);
      window.addEventListener("pageshow", onPageShow);
    }
    if (typeof document !== "undefined")
      document.addEventListener("visibilitychange", onVisibility);
  }
  async function checkout(mode) {
    const blocked = (url) => new PopupBlockedError(options.popupBlockedMessage ?? "popup blocked", url);
    if (options.open === "local") {
      const { url, opened } = await request("checkout", { mode, ...locale(), open: true });
      if (opened)
        return;
      if (options.openUrl)
        return options.openUrl(url);
      if (!window.open(url, "_blank", "noopener,noreferrer"))
        throw blocked(url);
      return;
    }
    if (options.openUrl) {
      const { url } = await request("checkout", { mode, ...locale() });
      return options.openUrl(url);
    }
    const tab = window.open("about:blank", "_blank");
    if (!tab) {
      const { url, opened } = await request("checkout", { mode, ...locale(), open: true });
      if (!opened)
        throw blocked(url);
      return;
    }
    tab.opener = null;
    try {
      const { url } = await request("checkout", { mode, ...locale() });
      tab.location.replace(url);
    } catch (error) {
      tab.close();
      throw error;
    }
  }
  function openExternalUrl(url) {
    if (!HTTPS.test(url))
      return;
    if (options.openUrl)
      void Promise.resolve(options.openUrl(url)).catch(() => {
      });
    else
      window.open(url, "_blank", "noopener,noreferrer");
  }
  async function orderPro(opts) {
    let result;
    try {
      const loc = opts?.locale ? { locale: opts.locale, paymentLocale: opts.locale } : locale();
      result = (await request("order-pro", { ...loc, ...opts?.prepared && { prepared: true } })).result;
    } catch (error) {
      if (!(error instanceof AccountRequestError) || error.status !== 501)
        throw error;
      if (opts?.prepared)
        throw error;
      await checkout("buy");
      return { status: "redirect", url: "about:blank" };
    }
    return result;
  }
  const unavailable = () => ({ result: { ok: false, reason: "unavailable" } });
  const phoneSignIn = {
    send: async (phone) => (await request("phone-send", { phone, ...locale() }).catch(unavailable)).result,
    verify: async (phone, code, wechatTransactionId) => (await request("phone-verify", {
      phone,
      code,
      ...wechatTransactionId && { wechatTransactionId },
      ...locale()
    }).catch(unavailable)).result
  };
  const feedback = {
    list: (opts) => request("feedback", void 0, opts?.live ? { live: "1" } : void 0),
    get: async (id) => (await request("feedback-thread", void 0, { id })).ticket,
    submit: async (input) => (await request("feedback", input)).ticket,
    reply: async (id, input) => (await request("feedback-reply", { id, ...input })).ticket,
    async openReview() {
      const { url, opened } = await request("review-open", { open: options.open === "local" });
      if (!opened && url)
        openExternalUrl(url);
    }
  };
  const askPromo = async (form, placement, seenMs) => promoAnswer(await request("promo", { form, ...placement && { placement }, ...seenMs !== void 0 && { seenMs } }).catch(() => void 0));
  return {
    capabilities: { account },
    license,
    checkout,
    // Only where buying is possible: the account UI takes the method's presence as "orders can be placed in the panel".
    ...account === "purchase" && { orderPro },
    ...options.appleIap && { appleIap: options.appleIap },
    openExternalUrl,
    phoneSignIn,
    feedback,
    async signOut() {
      await request("signout", {});
    },
    async cancelSubscription() {
      return (await request("subscription-cancel", {})).result;
    },
    async refundOrder() {
      return (await request("refund-order", {})).result;
    },
    onLicenseChange(listener) {
      if (!listeners.size)
        startListening();
      listeners.add(listener);
      return () => {
        if (listeners.delete(listener) && !listeners.size)
          stopListening();
      };
    },
    track(event) {
      void request("track", { event }).catch(() => {
      });
    },
    paywallPromo: async () => (await askPromo("inline", PROMO_PAYWALL_PLACEMENT)).item,
    nextPromo: async (form, placement) => (await askPromo(form, placement)).item,
    askPromo,
    async moreTools() {
      return (await request("promo-tools", {}).catch(() => void 0))?.tools;
    },
    async promoPreference(value) {
      return (await request("promo-preference", { value })).value;
    },
    promoEvent(id, event, form, view) {
      void request("promo-event", { id, event, form, view }).catch(() => {
      });
    },
    disablePromo() {
      void request("promo-off", {}).catch(() => {
      });
    },
    close() {
      listeners.clear();
      stopListening();
    }
  };
}
function createAccountUi(options) {
  const locale = typeof options.locale === "function" ? options.locale : () => options.locale;
  const tLocale = (loc, key, vars = {}) => (options.strings[loc][key] ?? key).replace(/\{(\w+)\}/g, (_, name) => String(vars[name] ?? ""));
  const t = (key, vars = {}) => tLocale(locale(), key, vars);
  const ui = {
    t,
    tLocale,
    hasDomesticWechat: () => hasDomesticPrice(options.strings),
    applyI18n(root) {
      root.querySelectorAll("[data-i18n]").forEach((el2) => {
        el2.textContent = t(el2.dataset.i18n);
      });
      root.querySelectorAll("[data-i18n-title]").forEach((el2) => {
        el2.title = t(el2.dataset.i18nTitle);
      });
      root.querySelectorAll("[data-i18n-aria]").forEach((el2) => el2.setAttribute("aria-label", t(el2.dataset.i18nAria)));
      root.querySelectorAll("[data-i18n-placeholder]").forEach((el2) => {
        el2.placeholder = t(el2.dataset.i18nPlaceholder);
      });
    },
    locale,
    dateTag: options.dateTag ?? (() => locale() === "zh" ? "zh-CN" : "en-US"),
    cardAmountCents: options.cardAmountCents,
    features: options.features,
    ...options.applePrice && { applePrice: options.applePrice },
    ...(options.productUrl ?? defaultProductUrl(options.strings)) && {
      productUrl: options.productUrl ?? defaultProductUrl(options.strings)
    },
    ...options.bundleUrl && { bundleUrl: options.bundleUrl },
    popupFallbackUrl,
    applyPricing(pricing) {
      applyLivePricingToStrings(options.strings, pricing);
      if (typeof pricing.priceCents === "number" && pricing.priceCents > 0) {
        this.cardAmountCents = pricing.priceCents;
      }
    }
  };
  return ui;
}

// ../../../../../../../Workspace/yunfan-reco-1230/packages/kit-web/dist/promo-welcome.js
var WELCOME_AFTER_MS = 2e3;
var STEP_MS = 250;
var EDGE = 10;
var shown = (selector) => {
  const element = document.querySelector(selector);
  return Boolean(element && !element.hidden);
};
function createPromoWelcome(host, options) {
  const { form } = options;
  const afterMs = options.afterMs ?? WELCOME_AFTER_MS;
  const step = Math.min(STEP_MS, Math.max(1, afterMs));
  let timer;
  let asking;
  let layer;
  let undo;
  let over = false;
  const free = () => !document.hidden && !shown("#upgrade") && !shown("#account-panel") && !options.covered?.();
  const close = () => {
    if (!layer)
      return;
    undo?.();
    layer.remove();
    layer = void 0;
    options.onChange?.(false);
  };
  const draw = (item) => {
    over = true;
    const box = document.createElement("div");
    box.className = "yf-promo-welcome";
    box.addEventListener("keydown", (event) => event.stopPropagation());
    document.body.append(box);
    layer = box;
    const place = () => {
      const bar = (options.below ?? (() => document.querySelector("#bar")))()?.getBoundingClientRect();
      const under = bar && bar.height > 0 ? Math.max(0, bar.bottom) : 0;
      const room = window.innerHeight - box.offsetHeight - EDGE;
      box.style.top = `${Math.max(EDGE, Math.min(under + EDGE, room))}px`;
    };
    showPromo(box, {
      item,
      // A card in every host: a row is easily missed.
      form: "popup",
      labels: (typeof options.labels === "function" ? options.labels() : options.labels) ?? promoLabels(),
      onEvent: (event, view) => {
        host.promoEvent(item.id, event, form, ...view ? [view] : []);
        if (event === "visible")
          return;
        if (event !== "shown")
          queueMicrotask(close);
      },
      open: (url) => host.openExternalUrl(url)
    });
    place();
    window.addEventListener("resize", place);
    document.addEventListener("scroll", place, true);
    undo = () => {
      window.removeEventListener("resize", place);
      document.removeEventListener("scroll", place, true);
    };
    options.onChange?.(true);
  };
  const ask = async () => {
    const { item } = await host.askPromo(form, PROMO_WELCOME_PLACEMENT).catch(() => ({}));
    while (item && !over && !free())
      await new Promise((done) => window.setTimeout(done, step));
    if (item && !over)
      draw(item);
  };
  const stop = () => {
    over = true;
    window.clearTimeout(timer);
    close();
  };
  if (options.signal?.aborted)
    over = true;
  else
    options.signal?.addEventListener("abort", stop, { once: true });
  return {
    start() {
      window.clearTimeout(timer);
      if (over || asking)
        return;
      let seen = 0;
      const look = () => {
        if (over)
          return;
        if (seen >= afterMs) {
          asking = ask().finally(() => {
            asking = void 0;
          });
          return;
        }
        timer = window.setTimeout(() => {
          seen = !over && free() ? seen + step : 0;
          look();
        }, step);
      };
      look();
    },
    showing: () => Boolean(layer),
    settled: async () => {
      await asking;
    },
    stop
  };
}

// ../../../../../../../Workspace/yunfan-reco-1230/packages/kit-web/dist/promo-moments.js
var VIEW_TIMINGS = { viewedMs: 5e3, busyRetryMs: 1e3, busyGiveUpMs: 10 * 6e4 };
function createViewWatch(options) {
  const timings = { ...VIEW_TIMINGS, ...options.timings };
  const visible = options.visible ?? (() => !document.hidden);
  let timer;
  let views = 0;
  return {
    opened() {
      window.clearTimeout(timer);
      const view = ++views;
      let seenMs = 0;
      let busySince;
      const wait = (ms) => {
        timer = window.setTimeout(() => void viewed(ms), ms);
      };
      const viewed = async (waited) => {
        if (view !== views)
          return;
        if (!visible()) {
          seenMs = 0;
          wait(timings.viewedMs);
          return;
        }
        seenMs += waited;
        const free = options.free();
        if (!free) {
          busySince ??= Date.now();
          if (Date.now() - busySince < timings.busyGiveUpMs) {
            wait(timings.busyRetryMs);
            return;
          }
        }
        const answer = await options.ask(seenMs, free).catch(() => void 0);
        if (answer?.retryInMs && view === views)
          wait(answer.retryInMs);
      };
      wait(timings.viewedMs);
    },
    cancel() {
      views++;
      window.clearTimeout(timer);
    }
  };
}
var EDITABLE = 'textarea, select, input:not([type="button"]):not([type="checkbox"]):not([type="radio"]), [contenteditable]:not([contenteditable="false"])';
var shown2 = (selector) => {
  const element = document.querySelector(selector);
  return Boolean(element && !element.hidden);
};
function createPromoMoments(host, options) {
  const { slot, form } = options;
  let turn = 0;
  let remove;
  const asked = /* @__PURE__ */ new Set();
  let viewing;
  const typing = () => {
    const focused = document.activeElement;
    return Boolean(focused?.matches(EDITABLE) && !slot.contains(focused));
  };
  const welcome = options.welcome === false ? void 0 : createPromoWelcome(host, {
    form,
    labels: options.labels,
    signal: options.signal,
    afterMs: options.timings?.welcomeMs,
    ...options.welcome
  });
  const free = () => slot.isConnected && !document.hidden && !slot.childElementCount && !welcome?.showing() && !shown2("#upgrade") && !shown2("#account-panel") && !typing() && !options.busy?.();
  const draw = (item) => {
    const take = showPromo(slot, {
      item,
      form,
      labels: (typeof options.labels === "function" ? options.labels() : options.labels) ?? promoLabels(),
      onEvent: (event, view) => {
        host.promoEvent(item.id, event, form, ...view ? [view] : []);
        if (event === "visible")
          return;
        if (event !== "shown")
          queueMicrotask(() => {
            if (remove === take)
              remove = void 0;
            options.onChange?.(false);
          });
      },
      open: (url) => host.openExternalUrl(url)
    });
    remove = take;
    options.onChange?.(true);
  };
  const watch = createViewWatch({
    free,
    timings: options.timings,
    async ask(seenMs, isFree) {
      await welcome?.settled();
      const key = viewing;
      if (!isFree || key === void 0 || asked.has(key))
        return;
      const mine = turn;
      const answer = await host.askPromo(form, PROMO_VIEW_PLACEMENT, seenMs);
      if (answer.retryInMs)
        return answer;
      asked.add(key);
      if (answer.item && mine === turn && key === viewing && free())
        draw(answer.item);
      return answer;
    }
  });
  const dismiss = () => {
    turn++;
    viewing = void 0;
    watch.cancel();
    const take = remove;
    remove = void 0;
    if (take) {
      take();
      options.onChange?.(false);
    }
  };
  options.signal?.addEventListener("abort", dismiss, { once: true });
  welcome?.start();
  return {
    async done(placement) {
      if (!free())
        return false;
      const mine = ++turn;
      await welcome?.settled();
      if (mine !== turn || !free())
        return false;
      const { item } = await host.askPromo(form, placement).catch(() => ({}));
      if (!item || mine !== turn || !free())
        return false;
      draw(item);
      return true;
    },
    opened(key) {
      viewing = key;
      welcome?.start();
      if (asked.has(key))
        watch.cancel();
      else
        watch.opened();
    },
    closed() {
      viewing = void 0;
      watch.cancel();
    },
    dismiss
  };
}

// ../../../../../../../Workspace/yunfan-reco-1230/packages/kit-web/dist/demo.js
var TEXT = {
  zh: {
    purchase: { badge: "\u793A\u4F8B", hint: "\u8FD9\u662F\u5185\u7F6E\u793A\u4F8B\u7684\u7ED3\u679C\u3002\u5F00\u901A Pro \u540E\u53EF\u7528\u4E8E\u4F60\u81EA\u5DF1\u7684\u5185\u5BB9\u3002", action: "\u5F00\u901A Pro" },
    restore: { badge: "\u793A\u4F8B", hint: "\u8FD9\u662F\u5185\u7F6E\u793A\u4F8B\u7684\u7ED3\u679C\u3002\u767B\u5F55\u5DF2\u5F00\u901A Pro \u7684\u8D26\u53F7\u540E\u53EF\u7528\u4E8E\u4F60\u81EA\u5DF1\u7684\u5185\u5BB9\u3002", action: "\u767B\u5F55" },
    precomputed: "\u8FD9\u662F\u5185\u7F6E\u793A\u4F8B\u9884\u5148\u7B97\u597D\u7684\u7ED3\u679C\u3002"
  },
  en: {
    purchase: { badge: "Example", hint: "This is the result of the built-in example. Get Pro to run it on your own content.", action: "Get Pro" },
    restore: { badge: "Example", hint: "This is the result of the built-in example. Sign in to an account with Pro to run it on your own content.", action: "Sign in" },
    precomputed: "This is the stored result of the built-in example."
  }
};
function demoNoteText(options) {
  const table = TEXT[options.locale];
  const base = table[options.mode ?? "purchase"];
  const first = options.locale === "zh" ? "\u8FD9\u662F\u5185\u7F6E\u793A\u4F8B\u7684\u7ED3\u679C\u3002" : "This is the result of the built-in example.";
  const hint = options.precomputed ? table.precomputed + base.hint.slice(first.length) : base.hint;
  return { badge: base.badge, hint, action: base.action, ...options.text };
}
var NOTE_CLASS = "yunfan-demo-note";
function showDemoNote(slot, options) {
  clearDemoNote(slot);
  const text3 = demoNoteText(options);
  const doc = slot.ownerDocument;
  const note = doc.createElement("div");
  note.className = NOTE_CLASS;
  note.setAttribute("role", "note");
  note.dataset.demoNote = options.precomputed ? "precomputed" : "computed";
  const badge = doc.createElement("span");
  badge.className = "yunfan-demo-badge";
  badge.textContent = text3.badge;
  const hint = doc.createElement("span");
  hint.className = "yunfan-demo-hint";
  hint.textContent = text3.hint;
  note.append(badge, hint);
  if (options.onUpgrade && text3.action) {
    const action = doc.createElement("button");
    action.type = "button";
    action.className = "yunfan-demo-action";
    action.textContent = text3.action;
    action.addEventListener("click", () => options.onUpgrade?.());
    note.append(action);
  }
  slot.prepend(note);
  return () => note.remove();
}
function clearDemoNote(slot) {
  for (const old of slot.querySelectorAll(`:scope > .${NOTE_CLASS}`))
    old.remove();
}

// src/core/errors.ts
var InputError = class extends Error {
  code;
  vars;
  constructor(code, message, vars = {}) {
    super(message);
    this.name = "InputError";
    this.code = code;
    this.vars = vars;
  }
};

// src/core/values.ts
var CURRENCY = "HK\\$|NT\\$|US\\$|R\\$|CN\xA5|[\xA5$\u20AC\xA3\u20A9\u20B9\u20BD\u0E3F\u20AB]";
var CURRENCY_CODE = "USD|CNY|RMB|EUR|GBP|HKD|JPY|TWD|KRW|\u5143|\u5706|\u4EBA\u6C11\u5E01|\u7F8E\u5143";
var PREFIX_RE = new RegExp(`^(?:${CURRENCY}|USD|CNY|RMB|EUR|GBP|HKD|JPY|TWD|KRW)\\s*`, "i");
var SUFFIX_RE = new RegExp(`\\s*(?:${CURRENCY}|${CURRENCY_CODE})$`, "i");
var UNIT = { \u4E07: 1e4, \u4EBF: 1e8 };
var GROUPED_RE = /^(?:\d+|\d{1,3}(?:,\d{2,3})*,\d{3})(?:\.\d*)?$/;
var EU_GROUPED_RE = /^\d{1,3}(?:\.\d{3})+,\d+$/;
var BARE_FRACTION_RE = /^\.\d+$/;
var EXPONENT_RE = /^\d+(?:\.\d+)?e[+-]?\d+$/i;
var PLACEHOLDERS = /* @__PURE__ */ new Set([
  // pandas 默认的 na_values
  "#n/a",
  "#n/a n/a",
  "#na",
  "-1.#ind",
  "-1.#qnan",
  "-nan",
  "1.#ind",
  "1.#qnan",
  "<na>",
  "n/a",
  "na",
  "null",
  "nan",
  "none",
  // Excel 错误值
  "#value!",
  "#ref!",
  "#div/0!",
  "#name?",
  "#num!",
  "#null!",
  // 手工表和统计表里常见的
  "-",
  "--",
  "\u2014",
  "\u2014\u2014",
  "/",
  "\\n",
  "\u2026",
  "\u2026\u2026",
  "\u65E0",
  "\u6682\u65E0",
  "\u7A7A",
  "\u672A\u77E5",
  "\u4E0D\u8BE6",
  "nil",
  "tbd"
]);
function isBlank(value) {
  return value === null || value === void 0 || typeof value === "string" && value.trim() === "";
}
function isPlaceholder(value) {
  return typeof value === "string" && PLACEHOLDERS.has(value.trim().toLowerCase());
}
var toHalfWidth = (s) => s.replace(/[０-９．，％＋－（）￥＄]/g, (ch) => ch === "\uFFE5" ? "\xA5" : ch === "\uFF04" ? "$" : String.fromCharCode(ch.charCodeAt(0) - 65248)).replace(/−/g, "-");
function parseNumericLike(val, allowCurrency = true) {
  const none = { num: null, isCurrency: false };
  if (val === null || val === void 0 || typeof val === "boolean") return none;
  if (typeof val === "number") return Number.isFinite(val) ? { num: val, isCurrency: false } : none;
  let s = toHalfWidth(val).trim();
  if (!s || s.length > 40 || !/\d/.test(s)) return none;
  let negative = false;
  const paren = /^\((.*)\)$/.exec(s);
  if (paren) {
    negative = true;
    s = paren[1].trim();
  }
  let isCurrency = false;
  const takeSign = () => {
    const sign = /^[+-]\s*/.exec(s);
    if (!sign) return true;
    if (negative) return false;
    negative = sign[0][0] === "-";
    s = s.slice(sign[0].length);
    return true;
  };
  const strip = (re) => {
    const next = s.replace(re, "");
    if (next !== s) {
      isCurrency = true;
      s = next;
    }
  };
  if (!takeSign()) return none;
  strip(PREFIX_RE);
  if (isCurrency && /^[+-]/.test(s) && !takeSign()) return none;
  strip(SUFFIX_RE);
  if (!allowCurrency && isCurrency) return { num: null, isCurrency: true };
  if (/\d-$/.test(s) && !negative) {
    negative = true;
    s = s.slice(0, -1);
  }
  let scale = 1;
  const last = s.at(-1);
  if (last === "%" || last === "\u2030") {
    scale = last === "%" ? 0.01 : 1e-3;
    s = s.slice(0, -1).trim();
  } else if (UNIT[last]) {
    scale = UNIT[last];
    s = s.slice(0, -1).trim();
  }
  s = s.replace(/[\u00a0\u202f](?=\d{3}(?:\D|$))/g, ",");
  let digits;
  if (GROUPED_RE.test(s)) digits = s.replaceAll(",", "");
  else if (EU_GROUPED_RE.test(s)) digits = s.replaceAll(".", "").replace(",", ".");
  else if (BARE_FRACTION_RE.test(s) || EXPONENT_RE.test(s)) digits = s;
  else return { num: null, isCurrency };
  const n = Number(digits);
  if (!Number.isFinite(n)) return { num: null, isCurrency };
  const scaled = scale === 1 ? n : Number((n * scale).toPrecision(15));
  return { num: negative ? -scaled : scaled, isCurrency };
}
var pad = (n, width = 2) => String(n).padStart(width, "0");
function isoDate(y, m, d, time) {
  if (y < 1e3 || y > 9999 || m < 1 || m > 12 || d < 1 || d > new Date(Date.UTC(y, m, 0)).getUTCDate()) return null;
  return `${pad(y, 4)}-${pad(m)}-${pad(d)}${time ? ` ${time}` : ""}`;
}
var fullYear = (y) => y.length > 2 ? Number(y) : Number(y) + (Number(y) < 30 ? 2e3 : 1900);
var MONTHS = ["jan", "feb", "mar", "apr", "may", "jun", "jul", "aug", "sep", "oct", "nov", "dec"];
var TIME = "(?:[T\\s]+(?:(\u4E0A\u5348|\u4E0B\u5348)\\s*)?(\\d{1,2})[:\u65F6](\\d{1,2})(?:[:\u5206](\\d{1,2})(?:\\.\\d+)?\u79D2?)?\\s*(am|pm)?\\s*(?:Z|[+-]\\d{2}:?\\d{2})?)?";
var YMD_RE = new RegExp(`^(\\d{4})\\s*[-/.\u5E74]\\s*(\\d{1,2})\\s*[-/.\u6708]\\s*(\\d{1,2})\\s*\u65E5?(?:\\s*(?:\u661F\u671F|\u5468)[\u4E00\u4E8C\u4E09\u56DB\u4E94\u516D\u65E5\u5929])?${TIME}$`, "i");
var NUMERIC_RE = new RegExp(`^(\\d{1,2})([-/.])(\\d{1,2})\\2(\\d{4}|\\d{2})${TIME}$`, "i");
var DAY_MONTH_RE = new RegExp(`^(\\d{1,2})(?:st|nd|rd|th)?[\\s-]+([a-z]{3,9})\\.?,?[\\s-]+(\\d{4}|\\d{2})${TIME}$`, "i");
var MONTH_DAY_RE = new RegExp(`^([a-z]{3,9})\\.?\\s+(\\d{1,2})(?:st|nd|rd|th)?,?\\s+(\\d{4})${TIME}$`, "i");
function clock(parts) {
  const [half, h, min, sec, ampm] = parts;
  if (h === void 0) return void 0;
  let hour = Number(h);
  const pm = half === "\u4E0B\u5348" || ampm?.toLowerCase() === "pm";
  if (pm && hour < 12) hour += 12;
  if ((half === "\u4E0A\u5348" || ampm?.toLowerCase() === "am") && hour === 12) hour = 0;
  if (hour > 23 || Number(min) > 59 || Number(sec ?? 0) > 59) return null;
  const text3 = `${pad(hour)}:${pad(Number(min))}:${pad(Number(sec ?? 0))}`;
  return text3 === "00:00:00" ? void 0 : text3;
}
function parseDateLike(value, dayFirst = false) {
  if (typeof value !== "string") return null;
  const s = value.trim();
  if (s.length < 6 || s.length > 40 || !/\d/.test(s)) return null;
  let m = YMD_RE.exec(s);
  if (m) {
    const time = clock(m.slice(4));
    return time === null ? null : isoDate(Number(m[1]), Number(m[2]), Number(m[3]), time);
  }
  m = NUMERIC_RE.exec(s);
  if (m) {
    const time = clock(m.slice(5));
    const [a, b] = [Number(m[1]), Number(m[3])];
    const [month, day2] = dayFirst || a > 12 ? [b, a] : [a, b];
    return time === null ? null : isoDate(fullYear(m[4]), month, day2, time);
  }
  m = DAY_MONTH_RE.exec(s);
  if (m) {
    const time = clock(m.slice(4));
    return time === null ? null : isoDate(fullYear(m[3]), MONTHS.indexOf(m[2].slice(0, 3).toLowerCase()) + 1, Number(m[1]), time);
  }
  m = MONTH_DAY_RE.exec(s);
  if (m) {
    const time = clock(m.slice(4));
    return time === null ? null : isoDate(Number(m[3]), MONTHS.indexOf(m[1].slice(0, 3).toLowerCase()) + 1, Number(m[2]), time);
  }
  return null;
}
function excelRound(n, digits = 0) {
  if (!Number.isFinite(n)) return n;
  const d = Math.max(-15, Math.min(15, Math.trunc(digits)));
  const [mantissa, exponent = "0"] = String(Math.abs(n)).split("e");
  const scaled = Math.round(Number(`${mantissa}e${Number(exponent) + d}`));
  const [m2, e2 = "0"] = String(scaled).split("e");
  return Math.sign(n) * Number(`${m2}e${Number(e2) - d}`) || 0;
}

// src/core/expression.ts
var toNum = (v) => typeof v === "boolean" ? Number(v) : parseNumericLike(v ?? null, true).num;
var tidy = (n) => Number.isFinite(n) ? Number(n.toPrecision(15)) : null;
var text2 = (v) => v === null || v === void 0 ? "" : String(v);
var truthy = (v) => v === true || typeof v === "number" && v !== 0 || typeof v === "string" && v !== "" && v.toLowerCase() !== "false";
var onText = (fn) => (args) => isBlank(args[0]) ? null : fn(text2(args[0]), args);
var onNumber = (fn) => (args) => {
  const n = toNum(args[0]);
  return n === null ? null : tidy(fn(n, args));
};
var onDate = (fn) => (args) => {
  const iso = parseDateLike(args[0]);
  return iso === null ? null : fn(iso);
};
var onNumbers = (fn) => (args) => {
  const ns = args.map(toNum).filter((n) => n !== null);
  return ns.length ? tidy(fn(ns)) : null;
};
var count = (v, fallback) => Math.max(0, Math.trunc(toNum(v) ?? fallback));
var day = (iso) => Date.parse(`${iso.slice(0, 10)}T00:00:00Z`) / 864e5;
var FUNCTIONS = {
  round: [1, 2, onNumber((n, a) => excelRound(n, toNum(a[1]) ?? 0))],
  floor: [1, 1, onNumber(Math.floor)],
  ceil: [1, 1, onNumber(Math.ceil)],
  int: [1, 1, onNumber(Math.floor)],
  abs: [1, 1, onNumber(Math.abs)],
  min: [1, 99, onNumbers((ns) => Math.min(...ns))],
  max: [1, 99, onNumbers((ns) => Math.max(...ns))],
  number: [1, 1, (a) => toNum(a[0])],
  upper: [1, 1, onText((s) => s.toUpperCase())],
  lower: [1, 1, onText((s) => s.toLowerCase())],
  trim: [1, 1, onText((s) => s.trim())],
  left: [1, 2, onText((s, a) => [...s].slice(0, count(a[1], 1)).join(""))],
  right: [1, 2, onText((s, a) => {
    const n = count(a[1], 1);
    return n ? [...s].slice(-n).join("") : "";
  })],
  mid: [3, 3, onText((s, a) => {
    const from = Math.max(0, count(a[1], 1) - 1);
    return [...s].slice(from, from + count(a[2], 0)).join("");
  })],
  len: [1, 1, (a) => [...text2(a[0])].length],
  replace: [3, 3, onText((s, a) => text2(a[1]) ? s.replaceAll(text2(a[1]), text2(a[2])) : s)],
  contains: [2, 2, (a) => text2(a[0]).toLowerCase().includes(text2(a[1]).toLowerCase())],
  concat: [1, 99, (a) => a.map(text2).join("")],
  coalesce: [1, 99, (a) => a.find((v) => !isBlank(v)) ?? null],
  isblank: [1, 1, (a) => isBlank(a[0])],
  not: [1, 1, (a) => !truthy(a[0])],
  if: [2, 3, (a) => truthy(a[0]) ? a[1] : a[2] ?? null],
  date: [1, 1, onDate((iso) => iso.slice(0, 10))],
  year: [1, 1, onDate((iso) => Number(iso.slice(0, 4)))],
  month: [1, 1, onDate((iso) => Number(iso.slice(5, 7)))],
  day: [1, 1, onDate((iso) => Number(iso.slice(8, 10)))],
  quarter: [1, 1, onDate((iso) => Math.ceil(Number(iso.slice(5, 7)) / 3))],
  yearmonth: [1, 1, onDate((iso) => iso.slice(0, 7))],
  datediff: [2, 2, (a) => {
    const [x, y] = [parseDateLike(a[0]), parseDateLike(a[1])];
    return x && y ? day(x) - day(y) : null;
  }]
};
var FUNCTION_NAMES = Object.keys(FUNCTIONS);

// src/core/pii.ts
var NAME_PART_RE = /email|phone|mobile|passport|password|passwd|idcard|address|apikey|creditcard|bankcard|bankaccount|nationalid|ipaddr/;
var NAME_WORD_RE = /(?:^|_)(?:mail|tel|ssn|pwd|secret|token|iban|cvv|sfz|(?:id|card|account|acct|identity)_?(?:no|num|number))(?:_|$)/;
var NAME_CJK_RE = /手机|电话|联系方式|邮箱|电子邮件|身份证|证件号|护照|银行卡|卡号|银行账|账号|帐号|密码|密钥|令牌|社保号|住址|地址/;
var MEASURE_WORD_RE = /(?:^|_)(?:count|cnt|qty|quantity|amount|amt|total|revenue|sales|cost|price|rate|ratio|pct|percent|fee|opens|clicks|orders|score|volume|usage|minutes|duration)(?:_|$)/;
var MEASURE_CJK_RE = /销量|数量|金额|次数|费用|话费|总额|占比|比率|价格|销售额/;
var PERSON_RE = /^(?:姓名|名字|真实姓名)$|(?:联系人|收件人|收货人|客户|顾客|患者|病人|学生|会员|用户|持卡人|开户人|乘客)姓名|^(?:联系人|收件人|收货人|持卡人|开户人|监护人)$/;
var PERSON_WORD_RE = /(?:^|_)(?:(?:first|last|full|middle|maiden|patient|passenger|contact|recipient|student|cardholder)_?name|surname)(?:_|$)/;
var BIRTH_RE = /出生日期|出生年月|生日/;
var BIRTH_WORD_RE = /(?:^|_)(?:dob|birth_?(?:date|day)|date_of_birth)(?:_|$)/;
var CREDENTIAL_RE = /password|passwd|pwd|secret|token|api_?key|密码|密钥|令牌/i;
var EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
var EMBEDDED_EMAIL_RE = /[^\s@,;<>()]+@[^\s@,;<>()]+\.[A-Za-z]{2,}/g;
var FORMATTED_PHONE_RE = /^(?:\+\d{8,15}|(?:\+\d{1,3}[\s.-]?)?(?:\(\d{3}\)\s?|\d{3}[\s.-])\d{3,4}[\s.-]\d{4})$/;
var CN_MOBILE_RE = /^(?:\+?86[\s-]?)?1[3-9]\d[\s-]?\d{4}[\s-]?\d{4}$/;
var CN_ID_RE = /^\d{6}(?:19|20)\d\d(?:0[1-9]|1[0-2])(?:0[1-9]|[12]\d|3[01])\d{3}[\dXx]$/;
var SSN_RE = /^\d{3}-\d{2}-\d{4}$/;
var IBAN_RE = /^[A-Z]{2}\d{2}(?: ?[A-Z0-9]{4}){2,7}(?: ?[A-Z0-9]{1,3})?$/;
var EMBEDDED_NUMBER_RE = /(?<![\d.])(?:1[3-9]\d[ -]?\d{4}[ -]?\d{4}|\d{6}(?:19|20)\d\d(?:0[1-9]|1[0-2])(?:0[1-9]|[12]\d|3[01])\d{3}[\dXx]|\d(?:[ -]?\d){12,18})(?![\d.])/g;
function words(name) {
  return name.replace(/([a-z0-9])([A-Z])/g, "$1_$2").toLowerCase().replace(/[^a-z0-9]+/g, "_");
}
function isMeasureName(name) {
  return MEASURE_WORD_RE.test(words(name)) || MEASURE_CJK_RE.test(name);
}
function isPiiName(name) {
  if (isMeasureName(name)) return false;
  const w = words(name);
  return NAME_PART_RE.test(w.replaceAll("_", "")) || NAME_WORD_RE.test(w) || NAME_CJK_RE.test(name) || isPersonName(name) || BIRTH_RE.test(name) || BIRTH_WORD_RE.test(w);
}
var isPersonName = (column) => PERSON_RE.test(column.trim()) || PERSON_WORD_RE.test(words(column));
function isIban(value) {
  if (!IBAN_RE.test(value)) return false;
  const s = value.replaceAll(" ", "");
  let rest = 0;
  for (const ch of s.slice(4) + s.slice(0, 4)) rest = Number(`${rest}${parseInt(ch, 36)}`) % 97;
  return rest === 1;
}
function isBankCard(value) {
  if (!/^\d(?:[ -]?\d){12,18}$/.test(value)) return false;
  const digits = value.replace(/[ -]/g, "");
  if (!/^[3-6]/.test(digits)) return false;
  if (/^62\d{14,17}$/.test(digits)) return true;
  let sum = 0;
  for (let i = 0; i < digits.length; i++) {
    const d = Number(digits[digits.length - 1 - i]);
    sum += i % 2 === 0 ? d : d > 4 ? d * 2 - 9 : d * 2;
  }
  return sum % 10 === 0;
}
function looksPersonal(value, measure) {
  if (EMAIL_RE.test(value) || FORMATTED_PHONE_RE.test(value) || SSN_RE.test(value) || isIban(value)) return true;
  return !measure && (CN_MOBILE_RE.test(value) || CN_ID_RE.test(value) || isBankCard(value));
}
function isPiiColumn(name, values) {
  if (isPiiName(name)) return true;
  const measure = isMeasureName(name);
  let seen = 0;
  let hits = 0;
  for (const value of values) {
    if (value === null || value === void 0 || typeof value === "boolean") continue;
    const text3 = String(value).trim();
    if (!text3) continue;
    if (looksPersonal(text3, measure)) hits++;
    if (++seen >= 200) break;
  }
  return seen > 0 && hits * 2 >= seen;
}
function piiColumns(columns, rows) {
  return new Set(columns.filter((col) => isPiiColumn(col, rows.map((row) => row[col]))));
}
function maskPiiValue(value, column = "") {
  if (CREDENTIAL_RE.test(column)) return "***";
  if (EMAIL_RE.test(value)) {
    const [local, domain] = value.split("@");
    return `${local.slice(0, 1)}***@${domain}`;
  }
  if (isPersonName(column)) return `${[...value][0]}**`;
  if (value.length <= 6) return "***";
  return `${value.slice(0, 2)}***${value.slice(-2)}`;
}
function maskStrayPii(value, column) {
  const text3 = value.trim();
  if (looksPersonal(text3, isMeasureName(column))) return maskPiiValue(text3);
  const masked = value.replace(EMBEDDED_EMAIL_RE, (email) => maskPiiValue(email));
  return masked.replace(EMBEDDED_NUMBER_RE, (digits) => digits.length === text3.length || !looksPersonal(digits, false) ? digits : maskPiiValue(digits));
}
function maskRows(rows, pii) {
  return rows.map(
    (row) => Object.fromEntries(
      Object.entries(row).map(([col, value]) => {
        if (value === null || typeof value === "boolean") return [col, value];
        if (pii.has(col)) return [col, String(value).trim() === "" ? value : maskPiiValue(String(value).trim(), col)];
        if (typeof value !== "string") return [col, value];
        return [col, maskStrayPii(value, col)];
      })
    )
  );
}

// src/core/chart-svg.ts
var PALETTE = {
  light: { bg: "#ffffff", fg: "#1f2328", muted: "#5b6470", grid: "#e6e9ef", accent: "#2563eb", alt: "#b45309" },
  dark: { bg: "#161b22", fg: "#e6edf3", muted: "#9aa4b0", grid: "#2a313c", accent: "#58a6ff", alt: "#f59e0b" }
};
function recolorChart(svg, theme) {
  if (theme === "light") return svg;
  const map = new Map(Object.entries(PALETTE.light).map(([k, from]) => [from, PALETTE.dark[k]]));
  return svg.replace(/(fill|stroke)="(#[0-9a-f]{6})"/g, (all, attr, color) => map.has(color) ? `${attr}="${map.get(color)}"` : all);
}

// src/core/delimited.ts
var import_papaparse = __toESM(require_papaparse_min(), 1);

// src/core/grid.ts
function normalizeColumns(rawHeaders) {
  const used = /* @__PURE__ */ new Set();
  const taken = new Set(rawHeaders.map((h) => h.trim()));
  return rawHeaders.map((h, i) => {
    const base = h.replace(/\s+/g, " ").trim() || `column_${i + 1}`;
    let name = base;
    for (let n = 2; used.has(name) || name !== base && taken.has(name); n++) name = `${base}_${n}`;
    used.add(name);
    return name;
  });
}
var isText = (v) => typeof v === "string" && !isBlank(v);
var filled = (row) => row.cells.reduce((n, v) => n + (isBlank(v) ? 0 : 1), 0);
var isNumeral = (v) => typeof v === "number" || typeof v === "string" && /^[+-]?[\d,]*\.?\d+%?$/.test(v.trim());
var isYear = (v) => /^(?:19|20)\d\d$/.test(String(v ?? "").trim());
var isLabel = (v) => isText(v) && !isNumeral(v) && parseDateLike(v) === null || isYear(v);
var NOTE_ROW_RE = /^[（(]?\s*(?:注|备注|附注|说明|数据来源|资料来源|来源|制表|单位|notes?|sources?|\*)\s*[)）]?\s*(?:\d+\s*)?[:：.、．]?/i;
var TOTAL_ROW_RE = /^(?:合\s*计|总\s*计|小\s*计|共\s*计|grand\s+total|sub-?total|total)\s*[:：]?$/i;
function guessHeader(rows) {
  const sample = rows.slice(0, 200);
  const counts = sample.map(filled);
  const tally = /* @__PURE__ */ new Map();
  for (const n of counts) tally.set(n, (tally.get(n) ?? 0) + 1);
  let modal = [...tally.entries()].sort((a, b) => b[1] - a[1] || b[0] - a[0])[0]?.[0] ?? 0;
  if (modal <= 1) modal = Math.max(1, ...sample.slice(0, 60).filter((r) => r.cells.filter(isLabel).length === filled(r)).map(filled).filter((n) => n >= 3));
  if (modal <= 1 || counts[0] >= modal - (modal > 3 ? 1 : 0)) return 0;
  for (let i = 0; i < Math.min(sample.length, 60); i++) {
    if (counts[i] < 2 || counts[i] <= modal * 0.5) continue;
    const labels = sample[i].cells.filter(isLabel).length;
    if (labels >= counts[i] * (modal > 3 ? 0.5 : 1)) return i;
    const above = sample[i - 1];
    return above && filled(above) >= 2 && above.cells.filter(isLabel).length === filled(above) ? i - 1 : 0;
  }
  return 0;
}
function headerDepth(rows, headerIdx, merges) {
  const top = rows[headerIdx];
  const own = merges.filter((m) => m.top === top.index);
  const tall = Math.max(0, ...own.map((m) => m.bottom - m.top));
  let depth = 1;
  while (depth < 4) {
    const next = rows[headerIdx + depth];
    if (!next || next.index > top.index + tall || next.cells.filter(isLabel).length < filled(next) * 0.5) break;
    depth++;
  }
  const wide = own.some((m) => m.right > m.left);
  while (wide && depth < 4) {
    const next = rows[headerIdx + depth];
    if (!next) break;
    const labels = next.cells.filter(isLabel).length;
    const under = own.some((m) => m.right > m.left && next.cells.slice(m.left, m.right + 1).some((v) => !isBlank(v)));
    if (depth > 1 || !under || labels < filled(next)) break;
    depth++;
  }
  return Math.min(depth, 4, rows.length - headerIdx);
}
function headerTop(rows, headerIdx, merges) {
  const width = Math.max(...rows.slice(headerIdx, headerIdx + 20).map((r) => r.cells.length));
  let top = headerIdx;
  while (top > 0 && headerIdx - top < 3) {
    const above = rows[top - 1];
    const own = merges.filter((m) => m.top === above.index);
    const reaches = own.some((m) => m.bottom >= rows[top].index && m.right - m.left + 1 < width);
    const groups = filled(above) > 1 && own.some((m) => m.right > m.left && m.right - m.left + 1 < width - 1);
    if (!reaches && !groups) break;
    top--;
  }
  return top;
}
var headerText = (v) => isBlank(v) ? "" : String(v).replace(/\s+/g, " ").trim();
function layOutTable(allRows, options = {}) {
  const merges = options.merges ?? [];
  const rows = allRows.filter((r) => filled(r) > 0);
  const notes = [];
  const empty = { columns: [], rows: [], headerRow: 0, sourceRows: [], sourceCols: [], notes };
  if (rows.length === 0) return empty;
  let headerIdx;
  let depth = 1;
  if (options.headerRow === void 0) {
    headerIdx = guessHeader(rows);
    depth = headerDepth(rows, headerIdx, merges);
    const top = headerTop(rows, headerIdx, merges);
    depth += headerIdx - top;
    headerIdx = top;
  } else if (options.headerRow === 0) {
    headerIdx = -1;
  } else {
    headerIdx = rows.findIndex((r) => r.index === options.headerRow - 1);
    if (headerIdx < 0) throw new InputError("headerRow", `Row ${options.headerRow} is empty or outside the table, so it cannot be the header row.`, { row: String(options.headerRow) });
  }
  if (headerIdx > 0) {
    notes.push({ code: "TITLE_ROWS_SKIPPED", vars: { count: headerIdx, row: rows[headerIdx].index + 1 }, message: `Skipped ${headerIdx} title row(s); the header is row ${rows[headerIdx].index + 1}.` });
  }
  const headerRows = headerIdx < 0 ? [] : rows.slice(headerIdx, headerIdx + depth);
  let body = rows.slice(headerIdx < 0 ? 0 : headerIdx + depth);
  let end = body.length;
  while (end > 0 && filled(body[end - 1]) === 1 && NOTE_ROW_RE.test(headerText(body[end - 1].cells.find((v) => !isBlank(v))))) end--;
  if (end < body.length && end > 0) {
    notes.push({ code: "FOOTNOTES_SKIPPED", vars: { count: body.length - end }, message: `Skipped ${body.length - end} footnote row(s) below the table.` });
    body = body.slice(0, end);
  }
  if (merges.length && body.length) {
    const byIndex = new Map(body.map((r) => [r.index, r]));
    let filledCells = 0;
    for (const m of merges) {
      if (m.bottom === m.top || !byIndex.has(m.top)) continue;
      const value = byIndex.get(m.top).cells[m.left];
      if (!isText(value)) continue;
      for (let r = m.top + 1; r <= m.bottom; r++) {
        const row = byIndex.get(r);
        if (!row || !isBlank(row.cells[m.left])) continue;
        row.cells[m.left] = value;
        filledCells++;
      }
    }
    if (filledCells) notes.push({ code: "MERGED_CELLS_FILLED", vars: { count: filledCells }, message: `Filled ${filledCells} cell(s) from merged labels above them.` });
  }
  let width = 0;
  for (const r of headerRows) width = Math.max(width, r.cells.length);
  for (const r of body) width = Math.max(width, r.cells.length);
  const used = new Array(width).fill(false);
  for (const list3 of [headerRows, body]) for (const r of list3) for (let c = 0; c < r.cells.length; c++) if (!used[c] && !isBlank(r.cells[c])) used[c] = true;
  const sourceCols = used.flatMap((u, c) => u ? [c] : []);
  const headers = sourceCols.map((c) => {
    const parts = [];
    headerRows.forEach((row, level) => {
      let text3 = headerText(row.cells[c]);
      if (!text3 && level < headerRows.length - 1) {
        const over = merges.find((m) => m.top === row.index && m.left <= c && m.right >= c);
        if (over) text3 = headerText(row.cells[over.left]);
      }
      if (text3 && parts.at(-1) !== text3) parts.push(text3);
    });
    return parts.join("_");
  });
  if (headerRows.length > 1) {
    notes.push({ code: "HEADER_ROWS_JOINED", vars: { count: headerRows.length }, message: `Joined a ${headerRows.length}-row header into single column names.` });
  }
  const columns = normalizeColumns(headers.map((h, i) => h || `column_${sourceCols[i] + 1}`));
  const first = headerRows[0]?.cells ?? [];
  if (headerRows.length === 1 && body.length > 0 && sourceCols.length > 1 && (!first.some(isLabel) || first.some((v) => parseDateLike(v) !== null) && first.some((v) => isNumeral(v) && !isYear(v)))) {
    notes.push({ code: "HEADER_LOOKS_LIKE_DATA", vars: { row: headerRows[0].index + 1 }, message: `Row ${headerRows[0].index + 1} was used as the header but looks like data. Set headerRow to 0 if the table has no header.` });
  }
  const records = body.map((r) => {
    const record = {};
    for (let i = 0; i < columns.length; i++) record[columns[i]] = r.cells[sourceCols[i]] ?? null;
    return record;
  });
  const totals = body.flatMap((r, i) => TOTAL_ROW_RE.test(headerText(r.cells.find((v) => !isBlank(v)))) ? [i + 1] : []);
  if (totals.length && body.length > totals.length) {
    notes.push({
      code: "TOTAL_ROWS",
      vars: { count: totals.length, rows: totals.slice(0, 5).join(", ") },
      message: `${totals.length} row(s) look like totals (data row ${totals.slice(0, 5).join(", ")}): sums over the whole column count them twice.`
    });
  }
  return {
    columns,
    rows: records,
    headerRow: headerIdx < 0 ? 0 : headerRows.at(-1).index + 1,
    sourceRows: body.map((r) => r.index),
    sourceCols,
    notes
  };
}

// src/core/delimited.ts
var NUMBER_RE = /^[+-]?(?:\d+\.?\d*|\.\d+)$/;
var SCIENTIFIC_RE = /^[+-]?\d+(?:\.\d+)?[eE][+-]?\d+$/;
var PADDED_RE = /^[+-]?0\d/;
var BOOLEAN_RE = /^(?:true|false)$/i;
function coerceColumn(values) {
  let numbers = 0;
  let scientific = 0;
  let booleans = 0;
  let present = 0;
  for (const value of values) {
    if (typeof value !== "string") continue;
    const s = value.trim();
    if (s === "" || isPlaceholder(s)) continue;
    present++;
    if (NUMBER_RE.test(s)) {
      if (PADDED_RE.test(s) || /^[+-]?\d+$/.test(s) && s.replace(/^[+-]/, "").length > 15) return values.map(blankToNull);
      numbers++;
    } else if (SCIENTIFIC_RE.test(s)) scientific++;
    else if (BOOLEAN_RE.test(s)) booleans++;
  }
  if (present > 0 && booleans === present) return values.map((v) => typeof v === "string" && BOOLEAN_RE.test(v.trim()) ? v.trim().toLowerCase() === "true" : blankToNull(v));
  const allNumbers = numbers + scientific === present;
  if (numbers + (allNumbers ? scientific : 0) < present * 0.5) return values.map(blankToNull);
  return values.map((v) => {
    if (typeof v !== "string") return v;
    const s = v.trim();
    return NUMBER_RE.test(s) || allNumbers && SCIENTIFIC_RE.test(s) ? Number(s) : blankToNull(v);
  });
}
var blankToNull = (v) => isBlank(v) ? null : v;
function withoutQuoting(quoted, body, delimiter) {
  const plain = import_papaparse.default.parse(body, { delimiter, quoteChar: "\0", skipEmptyLines: false });
  const widths = /* @__PURE__ */ new Map();
  let lines = 0;
  for (const row of plain.data) {
    if (row.length === 1 && !row[0]?.trim()) continue;
    lines++;
    widths.set(row.length, (widths.get(row.length) ?? 0) + 1);
  }
  const [width, count2] = [...widths].sort((a, b) => b[1] - a[1])[0] ?? [0, 0];
  if (width < 2 || count2 < lines * 0.95) return null;
  const swallowed = quoted.data.some((row) => row.some((cell) => cell.includes("\n") && cell.split("\n").some((line2) => line2.split(delimiter).length >= width)));
  if (!swallowed && widths.size !== 1) return null;
  for (const row of plain.data) row.forEach((cell, i) => row[i] = cell.replace(/^"(.*)"$/, "$1").replaceAll('""', '"'));
  return { ...plain, errors: [] };
}
function parseDelimitedText(text3, delimiter, name = "dataset", options = {}) {
  let body = text3.replace(/^\uFEFF/, "");
  let sep = delimiter;
  const declared = /^"?sep=(.)"?\r?\n/i.exec(body);
  if (declared) {
    sep = declared[1];
    body = body.slice(declared[0].length);
  }
  const config = { ...sep && { delimiter: sep }, delimitersToGuess: [",", "	", ";", "|"], skipEmptyLines: false };
  let result = import_papaparse.default.parse(body, config);
  if (result.errors.some((e) => e.type === "Quotes")) result = withoutQuoting(result, body, result.meta.delimiter) ?? result;
  const used = result.meta.delimiter;
  const format = used === "	" ? "tsv" : "csv";
  const offset = declared ? 1 : 0;
  const grid = result.data.map((cells, i) => ({ index: i + offset, cells }));
  const table = layOutTable(grid, options);
  for (const column of table.columns) {
    const values = coerceColumn(table.rows.map((r) => r[column] ?? null));
    table.rows.forEach((r, i) => {
      r[column] = values[i];
    });
  }
  const unclosed = result.errors.find((e) => e.code === "MissingQuotes") ?? result.errors.find((e) => e.type === "Quotes");
  if (unclosed) {
    table.notes.push({
      code: "UNCLOSED_QUOTE",
      vars: { row: (unclosed.row ?? 0) + 1 + offset },
      message: `A quoted cell that starts near row ${(unclosed.row ?? 0) + 1 + offset} has unbalanced quotes; rows after it may have been swallowed.`
    });
  }
  return {
    name,
    format,
    columns: table.columns,
    rows: table.rows,
    ...used !== "," && used !== "	" && { delimiter: used },
    ...table.headerRow !== 1 && { headerRow: table.headerRow },
    ...table.notes.length > 0 && { notes: table.notes }
  };
}

// src/core/describe.ts
var ALERTS = {
  SILENT_ROW_DROP: ["\u5C11\u4E86 {count} \u884C\uFF08\u539F\u6765 {before} \u884C\uFF0C\u5360 {percent}%\uFF09", "{count} of {before} rows removed ({percent}%)"],
  JOIN_FAN_OUT: ["\u5173\u8054\u540E\u884C\u6570\u53D8\u591A\uFF1A{before} \u884C\u53D8\u6210 {after} \u884C\uFF08{ratio} \u500D\uFF09\u3002\u5173\u8054\u8868\u7684\u201C{key}\u201D\u6709\u91CD\u590D\uFF1A{keys}", "Rows multiplied from {before} to {after} ({ratio}\xD7): \u201C{key}\u201D repeats in the lookup table ({keys})"],
  NULL_KEY_JOIN_LOSS: ["\u5173\u8054\u5217\u6709\u7A7A\u683C\u5B50\uFF08\u4E3B\u8868 {left} \u884C\uFF0C\u5173\u8054\u8868 {right} \u884C\uFF09\uFF0C\u8FD9\u4E9B\u884C\u5173\u8054\u4E0D\u4E0A", "Empty join keys (primary {left}, lookup {right}); those rows cannot match"],
  ORPHAN_KEYS: ["\u4E3B\u8868\u6709 {count} \u884C\uFF08\u5171 {before} \u884C\uFF09\u5728\u5173\u8054\u8868\u91CC\u627E\u4E0D\u5230\uFF0C\u5173\u8054\u8FC7\u6765\u7684\u5217\u662F\u7A7A\u7684", "{count} of {before} primary rows have no match; the joined columns stay empty there"],
  KEY_FORMAT_MISMATCH: ["\u6709 {count} \u884C\u53EA\u5DEE\u5199\u6CD5\u5C31\u80FD\u5BF9\u4E0A\uFF08\u524D\u5BFC\u96F6\u3001\u5927\u5C0F\u5199\u3001\u7A7A\u683C\u3001\u6A2A\u7EBF\u6216\u5168\u89D2\u5B57\u7B26\u4E0D\u540C\uFF09\uFF0C\u5148\u628A\u5173\u8054\u5217\u7EDF\u4E00", "{count} rows would match if keys were written the same way (leading zeros, case, spaces, hyphens, full-width)"],
  SUM_CONSERVATION_DRIFT: ["\u201C{column}\u201D\u7684\u5408\u8BA1\u53D8\u4E86\uFF1A{before} \u2192 {after}\uFF08{delta}\uFF09", "Total of \u201C{column}\u201D changed: {before} \u2192 {after} ({delta})"],
  INVALID_CAST_COERCION: ["\u6709 {count} \u4E2A\u503C\u8F6C\u6362\u4E0D\u4E86\uFF0C{mode}", "{count} values could not be converted and were {mode}"],
  NON_NUMERIC_IGNORED: ["\u201C{column}\u201D\u6709 {count} \u4E2A\u503C\u4E0D\u662F\u6570\u5B57\u6216\u65E5\u671F\uFF0C\u6CA1\u6709\u8BA1\u5165", "{count} values in \u201C{column}\u201D are not numbers or dates and were left out"],
  AMBIGUOUS_DATES: ["\u201C{column}\u201D\u7684\u65E5\u671F\u5206\u4E0D\u6E05\u6708\u548C\u65E5\uFF08\u5982 3/4/2026\uFF09\uFF0C\u53EF\u4EE5\u7528 dayFirst \u6307\u5B9A", "Day and month are ambiguous in \u201C{column}\u201D (e.g. 3/4/2026); set dayFirst to choose"],
  FORMULAS_FROZEN: ["\u6709 {count} \u6761\u516C\u5F0F\u5F15\u7528\u7684\u884C\u3001\u5217\u6216\u5DE5\u4F5C\u8868\u53D8\u4E86\uFF0C\u6539\u4E3A\u4FDD\u7559\u7B97\u597D\u7684\u503C", "{count} formulas pointed at rows, columns or sheets that moved; their values were kept instead"]
};
var CAST_MODE = { null: ["\u5DF2\u7559\u7A7A", "left blank"], zero: ["\u5DF2\u8BB0\u4E3A 0", "set to 0"], keep: ["\u4FDD\u7559\u539F\u6837", "kept as they were"] };
var NOTES = {
  ENCODING: ["\u6587\u4EF6\u7F16\u7801\u662F {encoding}\uFF0C\u5DF2\u8F6C\u6210 UTF-8", "Decoded from {encoding}"],
  TITLE_ROWS_SKIPPED: ["\u8DF3\u8FC7\u4E86\u8868\u5934\u4E0A\u65B9\u7684 {count} \u884C\u6807\u9898\uFF0C\u7B2C {row} \u884C\u662F\u8868\u5934", "Skipped {count} title row(s); the header is row {row}"],
  FOOTNOTES_SKIPPED: ["\u8DF3\u8FC7\u4E86\u8868\u683C\u4E0B\u65B9\u7684 {count} \u884C\u8BF4\u660E", "Skipped {count} footnote row(s) below the table"],
  MERGED_CELLS_FILLED: ["\u5408\u5E76\u5355\u5143\u683C\u91CC\u7684\u6587\u5B57\u5DF2\u8865\u5230 {count} \u4E2A\u683C\u5B50", "Filled {count} cells from merged labels"],
  HEADER_ROWS_JOINED: ["{count} \u884C\u8868\u5934\u5DF2\u5408\u6210\u4E00\u884C\u5217\u540D", "Joined a {count}-row header into one"],
  HEADER_LOOKS_LIKE_DATA: ["\u7B2C {row} \u884C\u5F53\u4E86\u8868\u5934\uFF0C\u4F46\u5B83\u770B\u8D77\u6765\u662F\u6570\u636E\u3002\u6CA1\u6709\u8868\u5934\u65F6\u628A\u201C\u8868\u5934\u884C\u201D\u586B 0", "Row {row} is used as the header but looks like data; set the header row to 0 if there is none"],
  TOTAL_ROWS: ["\u8868\u91CC\u6709 {count} \u884C\u5408\u8BA1\uFF08\u7B2C {rows} \u884C\uFF09\uFF0C\u6C42\u548C\u65F6\u4F1A\u91CD\u590D\u8BA1\u7B97", "{count} total row(s) in the data (row {rows}); sums will count them twice"],
  UNCLOSED_QUOTE: ["\u7B2C {row} \u884C\u9644\u8FD1\u7684\u5F15\u53F7\u4E0D\u6210\u5BF9\uFF0C\u540E\u9762\u7684\u5185\u5BB9\u53EF\u80FD\u88AB\u5E76\u8FDB\u4E86\u4E00\u683C", "Quotes near row {row} do not pair up; later rows may have been swallowed into one cell"],
  ERROR_CELLS: ["\u6709 {count} \u4E2A\u683C\u5B50\u662F Excel \u9519\u8BEF\u503C\uFF08\u5982 #N/A\uFF09", "{count} cells hold Excel errors such as #N/A"],
  OTHER_SHEETS: ["\u8BFB\u7684\u662F\u5DE5\u4F5C\u8868\u201C{sheet}\u201D\uFF0C\u6587\u4EF6\u91CC\u5171\u6709 {count} \u4E2A", "Read worksheet \u201C{sheet}\u201D, one of {count}"],
  MORE_TABLES: ["\u6587\u6863\u91CC\u6709 {count} \u5F20\u8868\uFF0C\u8BFB\u7684\u662F\u7B2C\u4E00\u5F20", "Read the first of {count} tables"],
  FORMULAS_FROZEN: ALERTS.FORMULAS_FROZEN,
  DUPLICATE_ROWS: ["\u6709 {count} \u884C\u548C\u522B\u7684\u884C\u5B8C\u5168\u4E00\u6837", "{count} exact duplicate row(s)"],
  DIRTY_WHITESPACE: ["\u201C{column}\u201D\u6709 {count} \u4E2A\u503C\u5E26\u591A\u4F59\u7A7A\u683C", "\u201C{column}\u201D: {count} values with stray spaces"],
  CURRENCY_TEXT: ["\u201C{column}\u201D\u6709 {count} \u4E2A\u91D1\u989D\u662F\u6587\u5B57\uFF0C\u4E0D\u80FD\u76F4\u63A5\u6C42\u548C", "\u201C{column}\u201D: {count} amounts stored as text"],
  PLACEHOLDERS: ["\u201C{column}\u201D\u6709 {count} \u4E2A\u683C\u5B50\u5199\u7684\u662F N/A\u3001-\u3001\u6682\u65E0\u8FD9\u7C7B\u5360\u4F4D", "\u201C{column}\u201D: {count} placeholders such as N/A or -"],
  NOT_NUMERIC: ["\u201C{column}\u201D\u6709 {count} \u4E2A\u503C\u4E0D\u662F\u6570\u5B57\uFF0C\u7EDF\u8BA1\u65F6\u6CA1\u6709\u8BA1\u5165", "\u201C{column}\u201D: {count} values are not numbers and are skipped"],
  AMBIGUOUS_DATES: ["\u201C{column}\u201D\u7684\u65E5\u671F\u5206\u4E0D\u6E05\u6708\u548C\u65E5\uFF08\u5982 3/4/2026\uFF09\uFF0C\u6309\u6708/\u65E5\u8BFB", "\u201C{column}\u201D: day and month are ambiguous (e.g. 3/4/2026); read as month/day"],
  MIXED_DATES: ["\u201C{column}\u201D\u91CC\u65E5/\u6708\u548C\u6708/\u65E5\u4E24\u79CD\u5199\u6CD5\u6DF7\u5728\u4E00\u8D77", "\u201C{column}\u201D mixes day/month and month/day dates"],
  HIGH_NULLS: ["\u201C{column}\u201D\u6709 {percent}% \u662F\u7A7A\u7684", "\u201C{column}\u201D is {percent}% empty"]
};
var ERRORS = {
  columnNotFound: ["{table}\u91CC\u627E\u4E0D\u5230\u5217\u201C{column}\u201D\u3002\u73B0\u6709\u5217\uFF1A{columns}", "Column \u201C{column}\u201D not found in the {table}. Its columns: {columns}"],
  headerRow: ["\u7B2C {row} \u884C\u662F\u7A7A\u7684\u6216\u8005\u8D85\u51FA\u4E86\u8868\u683C\uFF0C\u4E0D\u80FD\u5F53\u8868\u5934", "Row {row} is empty or outside the table, so it cannot be the header"],
  tooLarge: ["\u6587\u4EF6\u5C55\u5F00\u540E\u592A\u5927\uFF0C\u6CA1\u6CD5\u5B89\u5168\u6253\u5F00", "The workbook is too large to open safely once unpacked"],
  bodyTooLarge: ["\u5185\u5BB9\u592A\u5927\uFF08\u4E0A\u9650 {max} MB\uFF09\uFF0C\u8BF7\u62C6\u6210\u5C0F\u4E00\u4E9B\u7684\u6587\u4EF6", "Too much data (limit {max} MB). Split the file and try again"],
  emptyFile: ["\u6587\u4EF6\u662F\u7A7A\u7684", "The file is empty"],
  encrypted: ["\u5DE5\u4F5C\u7C3F\u6709\u5BC6\u7801\u3002\u8BF7\u5148\u5728 Excel \u6216 WPS \u91CC\u53D6\u6D88\u5BC6\u7801\u518D\u6253\u5F00", "The workbook is password-protected. Remove the password in Excel and try again"],
  legacyXls: ["\u8FD9\u662F\u65E7\u7684 .xls \u683C\u5F0F\u3002\u8BF7\u7528 Excel \u6216 WPS \u53E6\u5B58\u4E3A .xlsx \u518D\u6253\u5F00", "This is the old .xls format. Save it as .xlsx in Excel or WPS and try again"],
  notXlsx: ["\u8FD9\u4E0D\u662F\u6709\u6548\u7684 .xlsx \u6587\u4EF6\uFF0C\u53EF\u80FD\u5DF2\u635F\u574F\u6216\u6CA1\u4E0B\u8F7D\u5B8C\u6574", "Not a valid .xlsx workbook; it may be damaged or cut off"],
  notTable: ["\u8FD9\u5176\u5B9E\u662F {kind} \u6587\u4EF6\uFF0C\u4E0D\u662F\u8868\u683C", "This is a {kind} file, not a table"],
  htmlTable: ["\u8FD9\u5176\u5B9E\u662F\u7F51\u9875\uFF0C\u53EA\u662F\u6269\u5C55\u540D\u5199\u6210\u4E86\u8868\u683C\u3002\u8BF7\u7528 Excel \u6216 WPS \u6253\u5F00\u540E\u53E6\u5B58\u4E3A .xlsx", "This is a web page saved with a spreadsheet extension. Open it in Excel or WPS and save it as .xlsx"],
  sheetNotFound: ["\u627E\u4E0D\u5230\u5DE5\u4F5C\u8868\u201C{sheet}\u201D\u3002\u6587\u4EF6\u91CC\u6709\uFF1A{sheets}", "Worksheet \u201C{sheet}\u201D not found. This file has: {sheets}"],
  badJsonLine: ["\u7B2C {line} \u884C\u4E0D\u662F\u6709\u6548\u7684 JSON \u5BF9\u8C61", "Line {line} is not a valid JSON object"],
  fileNotFound: ["\u627E\u4E0D\u5230\u6587\u4EF6\uFF1A{file}", "File not found: {file}"],
  noInput: ["\u8BF7\u5148\u7C98\u8D34\u8868\u683C\u6216\u6253\u5F00\u4E00\u4E2A\u6587\u4EF6", "Paste a table or open a file first"],
  badRecipeField: ["\u7B2C {step} \u6B65\uFF08{op}\uFF09\u7684 {field} \u6CA1\u5199\u6216\u5199\u9519\u4E86\uFF0C\u5199\u6CD5\uFF1A{expect}", "Step {step} ({op}): {field} is missing or wrong. Write it like: {expect}"],
  badRecipeOp: ["\u7B2C {step} \u6B65\u4E0D\u8BA4\u8BC6\uFF0C\u53EF\u7528\u7684\u6B65\u9AA4\uFF1A{expect}", "Step {step} is not a known step. Use one of: {expect}"],
  badExpression: ["\u7B97\u5F0F\u5199\u9519\u4E86\uFF1A{expression}\u3002\u5217\u540D\u91CC\u6709\u7A7A\u683C\u6216\u62EC\u53F7\u65F6\u7528\u65B9\u62EC\u53F7\u62EC\u8D77\u6765\uFF0C\u4F8B\u5982 [\u5355\u4EF7 (\u5143)] * qty", "Cannot read the expression: {expression}. Put column names with spaces in brackets, e.g. [unit price] * qty"],
  unknownFunction: ["\u4E0D\u8BA4\u8BC6\u51FD\u6570 {name}\uFF0C\u53EF\u7528\uFF1A{names}", "Unknown function {name}. Use: {names}"],
  badCompareValue: ["\u6BD4\u8F83\u5927\u5C0F\u8981\u7ED9\u6570\u5B57\u6216\u65E5\u671F\uFF0C\u201C{value}\u201D\u90FD\u4E0D\u662F", "Compare with a number or a date; \u201C{value}\u201D is neither"],
  duplicateColumn: ["\u6539\u540D\u540E\u4F1A\u6709\u4E24\u5217\u90FD\u53EB\u201C{column}\u201D", "Two columns would both be called \u201C{column}\u201D"],
  tooManyPivotColumns: ["\u201C{column}\u201D\u6709 {count} \u79CD\u53D6\u503C\uFF0C\u6A2A\u5411\u5C55\u5F00\u6700\u591A {max} \u5217", "\u201C{column}\u201D has {count} different values; a pivot takes at most {max} columns"]
};
var TABLES = { left: ["\u4E3B\u8868", "primary table"], right: ["\u5173\u8054\u8868", "lookup table"], chart: ["\u753B\u56FE\u7528\u7684\u7ED3\u679C\u8868", "result table used for the chart"] };
var STEPS = {
  trim: ["\u53BB\u7A7A\u683C", "Trim spaces"],
  castNumber: ["\u8F6C\u6210\u6570\u5B57", "Convert to number"],
  castDate: ["\u8F6C\u6210\u65E5\u671F", "Convert to date"],
  fillNull: ["\u8865\u7A7A\u503C", "Fill blanks"],
  filter: ["\u7B5B\u9009", "Filter"],
  dedupe: ["\u53BB\u91CD", "Remove duplicates"],
  derive: ["\u65B0\u589E\u8BA1\u7B97\u5217", "Add calculated column"],
  select: ["\u53EA\u7559\u8FD9\u4E9B\u5217", "Keep columns"],
  rename: ["\u6539\u5217\u540D", "Rename columns"],
  join: ["\u5173\u8054\u53E6\u4E00\u5F20\u8868", "Join lookup table"],
  groupPivot: ["\u5206\u7EC4\u6C47\u603B", "Group & pivot"],
  sort: ["\u6392\u5E8F", "Sort"]
};
var RELATIONS = {
  "1:1": ["\u4E00\u5BF9\u4E00", "one-to-one"],
  "1:N": ["\u4E00\u5BF9\u591A", "one-to-many"],
  "N:1": ["\u591A\u5BF9\u4E00", "many-to-one"],
  "N:M": ["\u591A\u5BF9\u591A", "many-to-many"],
  empty: ["\u6709\u4E00\u5F20\u8868\u662F\u7A7A\u7684", "one table is empty"]
};
var pick = (pair, locale) => pair?.[locale === "zh" ? 0 : 1] ?? "";
var number = (v) => typeof v === "number" ? v.toLocaleString("en-US", { maximumSignificantDigits: 12 }) : v;
var fill = (text3, vars) => text3.replace(/\{(\w+)\}/g, (_, name) => number(vars[name] ?? ""));
function alertText(alert, locale) {
  const vars = alert.code === "INVALID_CAST_COERCION" ? { ...alert.vars, mode: pick(CAST_MODE[String(alert.vars.mode)], locale) } : alert.vars;
  const delta = Number(vars.delta);
  return fill(pick(ALERTS[alert.code], locale), Number.isFinite(delta) ? { ...vars, delta: `${delta > 0 ? "+" : ""}${number(delta)}` } : vars);
}
var noteText = (note, locale) => fill(pick(NOTES[note.code], locale), note.vars);
var stepName = (op, locale) => pick(STEPS[op], locale);
var relationName = (relation, locale) => pick(RELATIONS[relation], locale);
function errorText(code, vars, locale) {
  const key = code === "badRecipe" ? vars.field === "op" ? "badRecipeOp" : vars.field ? "badRecipeField" : "" : code ?? "";
  if (!Object.hasOwn(ERRORS, key)) return void 0;
  return fill(pick(ERRORS[key], locale), { ...vars, ...vars.kind === "image" && locale === "zh" && { kind: "\u56FE\u7247" }, table: pick(TABLES[vars.table ?? ""], locale) || vars.table || "" });
}
function ledgerTable(ledger, locale) {
  const columns = locale === "zh" ? ["\u6B65\u9AA4", "\u505A\u4E86\u4EC0\u4E48", "\u4E4B\u524D\u884C\u6570", "\u4E4B\u540E\u884C\u6570", "\u53D1\u73B0"] : ["Step", "Action", "Rows before", "Rows after", "Findings"];
  return {
    name: locale === "zh" ? "\u5BF9\u8D26\u8D26\u672C" : "Audit ledger",
    format: "xlsx",
    columns,
    rows: ledger.steps.map((s) => {
      const cells = [s.stepIndex + 1, stepName(s.op, locale), s.rowsBefore, s.rowsAfter, s.alerts.map((a) => alertText(a, locale)).join(locale === "zh" ? "\uFF1B" : "; ") || (locale === "zh" ? "\u65E0\u5F02\u5E38" : "Nothing unusual")];
      return Object.fromEntries(columns.map((c, i) => [c, cells[i]]));
    })
  };
}

// src/core/encoding.ts
var import_chardet = __toESM(require_lib(), 1);
var SAMPLE = 256 * 1024;
function decodeAs(bytes, encoding) {
  return new TextDecoder(encoding).decode(bytes);
}
function utf16WithoutBom(sample) {
  let even = 0;
  let odd = 0;
  for (let i = 0; i < sample.length; i++) if (sample[i] === 0) i % 2 ? odd++ : even++;
  const half = sample.length / 2;
  if (odd > half * 0.3 && even < odd / 10) return "utf-16le";
  if (even > half * 0.3 && odd < even / 10) return "utf-16be";
  return void 0;
}
function looksLikeGbk(sample) {
  let pairs = 0;
  let gb2312 = 0;
  let common = 0;
  let upper = 0;
  for (let i = 0; i < sample.length - 1; i++) {
    const lead = sample[i];
    if (lead < 128) continue;
    const trail = sample[i + 1];
    if (lead === 128 || lead === 255 || trail < 48 || trail === 127 || trail === 255) return "no";
    pairs++;
    if (trail >= 161 && (lead >= 161 && lead <= 163 || lead >= 176 && lead <= 247)) gb2312++;
    if (trail >= 161 && lead >= 176 && lead <= 215) common++;
    if (trail >= 161 && lead >= 201 && lead <= 215) upper++;
    i++;
  }
  if (pairs > 0 && gb2312 >= pairs * 0.95 && common >= pairs * 0.6 && upper >= common * 0.12) return "yes";
  return pairs > 1 && common === pairs ? "maybe" : "no";
}
function decodeText(bytes) {
  if (bytes[0] === 239 && bytes[1] === 187 && bytes[2] === 191) return { text: decodeAs(bytes, "utf-8"), encoding: "utf-8" };
  if (bytes[0] === 255 && bytes[1] === 254) return { text: decodeAs(bytes, "utf-16le"), encoding: "utf-16le" };
  if (bytes[0] === 254 && bytes[1] === 255) return { text: decodeAs(bytes, "utf-16be"), encoding: "utf-16be" };
  const sample = bytes.subarray(0, SAMPLE);
  const wide = utf16WithoutBom(sample);
  if (wide) return { text: decodeAs(bytes, wide), encoding: wide };
  const utf8 = decodeAs(bytes, "utf-8");
  let broken = 0;
  let beyondAscii = 0;
  for (let i = 0; i < utf8.length; i++) {
    const code = utf8.charCodeAt(i);
    if (code === 65533) broken++;
    else if (code > 127) beyondAscii++;
  }
  if (broken === 0 || broken * 50 < beyondAscii) return { text: utf8, encoding: "utf-8" };
  const gbk = looksLikeGbk(sample);
  const guesses = gbk === "yes" ? [] : (0, import_chardet.analyse)(sample);
  if (gbk === "yes" || gbk === "maybe" && guesses[0]?.name !== "EUC-KR") return { text: decodeAs(bytes, "gb18030"), encoding: "gb18030" };
  for (const { name } of guesses) {
    try {
      return { text: decodeAs(bytes, name), encoding: name.toLowerCase() };
    } catch {
    }
  }
  return { text: decodeAs(bytes, "windows-1252"), encoding: "windows-1252" };
}

// web/steps.ts
var COLUMN = { key: "column", label: ["\u5217", "Column"], kind: "column" };
var AGG = {
  key: "agg",
  label: ["\u7B97\u6CD5", "Calculate"],
  kind: "choice",
  choices: [["sum", ["\u6C42\u548C", "Sum"]], ["avg", ["\u5E73\u5747", "Average"]], ["median", ["\u4E2D\u4F4D\u6570", "Median"]], ["count", ["\u8BA1\u6570", "Count"]], ["countDistinct", ["\u53BB\u91CD\u8BA1\u6570", "Count distinct"]], ["min", ["\u6700\u5C0F", "Min"]], ["max", ["\u6700\u5927", "Max"]]]
};
var literal = (s) => /^-?(?:0|[1-9]\d{0,14})(?:\.\d+)?$/.test(s) ? Number(s) : s;
var list2 = (s) => s.split(/[,，、]/).map((x) => x.trim()).filter(Boolean);
var BUILDERS = {
  trim: { fields: [], build: () => ({ collapseSpaces: true }) },
  castNumber: { fields: [COLUMN], build: (v) => ({ columns: [v.column] }) },
  castDate: {
    fields: [COLUMN, { key: "order", label: ["3/4/2026 \u8BFB\u4F5C", "Read 3/4/2026 as"], kind: "choice", choices: [["", ["\u81EA\u52A8", "Auto"]], ["month", ["3 \u6708 4 \u65E5", "March 4"]], ["day", ["4 \u6708 3 \u65E5", "April 3"]]] }],
    build: (v) => ({ columns: [v.column], ...v.order && { dayFirst: v.order === "day" } })
  },
  fillNull: {
    fields: [
      COLUMN,
      { key: "how", label: ["\u8865\u6210", "Fill with"], kind: "choice", choices: [["value", ["\u6307\u5B9A\u7684\u503C", "This value"]], ["ffill", ["\u4E0A\u4E00\u884C\u7684\u503C", "Value above"]], ["mean", ["\u5E73\u5747\u503C", "Mean"]], ["median", ["\u4E2D\u4F4D\u6570", "Median"]], ["mode", ["\u51FA\u73B0\u6700\u591A\u7684\u503C", "Most common"]]] },
      { key: "value", label: ["\u503C", "Value"], optional: true }
    ],
    build: (v) => ({ column: v.column, value: v.how === "value" ? literal(v.value) : v.how })
  },
  filter: {
    fields: [
      COLUMN,
      { key: "operator", label: ["\u6761\u4EF6", "Condition"], kind: "choice", choices: [["eq", ["\u7B49\u4E8E", "equals"]], ["neq", ["\u4E0D\u7B49\u4E8E", "does not equal"]], ["gt", ["\u5927\u4E8E", "greater than"]], ["gte", ["\u5927\u4E8E\u7B49\u4E8E", "at least"]], ["lt", ["\u5C0F\u4E8E", "less than"]], ["lte", ["\u5C0F\u4E8E\u7B49\u4E8E", "at most"]], ["contains", ["\u5305\u542B", "contains"]], ["notEmpty", ["\u4E0D\u4E3A\u7A7A", "is not blank"]], ["isEmpty", ["\u4E3A\u7A7A", "is blank"]]] },
      { key: "value", label: ["\u503C", "Value"], optional: true, hint: ["\u6570\u5B57\u3001\u65E5\u671F\u6216\u6587\u5B57", "number, date or text"] }
    ],
    build: (v) => ({ column: v.column, operator: v.operator, .../Empty$/.test(v.operator) ? {} : { value: literal(v.value) } })
  },
  dedupe: { fields: [{ ...COLUMN, key: "columns", label: ["\u6309\u54EA\u4E9B\u5217", "By columns"], optional: true, hint: ["\u4E0D\u586B\u5C31\u6BD4\u6574\u884C", "blank = whole row"] }], build: (v) => ({ ...v.columns && { columns: list2(v.columns) } }) },
  derive: {
    fields: [
      { key: "targetColumn", label: ["\u65B0\u5217\u540D", "New column"] },
      { key: "expression", label: ["\u7B97\u5F0F", "Formula"], hint: ["round(qty * price, 2)", "round(qty * price, 2)"] }
    ],
    build: (v) => ({ targetColumn: v.targetColumn, expression: v.expression })
  },
  join: { fields: [], build: (v) => ({ leftKey: v.leftKey, rightKey: v.rightKey, how: "left" }) },
  groupPivot: {
    fields: [
      { ...COLUMN, key: "groupBy", label: ["\u6309\u54EA\u5217\u5206\u7EC4", "Group by"], hint: ["\u591A\u5217\u7528\u9017\u53F7\u9694\u5F00", "commas for several"] },
      { ...COLUMN, key: "pivotBy", label: ["\u6A2A\u5411\u5C55\u5F00", "Spread across"], optional: true, hint: ["\u53EF\u4E0D\u586B", "optional"] },
      AGG,
      { ...COLUMN, label: ["\u7B97\u54EA\u5217", "Of column"] }
    ],
    build: (v) => ({ groupBy: list2(v.groupBy), ...v.pivotBy && { pivotBy: v.pivotBy }, metrics: [{ column: v.column, agg: v.agg }] })
  },
  select: { fields: [{ ...COLUMN, key: "columns", label: ["\u7559\u4E0B\u54EA\u4E9B\u5217", "Columns to keep"], hint: ["\u591A\u5217\u7528\u9017\u53F7\u9694\u5F00", "commas for several"] }], build: (v) => ({ columns: list2(v.columns) }) },
  rename: { fields: [{ ...COLUMN, label: ["\u539F\u5217\u540D", "Old name"] }, { key: "to", label: ["\u65B0\u5217\u540D", "New name"] }], build: (v) => ({ columns: { [v.column]: v.to } }) },
  sort: {
    fields: [COLUMN, { key: "dir", label: ["\u987A\u5E8F", "Order"], kind: "choice", choices: [["desc", ["\u4ECE\u5927\u5230\u5C0F", "High to low"]], ["asc", ["\u4ECE\u5C0F\u5230\u5927", "Low to high"]]] }],
    build: (v) => ({ by: [{ column: v.column, dir: v.dir }] })
  }
};
function describe(step, locale) {
  const say = ([zh, en]) => locale === "zh" ? zh : en;
  const choice = (op, key, value) => {
    const found = BUILDERS[op]?.fields.find((f) => f.key === key)?.choices?.find(([v]) => v === value);
    return found ? say(found[1]) : String(value ?? "");
  };
  const names = (xs) => Array.isArray(xs) ? xs.join(locale === "zh" ? "\u3001" : ", ") : "";
  switch (step.op) {
    case "trim":
    case "castNumber":
    case "castDate":
    case "select":
      return names(step.columns);
    case "dedupe":
      return step.columns?.length ? say([`\u6309 ${names(step.columns)}`, `by ${names(step.columns)}`]) : say(["\u6574\u884C\u76F8\u540C", "whole row"]);
    case "fillNull":
      return `${step.column} \u2190 ${["mean", "median", "mode", "ffill"].includes(String(step.value)) ? choice("fillNull", "how", step.value) : String(step.value)}`;
    case "filter":
      return `${step.column} ${choice("filter", "operator", step.operator)}${step.value === void 0 || step.value === null ? "" : ` ${step.value}`}`;
    case "derive":
      return `${step.targetColumn} = ${step.expression}`;
    case "rename":
      return Object.entries(step.columns ?? {}).map(([a, b]) => `${a} \u2192 ${b}`).join(", ");
    case "join":
      return `${step.leftKey} = ${step.rightKey}`;
    case "groupPivot":
      return `${names(step.groupBy)}${step.pivotBy ? ` \xD7 ${step.pivotBy}` : ""}${locale === "zh" ? "\uFF1A" : ": "}${(step.metrics ?? []).map((m) => say([`${m.column} ${choice("groupPivot", "agg", m.agg)}`, `${choice("groupPivot", "agg", m.agg)} of ${m.column}`])).join(locale === "zh" ? "\u3001" : ", ")}`;
    case "sort":
      return (step.by ?? []).map((b) => `${b.column} ${choice("sort", "dir", b.dir ?? "asc")}`).join(", ");
    default:
      return "";
  }
}
function createStepBuilder(options) {
  const { input, locale, t } = options;
  const $3 = (selector) => document.querySelector(selector);
  const say = ([zh, en]) => locale === "zh" ? zh : en;
  const opSelect = $3("#step-op");
  const fields = $3("#step-fields");
  const controls = /* @__PURE__ */ new Map();
  const read = () => {
    if (!input.value.trim()) return [];
    try {
      const steps = JSON.parse(input.value);
      return Array.isArray(steps) ? steps : null;
    } catch {
      return null;
    }
  };
  const write = (steps) => {
    input.value = steps.length ? `[
${steps.map((s) => `  ${JSON.stringify(s)}`).join(",\n")}
]` : "";
    render();
  };
  function render() {
    const steps = read();
    const known = (steps ?? []).filter((s) => s && typeof s === "object");
    $3("#step-empty").hidden = known.length > 0;
    $3("#step-list").replaceChildren(
      ...known.map((step, i) => {
        const li = document.createElement("li");
        const text3 = document.createElement("span");
        const name = document.createElement("strong");
        name.textContent = stepName(step.op, locale) || String(step.op);
        text3.append(name, ` ${describe(step, locale)}`);
        const remove = document.createElement("button");
        remove.type = "button";
        remove.className = "step-remove";
        remove.textContent = "\xD7";
        remove.setAttribute("aria-label", t("removeStep", { n: i + 1 }));
        remove.addEventListener("click", () => write((read() ?? []).filter((_, at) => at !== i)));
        li.append(text3, remove);
        return li;
      })
    );
  }
  function renderFields() {
    controls.clear();
    fields.replaceChildren(
      ...BUILDERS[opSelect.value].fields.map((field) => {
        const label2 = document.createElement("label");
        label2.className = "field";
        const caption = document.createElement("span");
        caption.textContent = say(field.label);
        const control = document.createElement(field.kind === "choice" ? "select" : "input");
        if (field.kind === "choice") {
          control.append(...field.choices.map(([value, text3]) => Object.assign(document.createElement("option"), { value, textContent: say(text3) })));
        } else {
          control.type = "text";
          if (field.hint) control.placeholder = say(field.hint);
          if (field.kind === "column") control.setAttribute("list", "left-columns");
        }
        control.dataset.field = field.key;
        controls.set(field.key, control);
        label2.append(caption, control);
        return label2;
      })
    );
  }
  function add() {
    const op = opSelect.value;
    const builder = BUILDERS[op];
    const values = { ...options.keys() };
    for (const [key, control] of controls) values[key] = control.value.trim();
    const needsValue = op === "fillNull" && values.how === "value" || op === "filter" && !/Empty$/.test(values.operator ?? "");
    const blank = builder.fields.find((f) => !values[f.key] && f.kind !== "choice" && (!f.optional || f.key === "value" && needsValue));
    if (blank) {
      controls.get(blank.key).focus();
      return options.complain(t("needField", { field: say(blank.label) }));
    }
    if (op === "join" && !(values.leftKey && values.rightKey)) {
      $3("#left-key-input").focus();
      return options.complain(t("needKeys"));
    }
    const steps = read();
    if (!steps) {
      $3("#recipe-details").open = true;
      return options.complain(t("invalidRecipe"));
    }
    write([...steps, { op, ...builder.build(values) }]);
    renderFields();
    options.say("");
  }
  opSelect.replaceChildren(...Object.keys(BUILDERS).map((op) => Object.assign(document.createElement("option"), { value: op, textContent: stepName(op, locale) })));
  opSelect.addEventListener("change", renderFields);
  $3("#btn-add-step").addEventListener("click", add);
  fields.addEventListener("keydown", (event) => {
    if (event.key === "Enter" && event.target.tagName === "INPUT") {
      event.preventDefault();
      add();
    }
  });
  input.addEventListener("input", render);
  renderFields();
  render();
  return { render };
}

// src/core/totals.ts
var numberOf = (v) => typeof v === "number" ? Number.isFinite(v) ? v : null : parseNumericLike(v ?? null, true).num;
var columnLetters = (index) => (index < 26 ? "" : columnLetters(Math.floor(index / 26) - 1)) + String.fromCharCode(65 + index % 26);
var NOT_ADDITIVE_RE = /(?:^|_)(?:id|no|code|zip|zipcode|postcode|year|month|day|quarter|week|lat|lng|lon|latitude|longitude|price|rate|ratio|pct|percent|percentage|avg|average|mean|median|min|max|age|rank|index|seq|version)$|^(?:avg|mean|median|min|max)_|编号|编码|代码|序号|单号|工号|学号|邮编|年份|月份|季度|经度|纬度|单价|均价|平均|比例|占比|比率|增速|年龄|排名|版本|率$|^[年月日]$/i;
var isAdditiveName = (name) => !NOT_ADDITIVE_RE.test(name.trim().replace(/([a-z0-9])([A-Z])/g, "$1_$2").replace(/[\s-]+/g, "_"));
function additiveColumns(ds, explicit) {
  const pii = piiColumns(ds.columns, ds.rows);
  if (explicit && explicit.length > 0) return explicit.filter((c) => ds.columns.includes(c) && !pii.has(c));
  return ds.columns.filter((col) => {
    if (pii.has(col) || !isAdditiveName(col)) return false;
    let numeric = 0;
    for (const row of ds.rows) {
      const v = row[col];
      if (isBlank(v) || isPlaceholder(v)) continue;
      if (numberOf(v) === null) return false;
      numeric++;
    }
    return numeric > 0;
  });
}
function withTotals(dataset, label2 = "TOTAL") {
  if (dataset.rows.length === 0 || dataset.formulas?.length || dataset.notes?.some((n) => n.code === "TOTAL_ROWS")) return dataset;
  const columns = additiveColumns(dataset).filter((c) => dataset.rows.some((r) => typeof r[c] === "number"));
  if (columns.length === 0) return dataset;
  const labelColumn = dataset.columns.find((c) => !columns.includes(c));
  const last = dataset.rows.length + 1;
  return {
    ...dataset,
    rows: [...dataset.rows, Object.fromEntries(dataset.columns.map((c) => [c, c === labelColumn ? label2 : null]))],
    formulas: columns.map((column) => {
      const letter = columnLetters(dataset.columns.indexOf(column));
      return { row: last, column, formula: `SUM(${letter}2:${letter}${last})` };
    })
  };
}

// web/page.ts
var OWN_ACCOUNT_TEXT = {
  zh: {
    "feature.export": "\u5BFC\u51FA\u8D85\u8FC7 200 \u884C\u7684\u8868\uFF1A\u5E26\u516C\u5F0F\u7684 Excel\u3001CSV\u3001Markdown \u548C SVG \u56FE\u8868\uFF0C\u884C\u6570\u4E0D\u9650",
    "featureName.export": "\u5BFC\u51FA\u8D85\u8FC7 200 \u884C\u7684\u8868",
    "lockedReason.export": "\u514D\u8D39\uFF1A\u5206\u6790\u3001\u6E05\u6D17\u9884\u89C8\u548C\u5BF9\u8D26\uFF0C200 \u884C\u4EE5\u5185\u7684\u5BFC\u51FA\u3002\u66F4\u5927\u7684\u8868\u5BFC\u51FA\u9700\u8981 Pro\u3002",
    "perk.profile": "\u5BFC\u51FA\u884C\u6570\u4E0D\u9650\uFF1A\u5E26\u516C\u5F0F\u7684 Excel\u3001CSV\u3001Markdown",
    "perk.ledger": "Excel \u91CC\u9644\u4E00\u5F20\u5BF9\u8D26\u8D26\u672C\uFF0C\u6BCF\u4E00\u6B65\u7684\u884C\u6570\u548C\u5408\u8BA1\u90FD\u5728",
    "perk.xlsx": "\u5168\u90E8\u5728\u672C\u673A\u751F\u6210\uFF0C\u6570\u636E\u4E0D\u4E0A\u4F20",
    "perk.once": "\u4E00\u6B21\u4E70\u65AD\u6C38\u4E45\u6709\u6548\uFF0C\u5404\u7F16\u8F91\u5668\u4E0E\u667A\u80FD\u4F53\u91CC\u901A\u7528"
  },
  en: {
    "feature.export": "Export tables of more than 200 rows: Excel with live formulas, CSV, Markdown and SVG charts, any size",
    "featureName.export": "Exports of more than 200 rows",
    "lockedReason.export": "Free: profiling, recipe previews and reconciliation, and exports of up to 200 rows. Larger exports need Pro.",
    "perk.profile": "Exports of any size: Excel with live formulas, CSV, Markdown",
    "perk.ledger": "The audit ledger as a worksheet: rows and totals at every step",
    "perk.xlsx": "Everything is made on your computer; nothing is uploaded",
    "perk.once": "One-time purchase \xB7 Lifetime access"
  }
};
var FEATURES = ["export"];
var FREE_ROWS = 200;
var PERKS = ["perk.profile", "perk.ledger", "perk.xlsx", "perk.once"];
var TEXT2 = {
  zh: {
    needPro: "\u8FD9\u6B21\u8981\u5BFC\u51FA {rows} \u884C{before}\u3002200 \u884C\u4EE5\u5185\u514D\u8D39\uFF0C\u8D85\u8FC7\u7684\u9700\u8981 Pro\u3002\u6587\u4EF6\u6CA1\u6709\u751F\u6210\uFF0C\u7ED3\u679C\u8FD8\u5728\u9875\u9762\u4E0A\uFF0C\u5F00\u901A\u540E\u518D\u70B9\u4E00\u6B21\u5BFC\u51FA\u5373\u53EF\u3002",
    needProBefore: "\uFF0C\u8FD9\u5F20\u8868\u4E4B\u524D\u5DF2\u514D\u8D39\u5BFC\u51FA {count} \u884C",
    exportPlan: "\u8FD9\u4EFD\u7ED3\u679C\u6709 {rows} \u884C\u3002\u68C0\u67E5\u548C\u6E05\u6D17\u514D\u8D39\uFF1B\u5BFC\u51FA 200 \u884C\u4EE5\u5185\u514D\u8D39\uFF0C\u8D85\u8FC7\u7684\u9700\u8981 Pro{price}\u3002",
    exportPlanPrice: "\uFF08{price}\uFF09",
    demoHint: "\u8FD9\u662F\u5185\u7F6E\u793A\u4F8B\u7684\u7ED3\u679C\u3002\u4F60\u81EA\u5DF1\u7684\u8868\u683C\u4E5F\u80FD\u514D\u8D39\u68C0\u67E5\u3001\u6E05\u6D17\u548C\u5BF9\u8D26\uFF0C200 \u884C\u4EE5\u5185\u514D\u8D39\u5BFC\u51FA\u3002",
    title: "SheetForge \u2014 \u8868\u683C\u6E05\u6D17\u3001\u5173\u8054\u5BF9\u8D26\u4E0E Excel \u5BFC\u51FA",
    tryExample: "\u8BD5\u7528\u793A\u4F8B",
    copyBrief: "\u590D\u5236\u7ED9\u667A\u80FD\u4F53",
    workspaceHeading: "\u653E\u5165\u8868\u683C",
    openFileBtn: "\u6253\u5F00\u6587\u4EF6",
    openLeftLabel: "\u6253\u5F00\u4E3B\u8868\u6587\u4EF6",
    openRightLabel: "\u6253\u5F00\u5173\u8054\u8868\u6587\u4EF6",
    dropHint: "\u4E5F\u53EF\u4EE5\u62D6\u8FDB\u6765",
    pastedText: "\u7C98\u8D34\u7684\u5185\u5BB9",
    leftTableLabel: "\u4E3B\u8868",
    rightTableLabel: "\u5173\u8054\u8868\uFF08\u53EF\u9009\uFF09",
    leftPlaceholder: "\u7C98\u8D34\u8868\u683C\uFF0C\u6216\u6253\u5F00 CSV\u3001Excel\u3001JSON\u3001Markdown \u6587\u4EF6",
    rightPlaceholder: "\u8981\u548C\u4E3B\u8868\u5BF9\u4E0A\u7684\u53E6\u4E00\u5F20\u8868\uFF0C\u4F8B\u5982\u5BA2\u6237\u8868\u3001\u4EF7\u683C\u8868",
    sheetLabel: "\u5DE5\u4F5C\u8868",
    headerRowLabel: "\u8868\u5934\u884C",
    headerRowAuto: "\u81EA\u52A8",
    headerRowHint: "\u5217\u540D\u5728\u7B2C\u51E0\u884C\u3002\u6CA1\u6709\u5217\u540D\u586B 0",
    leftKeyLabel: "\u4E3B\u8868\u5173\u8054\u5217",
    rightKeyLabel: "\u5173\u8054\u8868\u5173\u8054\u5217",
    keyPlaceholder: "\u5217\u540D",
    profileBtn: "\u68C0\u67E5\u6570\u636E",
    auditJoinBtn: "\u68C0\u67E5\u5173\u8054",
    recipeHeading: "\u6E05\u6D17\u6B65\u9AA4",
    stepEmpty: "\u8FD8\u6CA1\u6709\u6B65\u9AA4\u3002\u5728\u4E0B\u9762\u9009\u4E00\u4E2A\u52A0\u8FDB\u6765\uFF0C\u6216\u8005\u8BA9\u667A\u80FD\u4F53\u5199\u597D\u540E\u7C98\u8D34\u3002",
    stepOpLabel: "\u8981\u52A0\u7684\u6B65\u9AA4",
    addStepBtn: "\u52A0\u5165",
    removeStep: "\u5220\u9664\u7B2C {n} \u6B65",
    recipeLabel: "\u6B65\u9AA4\u7684 JSON\uFF08\u53EF\u76F4\u63A5\u4FEE\u6539\uFF09",
    recipePlaceholder: '\u4F8B\u5982\uFF1A\n[{"op": "trim"},\n {"op": "filter", "column": "amount", "operator": "gt", "value": 0}]',
    chartTypeLabel: "\u56FE\u8868",
    chartBar: "\u67F1\u72B6\u56FE",
    chartLine: "\u6298\u7EBF\u56FE",
    chartPareto: "\u5E15\u7D2F\u6258\u56FE",
    chartScatter: "\u6563\u70B9\u56FE",
    chartXLabel: "\u6A2A\u8F74",
    chartYLabel: "\u7EB5\u8F74",
    xPlaceholder: "\u7ED3\u679C\u91CC\u7684\u5217\u540D",
    yPlaceholder: "\u6570\u5B57\u5217\u540D",
    runRecipeBtn: "\u8FD0\u884C\u6E05\u6D17",
    exportXlsxBtn: "\u5BFC\u51FA Excel",
    exportCsvBtn: "\u5BFC\u51FA CSV",
    exportMdBtn: "\u5BFC\u51FA Markdown",
    totalOption: "Excel \u672B\u5C3E\u52A0\u5408\u8BA1\u516C\u5F0F",
    totalLabel: "\u5408\u8BA1",
    resultsEmpty: "\u7ED3\u679C\u4F1A\u663E\u793A\u5728\u8FD9\u91CC\uFF1A\u6BCF\u4E00\u5217\u7684\u60C5\u51B5\u3001\u6BCF\u4E00\u6B65\u7684\u5BF9\u8D26\u3001\u7ED3\u679C\u8868\u548C\u56FE\u8868\u3002",
    profilerHeading: "\u6BCF\u4E00\u5217\u7684\u60C5\u51B5",
    summaryLabel: "\u7ED9\u667A\u80FD\u4F53\u7684\u6458\u8981",
    joinHeading: "\u5173\u8054\u68C0\u67E5",
    ledgerHeading: "\u5BF9\u8D26\u8D26\u672C",
    gridHeading: "\u6570\u636E\u9884\u89C8",
    chartHeading: "\u56FE\u8868",
    briefHeading: "\u7ED9\u667A\u80FD\u4F53\u7684\u7B80\u62A5",
    noIssues: "\u6CA1\u6709\u53D1\u73B0\u95EE\u9898",
    moreIssues: "\u53E6\u6709 {count} \u5904",
    noProfile: "\u70B9\u201C\u68C0\u67E5\u6570\u636E\u201D\u67E5\u770B\u6BCF\u4E00\u5217\u7684\u60C5\u51B5\u3002",
    noLedger: "\u8FD0\u884C\u6E05\u6D17\u540E\uFF0C\u8FD9\u91CC\u5217\u51FA\u6BCF\u4E00\u6B65\u7684\u884C\u6570\u548C\u5408\u8BA1\u53D8\u5316\u3002",
    noChart: "\u586B\u597D\u6A2A\u8F74\u548C\u7EB5\u8F74\u7684\u5217\u540D\uFF0C\u8FD0\u884C\u6E05\u6D17\u540E\u51FA\u56FE\u3002",
    tokensFmt: "\xB7 \u7EA6 {tokens} tokens",
    shapeFmt: "{rows} \u884C \xD7 {cols} \u5217",
    shapePreview: "{rows} \u884C \xD7 {cols} \u5217\uFF0C\u663E\u793A\u524D {shown} \u884C",
    blankCell: "\u7A7A",
    pointsFmt: "{count} \u4E2A\u70B9",
    ledgerPass: "\u5BF9\u8D26\u901A\u8FC7",
    ledgerFlag: "{count} \u5904\u4E25\u91CD\u95EE\u9898",
    ledgerPassed: "\u5BF9\u8D26\u901A\u8FC7\uFF1A{steps} \u6B65\uFF0C{before} \u884C\u53D8\u6210 {after} \u884C{warnings}\u3002",
    ledgerWarnings: "\uFF0C{count} \u5904\u9700\u8981\u7559\u610F",
    ledgerFailed: "\u6709 {count} \u5904\u4E25\u91CD\u95EE\u9898\uFF1A{steps} \u6B65\uFF0C{before} \u884C\u53D8\u6210 {after} \u884C\u3002\u5148\u5904\u7406\u6807\u7EA2\u7684\u518D\u7528\u7ED3\u679C\u3002",
    stepLine: "{name}\uFF1A{before} \u884C \u2192 {after} \u884C",
    critical: "\u4E25\u91CD",
    warning: "\u6CE8\u610F",
    info: "\u8BF4\u660E",
    joinSafe: "{relation}\uFF08{code}\uFF09\uFF0C{before} \u884C\u5173\u8054\u540E {after} \u884C\uFF0C\u53EF\u4EE5\u653E\u5FC3\u5173\u8054\u3002",
    joinCheck: "{relation}\uFF08{code}\uFF09\uFF0C{before} \u884C\u5173\u8054\u540E {after} \u884C\u3002",
    exportedFmt: "\u5DF2\u751F\u6210 {format}\uFF1A{rows} \u884C\uFF0C{size}{formulas}",
    formulasFmt: "\uFF0C{count} \u4E2A Excel \u516C\u5F0F",
    downloaded: "\u5DF2\u4E0B\u8F7D {name}",
    copiedBrief: "\u5DF2\u590D\u5236\uFF0C\u7C98\u8D34\u7ED9\u667A\u80FD\u4F53\u5373\u53EF",
    copyFailed: "\u6D4F\u89C8\u5668\u4E0D\u5141\u8BB8\u81EA\u52A8\u590D\u5236\uFF0C\u7B80\u62A5\u5DF2\u9009\u4E2D\uFF0C\u8BF7\u6309 Ctrl/\u2318+C\u3002",
    working: "\u6B63\u5728\u5904\u7406\u2026",
    requestFailed: "\u6CA1\u6709\u6210\u529F\uFF1A{reason}",
    invalidRecipe: '\u6B65\u9AA4\u8BFB\u4E0D\u51FA\u6765\uFF1A\u8981\u5199\u6210 JSON \u6B65\u9AA4\u6570\u7EC4\uFF0C\u4F8B\u5982 [{"op": "trim"}, {"op": "dedupe"}]\u3002\u70B9\u201C\u8BD5\u7528\u793A\u4F8B\u201D\u53EF\u4EE5\u770B\u4E00\u4EFD\u5B8C\u6574\u7684\u5199\u6CD5\u3002',
    emptyRecipe: "\u5148\u52A0\u81F3\u5C11\u4E00\u4E2A\u6E05\u6D17\u6B65\u9AA4\u3002",
    emptyData: "\u5148\u7C98\u8D34\u8981\u6E05\u6D17\u7684\u6570\u636E\uFF0C\u6216\u6253\u5F00\u4E00\u4E2A\u6587\u4EF6\u3002",
    needKeys: "\u8BF7\u586B\u5199\u4E24\u5F20\u8868\u7528\u6765\u5173\u8054\u7684\u5217\u540D\uFF08\u4E3B\u8868\u5173\u8054\u5217\u548C\u5173\u8054\u8868\u5173\u8054\u5217\uFF09\u3002",
    needLookup: "\u8BF7\u7C98\u8D34\u6216\u6253\u5F00\u5173\u8054\u8868\u3002",
    needInput: "\u8BF7\u5148\u7C98\u8D34\u8868\u683C\u6216\u6253\u5F00\u4E00\u4E2A\u6587\u4EF6\u3002",
    needField: "\u8BF7\u586B\u5199\u201C{field}\u201D\u3002",
    fileLoaded: "\u5DF2\u6253\u5F00 {name}",
    fileLoadedEncoding: "\u5DF2\u6253\u5F00 {name}\uFF08{encoding} \u7F16\u7801\uFF09",
    bookLoaded: "\u5DF2\u6253\u5F00 {name}\u3002\u5728\u8FD9\u91CC\u8F93\u5165\u6587\u5B57\u4F1A\u6539\u7528\u7C98\u8D34\u7684\u5185\u5BB9\u3002",
    fileFailed: "\u65E0\u6CD5\u8BFB\u53D6 {name}",
    downloadSvgBtn: "\u4E0B\u8F7D SVG",
    "type.integer": "\u6574\u6570",
    "type.number": "\u6570\u5B57",
    "type.currency": "\u91D1\u989D",
    "type.boolean": "\u662F/\u5426",
    "type.date": "\u65E5\u671F",
    "type.string": "\u6587\u5B57",
    "type.empty": "\u5168\u7A7A",
    masked: "\u5DF2\u6253\u7801",
    cardBlank: "\u7A7A\u503C {percent}%",
    cardDistinct: "{count} \u79CD\u53D6\u503C",
    cardRange: "{min} ~ {max}",
    cardMiddle: "\u4E2D\u4F4D\u6570 {median}\uFF0C\u5E73\u5747 {mean}",
    cardOutliers: "{count} \u4E2A\u79BB\u7FA4\u503C",
    cardTop: "\u6700\u591A\uFF1A{value}\uFF08{count} \u6B21\uFF09"
  },
  en: {
    needPro: "This export has {rows} rows{before}. Up to 200 rows are free; more needs Pro. No file was made. The result stays here: export again once Pro is active.",
    needProBefore: ", and {count} rows of the same table were already exported free",
    exportPlan: "This result has {rows} rows. Checking and cleaning are free; exports are free up to 200 rows, and more needs Pro{price}.",
    exportPlanPrice: " ({price})",
    demoHint: "This is the result of the built-in example. Checking, cleaning and reconciling your own tables is free too, and so are exports of up to 200 rows.",
    title: "SheetForge \u2014 Clean, reconcile and export tables",
    tryExample: "Try example",
    copyBrief: "Copy for agent",
    workspaceHeading: "Your tables",
    openFileBtn: "Open file",
    openLeftLabel: "Open the primary table file",
    openRightLabel: "Open the lookup table file",
    dropHint: "or drop it here",
    pastedText: "Pasted text",
    leftTableLabel: "Primary table",
    rightTableLabel: "Lookup table (optional)",
    leftPlaceholder: "Paste a table, or open a CSV, Excel, JSON or Markdown file",
    rightPlaceholder: "Another table to match with the primary one, e.g. customers or prices",
    sheetLabel: "Worksheet",
    headerRowLabel: "Header row",
    headerRowAuto: "auto",
    headerRowHint: "The row that holds the column names. Use 0 if there is none",
    leftKeyLabel: "Primary key",
    rightKeyLabel: "Lookup key",
    keyPlaceholder: "column name",
    profileBtn: "Check data",
    auditJoinBtn: "Check join",
    recipeHeading: "Cleaning steps",
    stepEmpty: "No steps yet. Add one below, or paste steps your agent wrote.",
    stepOpLabel: "Step to add",
    addStepBtn: "Add",
    removeStep: "Remove step {n}",
    recipeLabel: "Steps as JSON (editable)",
    recipePlaceholder: 'e.g.\n[{"op": "trim"},\n {"op": "filter", "column": "amount", "operator": "gt", "value": 0}]',
    chartTypeLabel: "Chart",
    chartBar: "Bar",
    chartLine: "Line",
    chartPareto: "Pareto",
    chartScatter: "Scatter",
    chartXLabel: "X axis",
    chartYLabel: "Y axis",
    xPlaceholder: "result column",
    yPlaceholder: "number column",
    runRecipeBtn: "Run steps",
    exportXlsxBtn: "Export Excel",
    exportCsvBtn: "Export CSV",
    exportMdBtn: "Export Markdown",
    totalOption: "Add a totals row to Excel",
    totalLabel: "TOTAL",
    resultsEmpty: "Results appear here: what is in each column, what each step changed, the result table and a chart.",
    profilerHeading: "Columns",
    summaryLabel: "Summary for your agent",
    joinHeading: "Join check",
    ledgerHeading: "Audit ledger",
    gridHeading: "Data preview",
    chartHeading: "Chart",
    briefHeading: "Brief for your agent",
    noIssues: "No problems found",
    moreIssues: "{count} more",
    noProfile: "Click Check data to see what is in each column.",
    noLedger: "Run the steps to see how each one changed row counts and totals.",
    noChart: "Fill in the X and Y columns, then run the steps to draw a chart.",
    tokensFmt: "\xB7 about {tokens} tokens",
    shapeFmt: "{rows} row{rows|s} \xD7 {cols} column{cols|s}",
    shapePreview: "{rows} row{rows|s} \xD7 {cols} column{cols|s}, first {shown} shown",
    blankCell: "blank",
    pointsFmt: "{count} points",
    ledgerPass: "Passed",
    ledgerFlag: "{count} critical",
    ledgerPassed: "Passed: {steps} steps, {before} rows became {after}{warnings}.",
    ledgerWarnings: ", {count} to look at",
    ledgerFailed: "{count} critical problem(s): {steps} steps, {before} rows became {after}. Fix the ones in red before using the result.",
    stepLine: "{name}: {before} \u2192 {after} rows",
    critical: "Critical",
    warning: "Check",
    info: "Note",
    joinSafe: "{relation} ({code}), {before} rows become {after}. Safe to join.",
    joinCheck: "{relation} ({code}), {before} rows become {after}.",
    exportedFmt: "Generated {format}: {rows} row(s), {size}{formulas}",
    formulasFmt: ", {count} Excel formula(s)",
    downloaded: "Downloaded {name}",
    copiedBrief: "Copied. Paste it to your agent",
    copyFailed: "The browser blocked copying. The brief is selected: press Ctrl/\u2318+C.",
    working: "Working\u2026",
    requestFailed: "That did not work: {reason}",
    invalidRecipe: 'Could not read the steps. The recipe must be a JSON array of steps, e.g. [{"op": "trim"}, {"op": "dedupe"}]. Click "Try example" to see a complete one.',
    emptyRecipe: "Write a recipe first: add at least one step.",
    emptyData: "Paste the data to clean first, or open a file.",
    needKeys: "Enter the column that links the two tables (primary key and lookup key).",
    needLookup: "Paste or open the lookup table.",
    needInput: "Paste a table or open a file first.",
    needField: "Fill in \u201C{field}\u201D.",
    fileLoaded: "Opened {name}",
    fileLoadedEncoding: "Opened {name} ({encoding})",
    bookLoaded: "Opened {name}. Typing here switches to pasted text.",
    fileFailed: "Could not read {name}",
    downloadSvgBtn: "Download SVG",
    "type.integer": "Integer",
    "type.number": "Number",
    "type.currency": "Amount",
    "type.boolean": "Yes/No",
    "type.date": "Date",
    "type.string": "Text",
    "type.empty": "Empty",
    masked: "masked",
    cardBlank: "{percent}% blank",
    cardDistinct: "{count} distinct",
    cardRange: "{min} to {max}",
    cardMiddle: "median {median}, mean {mean}",
    cardOutliers: "{count} outlier(s)",
    cardTop: "Top: {value} ({count}\xD7)"
  }
};
var $2 = (selector) => document.querySelector(selector);
var toastTimer = 0;
function showToast(text3) {
  const toast = $2("#toast");
  toast.textContent = text3;
  toast.hidden = false;
  window.clearTimeout(toastTimer);
  toastTimer = window.setTimeout(() => toast.hidden = true, Math.min(1e4, Math.max(5e3, text3.length * 90)));
}
function download(name, content, type) {
  const link = document.createElement("a");
  link.href = URL.createObjectURL(new Blob([content], { type }));
  link.download = name;
  document.body.append(link);
  link.click();
  link.remove();
  window.setTimeout(() => URL.revokeObjectURL(link.href), 6e4);
}
function toBase64(bytes) {
  let binary = "";
  for (let i = 0; i < bytes.length; i += 32768) binary += String.fromCharCode(...bytes.subarray(i, i + 32768));
  return btoa(binary);
}
var MAX_TEXT_BYTES = 15e5;
var GRID_ROWS = 50;
var isBinary = (b) => b[0] === 80 && b[1] === 75 || b[0] === 208 && b[1] === 207;
var sizeText = (bytes) => bytes < 1024 ? `${bytes} B` : bytes < 1024 * 1024 ? `${(bytes / 1024).toFixed(1)} KB` : `${(bytes / 1024 / 1024).toFixed(1)} MB`;
var LOCAL_OPEN_HOSTS = /* @__PURE__ */ new Set(["vscode", "cursor", "antigravity"]);
function openViaParent(url) {
  return new Promise((resolve, reject) => {
    const id = crypto.randomUUID();
    const type = "sheetforge:open-external";
    const done = (ok) => {
      window.clearTimeout(timer);
      window.removeEventListener("message", receive);
      if (ok) resolve();
      else reject(new Error("Could not open external link"));
    };
    const receive = (event) => {
      if (event.source === window.parent && event.data?.type === type && event.data.id === id) {
        done(event.data.ok === true);
      }
    };
    const timer = window.setTimeout(() => done(false), 1e4);
    window.addEventListener("message", receive);
    window.parent.postMessage({ type, id, url }, "*");
  });
}
async function mountAccount(info, appName, signal) {
  const query = new URLSearchParams(window.location.search);
  const hostName = query.get("host")?.trim().toLowerCase() || void 0;
  const viaParent = query.get("external") === "host" && window.parent !== window;
  const accountMode = query.get("account") === "restore" || !purchaseAllowed(hostName) ? "restore" : "purchase";
  const openMode = !viaParent && hostName !== void 0 && LOCAL_OPEN_HOSTS.has(hostName) ? "local" : "tab";
  const host = createAccountHost({
    base: "/api/account/",
    accountMode,
    open: openMode,
    ...viaParent && { openUrl: openViaParent },
    ...hostName && { hostName },
    locale: () => info.locale
  });
  const strings = accountStrings({
    appName,
    priceZh: info.priceZh,
    priceEn: info.priceEn,
    trialDays: info.trialDays,
    ...info.billingPeriod && { billingPeriod: info.billingPeriod },
    ...info.cardBillingPeriod && { cardBillingPeriod: info.cardBillingPeriod },
    ...info.subscriptionTrialDays !== void 0 && { subscriptionTrialDays: info.subscriptionTrialDays },
    ...info.refundDays !== void 0 && { refundDays: info.refundDays }
  }, OWN_ACCOUNT_TEXT);
  const ui = createAccountUi({ strings, locale: info.locale, features: FEATURES, cardAmountCents: info.cardAmountCents });
  const removeMarkup = mountAccountMarkup($2("#account-slot"), PERKS);
  ui.applyI18n(document);
  const pro = await createPro(host, ui, showToast, { signal, autoOpen: false, firstStateMs: 150 });
  mountMoreTools(host, { locale: info.locale, signal });
  signal.addEventListener("abort", () => {
    host.close();
    removeMarkup();
  });
  return { host, pro, mode: accountMode, form: accountMode === "purchase" ? "popup" : "inline" };
}
async function mountPage() {
  const stop = new AbortController();
  followColorScheme(stop.signal);
  const info = await (await fetch("/api/app")).json();
  const locale = info.account?.locale ?? (typeof navigator !== "undefined" && (Array.isArray(navigator.languages) && navigator.languages.length ? navigator.languages : [navigator.language ?? ""]).some((l) => /^zh(?:[-_.]|$)/i.test(l ?? "")) ? "zh" : "en");
  const t = (key, vars = {}) => (TEXT2[locale][key] ?? TEXT2.en[key] ?? key).replace(/\{(\w+)(?:\|(\w+))?\}/g, (_, name, plural) => plural ? String(vars[name]) === "1" ? "" : plural : String(vars[name] ?? ""));
  document.documentElement.lang = locale === "zh" ? "zh-CN" : "en";
  document.title = t("title");
  $2("#app-name").textContent = info.name;
  $2("#app-version").textContent = info.version;
  document.querySelectorAll("[data-sf-text]").forEach((el3) => {
    el3.textContent = t(el3.dataset.sfText);
  });
  document.querySelectorAll("[data-sf-placeholder]").forEach((el3) => {
    el3.placeholder = t(el3.dataset.sfPlaceholder);
  });
  document.querySelectorAll("[data-sf-title]").forEach((el3) => {
    el3.title = t(el3.dataset.sfTitle);
  });
  document.querySelectorAll("[data-sf-aria]").forEach((el3) => {
    el3.setAttribute("aria-label", t(el3.dataset.sfAria));
  });
  const account = info.account ? await mountAccount(info.account, info.name, stop.signal) : void 0;
  const moments = account && createPromoMoments(account.host, { welcome: false, signal: stop.signal, slot: $2("#promo-slot"), form: account.form, labels: promoLabels(locale) });
  let promoResults = 0;
  const leftInput = $2("#left-input");
  const rightInput = $2("#right-input");
  const recipeInput = $2("#recipe-input");
  const leftKeyInput = $2("#left-key-input");
  const rightKeyInput = $2("#right-key-input");
  const headerRowInput = $2("#left-header-row");
  const sheetSelect = $2("#left-sheet");
  const chartTypeSelect = $2("#chart-type-select");
  const chartXInput = $2("#chart-x-input");
  const chartYInput = $2("#chart-y-input");
  const state = { dataset: null, profile: null, recipeResult: null, joinAudit: null, lastExport: null };
  const books = {};
  let baseName = "sheetforge";
  const say = (text3) => {
    const line2 = $2("#run-status");
    line2.textContent = text3;
    line2.hidden = !text3;
    $2("#toast").hidden = true;
  };
  const complain = (text3) => {
    say(text3);
    showToast(text3);
  };
  const headerRow = () => {
    const n = Number(headerRowInput.value);
    return headerRowInput.value.trim() && Number.isInteger(n) && n >= 0 ? { headerRow: n } : {};
  };
  const primary = () => ({
    ...books.left ? { base64: books.left.base64, ...books.left.sheetName && { sheetName: books.left.sheetName } } : { content: leftInput.value, format: "auto" },
    ...headerRow()
  });
  const lookup = () => books.right ? { rightBase64: books.right.base64 } : { rightContent: rightInput.value };
  const hasPrimary = () => Boolean(books.left) || Boolean(leftInput.value.trim());
  const hasLookup = () => Boolean(books.right) || Boolean(rightInput.value.trim());
  const reads = { left: 0, right: 0 };
  const stampOf = (side, input) => {
    const book = books[side];
    return book ? `file:${reads[side]}:${book.name}:${book.sheetName ?? ""}:${book.base64.length}` : input.value;
  };
  const inputStamp = () => `${headerRowInput.value}|${stampOf("left", leftInput)}`;
  const recipeInputStamp = () => JSON.stringify([inputStamp(), recipeInput.value, stampOf("right", rightInput), leftKeyInput.value, rightKeyInput.value]);
  let datasetStamp = "";
  let recipeStamp = "";
  const leaveDemo = () => clearDemoNote($2("#demo-note"));
  const showExportPlan = () => {
    const rows = state.dataset?.rows.length ?? 0;
    const line2 = $2("#export-plan");
    line2.hidden = !account || account.pro.isPro() || rows <= FREE_ROWS;
    if (line2.hidden || !account) return;
    const price = account.mode === "purchase" ? t("exportPlanPrice", { price: locale === "zh" ? info.account.priceZh : info.account.priceEn }) : "";
    line2.textContent = t("exportPlan", { rows: fmt.format(rows), price });
  };
  account?.pro.onChange(showExportPlan);
  const working = (on) => {
    document.querySelectorAll(".input-panel .btn, #try-example").forEach((el3) => el3.disabled = on);
    $2("#content").setAttribute("aria-busy", String(on));
    if (on) say(t("working"));
  };
  async function postJson(url, payload) {
    working(true);
    try {
      const res = await fetch(url, {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify(payload)
      });
      const data = await res.json().catch(() => ({}));
      if (res.status === 402) {
        const { rows = 0, before = 0 } = data;
        account?.pro.openUpgrade("export");
        say(t("needPro", { rows: fmt.format(rows), before: before ? t("needProBefore", { count: before }) : "" }));
        return void 0;
      }
      if (!res.ok) {
        const { code, vars } = data;
        complain(errorText(code, vars ?? {}, locale) ?? t("requestFailed", { reason: data.error || `HTTP ${res.status}` }));
        return void 0;
      }
      say("");
      return data;
    } catch (error) {
      complain(t("requestFailed", { reason: error instanceof Error ? error.message : String(error) }));
      return void 0;
    } finally {
      working(false);
    }
  }
  function buildAgentBrief() {
    const profileLine = state.profile ? state.profile.compactSummary : "(not profiled yet)";
    const ledgerLine = state.recipeResult ? state.recipeResult.ledger.summary : "(no recipe executed)";
    const joinLine = state.joinAudit ? state.joinAudit.summary : "(no join audit)";
    return [
      "<sheetforge_brief>",
      `<profile tokens="${state.profile?.estimatedTokens ?? 0}">`,
      profileLine,
      "</profile>",
      `<invariant_ledger>`,
      ledgerLine,
      ...state.recipeResult?.ledger.alerts.slice(0, 5).map((a) => `- [${a.severity}] ${a.code}: ${a.message}`) ?? [],
      "</invariant_ledger>",
      `<join_audit>${joinLine}</join_audit>`,
      "</sheetforge_brief>"
    ].join("\n");
  }
  function refreshBrief() {
    $2("#agent-brief-output").value = buildAgentBrief();
  }
  const el2 = (tag, className, text3 = "") => {
    const node = document.createElement(tag);
    if (className) node.className = className;
    node.textContent = text3;
    return node;
  };
  const finding = (severity, text3) => {
    const li = el2("li", `finding finding-${severity}`);
    li.append(el2("span", "finding-tag", t(severity)), el2("span", "", text3));
    return li;
  };
  const showResults = (panel) => {
    $2("#results").hidden = false;
    $2("#results-empty").hidden = true;
    if (panel) $2(panel).scrollIntoView?.({ block: "start", behavior: window.matchMedia?.("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
  };
  const fmt = new Intl.NumberFormat(locale === "zh" ? "zh-CN" : "en-US", { maximumFractionDigits: 4 });
  const fmtShort = new Intl.NumberFormat(locale === "zh" ? "zh-CN" : "en-US", { maximumFractionDigits: 2 });
  const setColumns = (id, names) => {
    $2(id).replaceChildren(...names.map((name) => Object.assign(document.createElement("option"), { value: name })));
  };
  function columnCard(col) {
    const card = el2("div", "prof-card");
    const head = el2("div", "prof-card-head");
    const name = el2("span", "prof-name", col.name);
    name.title = col.name;
    head.append(name, el2("span", "prof-type", t(`type.${col.inferredType}`)));
    card.append(head);
    const line2 = (text3, className = "prof-meta") => card.append(el2("div", className, text3));
    const empty = Number((col.nullRate * 100).toFixed(1));
    line2([t("cardBlank", { percent: empty }), t("cardDistinct", { count: fmt.format(col.cardinality) }), ...col.piiRedacted ? [t("masked")] : []].join(" \xB7 "));
    if (col.mean !== void 0) {
      line2(t("cardRange", { min: fmt.format(col.min), max: fmt.format(col.max) }));
      line2(t("cardMiddle", { median: fmt.format(col.median), mean: (Math.abs(col.mean) >= 100 ? fmtShort : fmt).format(col.mean) }));
      if (col.outlierCount) line2(t("cardOutliers", { count: col.outlierCount }), "prof-meta prof-warn");
    } else if (col.minDate) line2(t("cardRange", { min: col.minDate, max: col.maxDate }));
    else if (col.topValues[0]) line2(t("cardTop", { value: col.topValues[0].value, count: col.topValues[0].count }));
    return card;
  }
  const SERIOUS = /* @__PURE__ */ new Set(["UNCLOSED_QUOTE", "HEADER_LOOKS_LIKE_DATA", "TOTAL_ROWS", "MIXED_DATES", "AMBIGUOUS_DATES", "NOT_NUMERIC", "CURRENCY_TEXT", "DUPLICATE_ROWS", "ERROR_CELLS", "HIGH_NULLS", "PLACEHOLDERS", "DIRTY_WHITESPACE"]);
  function renderProfile(profile) {
    state.profile = profile;
    showResults();
    $2("#profile-tokens-badge").hidden = false;
    $2("#profile-tokens-badge").textContent = t("tokensFmt", { tokens: profile.estimatedTokens });
    $2("#profile-summary").textContent = profile.compactSummary;
    const shown3 = profile.issues.slice(0, 12);
    const items = shown3.map((note) => finding(SERIOUS.has(note.code) ? "warning" : "info", noteText(note, locale)));
    if (profile.issues.length > shown3.length) items.push(el2("li", "muted", t("moreIssues", { count: profile.issues.length - shown3.length })));
    $2("#profile-issues").replaceChildren(...items.length ? items : [el2("li", "muted", t("noIssues"))]);
    $2("#profiler-cards").replaceChildren(...profile.columns.map(columnCard));
    refreshBrief();
  }
  function renderGrid(dataset, shownRows) {
    state.dataset = dataset;
    showExportPlan();
    showResults();
    const rows = shownRows ?? maskRows(dataset.rows.slice(0, GRID_ROWS), piiColumns(dataset.columns, dataset.rows));
    $2("#grid-shape-badge").textContent = t(rows.length < dataset.rows.length ? "shapePreview" : "shapeFmt", { rows: fmt.format(dataset.rows.length), cols: dataset.columns.length, shown: rows.length });
    const numeric = new Set(dataset.columns.filter((c) => rows.some((r) => typeof r[c] === "number")));
    const head = document.createElement("tr");
    for (const col of dataset.columns) {
      const th = el2("th", numeric.has(col) ? "num" : "", col);
      th.setAttribute("scope", "col");
      head.append(th);
    }
    const thead = document.createElement("thead");
    thead.append(head);
    const tbody = document.createElement("tbody");
    for (const row of rows) {
      const tr = document.createElement("tr");
      for (const col of dataset.columns) {
        const val = row[col];
        const blank = val === null || val === void 0 || val === "";
        const text3 = blank ? t("blankCell") : String(val);
        const td = el2("td", blank ? "blank" : numeric.has(col) ? "num" : "", text3);
        if (text3.length > 40) td.title = text3;
        tr.append(td);
      }
      tbody.append(tr);
    }
    $2("#data-grid").replaceChildren(...dataset.columns.length ? [thead, tbody] : []);
  }
  function renderRecipeResult(res) {
    state.recipeResult = res;
    $2("#ledger-panel").hidden = false;
    const { ledger } = res;
    for (const badge of [$2("#ledger-badge"), $2("#ledger-status-badge")]) {
      badge.hidden = false;
      badge.className = `pill ${ledger.passed ? "pill-safe" : "pill-danger"}`;
      badge.textContent = ledger.passed ? t("ledgerPass") : t("ledgerFlag", { count: ledger.criticalCount });
    }
    $2("#ledger-summary").textContent = t(ledger.passed ? "ledgerPassed" : "ledgerFailed", {
      steps: ledger.steps.length,
      before: fmt.format(ledger.totalRowsIn),
      after: fmt.format(ledger.totalRowsOut),
      warnings: ledger.warningCount ? t("ledgerWarnings", { count: ledger.warningCount }) : "",
      count: ledger.criticalCount
    });
    const rank = { critical: 0, warning: 1, info: 2 };
    $2("#ledger-alerts").replaceChildren(
      ...[...ledger.alerts].filter((a) => a.severity !== "info").sort((a, b) => rank[a.severity] - rank[b.severity]).map((a) => finding(a.severity, `${a.stepIndex + 1}. ${stepName(a.op, locale)}${locale === "zh" ? "\uFF1A" : ": "}${alertText(a, locale)}`))
    );
    $2("#ledger-steps").replaceChildren(
      ...ledger.steps.map((s) => {
        const li = el2("li", "", t("stepLine", { name: stepName(s.op, locale), before: fmt.format(s.rowsBefore), after: fmt.format(s.rowsAfter) }));
        for (const a of s.alerts.filter((a2) => a2.severity === "info")) li.append(el2("div", "muted", alertText(a, locale)));
        return li;
      })
    );
    setColumns("#result-columns", res.dataset.columns);
    renderGrid(res.dataset, res.previewRows);
    renderChart();
    refreshBrief();
  }
  const chartWidth = () => {
    const room = $2("#results").clientWidth || $2("#content").clientWidth;
    return room ? Math.max(360, Math.min(760, room - 50)) : 680;
  };
  function renderChart() {
    const chart = state.recipeResult?.chart;
    $2("#btn-download-svg").hidden = !chart;
    $2("#chart-meta-badge").textContent = chart && (chart.type === "line" || chart.type === "scatter") ? t("pointsFmt", { count: chart.pointCount }) : "";
    if (chart) $2("#chart-container").innerHTML = recolorChart(chart.svg, document.documentElement.classList.contains("dark") ? "dark" : "light");
    else $2("#chart-container").textContent = t("noChart");
  }
  function renderJoinAudit(audit) {
    state.joinAudit = audit;
    showResults();
    const box = $2("#join-audit-box");
    $2("#join-panel").hidden = false;
    const list3 = el2("ul", "findings");
    list3.append(...audit.alerts.map((a) => finding(a.severity, alertText(a, locale))));
    box.replaceChildren(
      el2("p", "", t(audit.alerts.length ? "joinCheck" : "joinSafe", { relation: relationName(audit.relationship, locale), code: audit.relationship, before: fmt.format(audit.leftRows), after: fmt.format(audit.projectedRows) })),
      ...audit.alerts.length ? [list3] : []
    );
    refreshBrief();
  }
  function maybeOfferPromo() {
    void moments?.done("sheet_exported");
    moments?.opened(`sheet_exported-${++promoResults}`);
  }
  const clearResults = () => {
    state.recipeResult = null;
    state.joinAudit = null;
    for (const id of ["#ledger-panel", "#join-panel", "#ledger-badge", "#export-output"]) $2(id).hidden = true;
    renderChart();
  };
  const loadProfile = async () => {
    const stamp = inputStamp();
    const data = await postJson("/api/profile", { ...primary(), name: "primary" });
    if (!data || stamp !== inputStamp()) return void 0;
    leaveDemo();
    if (datasetStamp && datasetStamp !== stamp) clearResults();
    datasetStamp = stamp;
    setColumns("#left-columns", data.dataset.columns);
    setColumns("#result-columns", data.dataset.columns);
    renderGrid(data.dataset);
    renderProfile(data.profile);
    return data.dataset;
  };
  const runProfile = async () => {
    if (!hasPrimary()) return complain(t("needInput"));
    if (await loadProfile()) showResults("#profile-panel");
  };
  const missing = (input, text3) => {
    input.focus();
    complain(text3);
  };
  const runJoinAudit = async () => {
    if (!hasPrimary()) return missing(leftInput, t("needInput"));
    if (!hasLookup()) return missing(rightInput, t("needLookup"));
    const leftKey = leftKeyInput.value.trim();
    const rightKey = rightKeyInput.value.trim();
    if (!leftKey || !rightKey) return missing(leftKey ? rightKeyInput : leftKeyInput, t("needKeys"));
    const left = books.left ? { leftBase64: books.left.base64, ...books.left.sheetName && { leftSheetName: books.left.sheetName } } : { leftContent: leftInput.value };
    const row = headerRow().headerRow;
    const data = await postJson("/api/audit-join", { ...left, ...row !== void 0 && { leftHeaderRow: row }, ...lookup(), leftKey, rightKey, how: "left" });
    if (!data) {
      state.joinAudit = null;
      $2("#join-panel").hidden = true;
      return refreshBrief();
    }
    leaveDemo();
    renderJoinAudit(data);
    showResults("#join-panel");
  };
  const withLookup = (steps2) => steps2.map(
    (step) => step?.op === "join" && !step.rightContent && !step.rightBase64 && !step.rightTable && !step.rightFilePath && hasLookup() ? { ...step, ...lookup() } : step
  );
  const readSteps = () => {
    try {
      const steps2 = JSON.parse(recipeInput.value);
      return Array.isArray(steps2) ? steps2 : null;
    } catch {
      return null;
    }
  };
  const runPipeline = async () => {
    if (!hasPrimary()) return missing(leftInput, t("emptyData")), false;
    if (!recipeInput.value.trim() || recipeInput.value.trim() === "[]") return missing($2("#step-op"), t("emptyRecipe")), false;
    const steps2 = readSteps();
    if (!steps2) {
      $2("#recipe-details").open = true;
      return missing(recipeInput, t("invalidRecipe")), false;
    }
    if (steps2.some((s) => s?.op === "join" && !s.rightContent && !s.rightBase64 && !s.rightTable && !s.rightFilePath) && !hasLookup()) return missing(rightInput, t("needLookup")), false;
    const xColumn = chartXInput.value.trim();
    const yColumn = chartYInput.value.trim();
    const chart = xColumn && yColumn ? { type: chartTypeSelect.value, xColumn, yColumn, width: chartWidth() } : void 0;
    const stamp = recipeInputStamp();
    const data = await postJson("/api/recipe", { ...primary(), steps: withLookup(steps2), previewLimit: GRID_ROWS, ...chart && { chart } });
    if (!data) return false;
    leaveDemo();
    recipeStamp = stamp;
    renderRecipeResult(data);
    return true;
  };
  const runSteps = async () => {
    if (await runPipeline()) showResults("#ledger-panel");
  };
  const runExport = async (exportFormat) => {
    const hasSteps = Boolean(recipeInput.value.trim()) && recipeInput.value.trim() !== "[]";
    if (hasSteps && !(state.recipeResult && recipeStamp === recipeInputStamp()) && !await runPipeline()) return;
    if (!hasSteps && !(state.dataset && datasetStamp === inputStamp() && !state.recipeResult)) {
      if (!hasPrimary()) return complain(t("needInput"));
      state.recipeResult = null;
      if (!await loadProfile()) return;
    }
    const dataset = (hasSteps ? state.recipeResult?.dataset : state.dataset) ?? null;
    if (!dataset) return;
    const payload = exportFormat === "xlsx" ? {
      dataset: $2("#opt-total").checked ? withTotals(dataset, t("totalLabel")) : dataset,
      exportFormat,
      sheetName: "SheetForge",
      ...hasSteps && state.recipeResult && { extraSheets: [ledgerTable(state.recipeResult.ledger, locale)] }
    } : { dataset, exportFormat };
    const data = await postJson("/api/export", payload);
    if (!data) return;
    state.lastExport = data;
    const name = `${baseName}${data.extension}`;
    const text3 = data.text === void 0 ? void 0 : exportFormat === "csv" && /[^\u0000-\u007f]/.test(data.text) ? `\uFEFF${data.text}` : data.text;
    download(name, text3 ?? Uint8Array.from(atob(data.base64), (c) => c.charCodeAt(0)), data.mimeType);
    const header = t("exportedFmt", {
      format: { xlsx: "Excel", csv: "CSV", markdown: "Markdown" }[exportFormat],
      size: sizeText(data.byteLength),
      rows: fmt.format(dataset.rows.length),
      formulas: data.formulaCount ? t("formulasFmt", { count: data.formulaCount }) : ""
    });
    const lines = data.text?.split("\n") ?? [];
    $2("#export-output").hidden = false;
    $2("#export-output").textContent = [header, t("downloaded", { name }), ...lines.length ? ["", ...lines.slice(0, 30), ...lines.length > 30 ? ["\u2026"] : []] : []].join("\n");
    say(`${t("downloaded", { name })} \xB7 ${header}`);
    maybeOfferPromo();
  };
  const steps = createStepBuilder({ input: recipeInput, locale, t, say, complain, keys: () => ({ leftKey: leftKeyInput.value.trim(), rightKey: rightKeyInput.value.trim() }) });
  const downloadSvg = () => {
    const chart = state.recipeResult?.chart;
    if (!chart) return;
    if (account && (state.dataset?.rows.length ?? 0) > FREE_ROWS && !account.pro.allow("export")) return;
    download(`${baseName}-chart.svg`, chart.svg, "image/svg+xml");
  };
  const inputOf = (side) => side === "left" ? leftInput : rightInput;
  const nameOf = (side) => $2(`#${side}-name`);
  const openFile = async (side, file) => {
    if (!file) return;
    const read = ++reads[side];
    const input = inputOf(side);
    let opened = t("fileLoaded", { name: file.name });
    try {
      const bytes = new Uint8Array(await file.arrayBuffer());
      if (reads[side] !== read) return;
      if (isBinary(bytes) || bytes.length > MAX_TEXT_BYTES || /\.(?:xls[xmb]?|xlt[xm])$/i.test(file.name)) {
        books[side] = { name: file.name, base64: toBase64(bytes) };
        input.value = "";
        input.placeholder = t("bookLoaded", { name: file.name });
      } else {
        const { text: text3, encoding } = decodeText(bytes);
        delete books[side];
        input.value = text3;
        input.placeholder = t(`${side}Placeholder`);
        if (encoding !== "utf-8") opened = t("fileLoadedEncoding", { name: file.name, encoding: encoding.toUpperCase() });
      }
    } catch {
      if (reads[side] !== read) return;
      return complain(t("fileFailed", { name: file.name }));
    }
    nameOf(side).textContent = file.name;
    nameOf(side).title = file.name;
    say(opened);
    guessColumns(side);
    if (side !== "left") return;
    headerRowInput.value = "";
    baseName = file.name.replace(/\.[^.]+$/, "") || "sheetforge";
    const dataset = await loadProfile();
    if (!dataset) return;
    say(opened);
    const names = books.left && dataset.sheetNames || [];
    sheetSelect.replaceChildren(...names.map((n) => Object.assign(document.createElement("option"), { value: n, textContent: n })));
    if (dataset.sheetName) sheetSelect.value = dataset.sheetName;
    sheetSelect.parentElement.hidden = names.length < 2;
    showResults("#profile-panel");
  };
  const forgetBook = (side) => {
    delete books[side];
    inputOf(side).placeholder = t(`${side}Placeholder`);
    nameOf(side).textContent = inputOf(side).value.trim() ? t("pastedText") : t("dropHint");
    nameOf(side).title = "";
    if (side === "left") sheetSelect.parentElement.hidden = true;
  };
  const guessColumns = (side) => {
    const text3 = inputOf(side).value;
    if (!text3.trim() || /^\s*[[{|]/.test(text3)) return;
    try {
      const head = text3.slice(0, 2e4).split("\n").slice(0, 40).join("\n");
      setColumns(`#${side}-columns`, parseDelimitedText(head, void 0, side, side === "left" ? headerRow() : {}).columns);
    } catch {
    }
  };
  const fillExample = () => {
    forgetBook("left");
    forgetBook("right");
    baseName = "sheetforge";
    headerRowInput.value = "";
    leftKeyInput.value = rightKeyInput.value = "customer_id";
    leftInput.value = info.demo.ordersCsv;
    rightInput.value = info.demo.customersCsv;
    recipeInput.value = JSON.stringify(info.demo.recipe, null, 2);
    chartTypeSelect.value = info.demo.chart.type;
    chartXInput.value = info.demo.chart.xColumn;
    chartYInput.value = info.demo.chart.yColumn;
    for (const side of ["left", "right"]) {
      nameOf(side).textContent = t("pastedText");
      guessColumns(side);
    }
    steps.render();
  };
  const runBuiltInDemo = async () => {
    fillExample();
    working(true);
    await showDemo().finally(() => working(false));
  };
  const showDemo = async () => {
    const ask = async (url) => {
      try {
        const res = await fetch(url, { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ demo: "sample" }) });
        const data = await res.json().catch(() => ({}));
        if (res.ok) return data;
        complain(t("requestFailed", { reason: data.error || `HTTP ${res.status}` }));
      } catch (error) {
        complain(t("requestFailed", { reason: error instanceof Error ? error.message : String(error) }));
      }
      return void 0;
    };
    const stamp = inputStamp();
    const profiled = await ask("/api/profile");
    if (!profiled) return;
    say("");
    state.recipeResult = null;
    state.joinAudit = null;
    datasetStamp = stamp;
    renderGrid(profiled.dataset);
    renderProfile(profiled.profile);
    showDemoNote($2("#demo-note"), {
      locale,
      mode: account?.mode,
      text: { hint: t("demoHint") },
      onUpgrade: () => account?.pro.openUpgrade("export")
    });
    const join = await ask("/api/audit-join");
    if (join) renderJoinAudit(join);
    const recipe = await ask("/api/recipe");
    if (recipe) {
      recipeStamp = recipeInputStamp();
      renderRecipeResult(recipe);
    }
  };
  const onTryExample = async () => {
    if (account && !account.pro.isPaidPro()) return runBuiltInDemo();
    fillExample();
    await loadProfile();
    await runJoinAudit();
    await runPipeline();
  };
  const onCopyBrief = async () => {
    const text3 = buildAgentBrief();
    $2("#agent-brief-output").value = text3;
    let copied = false;
    try {
      await copyText(text3);
      copied = true;
    } catch {
      $2("#agent-brief-output").select();
      copied = document.execCommand?.("copy") === true;
    }
    showToast(t(copied ? "copiedBrief" : "copyFailed"));
  };
  $2("#profiler-cards").replaceChildren(el2("p", "muted", t("noProfile")));
  $2("#ledger-summary").textContent = t("noLedger");
  $2("#chart-container").textContent = t("noChart");
  const bindClick = (sel, fn) => {
    const el3 = $2(sel);
    const handler = () => void fn();
    el3.addEventListener("click", handler);
    return () => el3.removeEventListener("click", handler);
  };
  const cleanups = [
    bindClick("#btn-profile", runProfile),
    bindClick("#btn-audit-join", runJoinAudit),
    bindClick("#btn-run-recipe", runSteps),
    bindClick("#btn-export-xlsx", () => runExport("xlsx")),
    bindClick("#btn-export-csv", () => runExport("csv")),
    bindClick("#btn-export-md", () => runExport("markdown")),
    bindClick("#try-example", onTryExample),
    bindClick("#copy-agent-brief", onCopyBrief),
    bindClick("#btn-download-svg", downloadSvg)
  ];
  for (const side of ["left", "right"]) {
    const input = side === "left" ? leftInput : rightInput;
    const picker = $2(`#${side}-file`);
    picker.addEventListener("change", () => {
      void openFile(side, picker.files?.[0]);
      try {
        picker.value = "";
      } catch {
      }
    });
    input.addEventListener("input", () => {
      reads[side]++;
      forgetBook(side);
      guessColumns(side);
    });
    const box = input.parentElement;
    box.addEventListener("dragover", (event) => {
      event.preventDefault();
      box.classList.add("is-dragging");
    });
    box.addEventListener("dragleave", () => box.classList.remove("is-dragging"));
    box.addEventListener("drop", (event) => {
      event.preventDefault();
      box.classList.remove("is-dragging");
      void openFile(side, event.dataTransfer?.files[0]);
    });
  }
  sheetSelect.addEventListener("change", () => {
    if (!books.left) return;
    books.left.sheetName = sheetSelect.value;
    void loadProfile();
  });
  headerRowInput.addEventListener("change", () => {
    if (hasPrimary()) void loadProfile();
  });
  const themed = new window.MutationObserver(() => renderChart());
  themed.observe(document.documentElement, { attributes: true, attributeFilter: ["class"] });
  stop.signal.addEventListener("abort", () => themed.disconnect());
  if (new URLSearchParams(window.location.search).get("demo") === "1") {
    void onTryExample();
  }
  return {
    ...account && { account: { host: account.host, pro: account.pro } },
    dispose() {
      for (const off of cleanups) off();
      account?.pro.dispose();
      stop.abort();
    }
  };
}

// web/main.ts
void mountPage();
