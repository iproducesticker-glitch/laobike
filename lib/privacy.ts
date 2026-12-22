import type { Lang } from './i18n.ts';

interface Section { id?: string; title: string; text?: string; steps?: string[]; items?: string[]; after?: string }
interface Policy { title: string; updated: string; intro: string; sections: Section[] }

/** Text of /privacy. It must match what the site really stores: update it when that changes. */
export const PRIVACY: Record<Lang, Policy> = {
  lo: {
    title: 'ນະໂຍບາຍຄວາມເປັນສ່ວນຕົວ (Privacy Policy)',
    updated: 'ອັບເດດລ່າສຸດ: 22/12/2026',
    intro: 'LaoBike (laobike.la) ແມ່ນເວັບຊື້-ຂາຍລົດຈັກມືສອງໃນລາວ. ໜ້ານີ້ບອກວ່າ ພວກເຮົາເກັບຂໍ້ມູນຫຍັງ, ໃຊ້ເຮັດຫຍັງ ແລະ ທ່ານຈະລຶບຂໍ້ມູນຂອງທ່ານໄດ້ແນວໃດ.',
    sections: [
      {
        title: 'ຂໍ້ມູນທີ່ພວກເຮົາເກັບ',
        items: [
          'ເມື່ອເຂົ້າສູ່ລະບົບດ້ວຍ Google ຫຼື Facebook: ຊື່, ອີເມວ, ຮູບໂປຣໄຟລ໌ ແລະ ລະຫັດບັນຊີ (ID) ຂອງທ່ານ. ພວກເຮົາບໍ່ເຫັນລະຫັດຜ່ານຂອງທ່ານ ແລະ ບໍ່ໂພສຫຍັງໃສ່ Facebook ຂອງທ່ານ.',
          'ເມື່ອລົງປະກາດ: ຂໍ້ມູນລົດ, ລາຄາ, ແຂວງ/ເມືອງ, ຮູບລົດ ແລະ ເບີ WhatsApp.',
          'ເມື່ອສົ່ງຄຳເຫັນ: ຂໍ້ຄວາມ, ຊື່ ຫຼື ເບີຕິດຕໍ່ທີ່ທ່ານໃສ່ເອງ, ໜ້າເວັບທີ່ທ່ານເປີດຢູ່ ແລະ ອີເມວບັນຊີຂອງທ່ານ ຖ້າເຂົ້າສູ່ລະບົບຢູ່.',
          'ເມື່ອກົດເບິ່ງເບີ ຫຼື ສົ່ງຄຳເຫັນ: ລະຫັດທີ່ສ້າງຈາກທີ່ຢູ່ IP (ແລະ ຊະນິດບຣາວເຊີ ເມື່ອກົດເບິ່ງເບີ) ເພື່ອນັບຈຳນວນ ແລະ ກັນສະແປມ. ພວກເຮົາບໍ່ບັນທຶກທີ່ຢູ່ IP ໂຕຈິງໄວ້ໃນຖານຂໍ້ມູນ.',
        ],
      },
      {
        title: 'ພວກເຮົາໃຊ້ຂໍ້ມູນເຮັດຫຍັງ',
        items: [
          'ຢືນຢັນຕົວຕົນ ແລະ ໃຫ້ທ່ານຈັດການປະກາດຂອງທ່ານ.',
          'ສະແດງປະກາດໃຫ້ຜູ້ຊື້ ແລະ ໃຫ້ຜູ້ຊື້ຕິດຕໍ່ທ່ານໄດ້.',
          'ແຈ້ງແອັດມິນທາງອີເມວ ເມື່ອມີປະກາດໃໝ່ ຫຼື ລົດຂາຍແລ້ວ.',
          'ຕອບຄຳເຫັນ, ປັບປຸງເວັບ ແລະ ປ້ອງກັນສະແປມ.',
        ],
        after: 'ພວກເຮົາບໍ່ຂາຍຂໍ້ມູນຂອງທ່ານ ແລະ ບໍ່ໃຊ້ເພື່ອໂຄສະນາ.',
      },
      {
        title: 'ໃຜເຫັນຂໍ້ມູນຂອງທ່ານ',
        items: [
          'ທຸກຄົນ: ຊື່ຂອງທ່ານ, ຂໍ້ມູນລົດ, ຮູບລົດ ແລະ ທ່ານຢືນຢັນຜ່ານ Google ຫຼື Facebook. ເບີ WhatsApp ຖືກບັງໄວ້ ແລະ ຈະສະແດງໃຫ້ຜູ້ທີ່ກົດເບິ່ງ.',
          'ແອັດມິນຂອງ LaoBike: ຂໍ້ມູນຂ້າງເທິງ ແລະ ອີເມວຂອງທ່ານ.',
          'ຜູ້ໃຫ້ບໍລິການທີ່ເວັບໃຊ້: Supabase (ຖານຂໍ້ມູນ, ການເຂົ້າສູ່ລະບົບ ແລະ ຮູບ), Vercel (ໂຮສເວັບ) ແລະ Resend (ສົ່ງອີເມວຫາແອັດມິນ). ຂໍ້ມູນອາດຖືກເກັບໄວ້ນອກ ສປປ ລາວ.',
        ],
      },
      {
        title: 'ຄຸກກີ (Cookies)',
        text: 'ພວກເຮົາໃຊ້ຄຸກກີເພື່ອໃຫ້ທ່ານຢູ່ໃນລະບົບ ແລະ ຈື່ພາສາທີ່ທ່ານເລືອກເທົ່ານັ້ນ. ລົດທີ່ທ່ານກົດ ♡ ຖືກເກັບໄວ້ໃນເຄື່ອງຂອງທ່ານເອງ. ພວກເຮົາບໍ່ໃຊ້ຄຸກກີໂຄສະນາ.',
      },
      {
        title: 'ເກັບໄວ້ດົນປານໃດ',
        text: 'ພວກເຮົາເກັບຂໍ້ມູນໄວ້ຈົນກວ່າທ່ານຈະລຶບປະກາດ ຫຼື ຂໍລຶບບັນຊີ. ເມື່ອລົດຂາຍແລ້ວ ພວກເຮົາເກັບບັນທຶກການຂາຍໄວ້ (ຊື່ຜູ້ຂາຍ, ລຸ້ນລົດ, ລາຄາ, ແຂວງ) ເຖິງວ່າປະກາດຈະຖືກລຶບ. ຊື່ຂອງທ່ານຈະຖືກເອົາອອກຈາກບັນທຶກນີ້ ເມື່ອທ່ານຂໍລຶບບັນຊີ.',
      },
      {
        id: 'delete',
        title: 'ວິທີລຶບບັນຊີ ແລະ ຂໍ້ມູນຂອງທ່ານ (Data deletion)',
        text: 'ລຶບບັນຊີ ແລະ ຂໍ້ມູນທັງໝົດ:',
        steps: [
          'ເຂົ້າສູ່ລະບົບ LaoBike ດ້ວຍບັນຊີທີ່ຕ້ອງການລຶບ.',
          'ກົດປຸ່ມຄຳເຫັນສີຟ້າ ຢູ່ມຸມຂວາລຸ່ມຂອງໜ້າເວັບ.',
          'ຂຽນວ່າ “ຂໍລຶບບັນຊີ” ແລ້ວກົດ ສົ່ງ.',
        ],
        items: [
          'ພາຍໃນ 30 ມື້ ພວກເຮົາຈະລຶບບັນຊີ, ປະກາດ, ຮູບລົດ, ເບີ WhatsApp ແລະ ຄຳເຫັນຂອງທ່ານ ແລະ ເອົາຊື່ຂອງທ່ານອອກຈາກບັນທຶກການຂາຍ. ລຶບແລ້ວກູ້ຄືນບໍ່ໄດ້.',
          'ຖ້າຕ້ອງການລຶບສະເພາະປະກາດ: ເຂົ້າ ບັນຊີ → ປະກາດຂອງຂ້ອຍ → ລຶບ. ປະກາດ, ຮູບ ແລະ ເບີ WhatsApp ຂອງປະກາດນັ້ນຈະຖືກລຶບທັນທີ.',
          'ຖ້າເຂົ້າສູ່ລະບົບບໍ່ໄດ້: ສົ່ງຄຳເຫັນດຽວກັນ ພ້ອມອີເມວຂອງບັນຊີ ແລະ ເບີຕິດຕໍ່. ພວກເຮົາຈະຢືນຢັນກັບທ່ານກ່ອນລຶບ.',
          'ການລຶບ LaoBike ອອກຈາກ “ແອັບ ແລະ ເວັບໄຊ” ໃນການຕັ້ງຄ່າ Facebook ຈະຕັດການເຊື່ອມຕໍ່ເທົ່ານັ້ນ. ຖ້າຕ້ອງການລຶບຂໍ້ມູນຢູ່ LaoBike ໃຫ້ເຮັດຕາມຂັ້ນຕອນຂ້າງເທິງ.',
        ],
      },
      {
        title: 'ຕິດຕໍ່ພວກເຮົາ',
        text: 'ຖ້າມີຄຳຖາມ ຫຼື ຕ້ອງການແກ້ໄຂຂໍ້ມູນຂອງທ່ານ ໃຫ້ກົດປຸ່ມຄຳເຫັນສີຟ້າ ຢູ່ມຸມຂວາລຸ່ມ ແລະ ໃສ່ເບີຕິດຕໍ່ຂອງທ່ານ. ຖ້ານະໂຍບາຍນີ້ປ່ຽນ ພວກເຮົາຈະອັບເດດໜ້ານີ້ ແລະ ວັນທີຂ້າງເທິງ.',
      },
    ],
  },
  en: {
    title: 'Privacy Policy',
    updated: 'Last updated: 22 December 2026',
    intro: 'LaoBike (laobike.la) is a used-motorbike marketplace in Laos. This page explains what we collect, what we use it for, and how you can delete your data.',
    sections: [
      {
        title: 'What we collect',
        items: [
          'When you sign in with Google or Facebook: your name, email, profile picture and account ID. We never see your password and never post to your Facebook.',
          'When you post a listing: bike details, price, province/district, photos and your WhatsApp number.',
          'When you send feedback: your message, any name or phone number you add, the page you were on, and your account email if you are signed in.',
          'When you reveal a number or send feedback: a code made from your IP address (and browser type, for reveals), used for counting and to stop spam. We do not store the actual IP address in our database.',
        ],
      },
      {
        title: 'What we use it for',
        items: [
          'To verify who you are and let you manage your listings.',
          'To show listings to buyers and let them contact you.',
          'To email the admin when a listing is posted or a bike is sold.',
          'To answer feedback, improve the site and prevent spam.',
        ],
        after: 'We do not sell your data or use it for advertising.',
      },
      {
        title: 'Who can see it',
        items: [
          'Everyone: your name, bike details, bike photos, and whether you verified with Google or Facebook. Your WhatsApp number is hidden, and shown to people who tap to reveal it.',
          'LaoBike admins: all of the above and your email.',
          'Services the site runs on: Supabase (database, sign-in and photos), Vercel (hosting) and Resend (emails to the admin). Data may be stored outside Laos.',
        ],
      },
      {
        title: 'Cookies',
        text: 'We use cookies only to keep you signed in and remember your language. Bikes you save with ♡ are kept on your own device. We do not use advertising cookies.',
      },
      {
        title: 'How long we keep it',
        text: 'We keep your data until you delete a listing or ask us to delete your account. When a bike is sold we keep a sales record (seller name, model, price, province) even if the listing is deleted. Your name is removed from that record when you ask us to delete your account.',
      },
      {
        id: 'delete',
        title: 'How to delete your account and data',
        text: 'To delete your account and all its data:',
        steps: [
          'Sign in to LaoBike with the account you want to delete.',
          'Tap the blue feedback button at the bottom right of the page.',
          'Write “Delete my account” and tap Send.',
        ],
        items: [
          'Within 30 days we delete your account, listings, bike photos, WhatsApp number and feedback, and remove your name from sales records. This cannot be undone.',
          'To delete only a listing: go to Account → My listings → Delete. The listing, its photos and its WhatsApp number are removed right away.',
          'If you cannot sign in: send the same message with your account email and a contact number. We will check with you before deleting.',
          'Removing LaoBike from “Apps and websites” in your Facebook settings only cuts the connection. To delete the data held by LaoBike, follow the steps above.',
        ],
      },
      {
        title: 'Contact us',
        text: 'For questions, or to correct your data, tap the blue feedback button at the bottom right and leave a contact number. If this policy changes, we will update this page and the date above.',
      },
    ],
  },
};
