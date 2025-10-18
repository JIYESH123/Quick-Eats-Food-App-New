import biryaniData from './biriyaniData.js';
import offers from './offerPageData.js';
import burgerData from './burgerData.js';
import northIndianData from './northIndianData.js';
import southIndianData from './southIndianData';
import pizzaData from './pizzaData';
import chineseData from './chineseData';

export const allData = [
    ...biryaniData.map(item => ({ ...item, source: 'biryaniData' })),
    ...offers.map(item => ({ ...item, source: 'offers' })),
    ...burgerData.map(item => ({ ...item, source: 'burgerData' })),
    ...northIndianData.map(item => ({ ...item, source: 'northIndianData' })),
    ...southIndianData.map(item => ({ ...item, source: 'southIndianData' })),
    ...pizzaData.map(item => ({ ...item, source: 'pizzaData' })),
    ...chineseData.map(item => ({ ...item, source: 'chineseData' })),
    // Add more datasets here
];