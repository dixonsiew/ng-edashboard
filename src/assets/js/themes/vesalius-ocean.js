/**
 * VESALIUS Colour Theme for Highcharts
 */

Highcharts.theme = {

	colors: [
			'#2F56E9', '#FFAD2F', '#2F8DFF', '#52DBFF', '#2D64F5', '#FF2F9A', '#DDF024', '#3081EE', '#BEC1F8',
			'#90EAFF', '#0662B0', '#EDE8C6',  '#CC3300', '#D1DFE7', '#52D4CA', '#C5E05D', '#E7C174', '#FFF797',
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