var wms_layers = [];


        var lyr_ESRIGraydark_0 = new ol.layer.Tile({
            'title': 'Dark basemap',
            'type':'base',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: 'Tiles &copy; Esri, HERE, Garmin, &copy; OpenStreetMap contributors',
                url: 'https://services.arcgisonline.com/ArcGIS/rest/services/Canvas/World_Dark_Gray_Base/MapServer/tile/{z}/{y}/{x}'
            })
        });
var format_Adm_KotaKab_Jakarta_AR_1 = new ol.format.GeoJSON();
var features_Adm_KotaKab_Jakarta_AR_1 = format_Adm_KotaKab_Jakarta_AR_1.readFeatures(json_Adm_KotaKab_Jakarta_AR_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Adm_KotaKab_Jakarta_AR_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Adm_KotaKab_Jakarta_AR_1.addFeatures(features_Adm_KotaKab_Jakarta_AR_1);
var lyr_Adm_KotaKab_Jakarta_AR_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Adm_KotaKab_Jakarta_AR_1, 
                style: style_Adm_KotaKab_Jakarta_AR_1,
                popuplayertitle: 'Adm_KotaKab_Jakarta_AR',
                interactive: true,
                title: '<img src="styles/legend/Adm_KotaKab_Jakarta_AR_1.png" /> Adm_KotaKab_Jakarta_AR'
            });
var format_KRL_LINE_2 = new ol.format.GeoJSON();
var features_KRL_LINE_2 = format_KRL_LINE_2.readFeatures(json_KRL_LINE_2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_KRL_LINE_2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_KRL_LINE_2.addFeatures(features_KRL_LINE_2);
var lyr_KRL_LINE_2 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_KRL_LINE_2, 
                style: style_KRL_LINE_2,
                popuplayertitle: 'KRL_LINE',
                interactive: true,
                title: '<img src="styles/legend/KRL_LINE_2.png" /> KRL_LINE'
            });
var format_MRT_LINE_3 = new ol.format.GeoJSON();
var features_MRT_LINE_3 = format_MRT_LINE_3.readFeatures(json_MRT_LINE_3, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_MRT_LINE_3 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_MRT_LINE_3.addFeatures(features_MRT_LINE_3);
var lyr_MRT_LINE_3 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_MRT_LINE_3, 
                style: style_MRT_LINE_3,
                popuplayertitle: 'MRT_LINE',
                interactive: true,
                title: '<img src="styles/legend/MRT_LINE_3.png" /> MRT_LINE'
            });
var format_LRT_LINE_FIX_4 = new ol.format.GeoJSON();
var features_LRT_LINE_FIX_4 = format_LRT_LINE_FIX_4.readFeatures(json_LRT_LINE_FIX_4, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_LRT_LINE_FIX_4 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_LRT_LINE_FIX_4.addFeatures(features_LRT_LINE_FIX_4);
var lyr_LRT_LINE_FIX_4 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_LRT_LINE_FIX_4, 
                style: style_LRT_LINE_FIX_4,
                popuplayertitle: 'LRT_LINE_FIX',
                interactive: true,
                title: '<img src="styles/legend/LRT_LINE_FIX_4.png" /> LRT_LINE_FIX'
            });
var format_KRL_STATION_5 = new ol.format.GeoJSON();
var features_KRL_STATION_5 = format_KRL_STATION_5.readFeatures(json_KRL_STATION_5, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_KRL_STATION_5 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_KRL_STATION_5.addFeatures(features_KRL_STATION_5);
var lyr_KRL_STATION_5 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_KRL_STATION_5, 
                style: style_KRL_STATION_5,
                popuplayertitle: 'KRL_STATION',
                interactive: true,
                title: '<img src="styles/legend/KRL_STATION_5.png" /> KRL_STATION'
            });
var format_MRT_STATION_6 = new ol.format.GeoJSON();
var features_MRT_STATION_6 = format_MRT_STATION_6.readFeatures(json_MRT_STATION_6, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_MRT_STATION_6 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_MRT_STATION_6.addFeatures(features_MRT_STATION_6);
var lyr_MRT_STATION_6 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_MRT_STATION_6, 
                style: style_MRT_STATION_6,
                popuplayertitle: 'MRT_STATION',
                interactive: true,
                title: '<img src="styles/legend/MRT_STATION_6.png" /> MRT_STATION'
            });
