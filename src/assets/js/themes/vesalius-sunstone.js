/**
 * VESALIUS Colour Theme for Highcharts
 */

Highcharts.theme = {

	colors: [
			'#E49969', '#FF8243', '#B99C6B', '#C9C27F', '#C88691', '#AD85BA', '#95A1C3', '#74A18E', '#81ADB5',
			'#B2C891', '#0662B0', '#EDE8C6',  '#CC3300', '#D1DFE7', '#52D4CA', '#C5E05D', '#E7C174', '#FFF797',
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