var wms_layers = [];


        var lyr_GoogleHybrid_0 = new ol.layer.Tile({
            'title': 'Google Hybrid',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: '<a href="https://www.google.at/permissions/geoguidelines/attr-guide.html">Map data ©2015 Google</a>',
                url: 'https://mt1.google.com/vt/lyrs=y&x={x}&y={y}&z={z}'
            })
        });
var format_Merged_1 = new ol.format.GeoJSON();
var features_Merged_1 = format_Merged_1.readFeatures(json_Merged_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Merged_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Merged_1.addFeatures(features_Merged_1);
var lyr_Merged_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Merged_1, 
                style: style_Merged_1,
                popuplayertitle: 'Merged',
                interactive: true,
    title: 'Merged<br />\
    <img src="styles/legend/Merged_1_0.png" /> اراضي القوات المسلحة بالقرار 361 لسنة 2020 — ارض_متحفظ_عليها<br />\
    <img src="styles/legend/Merged_1_1.png" /> اراضي القوات المسلحة بالقرار 361 لسنة 2020 — القرار_226_لسنة_2023<br />\
    <img src="styles/legend/Merged_1_2.png" /> اراضي القوات المسلحة بالقرار 361 لسنة 2020 — القرار_الجمهوري_377_لسنة_2023_محطة_تحلية_الحمام<br />\
    <img src="styles/legend/Merged_1_3.png" /> اراضي القوات المسلحة بالقرار 361 لسنة 2020 — القرار_الجمهوري_408_لسنة_2024<br />\
    <img src="styles/legend/Merged_1_4.png" /> اراضي القوات المسلحة بالقرار 361 لسنة 2020 — القرار_الجمهوري_421_لسنة_2020<br />\
    <img src="styles/legend/Merged_1_5.png" /> اراضي القوات المسلحة بالقرار 361 لسنة 2020 — القرار_الجمهوري_91_لسنة_2025<br />\
    <img src="styles/legend/Merged_1_6.png" /> اراضي القوات المسلحة بالقرار 361 لسنة 2020 — القرار_الجمهوري_92_لسنة_2025<br />\
    <img src="styles/legend/Merged_1_7.png" /> اراضي القوات المسلحة بالقرار 361 لسنة 2020 — قوات60_فدان<br />\
    <img src="styles/legend/Merged_1_8.png" /> اراضي القوات المسلحة بالقرار 361 لسنة 2020 — محطة_تحلية_الزيتون<br />\
    <img src="styles/legend/Merged_1_9.png" /> اراضي القوات المسلحة بالقرار 361 لسنة 2020 — محطة_تحلية_سيدي_شبيب<br />\
    <img src="styles/legend/Merged_1_10.png" /> <br />' });

lyr_GoogleHybrid_0.setVisible(true);lyr_Merged_1.setVisible(true);
var layersList = [lyr_GoogleHybrid_0,lyr_Merged_1];
lyr_Merged_1.set('fieldAliases', {'fid': 'fid', 'Name': 'Name', 'layer': 'layer', 'path': 'path', 'المساحة بالفدان': 'المساحة بالفدان', });
lyr_Merged_1.set('fieldImages', {'fid': 'TextEdit', 'Name': 'TextEdit', 'layer': 'TextEdit', 'path': 'TextEdit', 'المساحة بالفدان': 'TextEdit', });
lyr_Merged_1.set('fieldLabels', {'fid': 'hidden field', 'Name': 'inline label - visible with data', 'layer': 'inline label - visible with data', 'path': 'hidden field', 'المساحة بالفدان': 'inline label - visible with data', });
lyr_Merged_1.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});