var format_LRT_STATION_FIXED_7 = new ol.format.GeoJSON();
var features_LRT_STATION_FIXED_7 = format_LRT_STATION_FIXED_7.readFeatures(json_LRT_STATION_FIXED_7, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_LRT_STATION_FIXED_7 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_LRT_STATION_FIXED_7.addFeatures(features_LRT_STATION_FIXED_7);
var lyr_LRT_STATION_FIXED_7 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_LRT_STATION_FIXED_7, 
                style: style_LRT_STATION_FIXED_7,
                popuplayertitle: 'LRT_STATION_FIXED',
                interactive: true,
                title: '<img src="styles/legend/LRT_STATION_FIXED_7.png" /> LRT_STATION_FIXED'
            });

lyr_ESRIGraydark_0.setVisible(true);lyr_Adm_KotaKab_Jakarta_AR_1.setVisible(true);lyr_KRL_LINE_2.setVisible(true);lyr_MRT_LINE_3.setVisible(true);lyr_LRT_LINE_FIX_4.setVisible(true);lyr_KRL_STATION_5.setVisible(true);lyr_MRT_STATION_6.setVisible(true);lyr_LRT_STATION_FIXED_7.setVisible(true);
var layersList = [lyr_ESRIGraydark_0,lyr_Adm_KotaKab_Jakarta_AR_1,lyr_KRL_LINE_2,lyr_MRT_LINE_3,lyr_LRT_LINE_FIX_4,lyr_KRL_STATION_5,lyr_MRT_STATION_6,lyr_LRT_STATION_FIXED_7];
lyr_Adm_KotaKab_Jakarta_AR_1.set('fieldAliases', {'OBJECTID': 'OBJECTID', 'WADMKK': 'WADMKK', 'KDPKAB': 'KDPKAB', 'LUASWH': 'LUASWH', 'SRS_ID': 'SRS_ID', });
lyr_KRL_LINE_2.set('fieldAliases', {'qc_id': 'qc_id', 'fid': 'fid', 'id': 'id', 'route': 'route', 'distance': 'distance', 'shape__len': 'shape__len', });
lyr_MRT_LINE_3.set('fieldAliases', {'qc_id': 'qc_id', 'fid': 'fid', 'id': 'id', 'line_infor': 'line_infor', 'fase': 'fase', 'start_cons': 'start_cons', 'start_ops': 'start_ops', 'budget': 'budget', 'length': 'length', 'line': 'line', 'src_of_fnd': 'src_of_fnd', 'note': 'note', 'corridor': 'corridor', 'shape__length': 'shape__length', });
lyr_LRT_LINE_FIX_4.set('fieldAliases', {'qc_id': 'qc_id', 'fid': 'fid', 'line': 'line', 'phase': 'phase', 'corridor': 'corridor', 'start_cons': 'start_cons', 'start_ops': 'start_ops', 'length': 'length', 'budget': 'budget', 'src_of_fnd': 'src_of_fnd', 'note': 'note', 'line_info': 'line_info', 'shape__len': 'shape__len', 'vis': 'vis', });
lyr_KRL_STATION_5.set('fieldAliases', {'qc_id': 'qc_id', 'fid': 'fid', 'objectid_1': 'OBJECTID_1', 'station': 'STATION', 'type': 'TYPE', 'district': 'DISTRICT', 'sub_dis': 'SUB_DIS', 'address': 'ADDRESS', 'admin_city': 'ADMIN_CITY', });
lyr_MRT_STATION_6.set('fieldAliases', {'qc_id': 'qc_id', 'fid': 'fid', 'mrt_st': 'mrt_st', 'station_in': 'station_in', 'start_cons': 'start_cons', 'start_ope': 'start_ope', 'type': 'type', 'line': 'line', });
lyr_LRT_STATION_FIXED_7.set('fieldAliases', {'qc_id': 'qc_id', 'fid': 'fid', 'nama_stasi': 'nama_stasi', 'fase': 'fase', 'mulai_kons': 'mulai_kons', 'mulai_ope': 'mulai_ope', 'anggaran': 'anggaran', 'sb_ang': 'sb_ang', 'status': 'status', 'line': 'line', });
lyr_Adm_KotaKab_Jakarta_AR_1.set('fieldImages', {'OBJECTID': '', 'WADMKK': '', 'KDPKAB': '', 'LUASWH': '', 'SRS_ID': '', });
lyr_KRL_LINE_2.set('fieldImages', {'qc_id': '', 'fid': '', 'id': '', 'route': '', 'distance': '', 'shape__len': '', });
lyr_MRT_LINE_3.set('fieldImages', {'qc_id': '', 'fid': '', 'id': '', 'line_infor': '', 'fase': '', 'start_cons': '', 'start_ops': '', 'budget': '', 'length': '', 'line': '', 'src_of_fnd': '', 'note': '', 'corridor': '', 'shape__length': '', });
lyr_LRT_LINE_FIX_4.set('fieldImages', {'qc_id': '', 'fid': '', 'line': '', 'phase': '', 'corridor': '', 'start_cons': '', 'start_ops': '', 'length': '', 'budget': '', 'src_of_fnd': '', 'note': '', 'line_info': '', 'shape__len': '', 'vis': '', });
lyr_KRL_STATION_5.set('fieldImages', {'qc_id': '', 'fid': 'TextEdit', 'objectid_1': 'TextEdit', 'station': 'TextEdit', 'type': 'TextEdit', 'district': 'TextEdit', 'sub_dis': 'TextEdit', 'address': 'TextEdit', 'admin_city': 'TextEdit', });
lyr_MRT_STATION_6.set('fieldImages', {'qc_id': '', 'fid': 'TextEdit', 'mrt_st': 'TextEdit', 'station_in': 'TextEdit', 'start_cons': 'TextEdit', 'start_ope': 'TextEdit', 'type': 'TextEdit', 'line': 'TextEdit', });
lyr_LRT_STATION_FIXED_7.set('fieldImages', {'qc_id': '', 'fid': 'TextEdit', 'nama_stasi': 'TextEdit', 'fase': 'TextEdit', 'mulai_kons': 'TextEdit', 'mulai_ope': 'TextEdit', 'anggaran': 'TextEdit', 'sb_ang': 'TextEdit', 'status': 'TextEdit', 'line': 'TextEdit', });
lyr_Adm_KotaKab_Jakarta_AR_1.set('fieldLabels', {'OBJECTID': 'hidden field', 'WADMKK': 'header label - always visible', 'KDPKAB': 'hidden field', 'LUASWH': 'inline label - visible with data', 'SRS_ID': 'hidden field', });
lyr_KRL_LINE_2.set('fieldLabels', {'qc_id': 'hidden field', 'fid': 'hidden field', 'id': 'hidden field', 'route': 'inline label - always visible', 'distance': 'inline label - visible with data', 'shape__len': 'hidden field', });
lyr_MRT_LINE_3.set('fieldLabels', {'qc_id': 'hidden field', 'fid': 'hidden field', 'id': 'hidden field', 'line_infor': 'inline label - visible with data', 'fase': 'inline label - visible with data', 'start_cons': 'inline label - visible with data', 'start_ops': 'inline label - visible with data', 'budget': 'inline label - visible with data', 'length': 'inline label - visible with data', 'line': 'header label - always visible', 'src_of_fnd': 'inline label - visible with data', 'note': 'inline label - visible with data', 'corridor': 'inline label - visible with data', 'shape__length': 'hidden field', });
lyr_LRT_LINE_FIX_4.set('fieldLabels', {'qc_id': 'hidden field', 'fid': 'hidden field', 'line': 'header label - always visible', 'phase': 'inline label - visible with data', 'corridor': 'inline label - visible with data', 'start_cons': 'inline label - visible with data', 'start_ops': 'inline label - visible with data', 'length': 'inline label - visible with data', 'budget': 'inline label - visible with data', 'src_of_fnd': 'inline label - visible with data', 'note': 'inline label - visible with data', 'line_info': 'inline label - visible with data', 'shape__len': 'hidden field', 'vis': 'hidden field', });
lyr_KRL_STATION_5.set('fieldLabels', {'qc_id': 'hidden field', 'fid': 'hidden field', 'objectid_1': 'hidden field', 'station': 'inline label - always visible', 'type': 'inline label - visible with data', 'district': 'inline label - visible with data', 'sub_dis': 'inline label - visible with data', 'address': 'inline label - visible with data', 'admin_city': 'inline label - visible with data', });
lyr_MRT_STATION_6.set('fieldLabels', {'qc_id': 'hidden field', 'fid': 'hidden field', 'mrt_st': 'inline label - always visible', 'station_in': 'inline label - visible with data', 'start_cons': 'inline label - visible with data', 'start_ope': 'inline label - visible with data', 'type': 'inline label - visible with data', 'line': 'inline label - visible with data', });
lyr_LRT_STATION_FIXED_7.set('fieldLabels', {'qc_id': 'hidden field', 'fid': 'hidden field', 'nama_stasi': 'header label - always visible', 'fase': 'inline label - visible with data', 'mulai_kons': 'inline label - visible with data', 'mulai_ope': 'inline label - visible with data', 'anggaran': 'inline label - visible with data', 'sb_ang': 'inline label - visible with data', 'status': 'inline label - visible with data', 'line': 'inline label - visible with data', });
