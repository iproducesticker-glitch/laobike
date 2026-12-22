export type Lang = 'lo' | 'en';

const lo = {
  hello: 'ສະບາຍດີ,', navHome: 'ໜ້າຫຼັກ', navSell: 'ລົງຂາຍ', navSaved: 'ທີ່ບັນທຶກ', navAccount: 'ບັນຊີ',
  promoKicker: 'ລົງປະກາດຟຣີ · ບໍ່ມີຄ່າທຳນຽມ', promoTitle: 'ຂາຍລົດຈັກຂອງທ່ານ ພາຍໃນ 2 ນາທີ', promoCta: 'ລົງປະກາດເລີຍ',
  categories: 'ປະເພດລົດ', latest: 'ລົດມາໃໝ່', results: 'ຜົນການຄົ້ນຫາ', save: 'ບັນທຶກ', unsave: 'ເອົາອອກຈາກທີ່ບັນທຶກ',
  savedTitle: 'ລົດທີ່ບັນທຶກໄວ້', savedEmpty: 'ຍັງບໍ່ມີລົດທີ່ບັນທຶກ. ກົດ ♡ ຢູ່ລົດທີ່ທ່ານສົນໃຈ.', savedNote: 'ບັນທຶກໄວ້ໃນເຄື່ອງນີ້ເທົ່ານັ້ນ',
  accountTitle: 'ບັນຊີຂອງຂ້ອຍ', signedInWith: 'ເຂົ້າລະບົບດ້ວຍ', language: 'ພາສາ', openFilters: 'ຕົວກອງ',
  admin: 'ແອັດມິນ', currency: 'ສະກຸນເງິນ', signin: 'ເຂົ້າສູ່ລະບົບ', signout: 'ອອກຈາກລະບົບ', postFree: 'ລົງປະກາດຟຣີ',
  searchPh: 'ຄົ້ນຫາ ເຊັ່ນ honda pcx 160', searchBtn: 'ຄົ້ນຫາ', resultsFor: 'ຜົນການຄົ້ນຫາ', clearSearch: 'ລ້າງຄຳຄົ້ນ',
  province: 'ແຂວງ', allProvinces: 'ທຸກແຂວງ', allTypes: 'ທັງໝົດ', filters: 'ຕົວກອງ', reset: 'ລ້າງ', apply: 'ນຳໃຊ້ຕົວກອງ',
  priceCur: 'ສະກຸນເງິນຂອງລາຄາ', brand: 'ຍີ່ຫໍ້', all: 'ທັງໝົດ', any: 'ບໍ່ກຳນົດ', maxPrice: 'ລາຄາສູງສຸດ', yearFrom: 'ປີຜະລິດ ຕັ້ງແຕ່', engine: 'ຂະໜາດເຄື່ອງ', maxKm: 'ເລກໄມ ບໍ່ເກີນ',
  papers: 'ເອກະສານລົດ', papersFull: 'ເອກະສານຄົບ', papersUse: 'ໃບນຳໃຊ້', papersRaw: 'ລົດດິບ (ບໍ່ມີເອກະສານ)',
  sort: 'ຮຽງຕາມ', sortNew: 'ໃໝ່ລ່າສຸດ', sortLow: 'ລາຄາ ຕ່ຳ → ສູງ', sortHigh: 'ລາຄາ ສູງ → ຕ່ຳ', sortKm: 'ເລກໄມ ໜ້ອຍສຸດ',
  noResults: 'ບໍ່ພົບລົດທີ່ກົງກັບຕົວກອງ. ລອງລ້າງຕົວກອງ.', new: 'ໃໝ່', back: 'ກັບຄືນ', prev: '← ກ່ອນໜ້າ', next: 'ຕໍ່ໄປ →',
  specs: 'ຂໍ້ມູນລົດ', description: 'ລາຍລະອຽດ', contactWa: 'ຕິດຕໍ່ຜູ້ຂາຍທາງ WhatsApp', reveal: 'ກົດເພື່ອເບິ່ງເບີ', openWa: 'ເປີດ WhatsApp',
  safetyTitle: 'ຊື້ຢ່າງປອດໄພ', safety: '• ນັດເບິ່ງລົດຕົວຈິງໃນບ່ອນສາທາລະນະ\n• ກວດເລກຈັກ, ເລກຖັງ ໃຫ້ກົງກັບໃບທະບຽນ\n• ຢ່າໂອນເງິນມັດຈຳກ່ອນເຫັນລົດ',
  signinTitle: 'ເຂົ້າສູ່ລະບົບ', signinSub: 'ຕ້ອງຜູກບັນຊີກ່ອນຈຶ່ງລົງປະກາດໄດ້. ບໍ່ຕ້ອງຕັ້ງລະຫັດຜ່ານ.',
  withGoogle: 'ສືບຕໍ່ດ້ວຍ Google', withFacebook: 'ສືບຕໍ່ດ້ວຍ Facebook', signinNote: 'ພວກເຮົາໃຊ້ພຽງຊື່, email ແລະ ຮູບໂປຣໄຟລ໌ຂອງທ່ານ ເພື່ອຢືນຢັນຕົວຕົນ.', privacy: 'ນະໂຍບາຍຄວາມເປັນສ່ວນຕົວ', signinFailed: 'ເຂົ້າລະບົບບໍ່ສຳເລັດ. ກະລຸນາລອງໃໝ່.',
  postTitle: 'ລົງປະກາດຂາຍລົດຈັກ', postSub: 'ຟຣີ. ປະກາດຂຶ້ນເວັບທັນທີ ຫຼັງກົດລົງປະກາດ.',
  photos: 'ຮູບລົດ', dropPhotos: 'ກົດເພື່ອເລືອກຮູບ', photoHint: 'ສູງສຸດ 10 ຮູບ · JPG/PNG · ຮູບທຳອິດແມ່ນຮູບໜ້າປົກ', removePhoto: 'ລຶບຮູບ', uploading: 'ກຳລັງອັບໂຫຼດຮູບ…',
  bikeInfo: 'ຂໍ້ມູນລົດ', model: 'ລຸ້ນ', type: 'ປະເພດ', year: 'ປີຜະລິດ', engineCc: 'ຂະໜາດເຄື່ອງ (cc)', mileage: 'ເລກໄມ (ກມ)', color: 'ສີ',
  descPh: 'ສະພາບລົດ, ການບຳລຸງຮັກສາ, ເຫດຜົນທີ່ຂາຍ…', priceLoc: 'ລາຄາ ແລະ ທີ່ຢູ່', price: 'ລາຄາ', district: 'ເມືອງ', million: 'ລ້ານ', chooseDistrict: '— ເລືອກເມືອງ —',
  waNumber: 'ເບີ WhatsApp', waHidden: 'ເບີຂອງທ່ານຈະຖືກບັງໄວ້. ຜູ້ຊື້ຕ້ອງກົດເພື່ອເບິ່ງ ແລະ ລະບົບຈະນັບຈຳນວນຄັ້ງໃຫ້ທ່ານ.',
  formError: 'ກະລຸນາໃສ່ ລຸ້ນ, ລາຄາ, ແຂວງ ແລະ ເບີ WhatsApp ໃຫ້ຖືກຕ້ອງ.', photoError: 'ອັບໂຫຼດຮູບບໍ່ສຳເລັດ. ກະລຸນາລອງໃໝ່.', saveError: 'ບັນທຶກບໍ່ສຳເລັດ. ກະລຸນາລອງໃໝ່.',
  publish: 'ລົງປະກາດ', fbOpen: 'ສົ່ງຄຳເຫັນ', fbTitle: 'ຄຳເຫັນ / ຂໍ້ສະເໜີ', fbSub: 'ບອກພວກເຮົາໄດ້ເລີຍ ວ່າຢາກໃຫ້ປັບປຸງຫຍັງ ຫຼື ພົບບັນຫາຫຍັງ.', fbPh: 'ຂຽນຄຳເຫັນຂອງທ່ານ…', fbContact: 'ຊື່ ຫຼື ເບີຕິດຕໍ່ (ບໍ່ບັງຄັບ)', fbSend: 'ສົ່ງ', fbSending: 'ກຳລັງສົ່ງ…', fbThanks: 'ຂອບໃຈ! ພວກເຮົາໄດ້ຮັບຄຳເຫັນຂອງທ່ານແລ້ວ.', fbTooMany: 'ສົ່ງຫຼາຍເກີນໄປ. ກະລຸນາລອງໃໝ່ໃນ 1 ຊົ່ວໂມງ.', fbBox: 'ກ່ອງຄຳເຫັນ', fbEmpty: 'ຍັງບໍ່ມີຄຳເຫັນ.', fbDelete: 'ລຶບ', close: 'ປິດ', edit: 'ແກ້ໄຂ', editTitle: 'ແກ້ໄຂປະກາດ', editSub: 'ສະເພາະແອັດມິນ. ການປ່ຽນແປງຈະສະແດງທັນທີ.', saveChanges: 'ບັນທຶກການແກ້ໄຂ', savingChanges: 'ກຳລັງບັນທຶກ…', toastEdited: 'ບັນທຶກການແກ້ໄຂແລ້ວ', publishing: 'ກຳລັງລົງປະກາດ…', publishNote: 'ແອັດມິນຈະໄດ້ຮັບອີເມວແຈ້ງເຕືອນອັດຕະໂນມັດ',
  adminTitle: 'ໜ້າແອັດມິນ', adminSub: 'ປະກາດຂຶ້ນທັນທີ. ແອັດມິນສາມາດເຊື່ອງປະກາດທີ່ບໍ່ເໝາະສົມໄດ້.', adminOnly: 'ໜ້ານີ້ສຳລັບແອັດມິນເທົ່ານັ້ນ.',
  feeProgress: 'ຈຳນວນປະກາດ ກ່ອນເລີ່ມເກັບຄ່າບໍລິການ', allListings: 'ປະກາດທັງໝົດ', listing: 'ປະກາດ', seller: 'ຜູ້ຂາຍ', reveals: 'ເບິ່ງເບີ', status: 'ສະຖານະ',
  live: 'ອອນລາຍ', hidden: 'ເຊື່ອງ', hide: 'ເຊື່ອງ', show: 'ສະແດງ', emailLog: 'ອີເມວແຈ້ງເຕືອນ', emailLogSub: 'ສົ່ງຫາອີເມວແອັດມິນ ທຸກຄັ້ງທີ່ມີປະກາດໃໝ່',
  emailSent: 'ສົ່ງແລ້ວ', emailFailed: 'ສົ່ງບໍ່ໄດ້', emailSkipped: 'ຍັງບໍ່ໄດ້ຕັ້ງຄ່າ',
  footer: 'ຕະຫຼາດລົດຈັກມືສອງ ຂອງຄົນລາວ', priceNote: 'ລາຄາສະແດງຕາມສະກຸນເງິນທີ່ຜູ້ຂາຍເລືອກ', tooManyReveals: 'ທ່ານເປີດເບີໂທຫຼາຍເກີນໄປ. ກະລຸນາລອງໃໝ່ໃນ 1 ຊົ່ວໂມງ.', tooManyPosts: 'ທ່ານລົງປະກາດຫຼາຍເກີນໄປໃນ 24 ຊົ່ວໂມງ. ກະລຸນາລອງໃໝ່ພາຍຫຼັງ.', myListings: 'ປະກາດຂອງຂ້ອຍ', noMyListings: 'ທ່ານຍັງບໍ່ມີປະກາດ', markSold: 'ຂາຍແລ້ວ', confirmSold: 'ໝາຍວ່າລົດຄັນນີ້ຂາຍແລ້ວບໍ່? ປະກາດຈະຖືກເຊື່ອງ.', statusSold: 'ຂາຍແລ້ວ', deleteListing: 'ລຶບ', soldBox: 'ລົດທີ່ຂາຍແລ້ວ', soldEmpty: 'ຍັງບໍ່ມີລົດທີ່ຂາຍແລ້ວ.', soldIn: 'ຂາຍໃນ', days: 'ມື້', byAdmin: 'ແອັດມິນໝາຍ', bySeller: 'ຜູ້ຂາຍໝາຍ', statSold: 'ຂາຍແລ້ວ', confirmDelete: 'ລຶບປະກາດນີ້ແທ້ບໍ່? ຮູບຈະຖືກລຶບນຳ.', statusLive: 'ເປີດຢູ່', statusHidden: 'ຖືກເຊື່ອງ',
  bikes: 'ຄັນ', posted: 'ລົງປະກາດ', agoH: 'ຊົ່ວໂມງກ່ອນ', agoD: 'ມື້ກ່ອນ', agoM: 'ນາທີກ່ອນ', justNow: 'ດຽວນີ້', km: 'ກມ', photosN: 'ຮູບ',
  viaGoogle: 'ຢືນຢັນຜ່ານ Google', viaFacebook: 'ຢືນຢັນຜ່ານ Facebook', revealed: 'ມີຄົນກົດເບິ່ງເບີແລ້ວ', times: 'ຄັ້ງ',
  statListings: 'ປະກາດທັງໝົດ', statReveals: 'ກົດເບິ່ງເບີ ລວມ', statNew: 'ປະກາດໃໝ່ 24 ຊົ່ວໂມງ', statUsers: 'ຜູ້ຂາຍ',
  freeLeft: 'ລົງຟຣີ · ເຫຼືອອີກ', freeUntil: 'ຄັນ ກ່ອນເລີ່ມເກັບຄ່າບໍລິການ',
  toastPosted: 'ລົງປະກາດສຳເລັດ ແລະ ຂຶ້ນເວັບແລ້ວ. ລະບົບໄດ້ສົ່ງອີເມວແຈ້ງແອັດມິນແລ້ວ.',
  notConfigured: 'ເວັບຍັງບໍ່ໄດ້ເຊື່ອມຕໍ່ຖານຂໍ້ມູນ. ກຳລັງສະແດງຂໍ້ມູນຕົວຢ່າງ.', sample: 'ຂໍ້ມູນຕົວຢ່າງ',
  yr: 'ປີ', papersK: 'ເອກະສານ', typeK: 'ປະເພດ', colorK: 'ສີ', notFound: 'ບໍ່ພົບປະກາດນີ້ ຫຼື ຖືກເຊື່ອງແລ້ວ.', error: 'ເກີດຂໍ້ຜິດພາດ. ກະລຸນາລອງໃໝ່.',
};

