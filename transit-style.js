/* Gaya bersama untuk jaringan transit: warna, lebar rel, dan label stasiun */
var TRANSIT = {
    krl: {color: '#ff5c6a', label: 'KRL Commuter Line'},
    mrt: {color: '#2ee6a6', label: 'MRT Jakarta'},
    lrt: {color: '#5aa2ff', label: 'LRT'}
};
function transitTitleCase(t) {
    return String(t || '').toLowerCase().replace(/(^|[\s\-\/(])([a-z])/g, function(m, a, b) {
        return a + b.toUpperCase();
    }).replace(/\bBni\b/g, 'BNI').replace(/\bAsean\b/g, 'ASEAN').replace(/\bGbk\b/g, 'GBK');
}
function transitLine(key) {
    var cache = {};
    return function(feature, resolution) {
        var w = resolution > 80 ? 2.2 : resolution > 30 ? 3 : resolution > 8 ? 4 : 5.5;
        if (!cache[w]) {
            cache[w] = [
                new ol.style.Style({stroke: new ol.style.Stroke({color: 'rgba(9,13,21,0.9)', width: w + 3, lineCap: 'round', lineJoin: 'round'})}),
                new ol.style.Style({stroke: new ol.style.Stroke({color: TRANSIT[key].color, width: w, lineCap: 'round', lineJoin: 'round'})})
            ];
        }
        return cache[w];
    };
}
function transitStation(key, nameField, scale) {
    var cache = {};
    return function(feature, resolution) {
        var r = (resolution > 80 ? 2.6 : resolution > 30 ? 3.4 : resolution > 8 ? 4.4 : 6) * scale;
        var showName = resolution < 9;
        var name = showName ? transitTitleCase(feature.get(nameField)) : '';
        var k = r + '|' + name;
        if (!cache[k]) {
            cache[k] = new ol.style.Style({
                image: new ol.style.Circle({
                    radius: r,
                    fill: new ol.style.Fill({color: '#ffffff'}),
                    stroke: new ol.style.Stroke({color: TRANSIT[key].color, width: Math.max(1.6, r * 0.55)})
                }),
                text: name ? new ol.style.Text({
                    text: name,
                    font: '600 11px "Plus Jakarta Sans", system-ui, sans-serif',
                    textAlign: 'left',
                    offsetX: r + 8,
                    fill: new ol.style.Fill({color: '#f2f6fb'}),
                    stroke: new ol.style.Stroke({color: 'rgba(9,13,21,0.92)', width: 3.5})
                }) : undefined
            });
        }
        return cache[k];
    };
}
var style_Adm_KotaKab_Jakarta_AR_1 = new ol.style.Style({
    stroke: new ol.style.Stroke({color: 'rgba(196,216,245,0.9)', width: 1.6}),
    fill: new ol.style.Fill({color: 'rgba(110,150,215,0.20)'})
});
