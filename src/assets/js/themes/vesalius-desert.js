/**
 * VESALIUS Colour Theme for Highcharts
 */

Highcharts.theme = {

	colors: [
		'#BE4010', '#FF6900', '#E6E60D', '#003BAE', '#FFC34D', '#15AB00', '#DDF024', '#FF4023', '#FF5C00',
		'#FFC299', '#0662B0', '#EDE8C6',  '#CC3300', '#D1DFE7', '#52D4CA', '#C5E05D', '#E7C174', '#FFF797',
		'#C5F68F', '#BDF1E6', '#9E987D',  '#EB988D', '#91C9E5', '#93DC4A', '#FFB900', '#9EBBCD', '#009797', '#0DB2C2'
	],
	
};

// Apply the theme
var highchartsOptions = Highcharts.setOptions(Highcharts.theme);

highchartsOptions =	Highcharts.setOptions({
	lang: {
		decimalPoint: '.',
		thousandsSep: ','
	}
});