// ==UserScript==
// @name        prehrajto
// @namespace   Violentmonkey Scripts
// @match       *://prehraj.to/*
// @match       *://prehrajto.cz/*
// @grant       none
// @version     2.0
// @author      LoupeznikKaraba
// @description none
// ==/UserScript==

if (typeof sources !== 'undefined') {
    h1 = document.getElementsByTagName("h1")[0];
    buttons = "";
    buttons += `<div>Video:</div>`;
    sources.videos.map((item) => {
        buttons += `<a style="text-decoration: underline;" href="${item.src}">${item.res}p</a><br>`;
    });
    if (sources.tracks.length > 0) {
        buttons += `<div>Subtitles:</div>`;
        sources.tracks.map((item) => {
        buttons += `<a style="text-decoration: underline;" href="${item.src}">${item.label}</a><br>`;
    });
    }
    h1.innerHTML = `${h1.innerHTML}<br/>${buttons}`;
}
