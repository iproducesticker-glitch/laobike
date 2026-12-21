/** Districts (ເມືອງ) of each province, as [Lao, English]. Codes match PROVINCES in constants.ts. */
export const DISTRICTS: Record<string, [lo: string, en: string][]> = {
  vtc: [['ຈັນທະບູລີ', 'Chanthabuly'], ['ສີໂຄດຕະບອງ', 'Sikhottabong'], ['ໄຊເສດຖາ', 'Xaysetha'], ['ສີສັດຕະນາກ', 'Sisattanak'], ['ນາຊາຍທອງ', 'Naxaythong'], ['ໄຊທານີ', 'Xaythany'], ['ຫາດຊາຍຟອງ', 'Hadxayfong'], ['ສັງທອງ', 'Sangthong'], ['ປາກງື່ມ', 'Parkngum']],
  vtp: [['ໂພນໂຮງ', 'Phonhong'], ['ທຸລະຄົມ', 'Thoulakhom'], ['ແກ້ວອຸດົມ', 'Keo Oudom'], ['ກາສີ', 'Kasy'], ['ວັງວຽງ', 'Vangvieng'], ['ເຟືອງ', 'Feuang'], ['ຊະນະຄາມ', 'Xanakharm'], ['ແມດ', 'Mad'], ['ວຽງຄຳ', 'Viengkham'], ['ຫີນເຫີບ', 'Hinheup'], ['ໝື່ນ', 'Meun']],
  lpb: [['ຫຼວງພະບາງ', 'Luang Prabang'], ['ຊຽງເງິນ', 'Xieng Ngeun'], ['ນານ', 'Nan'], ['ປາກອູ', 'Pak Ou'], ['ນ້ຳບາກ', 'Nambak'], ['ງອຍ', 'Ngoy'], ['ປາກແຊງ', 'Pakxeng'], ['ໂພນໄຊ', 'Phonxay'], ['ຈອມເພັດ', 'Chomphet'], ['ວຽງຄຳ', 'Viengkham'], ['ພູຄູນ', 'Phoukhoune'], ['ໂພນທອງ', 'Phonthong']],
  svk: [['ໄກສອນ ພົມວິຫານ', 'Kaysone Phomvihane'], ['ອຸທຸມພອນ', 'Outhoumphone'], ['ອາດສະພັງທອງ', 'Atsaphangthong'], ['ພີນ', 'Phine'], ['ເຊໂປນ', 'Sepone'], ['ນອງ', 'Nong'], ['ທ່າປາງທອງ', 'Thapangthong'], ['ສອງຄອນ', 'Songkhone'], ['ຈຳພອນ', 'Champhone'], ['ຊົນບູລີ', 'Xonbuly'], ['ໄຊບູລີ', 'Xaybouly'], ['ວິລະບູລີ', 'Vilabouly'], ['ອາດສະພອນ', 'Atsaphone'], ['ໄຊພູທອງ', 'Xayphouthong'], ['ພະລານໄຊ', 'Phalanxay']],
  cps: [['ປາກເຊ', 'Pakse'], ['ຊະນະສົມບູນ', 'Sanasomboun'], ['ບາຈຽງຈະເລີນສຸກ', 'Bachiangchaleunsook'], ['ປາກຊ່ອງ', 'Paksong'], ['ປະທຸມພອນ', 'Pathoumphone'], ['ໂພນທອງ', 'Phonthong'], ['ຈຳປາສັກ', 'Champasak'], ['ສຸຂຸມາ', 'Soukhouma'], ['ມູນລະປະໂມກ', 'Mounlapamok'], ['ໂຂງ', 'Khong']],
  xyb: [['ໄຊຍະບູລີ', 'Xaiyabouli'], ['ຄອບ', 'Khop'], ['ຫົງສາ', 'Hongsa'], ['ເງິນ', 'Ngeun'], ['ຊຽງຮ່ອນ', 'Xienghone'], ['ພຽງ', 'Phiang'], ['ປາກລາຍ', 'Parklai'], ['ແກ່ນທ້າວ', 'Kenethao'], ['ບໍ່ແຕນ', 'Botene'], ['ທົ່ງມີໄຊ', 'Thongmyxay'], ['ໄຊສະຖານ', 'Xaysathan']],
  odx: [['ໄຊ', 'Xay'], ['ຫຼາ', 'La'], ['ນາໝໍ້', 'Namor'], ['ງາ', 'Nga'], ['ແບ່ງ', 'Beng'], ['ຮຸນ', 'Houn'], ['ປາກແບ່ງ', 'Pakbeng']],
  bk: [['ຫ້ວຍຊາຍ', 'Houayxay'], ['ຕົ້ນເຜິ້ງ', 'Tonpheung'], ['ເມິງ', 'Meung'], ['ຜາອຸດົມ', 'Phaoudom'], ['ປາກທາ', 'Paktha']],
  lnt: [['ນ້ຳທາ', 'Namtha'], ['ສິງ', 'Sing'], ['ລອງ', 'Long'], ['ວຽງພູຄາ', 'Viengphoukha'], ['ນາແລ', 'Nalae']],
  psl: [['ຜົ້ງສາລີ', 'Phongsaly'], ['ໃໝ່', 'May'], ['ຂວາ', 'Khoua'], ['ສຳພັນ', 'Samphanh'], ['ບຸນເໜືອ', 'Bounneua'], ['ຍອດອູ', 'Yot Ou'], ['ບຸນໃຕ້', 'Boontai']],
  hp: [['ຊຳເໜືອ', 'Xamneua'], ['ຊຽງຄໍ້', 'Xiengkhor'], ['ຮ້ຽມ', 'Hiam'], ['ວຽງໄຊ', 'Viengxay'], ['ຫົວເມືອງ', 'Huameuang'], ['ຊຳໃຕ້', 'Xamtay'], ['ສົບເບົາ', 'Sopbao'], ['ແອດ', 'Add'], ['ກວັນ', 'Kuan'], ['ຊ່ອນ', 'Xone']],
  xk: [['ແປກ', 'Paek'], ['ຄຳ', 'Kham'], ['ໜອງແຮດ', 'Nonghed'], ['ຄູນ', 'Khoune'], ['ໝອກໃໝ່', 'Mok May'], ['ພູກູດ', 'Phoukoud'], ['ຜາໄຊ', 'Phaxay']],
  bkx: [['ປາກຊັນ', 'Paksan'], ['ທ່າພະບາດ', 'Thaphabath'], ['ປາກກະດິງ', 'Pakkading'], ['ບໍລິຄັນ', 'Bolikhanh'], ['ຄຳເກີດ', 'Khamkeut'], ['ວຽງທອງ', 'Viengthong'], ['ໄຊຈຳພອນ', 'Xaychamphone']],
  km: [['ທ່າແຂກ', 'Thakhek'], ['ມະຫາໄຊ', 'Mahaxay'], ['ໜອງບົກ', 'Nongbok'], ['ຫີນບູນ', 'Hinboun'], ['ຍົມມະລາດ', 'Nhommalath'], ['ບົວລະພາ', 'Boualapha'], ['ນາກາຍ', 'Nakai'], ['ເຊບັ້ງໄຟ', 'Xebangfay'], ['ໄຊບົວທອງ', 'Xaybouathong'], ['ຄູນຄຳ', 'Khounkham']],
  slv: [['ສາລະວັນ', 'Salavan'], ['ຕະໂອ້ຍ', 'Ta Oi'], ['ຕຸ້ມລານ', 'Toomlarn'], ['ລະຄອນເພັງ', 'Lakhonepheng'], ['ວາປີ', 'Vapy'], ['ຄົງເຊໂດນ', 'Khongxedone'], ['ເລົ່າງາມ', 'Laongam'], ['ສະມ້ວຍ', 'Samuoi']],
  sk: [['ລະມາມ', 'Lamarm'], ['ກະລຶມ', 'Kaleum'], ['ດາກຈຶງ', 'Dakcheung'], ['ທ່າແຕງ', 'Thateng']],
  atp: [['ໄຊເສດຖາ', 'Xaysetha'], ['ສາມັກຄີໄຊ', 'Samakkhixay'], ['ສະໜາມໄຊ', 'Sanamxay'], ['ສານໄຊ', 'Sanxay'], ['ພູວົງ', 'Phouvong']],
  xsb: [['ອະນຸວົງ', 'Anouvong'], ['ລ້ອງແຈ້ງ', 'Longchaeng'], ['ລ້ອງຊານ', 'Longxan'], ['ຮົ່ມ', 'Hom'], ['ທ່າໂທມ', 'Thathom']],
};

/** The stored value is the Lao name; returns it in the reader's language (older free-text values pass through). */
export function districtName(prov: string, stored: string | null | undefined, lang: 'lo' | 'en'): string {
  if (!stored) return '';
  const d = DISTRICTS[prov]?.find((x) => x[0] === stored || x[1] === stored);
  return d ? (lang === 'lo' ? d[0] : d[1]) : stored;
}

export function isDistrictOf(prov: string, lo: string): boolean {
  return !!DISTRICTS[prov]?.some((x) => x[0] === lo);
}
