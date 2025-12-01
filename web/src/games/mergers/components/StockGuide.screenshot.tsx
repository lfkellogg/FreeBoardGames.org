import { ReactScreenshotTest } from 'react-screenshot-test';
import { StockGuide } from './StockGuide';

describe('screenshots', () => {
  ReactScreenshotTest.create('Mergers Board')
    .viewport('Desktop', {
      width: 1024,
      height: 768,
    })
    .viewport('Short', {
      width: 1024,
      height: 400,
    })
    .viewport('iPhone X', {
      width: 375,
      height: 812,
      deviceScaleFactor: 3,
      isMobile: true,
      hasTouch: true,
      isLandscape: false,
    })
    .shoot('stock guide', <StockGuide />)
    .run();
});
