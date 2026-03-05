const currency = 'JPY';
const exact_date = '20240127';

const nbuUrl = new URL('https://bank.gov.ua/NBUStatService/v1/statdirectory/exchange');

nbuUrl.searchParams.set('valcode', currency);
nbuUrl.searchParams.set('date', exact_date);
nbuUrl.searchParams.set('json', ''); // параметр json без значення

console.log(nbuUrl.toString());