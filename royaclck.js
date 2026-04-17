/**
 * click-analytics 1.0.8
 * Generated: 2024-07-30
 */

!function() {
    "use strict";
    var n = ""
      , e = "null";
    function t(t) {
        return void 0 === t ? n : "number" == typeof t ? t : e
    }
    function o(t) {
        return void 0 === t ? n : "number" == typeof t ? "" + t : e
    }
    function i(t) {
        return void 0 === t ? n : !0 === t ? 1 : !1 === t ? 0 : e
    }
    function r(t) {
        return void 0 === t ? n : "string" == typeof t ? t : e
    }
    function a(n) {
        return "object" == typeof n && "then"in n && n instanceof window.Promise
    }
    function c(n, e) {
        for (var t in e)
            n[t] = e[t];
        return n
    }
    function d(t) {
        return null === t ? n : t.length ? void 0 === t[0] || void 0 === t[1] ? n : "number" != typeof t[0] || "number" != typeof t[1] ? e : Math.round(t[0]) + "x" + Math.round(t[1]) : e
    }
    function u(t, o, i) {
        if (!t)
            return n;
        var r = t[o]
          , a = t[i];
        return "number" != typeof r || "number" != typeof a ? e : [Math.round(r), Math.round(a)]
    }
    function l(n, e) {
        n = n.replace(/[\[\]]/g, "\\$&");
        var t = new RegExp("[?&]" + n + "(=([^&#]*)|&|#|$)").exec(e);
        if (t && t[2])
            return decodeURIComponent(t[2].replace(/\+/g, " "))
    }
    function v(n, e, t) {
        n.addEventListener ? n.addEventListener(e, t) : n.attachEvent && n.attachEvent("on" + e, t)
    }
    function f(n, e, t) {
        n.removeEventListener ? n.removeEventListener(e, t) : n.detachEvent && n.detachEvent("on" + e, t)
    }
    function s() {
        return new function() {
            var n = "performance"in window ? function() {
                return performance.now()
            }
            : function() {
                return (new Date).getTime()
            }
              , e = n();
            this.get = function() {
                return Math.round(n() - e)
            }
        }
    }
    function m(n, e, t) {
        var o = new XMLHttpRequest;
        o.open("POST", n),
        o.setRequestHeader("Content-type", "application/x-www-form-urlencoded"),
        o.onreadystatechange = function() {
            if (o.readyState === XMLHttpRequest.DONE)
                if (200 === o.status)
                    try {
                        var n = JSON.parse(o.responseText);
                        t(n)
                    } catch (n) {
                        t({
                            error: "Unable to parse"
                        })
                    }
                else
                    t({
                        error: "Failed to fetch"
                    })
        }
        ,
        o.send(g(e))
    }
    function g(n) {
        var e = "";
        for (var t in n)
            n.hasOwnProperty(t) && (e += t + "=" + encodeURIComponent(n[t]) + "&");
        return e
    }
    function w(n) {
        var e = []
          , t = void 0
          , o = 1
          , i = !0;
        function r(n, e) {
            var t = n[0]
              , i = n[1];
            try {
                o++,
                i((function(n) {
                    c(e, n),
                    0 == --o && a(e)
                }
                ))
            } catch (n) {
                e["err_" + t] = n.message,
                0 == --o && a(e)
            }
        }
        function a(n) {
            t = n;
            for (var o = 0; o < e.length; o++)
                e[o](t);
            e = []
        }
        return function(c) {
            i ? (i = !1,
            e.push(c),
            function() {
                for (var e = {}, t = 0; t < n.length; t++)
                    r(n[t], e);
                0 == --o && a(e)
            }()) : void 0 === t ? e.push(c) : c(t)
        }
    }
    function h() {
        return function() {
            var n = [];
            try {
                for (var e = document.querySelectorAll("iframe[title=BingAds]"), t = 0; t < e.length; t++)
                    for (var o = e[t].contentDocument.querySelectorAll("div.textAd a"), i = 0; i < o.length; i++)
                        n.push(o[i])
            } catch (n) {
                console.warn("Error during ads scanning 1")
            }
            try {
                var r = Array.from(document.querySelectorAll("ol.adContainer a")).filter((n => -1 !== n.href.indexOf("/serp/")));
                for (t = 0; t < r.length; t++)
                    n.push(r[t])
            } catch (n) {
                console.warn("Error during ads scanning 2")
            }
            return n
        }()
    }
    var p = "clck-analytics.com"
      , b = "static.clck-analytics.com"
      , y = {
        collector_host: p,
        cdn_path: b
    }
      , _ = c({}, Object.freeze({
        __proto__: null,
        collector_host: p,
        cdn_path: b,
        default: y
    }));
    function x(n) {
        _ = c(_, n)
    }
    function E() {
        return _
    }
    function A(n, e) {
        switch (n.canPlayType(e)) {
        case "maybe":
            return "m";
        case "probably":
            return "p";
        default:
            return "n"
        }
    }
    var S, T = 0, k = 1, C = function() {
        if ("sendBeacon"in navigator && "onvisibilitychange"in document)
            return k;
        return T
    }();
    function P(n) {
        return n || (n = 5e3),
        void 0 === S && (S = function(n, e) {
            return C === k ? new M(n,e) : new D(n,e)
        }(window, n)),
        S
    }
    function D(n, e) {
        var t = [];
        this.oncomplete = function(n) {
            t.push(n)
        }
        ,
        v(n, "beforeunload", i);
        var o = n.setTimeout((function() {
            f(n, "beforeunload", i),
            t = q(t)
        }
        ), e);
        function i() {
            f(n, "beforeunload", i),
            n.clearTimeout(o),
            t = q(t)
        }
    }
    function M(n, e) {
        var t = [];
        function o() {
            n.clearInterval(r),
            f(n, "beforeunload", o),
            t = q(t)
        }
        function i(e) {
            "hidden" === n.document.visibilityState && (t = q(t))
        }
        this.oncomplete = function(n) {
            t.push(n)
        }
        ,
        v(n.document, "visibilitychange", i),
        v(n, "beforeunload", o);
        var r = n.setTimeout((function() {
            f(n, "beforeunload", o),
            f(n.document, "visibilitychange", i),
            t = q(t)
        }
        ), e)
    }
    function q(n) {
        for (var e = 0; e < n.length; e++)
            try {
                n[e]()
            } catch (n) {
                console.error(n)
            }
        return []
    }
    var O = [["rid", function(n) {
        n({
            rid: r(((new Date).getTime() * Math.random()).toString(26))
        })
    }
    ], ["acid", function(n) {
        n({
            acid: o(E().account)
        })
    }
    ], ["chnl", function(t) {
        var o = E()
          , i = n;
        if (o.channel)
            i = "" + o.channel;
        else if (o.channel_param)
            i = l(o.channel_param, location.href);
        else if (o.channel_regexp instanceof RegExp) {
            var a = o.channel_regexp.exec(location.href);
            i = a ? a[1] : n
        } else if ("function" == typeof o.channel_func)
            try {
                i = o.channel_func()
            } catch (n) {
                i = e
            }
        t({
            chan: r(i)
        })
    }
    ], ["au", function(n) {
        var e, t = E();
        t.adunit_param && (e = l(t.adunit_param, location.href)),
        n({
            au: r(e)
        })
    }
    ], ["ln", function(o) {
        var i = {
            ln: n,
            lnl: n
        };
        void 0 !== navigator.languages && (i.ln = function(t) {
            if (void 0 === t)
                return n;
            if (!(t instanceof Array || "length"in t))
                return e;
            for (var o = "", i = 0; i < t.length; i++)
                o.length && (o += ","),
                o += r(t[i]);
            return o
        }(navigator.languages),
        i.lnl = t(navigator.languages.length)),
        o(i)
    }
    ], ["hsc", function(n) {
        n({
            hsc: i("chrome"in window)
        })
    }
    ], ["frc", function(n) {
        var t;
        try {
            var o = document.createElement("iframe");
            o.srcdoc = "blank page",
            document.body.appendChild(o),
            t = void 0 !== o.contentWindow.chrome,
            document.body.removeChild(o)
        } catch (t) {
            return void n({
                frc: e
            })
        }
        n({
            frc: i(t)
        })
    }
    ], ["dbt", function(e) {
        if (window.console && window.console.debug) {
            var t = 0
              , o = /./
              , r = o.toString;
            o.toString = function() {
                return t++,
                "spky"
            }
            ,
            console.debug(o),
            o.toString = r;
            var a = t > 0;
            if (a) {
                var c = window.outerWidth - window.innerWidth > 170
                  , d = window.outerHeight - window.innerHeight > 170;
                a = c || d
            }
            e({
                dbt: i(a)
            })
        } else
            e({
                dbt: n
            })
    }
    ], ["pnt", function(t) {
        if (navigator.permissions && "query"in navigator.permissions) {
            var o = navigator.permissions.query({
                name: "notifications"
            });
            a(o) ? o.then((function(n) {
                t({
                    pnt: r(n.state)
                })
            }
            )).catch((function(n) {
                t({
                    pnt: e,
                    pnt_err: "some error"
                })
            }
            )) : t({
                pnt: e,
                pnt_err: "not a promise"
            })
        } else
            t({
                pnt: n
            })
    }
    ], ["prb", function(n) {
        n({
            prb: r(navigator.productSub)
        })
    }
    ], ["tz", function(n) {
        n({
            tz: t((new Date).getTimezoneOffset())
        })
    }
    ], ["hid", function(n) {
        n({
            hid: i(document.hidden)
        })
    }
    ], ["ifrm", function(n) {
        for (var e = window, t = 0; e !== window.top; )
            t++,
            e = e.parent;
        n({
            ifrm: i(window !== window.parent),
            ifrmn: o(t)
        })
    }
    ], ["ao", function(n) {
        var e, t = location.ancestorOrigins;
        t && t.length && (e = t[t.length - 1]),
        n({
            ao: r(e)
        })
    }
    ], ["ref", function(n) {
        var e = document.referrer;
        if (e) {
            var t = e.indexOf("://");
            t >= 0 && (e = e.substring(t + 3)),
            (t = e.indexOf("/")) >= 0 && (e = e.substring(0, t))
        }
        n({
            refdm: r(e)
        })
    }
    ], ["hst", function(n) {
        n({
            hst: r(document.location.host)
        })
    }
    ], ["ismb", function(n) {
        var e = "0";
        void 0 !== window.orientation ? e = "o" : "ontouchstart"in document.documentElement ? e = "t" : (window.navigator.msMaxTouchPoints || window.navigator.maxTouchPoints) > 0 && (e = "p"),
        n({
            ismb: r(e)
        })
    }
    ], ["mqw", function(e) {
        "matchMedia"in window || "function" != typeof window.matchMedia ? e({
            mqq: i(window.matchMedia("(min-width: " + (window.innerWidth - 1) + "px)").matches)
        }) : e({
            mqq: n
        })
    }
    ], ["bat", function(o) {
        "getBattery"in window.navigator ? "function" == typeof window.navigator.getBattery && a(window.navigator.getBattery()) ? window.navigator.getBattery().then((function(n) {
            o({
                bch: i(n.charging),
                blv: t(n.level)
            })
        }
        )).catch((function(n) {
            o({
                bch: e,
                blv: e
            })
        }
        )) : o({
            bch: e,
            blv: e
        }) : o({
            bch: n,
            blv: n
        })
    }
    ], ["mem", function(n) {
        n({
            my: t(navigator.deviceMemory)
        })
    }
    ], ["geo", function(e) {
        "geolocation"in navigator ? e({
            geo: i("[object Geolocation]" === navigator.geolocation.toString())
        }) : e({
            geo: n
        })
    }
    ], ["mmd", function(t) {
        if (navigator.mediaDevices && navigator.mediaDevices.enumerateDevices)
            if ("bound reportBlock" === navigator.mediaDevices.enumerateDevices.name)
                t({
                    mmd: e
                });
            else {
                var o = navigator.mediaDevices.enumerateDevices();
                if (a(o)) {
                    var i = {
                        audiooutput: 0,
                        audioinput: 0,
                        videoinput: 0
                    };
                    o.then((function(n) {
                        if (void 0 !== n)
                            for (var e, o = 0; o < n.length; o++)
                                e = [n[o].kind],
                                i[e] = i[e] + 1;
                        t({
                            mmd_ao: i.audiooutput,
                            mmd_ai: i.audioinput,
                            mmd_vi: i.videoinput
                        })
                    }
                    )).catch((function(n) {
                        t({
                            mmd_ao: e,
                            mmd_ai: e,
                            mmd_vi: e
                        })
                    }
                    ))
                } else
                    t({
                        mmd_ao: e,
                        mmd_ai: e,
                        mmd_vi: e
                    })
            }
        else
            t({
                mmd_ao: n,
                mmd_ai: n,
                mmd_vi: n
            })
    }
    ], ["thch", function(n) {
        var e = 0
          , o = !1;
        void 0 !== navigator.maxTouchPoints ? e = navigator.maxTouchPoints : void 0 !== navigator.msMaxTouchPoints && (e = navigator.msMaxTouchPoints);
        try {
            document.createEvent("TouchEvent"),
            o = !0
        } catch (n) {}
        var r = "ontouchstart"in window;
        n({
            thx: t(e),
            the: i(o),
            ths: i(r)
        })
    }
    ], ["cpc", function(n) {
        n({
            cpc: r(navigator.cpuClass)
        })
    }
    ], ["ocp", function(n) {
        n({
            ocp: r(navigator.oscpu)
        })
    }
    ], ["hwc", function(n) {
        n({
            hwc: t(navigator.hardwareConcurrency)
        })
    }
    ], ["hrl", function(e) {
        if ("devicePixelRatio"in window && window.devicePixelRatio >= 2) {
            var t = document.createElement("div");
            t.style.border = ".5px solid transparent",
            document.body.appendChild(t);
            var o = t.offsetHeight;
            document.body.removeChild(t),
            e({
                hrl: i(1 === o)
            })
        } else
            e({
                hrl: n
            })
    }
    ], ["pjs", function(n) {
        var e = "" + i("callPhantom"in window) + i("_phantom"in window) + i("phantom"in window);
        n({
            phj: e = parseInt(e, 2)
        })
    }
    ], ["njs", function(n) {
        n({
            nmj: i("__nightmare"in window)
        })
    }
    ], ["sel", function(n) {
        var e = "" + i("webdriver"in window) + i("_Selenium_IDE_Recorder"in window) + i("callSelenium"in window) + i("_selenium"in window) + i("__webdriver_script_fn"in document) + i("__driver_evaluate"in document) + i("__webdriver_evaluate"in document) + i("__selenium_evaluate"in document) + i("__fxdriver_evaluate"in document) + i("__driver_unwrapped"in document) + i("__webdriver_unwrapped"in document) + i("__selenium_unwrapped"in document) + i("__fxdriver_unwrapped"in document) + i("__webdriver_script_func"in document) + i(null !== document.documentElement.getAttribute("selenium")) + i(null !== document.documentElement.getAttribute("webdriver")) + i(null !== document.documentElement.getAttribute("driver"));
        n({
            sln: e = parseInt(e, 2)
        })
    }
    ], ["wbdrv", function(n) {
        n({
            wbd: i("webdriver"in navigator),
            wbde: i(navigator.webdriver)
        })
    }
    ], ["sqm", function(n) {
        var t;
        try {
            t = i(window.external && window.external.toString && window.external.toString().indexOf("Sequentum") > -1 || !1)
        } catch (n) {
            t = e
        }
        n({
            sqm: t
        })
    }
    ], ["acd", function(e) {
        var t = document.createElement("audio");
        t.canPlayType ? e({
            acd: A(t, 'audio/ogg; codecs="vorbis"') + A(t, "audio/mpeg;") + A(t, 'audio/wav; codecs="1"') + A(t, "audio/x-m4a;") + A(t, "audio/aac;")
        }) : e({
            acd: n
        })
    }
    ], ["vcd", function(e) {
        var t = document.createElement("video");
        t.canPlayType ? e({
            vcd: A(t, 'video/ogg; codecs="theora"') + A(t, 'video/mp4; codecs="avc1.42E01E"') + A(t, 'video/webm; codecs="vp8, vorbis"')
        }) : e({
            vcd: n
        })
    }
    ], ["cnvs", function(n) {
        try {
            var t = new Image
              , o = document.createElement("canvas").getContext("2d");
            t.onload = function() {
                o.drawImage(t, 0, 0),
                o.globalCompositeOperation = "multiply",
                o.fillStyle = "rgba(127, 127, 127, 0.5)",
                o.fillRect(0, 0, 1, 1);
                var e = o.getImageData(0, 0, 1, 1).data
                  , i = e[0].toString(16) + e[1].toString(16) + e[2].toString(16) + e[3].toString(16);
                n({
                    cnvs: i
                })
            }
            ,
            t.onerror = function() {
                n({
                    cnvs: e
                })
            }
            ,
            t.src = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAAC0lEQVQYV2NgAAIAAAUAAarVyFEAAAAASUVORK5CYII="
        } catch (t) {
            n({
                cnvs: e
            })
        }
    }
    ], ["plg", function(n) {
        var e = navigator.plugins.length
          , o = "PluginArray"in window ? navigator.plugins instanceof PluginArray : void 0
          , r = e ? "[object Plugin]" === navigator.plugins[0].toString() : void 0;
        n({
            pal: t(e),
            pai: i(o),
            pli: i(r)
        })
    }
    ], ["flv", function(n) {
        var e, t = "Shockwave Flash", o = "application/x-shockwave-flash";
        if (void 0 !== navigator.plugins && "object" == typeof navigator.plugins[t]) {
            var i = navigator.plugins[t].description;
            if (i && (void 0 === navigator.mimeTypes || !navigator.mimeTypes[o] || navigator.mimeTypes[o].enabledPlugin))
                e = (i = i.replace(/^.*\s+(\S+\s+\S+$)/, "$1")).replace(/^(.*)\..*$/, "$1") + "." + i.replace(/^.*\.(.*)\s.*$/, "$1") + "." + (/[a-zA-Z]/.test(i) ? i.replace(/^.*[a-zA-Z]+(.*)$/, "$1") : 0)
        }
        if (!e && void 0 !== window.ActiveXObject)
            try {
                var a = new ActiveXObject("ShockwaveFlash.ShockwaveFlash");
                a && (i = a.GetVariable("$version")) && (e = (i = i.split(" ")[1].split(","))[0] + "." + i[1] + "." + i[2])
            } catch (n) {}
        n({
            swfv: r(e)
        })
    }
    ], ["jav", function(n) {
        var e;
        try {
            for (var t = 0, o = navigator.mimeTypes.length; t < o; ++t) {
                null != (a = navigator.mimeTypes[t].type.match(/^application\/x-java-applet;jpi-version=(.*)$/)) && (e = a[1])
            }
            if (navigator.plugins && navigator.plugins.length) {
                var i = 0;
                for (o = navigator.plugins.length; i < o; ++i) {
                    var a;
                    null != (a = navigator.plugins[i].name.match(/^Java.*[\b ]+([\d ]+.+)$/)) && (e = a[1])
                }
            }
        } catch (n) {}
        n({
            jvv: r(e)
        })
    }
    ], ["scr", function(n) {
        n({
            win: d([window.innerWidth, window.innerHeight]),
            wout: d([window.outerWidth, window.outerHeight]),
            wpof: d([window.pageXOffset, window.pageYOffset]),
            bcld: d([document.body.clientWidth, document.body.clientHeight]),
            scrp: d([window.screenX, window.screenY]),
            scrw: d([window.screen.width, window.screen.height]),
            scrad: d([window.screen.availWidth, window.screen.availHeight]),
            spd: t(window.screen.pixelDepth),
            pxr: t(window.devicePixelRatio),
            _ws: d(u(window, "innerWidth", "innerHeight") || u(document.documentElement, "offsetWidth", "offsetHeight") || u(document.body, "clientWidth", "clientHeight")),
            _wp: d(u(window, "screenLeft", "screenTop") || u(window, "screenX", "screenY"))
        })
    }
    ], ["ckl", function(n) {
        n({
            ckl: o(document.cookie.length)
        })
    }
    ], ["strg", function(n) {
        function t(n, t) {
            try {
                return i(void 0 !== n[t])
            } catch (n) {
                return e
            }
        }
        n({
            sck: i(!0 === navigator.cookieEnabled),
            sls: t(window, "localStorage"),
            sss: t(window, "sessionStorage"),
            six: t(window, "indexedDB"),
            sdb: t(window, "openDatabase")
        })
    }
    ], ["vcrd", function(t) {
        var o = {
            vvr: n,
            vrd: n
        };
        try {
            var i = document.createElement("canvas")
              , a = i.getContext("webgl") || i.getContext("experimental-webgl");
            a.getSupportedExtensions().indexOf("WEBGL_debug_renderer_info") >= 0 && (o.vvr = r(a.getParameter(a.getExtension("WEBGL_debug_renderer_info").UNMASKED_VENDOR_WEBGL)),
            o.vrd = r(a.getParameter(a.getExtension("WEBGL_debug_renderer_info").UNMASKED_RENDERER_WEBGL)))
        } catch (n) {
            o.vvr = e,
            o.vrd = e
        }
        t(o)
    }
    ], ["q", function(e) {
        var t = location.href.split("?");
        e({
            q: t = 2 === t.length ? t[1] : n
        })
    }
    ]]
      , R = [["accm", function(e) {
        if ("ondevicemotion"in window) {
            var t = setTimeout((function() {
                window.ondevicemotion = null,
                e({
                    accm: 0
                })
            }
            ), 300);
            window.ondevicemotion = function(n) {
                window.ondevicemotion = null,
                clearTimeout(t);
                var o = null !== n.accelerationIncludingGravity.x ? 2 : 1;
                e({
                    accm: o
                })
            }
        } else
            e({
                accm: n
            })
    }
    ], ["mpth", function(n) {
        var e, t = 0;
        function o(n) {
            var o, i = "x"in (o = n) && "y"in o ? {
                x: o.x,
                y: o.y
            } : {
                x: o.pageX,
                y: o.pageY
            };
            e && (t += Math.sqrt(Math.pow(i.x - e.x, 2) + Math.pow(i.y - e.y, 2))),
            e = i
        }
        P().oncomplete((function() {
            f(document, "mousemove", o),
            n({
                mpth: Math.round(t)
            })
        }
        )),
        v(document, "mousemove", o)
    }
    ], ["bilat", function(n) {
        var o = document.createElement("img")
          , i = s();
        o.onerror = function() {
            n({
                bmg: o.width + "x" + o.height,
                lat: t(i.get())
            }),
            document.body.removeChild(o)
        }
        ,
        o.onload = function() {
            n({
                bmg: e,
                lat: t(i.get())
            }),
            document.body.removeChild(o)
        }
        ,
        (o = document.body.appendChild(o)).src = "https://" + E().cdn_path + "/cc6529f5-02e2-41f0-a529-a78c3619004b.png"
    }
    ]];
    function B() {
        return w(O)
    }
    function W() {
        return w(R)
    }
    function j(n) {
        return function(e) {
            var t, o = s(), i = 0;
            function r(n) {
                var r = t ? o.get() - t : "";
                n = c(n, {
                    clkc: ++i,
                    clkt1: o.get(),
                    clkt2: r
                }),
                t = o.get(),
                e(n)
            }
            !function(n, e) {
                "complete" === n.readyState ? e() : v(window, "load", (function n() {
                    f(window, "load", n),
                    e()
                }
                ))
            }(document, (function() {
                for (var e = h(), t = 0; t < e.length; t++)
                    v(e[t], "click", (function() {
                        n(r)
                    }
                    ));
                "function" == typeof window.rsoc && (console.log("Enabling rsoc click handler"),
                window.addEventListener("message", (function(e) {
                    "string" == typeof e.data && e.data.startsWith("FSXDC,.aCS:") && n(r)
                }
                )))
            }
            ))
        }
    }
    var I = C === T ? L : H;
    function L(n, e) {
        var t = new Image;
        t.onload = t.onerror = function() {
            document.body.removeChild(t)
        }
        ,
        document.body.appendChild(t),
        "object" == typeof e && (n += "?" + g(e)),
        t.src = n
    }
    function H(n, e) {
        if (!("sendBeacon"in navigator))
            throw new Error("navigator.sendBeacon is not available");
        navigator.sendBeacon(n, new URLSearchParams(e))
    }
    !function() {
        x({
            channel_param: void 0,
            adunit_param: void 0,
            mode: "lander"
        });
        var n = window.clcka
          , e = n.q || []
          , t = void 0
          , o = {
            init: function(n) {
                x(n)
            },
            exec: function(n) {
                "function" == typeof n && (t = n),
                "redir" === E().mode ? (P(v("redir")),
                w([["instant", B()], ["continuous", W()]])(d)) : function() {
                    P(v("lander"));
                    var n = B();
                    n(a);
                    var e = W()
                      , t = w([["instant", n], ["continuous", e]]);
                    t(i),
                    j(t)(r)
                }()
            }
        };
        function i(n) {
            u(n)
        }
        function r(n) {
            u(n)
        }
        function a(n) {
            void 0 !== t && m(l("check"), n, t)
        }
        function d(n) {
            void 0 !== t ? (n = c({
                cnc: 1
            }, n),
            m(l("check"), n, t)) : u(n)
        }
        function u(n) {
            var e = l("collect");
            I(e, n)
        }
        function l(n) {
			return "https://anypix.io/api/log/ads/service?logType=ads_lander"
            //return "https://" + E().collector_host + "/" + n
        }
        function v(n) {
            return "redir" === n ? 1e3 : 5e3
        }
        window.clcka = n = function() {
            o[arguments[0]].apply(this, Array.prototype.slice.call(arguments, 1))
        }
        ,
        e.forEach((function(e) {
            n.apply(this, e)
        }
        ))
    }()
}();
