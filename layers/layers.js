var wms_layers = [];


        var lyr_GoogleSattelite_0 = new ol.layer.Tile({
            'title': 'Google Sattelite',
            'type':'base',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: ' ',
                url: 'http://www.google.cn/maps/vt?lyrs=s@189&gl=cn&x={x}&y={y}&z={z}'
            })
        });
var format_DatabaseSurvey_Geotagging_31072025_1 = new ol.format.GeoJSON();
var features_DatabaseSurvey_Geotagging_31072025_1 = format_DatabaseSurvey_Geotagging_31072025_1.readFeatures(json_DatabaseSurvey_Geotagging_31072025_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_DatabaseSurvey_Geotagging_31072025_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_DatabaseSurvey_Geotagging_31072025_1.addFeatures(features_DatabaseSurvey_Geotagging_31072025_1);
var lyr_DatabaseSurvey_Geotagging_31072025_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_DatabaseSurvey_Geotagging_31072025_1, 
                style: style_DatabaseSurvey_Geotagging_31072025_1,
                popuplayertitle: 'DatabaseSurvey_Geotagging_31-07-2025',
                interactive: true,
    title: 'DatabaseSurvey_Geotagging_31-07-2025<br />\
    <img src="styles/legend/DatabaseSurvey_Geotagging_31072025_1_0.png" /> 186 - 2686<br />\
    <img src="styles/legend/DatabaseSurvey_Geotagging_31072025_1_1.png" /> 2686 - 5186<br />\
    <img src="styles/legend/DatabaseSurvey_Geotagging_31072025_1_2.png" /> 5186 - 7686<br />\
    <img src="styles/legend/DatabaseSurvey_Geotagging_31072025_1_3.png" /> 7686 - 10186<br />\
    <img src="styles/legend/DatabaseSurvey_Geotagging_31072025_1_4.png" /> 10186 - 12686<br />\
    <img src="styles/legend/DatabaseSurvey_Geotagging_31072025_1_5.png" /> 12686 - 15186<br />\
    <img src="styles/legend/DatabaseSurvey_Geotagging_31072025_1_6.png" /> 15186 - 17686<br />' });

lyr_GoogleSattelite_0.setVisible(true);lyr_DatabaseSurvey_Geotagging_31072025_1.setVisible(true);
var layersList = [lyr_GoogleSattelite_0,lyr_DatabaseSurvey_Geotagging_31072025_1];
lyr_DatabaseSurvey_Geotagging_31072025_1.set('fieldAliases', {'fid': 'fid', 'No': 'No', 'Nama Petan': 'Nama Petan', 'Nama di RD': 'Nama di RD', 'status_kep': 'status_kep', 'nama_pemil': 'nama_pemil', 'nama_pengg': 'nama_pengg', 'nama_penye': 'nama_penye', 'luas_m2': 'luas_m2', 'keliling_m': 'keliling_m', 'koordinat_': 'koordinat_', 'catatan': 'catatan', 'nama_surve': 'nama_surve', 'fnt_sz': 'fnt_sz', 'fnt_sz2': 'fnt_sz2', });
lyr_DatabaseSurvey_Geotagging_31072025_1.set('fieldImages', {'fid': 'TextEdit', 'No': 'TextEdit', 'Nama Petan': 'TextEdit', 'Nama di RD': 'TextEdit', 'status_kep': 'TextEdit', 'nama_pemil': 'TextEdit', 'nama_pengg': 'TextEdit', 'nama_penye': 'TextEdit', 'luas_m2': 'TextEdit', 'keliling_m': 'TextEdit', 'koordinat_': 'TextEdit', 'catatan': 'TextEdit', 'nama_surve': 'TextEdit', 'fnt_sz': 'Range', 'fnt_sz2': 'TextEdit', });
lyr_DatabaseSurvey_Geotagging_31072025_1.set('fieldLabels', {'fid': 'hidden field', 'No': 'inline label - always visible', 'Nama Petan': 'inline label - always visible', 'Nama di RD': 'inline label - always visible', 'status_kep': 'inline label - always visible', 'nama_pemil': 'inline label - always visible', 'nama_pengg': 'inline label - always visible', 'nama_penye': 'inline label - always visible', 'luas_m2': 'inline label - always visible', 'keliling_m': 'inline label - always visible', 'koordinat_': 'inline label - always visible', 'catatan': 'hidden field', 'nama_surve': 'inline label - always visible', 'fnt_sz': 'hidden field', 'fnt_sz2': 'hidden field', });
lyr_DatabaseSurvey_Geotagging_31072025_1.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});