import page01 from './page01.js?v28';
import page02 from './page02.js?v28';
import page03 from './page03.js?v28';
import page04 from './page04.js?v28';
import page05 from './page05.js?v28';
import page06 from './page06.js?v28';
import page07 from './page07.js?v28';
import page08 from './page08.js?v28';
import page09 from './page09.js?v28';
import page10 from './page10.js?v28';
import page11 from './page11.js?v28';
import page12 from './page12.js?v28';
import page14 from './page14.js?v28';
import page16 from './page16.js?v28';
import page18 from './page18.js?v28';
import page19 from './page19.js?v28';
import page20 from './page20.js?v28';
import page23 from './page23.js?v28';
import page23b from './page23b.js?v28';
import page24 from './page24.js?v28';
import page25 from './page25.js?v28';

const RAW_PAGES = [
  page01, page02, page03, page04, page05,
  page06, page07, page08, page09, page10,
  page11, page12, page14,
  page16, page18, page19, page20,
  page23, page23b, page24, page25,
];

export const PAGES = RAW_PAGES.map((page, index) => ({
  ...page,
  id: index + 1,
}));
