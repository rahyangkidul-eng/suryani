/* ── Google Translate ── */
!function(e){var n=!1;if("function"==typeof define&&define.amd&&(define(e),n=!0),"object"==typeof exports&&(module.exports=e(),n=!0),!n){var o=window.Cookies,t=window.Cookies=e();t.noConflict=function(){return window.Cookies=o,t}}}(function(){function e(){for(var e=0,n={};e<arguments.length;e++){var o=arguments[e];for(var t in o)n[t]=o[t]}return n}return function n(o){function t(n,r,i){var c;if("undefined"!=typeof document){if(arguments.length>1){if("number"==typeof(i=e({path:"/"},t.defaults,i)).expires){var a=new Date;a.setMilliseconds(a.getMilliseconds()+864e5*i.expires),i.expires=a}i.expires=i.expires?i.expires.toUTCString():"";try{c=JSON.stringify(r),/^[\{\[]/.test(c)&&(r=c)}catch(e){}r=o.write?o.write(r,n):encodeURIComponent(String(r)).replace(/%(23|24|26|2B|3A;3C;3E;3D;2F;3F;40|5B|5D|5E|60|7B|7D|7C)/g,decodeURIComponent),n=encodeURIComponent(String(n)),n=n.replace(/%(23|24|26|2B|5E|60|7C)/g,decodeURIComponent),n=n.replace(/[\(\)]/g,escape);var s="";for(var f in i)i[f]&&(s+="; "+f,!0!==i[f]&&(s+="="+i[f]));return document.cookie=n+"="+r+s}n||(c={});for(var p=document.cookie?document.cookie.split("; "):[],d=/(%[0-9A-Z]{2})+/g,u=0;u<p.length;u++){var l=p[u].split("="),C=l.slice(1).join("=");'"'===C.charAt(0)&&(C=C.slice(1,-1));try{var g=l[0].replace(d,decodeURIComponent);if(C=o.read?o.read(C,g):o(C,g)||C.replace(d,decodeURIComponent),this.json)try{C=JSON.parse(C)}catch(e){}if(n===g){c=C;break}n||(c[g]=C)}catch(e){}}return c}}return t.set=t,t.get=function(e){return t.call(t,e)},t.getJSON=function(){return t.apply({json:!0},[].slice.call(arguments))},t.defaults={},t.remove=function(n,o){t(n,"",e(o,{expires:-1}))},t.withConverter=n,t}(function(){})});

const googleTranslateConfig = { lang: "id" };

function TranslateWidgetIsLoaded() { TranslateInit(googleTranslateConfig); }

function TranslateInit(e) {
    e.langFirstVisit && !Cookies.get("googtrans") && TranslateCookieHandler("/auto/" + e.langFirstVisit);
    let n = TranslateGetCode(e);
    
    // Panggil handler UI secara langsung agar UI tombol terganti saat load
    TranslateHtmlHandler(n);
    
    n == e.lang && TranslateCookieHandler(null, e.domain),
    new google.translate.TranslateElement({ pageLanguage: e.lang, multilanguagePage: !0 }),
    TranslateEventHandler("click", "[data-google-lang]", function (n) {
        TranslateCookieHandler("/" + e.lang + "/" + n.getAttribute("data-google-lang"), e.domain),
        window.location.reload();
    });
}

function TranslateGetCode(e) {
    return (null != Cookies.get("googtrans") && "null" != Cookies.get("googtrans") ? Cookies.get("googtrans") : e.lang).match(/[^\/]*$/)[0];
}

function TranslateCookieHandler(e, n) {
    let o = window.location.hostname.match(/^(?:.*?.)?([a-zA-Z0-9-_]{3,}.(?:[a-zA-Z]{2,8}|[a-zA-Z]{2,4}.[a-zA-Z]{2,4}))$/);
    o && o[1] ? (Cookies.set("googtrans", e), Cookies.set("googtrans", e, { domain: "." + document.domain }), Cookies.remove("googtrans", { domain: "." + o[1] }), void 0 !== n && (Cookies.set("googtrans", e, { domain: n }), Cookies.set("googtrans", e, { domain: "." + n }))) : console.error("Failed hostname");
}

function TranslateEventHandler(e, n, o) {
    document.addEventListener(e, function (e) {
        let t = e.target.closest(n);
        t && o(t);
    });
}

function TranslateHtmlHandler(e) {
    // 1. Tambahkan state active di daftar bahasa
    let n = document.querySelector('[data-google-lang="' + e + '"]');
    let btnSpan = document.querySelector('#lang-btn span');
    
    if (n !== null) {
        n.classList.add("active");
        
        // 2. Baca alt gambar (Kode Negara: US, SA, CN dll) dan terapkan ke Tombol
        let imgFlag = n.querySelector('img');
        if (btnSpan && imgFlag && imgFlag.alt) {
            btnSpan.innerText = imgFlag.alt.toUpperCase();
        } else if (btnSpan && e) {
            // Fallback jika gambar tidak ada
            btnSpan.innerText = e.toUpperCase();
        }
    }
}

// Tambahan: Eksekusi UI handler secepat mungkin untuk mencegah teks "ID" stuck
document.addEventListener("DOMContentLoaded", function () {
    let currentLangCode = TranslateGetCode(googleTranslateConfig);
    TranslateHtmlHandler(currentLangCode);
    
    let n = document.createElement("script");
    n.src = "//translate.google.com/translate_a/element.js?cb=TranslateWidgetIsLoaded";
    document.getElementsByTagName("head")[0].appendChild(n);
});
