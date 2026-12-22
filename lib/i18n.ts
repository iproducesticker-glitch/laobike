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
  signinTitle: 'ເຂົ້າສູ່ລະບົບ', signinSub: 'ຕ້ອງເຂົ້າບັນຊີກ່ອນຈຶ່ງລົງປະກາດໄດ້.',
  withGoogle: 'ສືບຕໍ່ດ້ວຍ Google', signinNote: 'ພວກເຮົາໃຊ້ຂໍ້ມູນຂອງທ່ານ ເພື່ອຢືນຢັນຕົວຕົນເທົ່ານັ້ນ. ຊື່ຂອງທ່ານຈະສະແດງໃນປະກາດ.', signinFailed: 'ເຂົ້າລະບົບບໍ່ສຳເລັດ. ກະລຸນາລອງໃໝ່.',
  signupTitle: 'ສະໝັກບັນຊີ', signupSub: 'ໃຊ້ເວລາບໍ່ເຖິງ 1 ນາທີ', signupBtn: 'ສະໝັກບັນຊີ', noAccount: 'ຍັງບໍ່ມີບັນຊີ?', haveAccount: 'ມີບັນຊີແລ້ວ?', or: 'ຫຼື', wait: 'ກະລຸນາລໍຖ້າ…',
  fullName: 'ຊື່', namePh: 'ຊື່ຂອງທ່ານ', phoneLabel: 'ເບີໂທ', password: 'ລະຫັດຜ່ານ', newPassword: 'ລະຫັດຜ່ານໃໝ່', passwordAgain: 'ໃສ່ລະຫັດຜ່ານອີກຄັ້ງ', pwHint: 'ຢ່າງໜ້ອຍ 8 ຕົວ', pwAgainHint: 'ໃຫ້ຄືກັນກັບຂ້າງເທິງ', showPw: 'ສະແດງລະຫັດຜ່ານ', hidePw: 'ເຊື່ອງລະຫັດຜ່ານ',
  forgot: 'ລືມລະຫັດຜ່ານ?', forgotTitle: 'ລືມລະຫັດຜ່ານ', forgotSub: 'ໃສ່ email ຂອງທ່ານ. ພວກເຮົາຈະສົ່ງລະຫັດຢືນຢັນໄປໃຫ້.', forgotBtn: 'ສົ່ງລະຫັດຢືນຢັນ', resetTitle: 'ຕັ້ງລະຫັດຜ່ານໃໝ່', resetBtn: 'ບັນທຶກລະຫັດຜ່ານໃໝ່',
  codeTitle: 'ຢືນຢັນ email', codeLabel: 'ລະຫັດຢືນຢັນຈາກ email', codeBtn: 'ຢືນຢັນ', resend: 'ສົ່ງລະຫັດອີກຄັ້ງ', editDetails: 'ແກ້ໄຂຂໍ້ມູນ',
  codeSent: 'ສົ່ງລະຫັດຢືນຢັນໄປ email ຂອງທ່ານແລ້ວ. ຖ້າບໍ່ເຫັນ ໃຫ້ກວດໃນ Spam.', resetSent: 'ຖ້າ email ນີ້ມີບັນຊີ, ທ່ານຈະໄດ້ຮັບລະຫັດຢືນຢັນ. ຖ້າບໍ່ເຫັນ ໃຫ້ກວດໃນ Spam.',
  needName: 'ກະລຸນາໃສ່ຊື່.', needEmail: 'ກະລຸນາໃສ່ email ໃຫ້ຖືກຕ້ອງ.', needPhone: 'ກະລຸນາໃສ່ເບີໂທໃຫ້ຖືກຕ້ອງ.', pwShort: 'ລະຫັດຜ່ານຕ້ອງມີຢ່າງໜ້ອຍ 8 ຕົວ.', pwLong: 'ລະຫັດຜ່ານຍາວເກີນໄປ.', pwMismatch: 'ລະຫັດຜ່ານ 2 ຊ່ອງບໍ່ຄືກັນ.', pwWeak: 'ລະຫັດຜ່ານນີ້ເດົາງ່າຍເກີນໄປ. ກະລຸນາໃຊ້ອັນອື່ນ.',
  authInvalid: 'ກະລຸນາກວດຂໍ້ມູນ ແລ້ວລອງໃໝ່.', emailExists: 'email ນີ້ມີບັນຊີແລ້ວ. ໃຫ້ເຂົ້າສູ່ລະບົບ, ສືບຕໍ່ດ້ວຍ Google ຫຼື ກົດລືມລະຫັດຜ່ານ.', badLogin: 'email ຫຼື ລະຫັດຜ່ານ ບໍ່ຖືກຕ້ອງ.', badCode: 'ລະຫັດຢືນຢັນບໍ່ຖືກ ຫຼື ໝົດອາຍຸແລ້ວ.', codeLimit: 'ລອງຫຼາຍເທື່ອເກີນໄປ. ກະລຸນາລອງໃໝ່ພາຍຫຼັງ.', mailFailed: 'ສົ່ງ email ບໍ່ສຳເລັດ. ກະລຸນາລອງໃໝ່ ຫຼື ສືບຕໍ່ດ້ວຍ Google.', notConfirmedYet: 'ບັນຊີນີ້ຍັງບໍ່ໄດ້ຢືນຢັນ email. ໃສ່ຂໍ້ມູນອີກຄັ້ງ ເພື່ອຮັບລະຫັດໃໝ່.',
  codeMailSignup: 'ລະຫັດຢືນຢັນສຳລັບສະໝັກບັນຊີ LaoBike', codeMailReset: 'ລະຫັດຢືນຢັນສຳລັບຕັ້ງລະຫັດຜ່ານໃໝ່', codeMailNote: 'ຢ່າບອກລະຫັດນີ້ໃຫ້ໃຜ. ຖ້າທ່ານບໍ່ໄດ້ຂໍ, ບໍ່ຕ້ອງເຮັດຫຍັງ.', viaEmail: 'ຢືນຢັນຜ່ານ email',
  postTitle: 'ລົງປະກາດຂາຍລົດຈັກ', postSub: 'ຟຣີ. ປະກາດຂຶ້ນເວັບທັນທີ ຫຼັງກົດລົງປະກາດ. ບໍ່ບັງຄັບຊ່ອງໃດ, ໃສ່ເທົ່າທີ່ຮູ້ກໍໄດ້.',
  photos: 'ຮູບລົດ', dropPhotos: 'ກົດເພື່ອເລືອກຮູບ', photoHint: 'ສູງສຸດ 10 ຮູບ · JPG/PNG · ຮູບທຳອິດແມ່ນຮູບໜ້າປົກ', removePhoto: 'ລຶບຮູບ', uploading: 'ກຳລັງອັບໂຫຼດຮູບ…',
  bikeInfo: 'ຂໍ້ມູນລົດ', model: 'ລຸ້ນ', notGiven: 'ບໍ່ລະບຸ', noPrice: 'ບໍ່ລະບຸລາຄາ', noContact: 'ຜູ້ຂາຍບໍ່ໄດ້ໃສ່ເບີຕິດຕໍ່.', type: 'ປະເພດ', year: 'ປີຜະລິດ', engineCc: 'ຂະໜາດເຄື່ອງ (cc)', mileage: 'ເລກໄມ (ກມ)', color: 'ສີ',
  descPh: 'ສະພາບລົດ, ການບຳລຸງຮັກສາ, ເຫດຜົນທີ່ຂາຍ…', priceLoc: 'ລາຄາ ແລະ ທີ່ຢູ່', price: 'ລາຄາ', district: 'ເມືອງ', million: 'ລ້ານ', chooseDistrict: '— ເລືອກເມືອງ —',
  waNumber: 'ເບີ WhatsApp', waFromAccount: 'ຖ້າບໍ່ໃສ່, ພວກເຮົາຈະໃຊ້ເບີໃນບັນຊີຂອງທ່ານ.', waMissing: 'ຖ້າບໍ່ໃສ່ເບີ, ຜູ້ຊື້ຈະຕິດຕໍ່ທ່ານບໍ່ໄດ້.', waHidden: 'ເບີຂອງທ່ານຈະຖືກບັງໄວ້. ຜູ້ຊື້ຕ້ອງກົດເພື່ອເບິ່ງ ແລະ ລະບົບຈະນັບຈຳນວນຄັ້ງໃຫ້ທ່ານ.',
  formError: 'ເບີ WhatsApp ບໍ່ຖືກຕ້ອງ. ກະລຸນາກວດຄືນ ຫຼື ບໍ່ໃສ່ກໍໄດ້.', photoError: 'ອັບໂຫຼດຮູບບໍ່ສຳເລັດ. ກະລຸນາລອງໃໝ່.', saveError: 'ບັນທຶກບໍ່ສຳເລັດ. ກະລຸນາລອງໃໝ່.',
  publish: 'ລົງປະກາດ', fbOpen: 'ສົ່ງຄຳເຫັນ', fbTitle: 'ຄຳເຫັນ / ຂໍ້ສະເໜີ', fbSub: 'ບອກພວກເຮົາໄດ້ເລີຍ ວ່າຢາກໃຫ້ປັບປຸງຫຍັງ ຫຼື ພົບບັນຫາຫຍັງ.', fbPh: 'ຂຽນຄຳເຫັນຂອງທ່ານ…', fbContact: 'ຊື່ ຫຼື ເບີຕິດຕໍ່ (ບໍ່ບັງຄັບ)', fbSend: 'ສົ່ງ', fbSending: 'ກຳລັງສົ່ງ…', fbThanks: 'ຂອບໃຈ! ພວກເຮົາໄດ້ຮັບຄຳເຫັນຂອງທ່ານແລ້ວ.', fbTooMany: 'ສົ່ງຫຼາຍເກີນໄປ. ກະລຸນາລອງໃໝ່ໃນ 1 ຊົ່ວໂມງ.', fbBox: 'ກ່ອງຄຳເຫັນ', fbEmpty: 'ຍັງບໍ່ມີຄຳເຫັນ.', fbDelete: 'ລຶບ', close: 'ປິດ', edit: 'ແກ້ໄຂ', editTitle: 'ແກ້ໄຂປະກາດ', editSub: 'ສະເພາະແອັດມິນ. ການປ່ຽນແປງຈະສະແດງທັນທີ.', saveChanges: 'ບັນທຶກການແກ້ໄຂ', savingChanges: 'ກຳລັງບັນທຶກ…', toastEdited: 'ບັນທຶກການແກ້ໄຂແລ້ວ', publishing: 'ກຳລັງລົງປະກາດ…', publishNote: 'ແອັດມິນຈະໄດ້ຮັບອີເມວແຈ້ງເຕືອນອັດຕະໂນມັດ',
  adminTitle: 'ໜ້າແອັດມິນ', adminSub: 'ປະກາດຂຶ້ນທັນທີ. ແອັດມິນສາມາດເຊື່ອງປະກາດທີ່ບໍ່ເໝາະສົມໄດ້.', adminOnly: 'ໜ້ານີ້ສຳລັບແອັດມິນເທົ່ານັ້ນ.',
  feeProgress: 'ຈຳນວນປະກາດ ກ່ອນເລີ່ມເກັບຄ່າບໍລິການ', allListings: 'ປະກາດທັງໝົດ', listing: 'ປະກາດ', seller: 'ຜູ້ຂາຍ', reveals: 'ເບິ່ງເບີ', status: 'ສະຖານະ',
  live: 'ອອນລາຍ', hidden: 'ເຊື່ອງ', hide: 'ເຊື່ອງ', show: 'ສະແດງ', emailLog: 'ອີເມວແຈ້ງເຕືອນ', emailLogSub: 'ສົ່ງຫາອີເມວແອັດມິນ ທຸກຄັ້ງທີ່ມີປະກາດໃໝ່',
  emailSent: 'ສົ່ງແລ້ວ', emailFailed: 'ສົ່ງບໍ່ໄດ້', emailSkipped: 'ຍັງບໍ່ໄດ້ຕັ້ງຄ່າ',
  footer: 'ຕະຫຼາດລົດຈັກມືສອງ ຂອງຄົນລາວ', priceNote: 'ລາຄາສະແດງຕາມສະກຸນເງິນທີ່ຜູ້ຂາຍເລືອກ', tooManyReveals: 'ທ່ານເປີດເບີໂທຫຼາຍເກີນໄປ. ກະລຸນາລອງໃໝ່ໃນ 1 ຊົ່ວໂມງ.', tooManyPosts: 'ທ່ານລົງປະກາດຫຼາຍເກີນໄປໃນ 24 ຊົ່ວໂມງ. ກະລຸນາລອງໃໝ່ພາຍຫຼັງ.', myListings: 'ປະກາດຂອງຂ້ອຍ', noMyListings: 'ທ່ານຍັງບໍ່ມີປະກາດ', markSold: 'ຂາຍແລ້ວ', confirmSold: 'ໝາຍວ່າລົດຄັນນີ້ຂາຍແລ້ວບໍ່? ປະກາດຈະຖືກເຊື່ອງ.', statusSold: 'ຂາຍແລ້ວ', deleteListing: 'ລຶບ', soldBox: 'ລົດທີ່ຂາຍແລ້ວ', soldEmpty: 'ຍັງບໍ່ມີລົດທີ່ຂາຍແລ້ວ.', soldIn: 'ຂາຍໃນ', days: 'ມື້', byAdmin: 'ແອັດມິນໝາຍ', bySeller: 'ຜູ້ຂາຍໝາຍ', statSold: 'ຂາຍແລ້ວ', confirmDelete: 'ລຶບປະກາດນີ້ແທ້ບໍ່? ຮູບຈະຖືກລຶບນຳ.', statusLive: 'ເປີດຢູ່', statusHidden: 'ຖືກເຊື່ອງ',
  bikes: 'ຄັນ', posted: 'ລົງປະກາດ', agoH: 'ຊົ່ວໂມງກ່ອນ', agoD: 'ມື້ກ່ອນ', agoM: 'ນາທີກ່ອນ', justNow: 'ດຽວນີ້', km: 'ກມ', photosN: 'ຮູບ',
  viaGoogle: 'ຢືນຢັນຜ່ານ Google', revealed: 'ມີຄົນກົດເບິ່ງເບີແລ້ວ', times: 'ຄັ້ງ',
  statListings: 'ປະກາດທັງໝົດ', statReveals: 'ກົດເບິ່ງເບີ ລວມ', statNew: 'ປະກາດໃໝ່ 24 ຊົ່ວໂມງ', statUsers: 'ຜູ້ຂາຍ',
  freeLeft: 'ລົງຟຣີ · ເຫຼືອອີກ', freeUntil: 'ຄັນ ກ່ອນເລີ່ມເກັບຄ່າບໍລິການ',
  toastPosted: 'ລົງປະກາດສຳເລັດ ແລະ ຂຶ້ນເວັບແລ້ວ. ລະບົບໄດ້ສົ່ງອີເມວແຈ້ງແອັດມິນແລ້ວ.',
  notConfigured: 'ເວັບຍັງບໍ່ໄດ້ເຊື່ອມຕໍ່ຖານຂໍ້ມູນ. ກຳລັງສະແດງຂໍ້ມູນຕົວຢ່າງ.', sample: 'ຂໍ້ມູນຕົວຢ່າງ',
  yr: 'ປີ', papersK: 'ເອກະສານ', typeK: 'ປະເພດ', colorK: 'ສີ', notFound: 'ບໍ່ພົບປະກາດນີ້ ຫຼື ຖືກເຊື່ອງແລ້ວ.', error: 'ເກີດຂໍ້ຜິດພາດ. ກະລຸນາລອງໃໝ່.',
  aboutTitle: 'ຊື້ ຂາຍ ລົດຈັກມືສອງ ທົ່ວລາວ',
  aboutBuy: 'ຊອກຫາລົດຈັກມືສອງ ຕາມຍີ່ຫໍ້, ລຸ້ນ, ລາຄາ, ປີຜະລິດ ແລະ ແຂວງ. ເບິ່ງຮູບ ແລະ ຂໍ້ມູນລົດ ແລ້ວຕິດຕໍ່ຜູ້ຂາຍໂດຍກົງທາງ WhatsApp.',
  aboutSell: 'ຢາກຂາຍລົດຈັກ? ລົງປະກາດຟຣີ, ໃສ່ຮູບໄດ້ສູງສຸດ 10 ຮູບ ແລະ ປະກາດຂຶ້ນເວັບທັນທີ.',
  seeMore: 'ເບິ່ງເພີ່ມ', landingMore: 'ຄົ້ນຫາ ແລະ ກອງລົດ', landingEmpty: 'ຍັງບໍ່ມີລົດໃນໝວດນີ້.',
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
  signinTitle: 'Sign in', signinSub: 'Sign in before posting a bike.',
  withGoogle: 'Continue with Google', signinNote: 'We only use your details to verify who you are. Your name is shown on your listings.', signinFailed: 'Sign-in failed. Please try again.',
  signupTitle: 'Create your account', signupSub: 'It takes less than a minute', signupBtn: 'Create account', noAccount: 'New to LaoBike?', haveAccount: 'Already have an account?', or: 'or', wait: 'Please wait…',
  fullName: 'Name', namePh: 'Your name', phoneLabel: 'Phone number', password: 'Password', newPassword: 'New password', passwordAgain: 'Password again', pwHint: 'At least 8 characters', pwAgainHint: 'Same as above', showPw: 'Show password', hidePw: 'Hide password',
  forgot: 'Forgot password?', forgotTitle: 'Forgot password', forgotSub: 'Enter your email and we will send you a code.', forgotBtn: 'Send code', resetTitle: 'Choose a new password', resetBtn: 'Save new password',
  codeTitle: 'Confirm your email', codeLabel: 'Code from the email', codeBtn: 'Confirm', resend: 'Send the code again', editDetails: 'Change my details',
  codeSent: 'We sent a code to your email. If you do not see it, check Spam.', resetSent: 'If this email has an account, you will get a code. If you do not see it, check Spam.',
  needName: 'Please enter your name.', needEmail: 'Please enter a valid email.', needPhone: 'Please enter a valid phone number.', pwShort: 'The password needs at least 8 characters.', pwLong: 'The password is too long.', pwMismatch: 'The two passwords do not match.', pwWeak: 'This password is too easy to guess. Please use another one.',
  authInvalid: 'Please check your details and try again.', emailExists: 'This email already has an account. Sign in, continue with Google, or use Forgot password.', badLogin: 'Wrong email or password.', badCode: 'The code is wrong or has expired.', codeLimit: 'Too many tries. Please try again later.', mailFailed: 'We could not send the email. Please try again or continue with Google.', notConfirmedYet: 'This email is not confirmed yet. Enter your details again to get a new code.',
  codeMailSignup: 'Your code to create a LaoBike account', codeMailReset: 'Your code to choose a new password', codeMailNote: 'Do not share this code. If you did not ask for it, you can ignore this email.', viaEmail: 'Verified via email',
  postTitle: 'Sell your motorbike', postSub: 'Free. Your listing goes live as soon as you post. No field is required, just fill in what you know.',
  photos: 'Photos', dropPhotos: 'Tap to choose photos', photoHint: 'Up to 10 photos · JPG/PNG · first photo is the cover', removePhoto: 'Remove photo', uploading: 'Uploading photos…',
  bikeInfo: 'Bike details', model: 'Model', notGiven: 'Not specified', noPrice: 'Price not given', noContact: 'The seller gave no contact number.', type: 'Type', year: 'Year', engineCc: 'Engine (cc)', mileage: 'Mileage (km)', color: 'Colour',
  descPh: 'Condition, servicing, reason for selling…', priceLoc: 'Price & location', price: 'Price', district: 'District', million: 'million', chooseDistrict: '— Choose district —',
  waNumber: 'WhatsApp number', waFromAccount: 'If left empty, we use the number on your account.', waMissing: 'Without a number, buyers cannot contact you.', waHidden: 'Your number stays hidden. Buyers tap to reveal it, and we count every reveal for you.',
  formError: 'That WhatsApp number is not valid. Check it, or leave it empty.', photoError: 'Photo upload failed. Please try again.', saveError: 'Could not save. Please try again.',
  publish: 'Post listing', fbOpen: 'Send feedback', fbTitle: 'Feedback', fbSub: 'Tell us what to improve or any problem you found.', fbPh: 'Write your comment…', fbContact: 'Name or phone (optional)', fbSend: 'Send', fbSending: 'Sending…', fbThanks: 'Thank you! We got your comment.', fbTooMany: 'Too many messages. Please try again in an hour.', fbBox: 'Feedback box', fbEmpty: 'No feedback yet.', fbDelete: 'Delete', close: 'Close', edit: 'Edit', editTitle: 'Edit listing', editSub: 'Admin only. Changes show right away.', saveChanges: 'Save changes', savingChanges: 'Saving…', toastEdited: 'Changes saved', publishing: 'Posting…', publishNote: 'The admin gets an automatic email notice',
  adminTitle: 'Admin', adminSub: 'Listings go live instantly. Admin can hide unsuitable ones.', adminOnly: 'This page is for admins only.',
  feeProgress: 'Listings before fees start', allListings: 'All listings', listing: 'Listing', seller: 'Seller', reveals: 'Reveals', status: 'Status',
  live: 'Live', hidden: 'Hidden', hide: 'Hide', show: 'Show', emailLog: 'Email notices', emailLogSub: 'Sent to the admin email for every new listing',
  emailSent: 'sent', emailFailed: 'failed', emailSkipped: 'not configured',
  footer: 'The used-motorbike market for Laos', priceNote: 'Prices are shown in the currency the seller chose', tooManyReveals: 'Too many numbers revealed. Please try again in an hour.', tooManyPosts: 'You have posted too many listings in 24 hours. Please try later.', myListings: 'My listings', noMyListings: 'You have no listings yet', markSold: 'Sold', confirmSold: 'Mark this bike as sold? The listing will be hidden.', statusSold: 'Sold', deleteListing: 'Delete', soldBox: 'Sold bikes', soldEmpty: 'No sold bikes yet.', soldIn: 'sold in', days: 'days', byAdmin: 'marked by admin', bySeller: 'marked by seller', statSold: 'Sold', confirmDelete: 'Delete this listing? Its photos will be removed too.', statusLive: 'Live', statusHidden: 'Hidden',
  bikes: 'bikes', posted: 'Posted', agoH: 'h ago', agoD: 'd ago', agoM: 'min ago', justNow: 'just now', km: 'km', photosN: 'photos',
  viaGoogle: 'Verified via Google', revealed: 'Number revealed', times: 'times',
  statListings: 'Total listings', statReveals: 'Total number reveals', statNew: 'New in 24 hours', statUsers: 'Sellers',
  freeLeft: 'Free posting ·', freeUntil: 'bikes left before fees start',
  toastPosted: 'Listing posted and live. An email notice was sent to the admin.',
  notConfigured: 'The site is not connected to its database yet. Showing sample data.', sample: 'Sample data',
  yr: 'Year', papersK: 'Papers', typeK: 'Type', colorK: 'Colour', notFound: 'This listing was not found or has been hidden.', error: 'Something went wrong. Please try again.',
  aboutTitle: 'Used motorbikes for sale in Laos',
  aboutBuy: 'Find a used motorbike by brand, model, price, year and province. See the photos and details, then contact the seller directly on WhatsApp.',
  aboutSell: 'Selling a motorbike? Posting is free, with up to 10 photos, and your listing goes live at once.',
  seeMore: 'See more', landingMore: 'Search and filter bikes', landingEmpty: 'No bikes here yet.',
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