type Dict = typeof lo;

const en: Dict = {
  hello: 'Hello,', navHome: 'Home', navSell: 'Sell', navSaved: 'Saved', navAccount: 'Account',
  promoKicker: 'Free listings · no fees', promoTitle: 'Sell your motorbike in 2 minutes', promoCta: 'Post now',
  categories: 'Categories', latest: 'Just listed', results: 'Search results', save: 'Save', unsave: 'Remove from saved',
  savedTitle: 'Saved bikes', savedEmpty: 'No saved bikes yet. Tap ♡ on a bike you like.', savedNote: 'Saved on this device only',
  accountTitle: 'My account', signedInWith: 'Signed in with', language: 'Language', openFilters: 'Filters',
  admin: 'Admin', currency: 'Currency', signin: 'Sign in', signout: 'Sign out', postFree: 'Post free',
  searchPh: 'Search e.g. honda pcx 160', searchBtn: 'Search', resultsFor: 'Results for', clearSearch: 'Clear search',
  province: 'Province', allProvinces: 'All provinces', allTypes: 'All', filters: 'Filters', reset: 'Clear', apply: 'Apply filters',
  priceCur: 'Price currency', brand: 'Brand', all: 'All', any: 'Any', maxPrice: 'Max price', yearFrom: 'Year from', engine: 'Engine size', maxKm: 'Mileage up to',
  papers: 'Papers', papersFull: 'Complete papers', papersUse: 'Usage certificate only', papersRaw: 'No papers (raw)',
  sort: 'Sort', sortNew: 'Newest', sortLow: 'Price low → high', sortHigh: 'Price high → low', sortKm: 'Lowest mileage',
  noResults: 'No bikes match these filters. Try clearing them.', new: 'New', back: 'Back', prev: '← Previous', next: 'Next →',
  specs: 'Specifications', description: 'Description', contactWa: 'Contact seller on WhatsApp', reveal: 'Tap to show number', openWa: 'Open WhatsApp',
  safetyTitle: 'Buy safely', safety: '• Meet in a public place to see the bike\n• Check engine and frame numbers match the papers\n• Never send a deposit before seeing the bike',
  signinTitle: 'Sign in', signinSub: 'Link an account before posting. No password needed.',
  withGoogle: 'Continue with Google', withFacebook: 'Continue with Facebook', signinNote: 'We only use your name, email and profile picture to verify who you are.', privacy: 'Privacy policy', signinFailed: 'Sign-in failed. Please try again.',
  postTitle: 'Sell your motorbike', postSub: 'Free. Your listing goes live as soon as you post.',
  photos: 'Photos', dropPhotos: 'Tap to choose photos', photoHint: 'Up to 10 photos · JPG/PNG · first photo is the cover', removePhoto: 'Remove photo', uploading: 'Uploading photos…',
  bikeInfo: 'Bike details', model: 'Model', type: 'Type', year: 'Year', engineCc: 'Engine (cc)', mileage: 'Mileage (km)', color: 'Colour',
  descPh: 'Condition, servicing, reason for selling…', priceLoc: 'Price & location', price: 'Price', district: 'District', million: 'million', chooseDistrict: '— Choose district —',
  waNumber: 'WhatsApp number', waHidden: 'Your number stays hidden. Buyers tap to reveal it, and we count every reveal for you.',
  formError: 'Please fill in model, price, province and a valid WhatsApp number.', photoError: 'Photo upload failed. Please try again.', saveError: 'Could not save. Please try again.',
  publish: 'Post listing', fbOpen: 'Send feedback', fbTitle: 'Feedback', fbSub: 'Tell us what to improve or any problem you found.', fbPh: 'Write your comment…', fbContact: 'Name or phone (optional)', fbSend: 'Send', fbSending: 'Sending…', fbThanks: 'Thank you! We got your comment.', fbTooMany: 'Too many messages. Please try again in an hour.', fbBox: 'Feedback box', fbEmpty: 'No feedback yet.', fbDelete: 'Delete', close: 'Close', edit: 'Edit', editTitle: 'Edit listing', editSub: 'Admin only. Changes show right away.', saveChanges: 'Save changes', savingChanges: 'Saving…', toastEdited: 'Changes saved', publishing: 'Posting…', publishNote: 'The admin gets an automatic email notice',
  adminTitle: 'Admin', adminSub: 'Listings go live instantly. Admin can hide unsuitable ones.', adminOnly: 'This page is for admins only.',
  feeProgress: 'Listings before fees start', allListings: 'All listings', listing: 'Listing', seller: 'Seller', reveals: 'Reveals', status: 'Status',
  live: 'Live', hidden: 'Hidden', hide: 'Hide', show: 'Show', emailLog: 'Email notices', emailLogSub: 'Sent to the admin email for every new listing',
  emailSent: 'sent', emailFailed: 'failed', emailSkipped: 'not configured',
  footer: 'The used-motorbike market for Laos', priceNote: 'Prices are shown in the currency the seller chose', tooManyReveals: 'Too many numbers revealed. Please try again in an hour.', tooManyPosts: 'You have posted too many listings in 24 hours. Please try later.', myListings: 'My listings', noMyListings: 'You have no listings yet', markSold: 'Sold', confirmSold: 'Mark this bike as sold? The listing will be hidden.', statusSold: 'Sold', deleteListing: 'Delete', soldBox: 'Sold bikes', soldEmpty: 'No sold bikes yet.', soldIn: 'sold in', days: 'days', byAdmin: 'marked by admin', bySeller: 'marked by seller', statSold: 'Sold', confirmDelete: 'Delete this listing? Its photos will be removed too.', statusLive: 'Live', statusHidden: 'Hidden',
  bikes: 'bikes', posted: 'Posted', agoH: 'h ago', agoD: 'd ago', agoM: 'min ago', justNow: 'just now', km: 'km', photosN: 'photos',
  viaGoogle: 'Verified via Google', viaFacebook: 'Verified via Facebook', revealed: 'Number revealed', times: 'times',
  statListings: 'Total listings', statReveals: 'Total number reveals', statNew: 'New in 24 hours', statUsers: 'Sellers',
  freeLeft: 'Free posting ·', freeUntil: 'bikes left before fees start',
  toastPosted: 'Listing posted and live. An email notice was sent to the admin.',
  notConfigured: 'The site is not connected to its database yet. Showing sample data.', sample: 'Sample data',
  yr: 'Year', papersK: 'Papers', typeK: 'Type', colorK: 'Colour', notFound: 'This listing was not found or has been hidden.', error: 'Something went wrong. Please try again.',
};

export const DICT: Record<Lang, Dict> = { lo, en };
export type T = Dict;

export function papersLabel(t: T, p: string): string {
  return p === 'full' ? t.papersFull : p === 'use' ? t.papersUse : t.papersRaw;
}

export function timeAgo(t: T, lang: Lang, iso: string): string {
  const mins = Math.max(0, Math.round((Date.now() - new Date(iso).getTime()) / 60000));
  const sp = lang === 'lo' ? ' ' : '';
  if (mins < 2) return t.justNow;
  if (mins < 60) return mins + ' ' + t.agoM;
  const h = Math.round(mins / 60);
  if (h < 24) return h + sp + t.agoH;
  return Math.round(h / 24) + sp + t.agoD;
}
