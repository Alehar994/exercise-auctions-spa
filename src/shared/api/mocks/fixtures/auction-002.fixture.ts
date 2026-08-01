import type { AuctionDetails } from '../../contracts'


export const auction002: AuctionDetails = {
  main: {
    id: 1002,
    cargo_num: 'ГР-0001002',
    cargo_date: '2026-08-15T09:00:00+03:00',
    order_uid: 'a0000002-0000-4000-8000-000000000002',
    auc_type: 'Up',
    created_at: '2026-07-21T10:30:00+03:00',
  },
  organizer:{
 subscriber_id:120,
 subscriber_code:'ORG-0120',
 infobase_code:'RU_Cargo_02',
 organization_id:450,
 organization_name:'ООО Урал-Трейд',
 organization_inn:'6601234567',
 organization_kpp:'660101001',
},
  contacts: [
    {
      name: 'Ирина Волкова',
      phone: '+7 495 555-01-01',
      work_phone: null,
      uid: 'a0000001-0000-4000-8000-000000000101',
      email: 'volkova@example.test',
    },
  ],
  cargo:{
 price:'450000',
 currency:643,
 is_international:false,
 distance:1200,
 truck_count:1,
 body_type:'тентованный',

 temp_from:null,
 temp_to:null,

 loading_types:{
   side:false,
   top:false,
   rear:true,
   full:false,
 },

 docs:{
   tir:false,
   cmr:false,
   t1:false,
   med:false,
 },

 car:{
   type:'Тент',
   weight:20,
   volume:82,
   width:2.45,
   length:13.6,
   height:2.7,
 }
},
  trading:{
 status:'Auction',

 status_mobile:'Losing',

 is_bidder:true,

 can_set_bet:true,

 your:{
   bet:true,
   last_bet:35000,
   last_bet_with_vat:35000,
   win:false,
 },

 price:{
   start:30000,
   start_no_vat:25000,

   current:38000,
   current_no_vat:31666.67,

   available:39000,
   available_no_vat:32500,

   min:30000,
   min_no_vat:25000,

   max:50000,
   max_no_vat:41666.67,

   step:1000,
   step_no_vat:833.33,

   price_per_km:31.67,
 },

 settings:{
   prolong_after_bet:5,
   winner_confirm:1,
   winner_counter_mode:null,
   transmission_time_in:24,
   coefficient:10,
 }
},
  payment: {
    condition: 'Оплата по оригиналам транспортных накладных',
    condition_predefined: 'ПоОригиналамНакладных',
    form: 'Безналичная с НДС',
    delay: 14,
    delay_type: 'CalendarDays',
    currency_code: '643',
    prepay: '0',
  },
  assembly: { num: null, date: null },
  routes: [
    {
      row_num: 1,
      op_type: 'Loading',
      start_date: '2026-08-12T09:00:00+03:00',
      end_date: '2026-08-12T12:00:00+03:00',
      comment: 'Температурный режим обязателен',
      contractor: 'ООО Молочный комбинат',
      contractor_inn: '5904000001',
      location: {
        city_name: 'Пермь',
        city_full_name: 'Пермь, Пермский край, Россия',
        city_gc_id: 59,
        loading_address: 'ул. Промышленная, 15',
        lon: 56.238,
        lat: 58.01,
      },
      cargo: {
        name: 'Замороженные полуфабрикаты',
        package_name: 'Палеты',
        weight: '18.500',
        volume: '72.000',
        length: '0',
        width: '0',
        height: '0',
        oversized: false,
        package_amount: 22,
      },
      contact: { name: 'Склад отгрузки', phone: '+7 342 555-20-20' },
    },
    {
      row_num: 2,
      op_type: 'Unloading',
      start_date: '2026-08-13T10:00:00+03:00',
      end_date: '2026-08-13T15:00:00+03:00',
      comment: null,
      contractor: 'ООО Ритейл-Центр',
      contractor_inn: '6671000002',
      location: {
        city_name: 'Екатеринбург',
        city_full_name: 'Екатеринбург, Свердловская область, Россия',
        city_gc_id: 66,
        loading_address: 'ул. Бахчиванджи, 2',
        lon: 60.659,
        lat: 56.756,
      },
      cargo: {
        name: 'Замороженные полуфабрикаты',
        package_name: 'Палеты',
        weight: '18.500',
        volume: '72.000',
        length: '0',
        width: '0',
        height: '0',
        oversized: false,
        package_amount: 22,
      },
      contact: { name: 'Приёмка', phone: '+7 343 555-30-30' },
    },
  ],
  admitted_organizations: [],
  hide_bets_history: false,
}