const en=localStorage.getItem('lang')==='en'
const L=(ar,eng)=>en?eng:ar
document.documentElement.lang=L('ar','en')
document.documentElement.dir=L('rtl','ltr')
const more=[
['Thermometer','ميزان حرارة',42,14],['Face Masks','كمامات',19,50],['Hand Sanitizer','معقم يدين',14,31],['Bandages','ضمادات',9,35],['Sterile Gauze','شاش معقم',7,60],['Medical Tape','لاصق طبي',6,15],['Cotton Pads','قطن',8,42],['First Aid Kit','حقيبة إسعافات',70,4],['Sunscreen','واقي شمس',69,10],['Moisturizer','كريم مرطب',48,12],['Lip Balm','مرطب شفاه',15,7],['Face Wash','غسول وجه',39,11],['Shampoo','شامبو',28,24],['Toothbrush','فرشاة أسنان',12,38],['Toothpaste','معجون أسنان',16,33],['Dental Floss','خيط أسنان',11,0],['Baby Wipes','مناديل أطفال',18,21],['Baby Diapers','حفاضات',54,23],['Ice Pack','كمادات باردة',20,0],['Eye Mask','قناع نوم',26,17]]
const english=[
'Delivery time|Orders arrive within 24 hours.',
'Delivery fees|Delivery is free for orders over SAR 150.',
'Reservations|Contact customer service to reserve out-of-stock items.',
'Refund deadline|Request a refund within 7 days of cancellation.',
'Refund method|Refunds go back to the original payment method.',
'Express delivery|Express orders arrive within two hours in covered areas.',
'Change address|Edit your address before handoff to the courier.',
'Missed delivery|The courier will arrange another attempt within one business day.',
'Track shipment|Send your four-digit demo order number to check its status.',
'Cancel order|Request cancellation before dispatch. After dispatch, contact support.',
'Change quantity|Quantities can only change before preparation begins.',
'Branch pickup|Wait for a pickup notice and show your order number at the branch.',
'Missing item|Open a ticket with the order number and missing item within 24 hours of receipt.',
'Wrong item|Open a ticket within 24 hours and keep the packaging for review.',
'Payment methods|We accept Mada, Visa and Mastercard.',
'Cash on delivery|Cash on delivery is unavailable.',
'Invoice|The electronic invoice appears in order details after payment.',
'Duplicate charge|If charged twice, open a ticket with the order number only. Never include card details.',
'Reservation period|Reserved items are held for 24 hours after notification.',
'Stock alerts|Request a restock alert. An alert does not reserve stock.',
'Restock date|We cannot confirm a return date without a recorded delivery schedule.',
'Request a refund|Open a ticket with your order number and reason.',
'Refund processing|Allow 3–5 business days after approval for funds to appear.',
'Support hours|Customer service is open daily from 8 am to 10 pm Riyadh time.',
'Track tickets|Demo tickets are listed at the bottom of Database in this tab.'
]
const statusText=v=>en?({'تم التوصيل':'Delivered','متأخر':'Delayed','قيد التجهيز':'Preparing','ملغي':'Cancelled'}[v]||v):v
