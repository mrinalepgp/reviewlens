/**
 * Generates the sample data shown on /demo.
 *
 *   npx tsx scripts/generate-demo-data.ts
 *
 * The reviews and products below are INVENTED for the demo. They are run
 * through the real ReviewLens pipeline (executeMapReduceAnalysis), so the
 * fake-review radar, return-risk score and money-loss model are computed by
 * the same code a live audit uses. Only the Gemini "map" call is replaced by
 * a fixed answer, because the demo must not call paid APIs.
 *
 * Output: src/lib/demo/sampleAnalyses.json
 */
import { writeFileSync, mkdirSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { executeMapReduceAnalysis } from '../src/lib/analyzer';
import type { ReviewPayload, Marketplace } from '../src/lib/scraper';

type Tag = 'battery' | 'connect' | 'mic' | 'fit' | 'size' | 'colour' | 'fabric' | 'stitch' | 'leak' | 'dent' | null;

interface SampleReview {
  rating: number;
  text: string;
  tag?: Tag;
  verified?: boolean;
  date?: string;
}

interface SampleCluster {
  tag: Exclude<Tag, null>;
  title: string;
  severity: 'Critical' | 'High' | 'Moderate';
  rootCauseDiagnostic: string;
  factoryFixAction: string;
  listingGapAlert: string;
}

interface SampleVernacular {
  originalTerm: string;
  englishMeaning: string;
  rawVernacularText: string;
  detectedLanguage: string;
  decodedIntent: string;
  businessImpactCategory: string;
}

interface SampleProduct {
  id: string;
  url: string;
  marketplace: Marketplace;
  title: string;
  price: number;
  category: string;
  start: string;
  end: string;
  reviews: SampleReview[];
  clusters: SampleCluster[];
  vernacular: SampleVernacular[];
  competitors: Array<{ name: string; advantage: string }>;
  keyTakeaways: string[];
}

// ── Product 1: Bluetooth neckband (Flipkart) ────────────────────────────────
const neckband: SampleProduct = {
  id: 'demo-neckband',
  url: 'https://www.flipkart.com/sample-listing/neckband',
  marketplace: 'flipkart',
  title: 'Aarav Beats Pro Wireless Neckband, 40H Playback, ENC Mic',
  price: 1299,
  category: 'Wireless Neckband Earphones',
  start: '2026-05-04',
  end: '2026-11-20',
  reviews: [
    { rating: 1, tag: 'battery', text: 'Battery backup is not 40 hours. Full charge lasts only 6-7 hours with medium volume.' },
    { rating: 1, tag: 'battery', text: 'battery jaldi khatam ho jati hai, 40 hour likha hai par 8 ghante bhi nahi chalti' },
    { rating: 2, tag: 'battery', text: 'Sound is ok but battery drains very fast after 2 weeks of use.' },
    { rating: 1, tag: 'battery', text: 'Fake claim of 40H playback. Mine dies in one day of office use.' },
    { rating: 2, tag: 'battery', text: 'charge karne ke baad bhi ek din nahi chalta, battery kharab hai' },
    { rating: 1, tag: 'battery', text: 'Battery stopped holding charge within a month. Returning it.' },
    { rating: 2, tag: 'battery', text: 'Playback time is less than half of what is written on the box.' },
    { rating: 1, tag: 'battery', text: 'battery backup bahut kam hai, paisa barbaad' },
    { rating: 2, tag: 'battery', text: 'Good bass but battery life is a big disappointment.' },
    { rating: 1, tag: 'battery', text: 'Battery percentage shows 100 and then suddenly switches off.' },
    { rating: 2, tag: 'battery', text: 'Battery drains even when switched off. Need to charge every day.' },
    { rating: 1, tag: 'battery', text: 'ek week me hi battery problem shuru ho gaya' },
    { rating: 3, tag: 'battery', text: 'Sound quality nice but battery around 10 hours only, not 40.' },
    { rating: 2, tag: 'battery', text: 'Not satisfied with the battery. Charging also takes 3 hours.' },
    { rating: 1, tag: 'connect', text: 'Bluetooth disconnects again and again when phone is in pocket.' },
    { rating: 2, tag: 'connect', text: 'connection baar baar toot jata hai, gaana beech me ruk jata hai' },
    { rating: 1, tag: 'connect', text: 'Pairing problem with my laptop. Disconnects every 10 minutes.' },
    { rating: 2, tag: 'connect', text: 'Audio lag while watching videos and connection drops sometimes.' },
    { rating: 1, tag: 'connect', text: 'network drop hota hai, 2 meter door jao to awaz cut ho jati hai' },
    { rating: 2, tag: 'connect', text: 'Range is very poor. Connection drops when I walk to the next room.' },
    { rating: 1, tag: 'connect', text: 'Stopped connecting to my phone after a software update. Not working now.' },
    { rating: 3, tag: 'connect', text: 'Average product. Bass is good but connection is not stable.' },
    { rating: 2, tag: 'connect', text: 'Dual pairing does not work as shown in the listing.' },
    { rating: 2, tag: 'connect', text: 'Keeps disconnecting during gym. Very irritating.' },
    { rating: 1, tag: 'mic', text: 'Mic is useless in calls. Other person says my voice is breaking.' },
    { rating: 2, tag: 'mic', text: 'call pe awaz saaf nahi jaati, saamne wale ko sunai nahi deta' },
    { rating: 2, tag: 'mic', text: 'ENC mic does not cancel noise at all. Traffic noise is heard in calls.' },
    { rating: 1, tag: 'mic', text: 'For calls this is not good. Mic quality is very low.' },
    { rating: 3, tag: 'mic', text: 'Music is fine, but calling experience is poor because of the mic.' },
    { rating: 2, tag: 'mic', text: 'mic kharab hai, office calls ke liye bekar' },
    { rating: 2, tag: 'mic', text: 'People complain about echo when I use it for meetings.' },
    { rating: 2, tag: 'fit', text: 'Ear tips keep falling out while walking. Size is too big for my ears.' },
    { rating: 3, tag: 'fit', text: 'Neckband is loose and slides down when running.' },
    { rating: 2, tag: 'fit', text: 'kaan me fit nahi hota, chalte waqt nikal jata hai' },
    { rating: 3, tag: 'fit', text: 'Only one size of ear tips in the box. Not comfortable for long use.' },
    { rating: 2, tag: 'fit', text: 'Hurts after one hour of use. Fitting could be better.' },
    { rating: 3, text: 'Okay for the price. Nothing special.' },
    { rating: 3, text: 'Bass is good, treble is a bit sharp at high volume.' },
    { rating: 3, text: 'Decent product but the box looked used.' },
    { rating: 4, text: 'Good bass and clear sound for music. Magnetic earbuds are useful.' },
    { rating: 5, text: 'Very good sound quality in this price range. Bass is strong.' },
    { rating: 4, text: 'Sound is clear and the build feels solid. Battery is around 15 hours for me.' },
    { rating: 5, text: 'Using it for 2 months, no problem so far. Fast charging works well.' },
    { rating: 4, text: 'Paisa vasool product, sound mast hai.' },
    { rating: 5, text: 'Great for music while travelling in the metro. Comfortable to wear.' },
    { rating: 4, text: 'Nice product for daily use. Calling is fine indoors.' },
    { rating: 5, text: 'Bass lovers will like it. Delivery was fast too.' },
    { rating: 4, text: 'Good value for money. The vibration alert for calls is helpful.' },
    { rating: 5, text: 'Bahut badhiya sound hai, gym me use karta hoon.' },
    { rating: 4, text: 'Comfortable and light. Sound is balanced for podcasts.' },
    { rating: 5, text: 'Excellent neckband, pairing with my phone was quick.' },
    { rating: 4, text: 'Overall good. Only the mic could be better outside.' },
    { rating: 5, text: 'Sound quality is excellent and the magnetic auto on/off works.' },
    { rating: 4, text: 'Using daily for office commute. Happy with it.' },
    { rating: 5, text: 'Best neckband I have used under 1500 rupees.' },
    { rating: 4, text: 'Nice design and good sound. Charging cable is short.' },
    { rating: 5, text: 'Gifted to my brother, he likes the bass and design.' },
    { rating: 4, text: 'Gaming mode really reduces delay. Good for PUBG.' },
    { rating: 4, text: 'Good product. Volume buttons are easy to use.' },
    { rating: 5, text: 'Clear vocals, deep bass, comfortable fit. Recommended.' },
    { rating: 4, text: 'Value for money product, works well with iPhone also.' },
    { rating: 5, text: 'Achha product hai, sound clear hai aur bass bhi accha.' },
    { rating: 4, text: 'Fast charging gives 3-4 hours in 10 minutes as promised.' },
    { rating: 5, text: 'Loving the sound quality. Worth the money.' },
    { rating: 4, text: 'Sturdy build, flexible band. Good for running.' },
    { rating: 5, text: 'Very comfortable for long calls at home.' },
    { rating: 4, text: 'Good bass and good build. Battery around 12 hours for me.' },
    { rating: 5, text: 'Superb product, using it from 3 months without any issue.' },
    { rating: 4, text: 'Nice sound. Wish it had a carry pouch.' },
    { rating: 5, text: 'Perfect for my daily walks. Light weight.' },
    { rating: 4, text: 'Good quality for the price. Packaging was neat.' },
    { rating: 5, text: 'Bahut accha hai, paisa vasool.' },
    { rating: 4, text: 'Bass heavy sound as expected. Good product.' },
    { rating: 5, text: 'Excellent sound clarity for online classes.' },
    { rating: 4, text: 'Works fine with laptop and phone. Good buy.' },
    // A burst of short, generic, unverified 5★ reviews on one day.
    { rating: 5, text: 'Good product', verified: false, date: '2026-09-14' },
    { rating: 5, text: 'Nice product', verified: false, date: '2026-09-14' },
    { rating: 5, text: 'Best product', verified: false, date: '2026-09-14' },
    { rating: 5, text: 'Good product', verified: false, date: '2026-09-14' },
    { rating: 5, text: 'Awesome product must buy', verified: false, date: '2026-09-14' },
    { rating: 5, text: 'Very nice', verified: false, date: '2026-09-14' },
    { rating: 5, text: 'Nice product', verified: false, date: '2026-09-14' },
    { rating: 5, text: 'Superb', verified: false, date: '2026-09-14' },
    { rating: 5, text: 'Best in this price must buy', verified: false, date: '2026-09-14' },
    { rating: 5, text: 'Good product value for money', verified: false, date: '2026-09-14' },
  ],
  clusters: [
    {
      tag: 'battery',
      title: 'Battery life far below the 40-hour claim',
      severity: 'Critical',
      rootCauseDiagnostic: 'Buyers report 6–12 hours per charge against a 40-hour listing claim, and some units lose charge within weeks. Likely a lower-capacity cell than specified, or the claim was measured at very low volume.',
      factoryFixAction: 'Check cell capacity (mAh) on incoming batches and run a 50%-volume playback test on samples from every lot.',
      listingGapAlert: 'State realistic playback at normal volume (for example "up to 15 hours at 50% volume") instead of the 40-hour headline.',
    },
    {
      tag: 'connect',
      title: 'Bluetooth disconnects and short range',
      severity: 'High',
      rootCauseDiagnostic: 'Drops happen when the phone is in a pocket or a few metres away, and dual pairing fails. Points to antenna placement or firmware, not user error.',
      factoryFixAction: 'Run range and body-blocking tests per batch; ask the supplier for a firmware fix for multi-device pairing.',
      listingGapAlert: 'Remove the dual-pairing claim until it works reliably, and mention the tested range.',
    },
    {
      tag: 'mic',
      title: 'Poor call mic, noise cancellation not working',
      severity: 'High',
      rootCauseDiagnostic: 'Callers hear traffic noise, echo and breaking voice. The "ENC mic" claim is not met in outdoor use.',
      factoryFixAction: 'Test call quality outdoors with a noise source before dispatch; verify the ENC chip is fitted on every unit.',
      listingGapAlert: 'Describe the mic as suited for indoor calls unless outdoor noise cancellation is fixed.',
    },
    {
      tag: 'fit',
      title: 'Loose fit and only one ear-tip size',
      severity: 'Moderate',
      rootCauseDiagnostic: 'The box ships one ear-tip size, so many buyers find the buds fall out or hurt after an hour.',
      factoryFixAction: 'Add small / medium / large ear tips to the box.',
      listingGapAlert: 'Show what is in the box, including ear-tip sizes.',
    },
  ],
  vernacular: [
    { originalTerm: 'battery jaldi khatam', englishMeaning: 'The battery runs out quickly', rawVernacularText: 'battery jaldi khatam ho jati hai, 40 hour likha hai par 8 ghante bhi nahi chalti', detectedLanguage: 'Hinglish', decodedIntent: 'Battery life far below the advertised 40 hours', businessImpactCategory: 'Quality Defect' },
    { originalTerm: 'connection baar baar toot jata hai', englishMeaning: 'The connection keeps breaking', rawVernacularText: 'connection baar baar toot jata hai, gaana beech me ruk jata hai', detectedLanguage: 'Hinglish', decodedIntent: 'Bluetooth disconnects during playback', businessImpactCategory: 'Quality Defect' },
    { originalTerm: 'awaz saaf nahi jaati', englishMeaning: 'My voice does not go through clearly', rawVernacularText: 'call pe awaz saaf nahi jaati, saamne wale ko sunai nahi deta', detectedLanguage: 'Hinglish', decodedIntent: 'Mic quality too low for calls', businessImpactCategory: 'Refund Claim' },
    { originalTerm: 'paisa barbaad', englishMeaning: 'Waste of money', rawVernacularText: 'battery backup bahut kam hai, paisa barbaad', detectedLanguage: 'Hinglish', decodedIntent: 'Strong return intent because of battery', businessImpactCategory: 'Refund Claim' },
    { originalTerm: 'kaan me fit nahi hota', englishMeaning: 'It does not fit in the ear', rawVernacularText: 'kaan me fit nahi hota, chalte waqt nikal jata hai', detectedLanguage: 'Hinglish', decodedIntent: 'Ear tips too big, buds fall out', businessImpactCategory: 'Sizing Mismatch' },
  ],
  competitors: [
    { name: 'Category leader A', advantage: 'Lists playback time at a stated volume level, so buyer expectations match.' },
    { name: 'Category leader B', advantage: 'Ships three ear-tip sizes in the box.' },
    { name: 'Category leader C', advantage: 'Offers a simple replacement process for battery faults within warranty.' },
  ],
  keyTakeaways: [
    'Battery complaints are the biggest return driver; a realistic playback claim alone could cut "not as described" returns.',
    'Adding ear-tip sizes is a cheap fix for the fit complaints.',
  ],
};

// ── Product 2: Rayon kurta (Meesho) ─────────────────────────────────────────
const kurta: SampleProduct = {
  id: 'demo-kurta',
  url: 'https://www.meesho.com/sample-listing/kurta',
  marketplace: 'meesho',
  title: 'Women Rayon Printed Straight Kurta',
  price: 449,
  category: "Women's Ethnic Kurtas",
  start: '2026-07-02',
  end: '2026-11-25',
  reviews: [
    { rating: 1, tag: 'size', text: 'Size is very small. I ordered L as per chart but it fits like S.' },
    { rating: 1, tag: 'size', text: 'size chota hai, chart ke hisaab se liya phir bhi tight hai' },
    { rating: 2, tag: 'size', text: 'XL is like M. Size chart is wrong.' },
    { rating: 1, tag: 'size', text: 'kurti ta khub chhoto, size chart er sathe mile na' },
    { rating: 2, tag: 'size', text: 'Too tight at the chest and armholes. Had to return.' },
    { rating: 1, tag: 'size', text: 'Length is shorter than shown in photo and fitting is small.' },
    { rating: 2, tag: 'size', text: 'ek size bada order karo, ye chota aata hai' },
    { rating: 2, tag: 'size', text: 'Sleeves are tight. Size runs small.' },
    { rating: 1, tag: 'size', text: 'Ordered XXL for my mother, it does not fit at all.' },
    { rating: 2, tag: 'size', text: 'Fitting issue, waist is very tight.' },
    { rating: 3, tag: 'size', text: 'Nice print but size is a bit small. Order one size up.' },
    { rating: 2, tag: 'size', text: 'size thik nahi hai, exchange karna pada' },
    { rating: 1, tag: 'size', text: 'Small size. Not as per measurement given.' },
    { rating: 3, tag: 'size', text: 'Colour is nice. Size runs a little small.' },
    { rating: 2, tag: 'size', text: 'Kurti is tight in shoulders. Size chart not correct.' },
    { rating: 1, tag: 'size', text: 'Very small size. Waste of money.' },
    { rating: 1, tag: 'colour', text: 'ek wash me rang utar gaya, bahut kharab quality' },
    { rating: 1, tag: 'colour', text: 'Colour faded after first wash. Looks old now.' },
    { rating: 2, tag: 'colour', text: 'Colour is bleeding in water and stained my other clothes.' },
    { rating: 1, tag: 'colour', text: 'prothom wash ei rong uthe gelo' },
    { rating: 2, tag: 'colour', text: 'Colour is different from the photo. Darker in photo.' },
    { rating: 2, tag: 'colour', text: 'Print faded after two washes.' },
    { rating: 1, tag: 'colour', text: 'rang kaccha hai, dhone pe nikal jata hai' },
    { rating: 3, tag: 'colour', text: 'Okay kurti but colour is lighter than shown.' },
    { rating: 2, tag: 'colour', text: 'Colour fades quickly. Not worth it.' },
    { rating: 2, tag: 'colour', text: 'Colour came out in hand wash only.' },
    { rating: 1, tag: 'fabric', text: 'Fabric is very thin and see-through. Need inner wear.' },
    { rating: 2, tag: 'fabric', text: 'kapda patla hai, photo me mota dikh raha tha' },
    { rating: 2, tag: 'fabric', text: 'Material is not rayon, feels like cheap polyester.' },
    { rating: 1, tag: 'fabric', text: 'kapor ta khub patla, transparent' },
    { rating: 2, tag: 'fabric', text: 'Cloth quality is poor for this price.' },
    { rating: 3, tag: 'fabric', text: 'Fabric is thin but okay for summer.' },
    { rating: 2, tag: 'fabric', text: 'Fabric shrinks after wash.' },
    { rating: 2, tag: 'fabric', text: 'Thin material, not like the photo.' },
    { rating: 2, tag: 'stitch', text: 'Stitching is loose and threads are coming out from the side.' },
    { rating: 1, tag: 'stitch', text: 'silai khul gayi pehli baar pehente hi' },
    { rating: 2, tag: 'stitch', text: 'Side seam opened after one wear.' },
    { rating: 3, tag: 'stitch', text: 'Loose threads everywhere, had to cut them.' },
    { rating: 2, tag: 'stitch', text: 'Hemming is uneven. Finishing is poor.' },
    { rating: 3, text: 'Average quality for the price.' },
    { rating: 3, text: 'Okay okay. Delivery was late by 3 days.' },
    { rating: 3, text: 'Print is nice but packing was poor.' },
    { rating: 4, text: 'Beautiful print and comfortable for daily wear.' },
    { rating: 5, text: 'Very nice kurti, fitting is perfect for me. I ordered one size up.' },
    { rating: 4, text: 'Good quality for the price. Colour is same as photo.' },
    { rating: 5, text: 'Khub sundor kurti, daam onujayi bhalo.' },
    { rating: 4, text: 'Comfortable fabric for summer. Washed twice, no colour issue.' },
    { rating: 5, text: 'Bahut sundar kurti hai, mummy ko bahut pasand aayi.' },
    { rating: 4, text: 'Nice kurta for office wear. Looks elegant.' },
    { rating: 5, text: 'Loved the print and colour. Value for money.' },
    { rating: 4, text: 'Good product, fitting is fine after ordering one size bigger.' },
    { rating: 5, text: 'Very pretty, got many compliments.' },
    { rating: 4, text: 'Soft fabric and nice colour.' },
    { rating: 5, text: 'Perfect for college. Comfortable and stylish.' },
    { rating: 4, text: 'Good kurti in this price. Stitching is fine.' },
    { rating: 5, text: 'Accha hai, price ke hisaab se badhiya.' },
    { rating: 4, text: 'Nice product, delivered on time.' },
    { rating: 5, text: 'Beautiful kurti, exactly like the photo.' },
    { rating: 4, text: 'Fabric is light and breathable.' },
    { rating: 5, text: 'Ordered 2 colours, both are nice.' },
    { rating: 4, text: 'Nice fitting for me. Medium size is perfect.' },
    { rating: 5, text: 'Love it. Will buy again.' },
    { rating: 4, text: 'Good for daily wear. Washes well.' },
    { rating: 5, text: 'Bhalo laglo, rong ta sundor.' },
    { rating: 4, text: 'Nice kurta, length is good for me.' },
    { rating: 5, text: 'Super comfortable and pretty print.' },
    { rating: 4, text: 'Good quality, worth the price.' },
    { rating: 5, text: 'Bahut accha product, sab ko pasand aaya.' },
    { rating: 4, text: 'Colour is bright and nice. Fabric okay.' },
    { rating: 5, text: 'Very good kurti for this price.' },
    { rating: 4, text: 'Nice print. Slightly long but okay.' },
    { rating: 5, text: 'Very nice', verified: false, date: '2026-10-08' },
    { rating: 5, text: 'Nice product', verified: false, date: '2026-10-08' },
    { rating: 5, text: 'Very nice', verified: false, date: '2026-10-08' },
  ],
  clusters: [
    {
      tag: 'size',
      title: 'Size runs small compared with the size chart',
      severity: 'Critical',
      rootCauseDiagnostic: 'Many buyers who followed the size chart say the kurta fits one size smaller, especially at the chest, shoulders and armholes. The chart likely lists body size, while the garment is cut to a slimmer pattern.',
      factoryFixAction: 'Measure finished garments from each batch against the size chart and correct the pattern or the chart.',
      listingGapAlert: 'Add garment measurements (not only body size) and a line saying "runs small, order one size up" until the pattern is fixed.',
    },
    {
      tag: 'colour',
      title: 'Colour fades or bleeds after washing',
      severity: 'High',
      rootCauseDiagnostic: 'Colour comes out in the first one or two washes and stains other clothes, which points to poor dye fixing.',
      factoryFixAction: 'Ask the dye house for a colour-fastness test report per lot; reject lots that fail a wash test.',
      listingGapAlert: 'Add care instructions (cold hand wash, wash separately) and use photos with true colour.',
    },
    {
      tag: 'fabric',
      title: 'Fabric thinner than shown in photos',
      severity: 'Moderate',
      rootCauseDiagnostic: 'Buyers describe the fabric as thin or see-through and doubt it is rayon. The fabric weight may be lower than the sample used for photos.',
      factoryFixAction: 'Check fabric GSM on every roll against the approved sample.',
      listingGapAlert: 'Mention the fabric weight and that the fabric is light, suitable for summer.',
    },
    {
      tag: 'stitch',
      title: 'Loose stitching and open side seams',
      severity: 'Moderate',
      rootCauseDiagnostic: 'Side seams open after first wear and loose threads are left on the garment, which suggests weak final checking at the factory.',
      factoryFixAction: 'Add a final seam-strength and thread-trimming check before packing.',
      listingGapAlert: 'No listing change needed; this is a production quality issue.',
    },
  ],
  vernacular: [
    { originalTerm: 'size chota hai', englishMeaning: 'The size is small', rawVernacularText: 'size chota hai, chart ke hisaab se liya phir bhi tight hai', detectedLanguage: 'Hinglish', decodedIntent: 'Fits smaller than the size chart', businessImpactCategory: 'Sizing Mismatch' },
    { originalTerm: 'khub chhoto', englishMeaning: 'Very small', rawVernacularText: 'kurti ta khub chhoto, size chart er sathe mile na', detectedLanguage: 'Benglish (Bengali in English letters)', decodedIntent: 'Size does not match the chart', businessImpactCategory: 'Sizing Mismatch' },
    { originalTerm: 'rang utar gaya', englishMeaning: 'The colour came off', rawVernacularText: 'ek wash me rang utar gaya, bahut kharab quality', detectedLanguage: 'Hinglish', decodedIntent: 'Colour fades after the first wash', businessImpactCategory: 'Quality Defect' },
    { originalTerm: 'rong uthe gelo', englishMeaning: 'The colour washed out', rawVernacularText: 'prothom wash ei rong uthe gelo', detectedLanguage: 'Benglish (Bengali in English letters)', decodedIntent: 'Colour fades after the first wash', businessImpactCategory: 'Quality Defect' },
    { originalTerm: 'kapda patla hai', englishMeaning: 'The cloth is thin', rawVernacularText: 'kapda patla hai, photo me mota dikh raha tha', detectedLanguage: 'Hinglish', decodedIntent: 'Fabric thinner than in photos', businessImpactCategory: 'Refund Claim' },
    { originalTerm: 'silai khul gayi', englishMeaning: 'The stitching came open', rawVernacularText: 'silai khul gayi pehli baar pehente hi', detectedLanguage: 'Hinglish', decodedIntent: 'Seam opened on first wear', businessImpactCategory: 'Quality Defect' },
  ],
  competitors: [
    { name: 'Category leader A', advantage: 'Shows garment measurements for every size, not just body size.' },
    { name: 'Category leader B', advantage: 'Mentions colour-fastness and wash care clearly on the listing.' },
    { name: 'Category leader C', advantage: 'Uses heavier fabric in the same price band.' },
  ],
  keyTakeaways: [
    'Sizing is the top return reason; correcting the chart is the fastest win.',
    'Wash-care text and a dye check would reduce the colour complaints.',
  ],
};

// ── Product 3: Steel bottle (Flipkart), a mostly healthy listing ────────────
const bottle: SampleProduct = {
  id: 'demo-bottle',
  url: 'https://www.flipkart.com/sample-listing/bottle',
  marketplace: 'flipkart',
  title: 'Insulated Stainless Steel Water Bottle, 1 Litre',
  price: 399,
  category: 'Water Bottles',
  start: '2026-06-01',
  end: '2026-11-18',
  reviews: [
    { rating: 2, tag: 'leak', text: 'Lid leaks a little when kept in the bag.' },
    { rating: 3, tag: 'leak', text: 'Good bottle but the cap leaks if not closed very tight.' },
    { rating: 2, tag: 'leak', text: 'dhakkan se paani leak hota hai' },
    { rating: 2, tag: 'dent', text: 'Bottle arrived with a dent. Packaging was weak.' },
    { rating: 3, tag: 'dent', text: 'Small dent on delivery but works fine.' },
    { rating: 3, text: 'Keeps water cold for about 10 hours, not 24.' },
    ...[
      'Keeps water cold for the whole day. Very good.',
      'Good quality steel, no smell.',
      'Thanda paani poora din rehta hai, badhiya.',
      'Nice bottle for office use.',
      'Value for money, sturdy.',
      'Hot tea stays warm for many hours.',
      'Good grip and looks premium.',
      'Using for 3 months, no problem.',
      'Perfect size for gym.',
      'Bhalo bottle, jol thanda thake.',
      'Very good product at this price.',
      'Easy to clean, good finish.',
      'Kids school bottle, works well.',
      'Good insulation, no sweating outside.',
      'Strong and light weight.',
      'Liked the colour and quality.',
      'Accha hai, leak nahi hota.',
      'Excellent bottle, recommended.',
      'Good for travel.',
      'Nice finish and strong cap.',
      'Bought two, both good.',
      'Cold water stays cold till evening.',
      'Worth the price.',
      'Good product, fast delivery.',
      'Nice bottle, holds temperature well.',
      'Great quality for daily use.',
      'Simple and useful.',
      'Fits in car bottle holder.',
      'Very happy with the purchase.',
      'Good steel quality, feels solid.',
      'Satisfied with the product.',
      'Nice and durable.',
      'Water stays fresh, no metal taste.',
      'Recommended for office.',
    ].map((text, i) => ({ rating: i % 3 === 0 ? 4 : 5, text })),
  ],
  clusters: [
    {
      tag: 'leak',
      title: 'Cap leaks when the bottle is on its side',
      severity: 'Moderate',
      rootCauseDiagnostic: 'A few buyers report leaks from the lid in bags. Likely a loose silicone gasket on some units.',
      factoryFixAction: 'Add an upside-down leak test for a sample from each batch.',
      listingGapAlert: 'No change needed unless leak complaints grow.',
    },
    {
      tag: 'dent',
      title: 'Dents during delivery',
      severity: 'Moderate',
      rootCauseDiagnostic: 'Dents point to thin outer packaging rather than a product defect.',
      factoryFixAction: 'Use a corrugated box with corner protection.',
      listingGapAlert: 'No listing change needed.',
    },
  ],
  vernacular: [
    { originalTerm: 'dhakkan se paani leak', englishMeaning: 'Water leaks from the lid', rawVernacularText: 'dhakkan se paani leak hota hai', detectedLanguage: 'Hinglish', decodedIntent: 'Lid seal problem', businessImpactCategory: 'Quality Defect' },
    { originalTerm: 'thanda paani poora din', englishMeaning: 'Water stays cold all day', rawVernacularText: 'Thanda paani poora din rehta hai, badhiya.', detectedLanguage: 'Hinglish', decodedIntent: 'Positive: insulation works', businessImpactCategory: 'Quality Feedback' },
    { originalTerm: 'jol thanda thake', englishMeaning: 'Water stays cold', rawVernacularText: 'Bhalo bottle, jol thanda thake.', detectedLanguage: 'Benglish (Bengali in English letters)', decodedIntent: 'Positive: insulation works', businessImpactCategory: 'Quality Feedback' },
  ],
  competitors: [
    { name: 'Category leader A', advantage: 'Lifetime warranty on the vacuum seal.' },
    { name: 'Category leader B', advantage: 'Ships with a spare lid gasket.' },
  ],
  keyTakeaways: [
    'This listing is healthy; the few complaints are about the lid seal and packaging.',
    'A spare gasket in the box could remove most leak complaints.',
  ],
};

const PRODUCTS = [neckband, kurta, bottle];

// ── Build dated review payloads ─────────────────────────────────────────────
function spreadDates(product: SampleProduct): ReviewPayload[] {
  const start = new Date(`${product.start}T10:00:00Z`).getTime();
  const end = new Date(`${product.end}T10:00:00Z`).getTime();
  const undated = product.reviews.filter((r) => !r.date);
  const step = (end - start) / Math.max(1, undated.length - 1);
  let k = 0;
  return product.reviews.map((r, idx) => {
    // Interleave tagged and untagged reviews across the period so complaints
    // are not all clustered at one end.
    const order = r.date ? 0 : (k++ * 37) % undated.length;
    const date = r.date
      ? new Date(`${r.date}T${String(9 + (idx % 10)).padStart(2, '0')}:15:00Z`).toISOString()
      : new Date(start + order * step).toISOString();
    const verified = r.verified !== false;
    return {
      id: `${product.id}-r${idx + 1}`,
      marketplace: product.marketplace,
      rating: r.rating,
      title: `${r.rating}★ Customer Review`,
      content: r.text,
      author: verified ? 'Verified Buyer' : `${product.marketplace === 'meesho' ? 'Meesho' : 'Flipkart'} Customer`,
      date,
      verified,
      sentiment: r.rating <= 2 ? 'CRITICAL DEFECT' : r.rating === 3 ? 'WARNING' : 'OPTIMAL',
      isSuspicious: false,
    } as ReviewPayload;
  });
}

function stubbedMapAnswer(product: SampleProduct, reviews: ReviewPayload[]) {
  const total = reviews.length;
  return {
    deducedCategory: product.category,
    defectClusters: product.clusters.map((c, idx) => {
      const matching = product.reviews.filter((r) => r.tag === c.tag);
      return {
        id: `cluster-${idx + 1}`,
        title: c.title,
        // Share of ALL reviews that mention the defect, as the bleed model expects.
        sharePercentage: Math.round((matching.length / total) * 100),
        severity: c.severity,
        vernacularQuotes: matching.slice(0, 3).map((r) => r.text),
        rootCauseDiagnostic: c.rootCauseDiagnostic,
        factoryFixAction: c.factoryFixAction,
        listingGapAlert: c.listingGapAlert,
      };
    }),
    vernacularDecodes: product.vernacular.map((v) => ({ ...v, context: v.rawVernacularText })),
    competitorRadar: { competitors: product.competitors, keyTakeaways: product.keyTakeaways },
    sentimentSummary: {
      negativeCount: reviews.filter((r) => r.rating <= 2).length,
      neutralCount: reviews.filter((r) => r.rating === 3).length,
      positiveCount: reviews.filter((r) => r.rating >= 4).length,
      avgRating: Number((reviews.reduce((a, r) => a + r.rating, 0) / total).toFixed(1)),
    },
  };
}

async function main() {
  const realFetch = globalThis.fetch;
  const summaries = [];

  for (const product of PRODUCTS) {
    const reviews = spreadDates(product);
    const answer = stubbedMapAnswer(product, reviews);

    // Replace only the Gemini call. Anything else would be a bug in the demo.
    globalThis.fetch = (async (input: RequestInfo | URL) => {
      const url = String(input);
      if (!url.includes('generativelanguage.googleapis.com')) {
        throw new Error(`Demo generator must not call the network: ${url}`);
      }
      return new Response(
        JSON.stringify({ candidates: [{ content: { parts: [{ text: JSON.stringify(answer) }] } }] }),
        { status: 200, headers: { 'Content-Type': 'application/json' } }
      );
    }) as typeof fetch;
    process.env.GEMINI_API_KEY = 'demo-stub';

    const times = reviews.map((r) => new Date(r.date as string).getTime());
    const accrualMonths = Math.max(1, (Math.max(...times) - Math.min(...times)) / (30 * 24 * 60 * 60 * 1000));

    const intelligence = await executeMapReduceAnalysis(reviews, product.title, product.marketplace, {
      livePrice: product.price,
      priceIsLive: true,
      accrualMonths,
    });

    // Attach each review's fake-review verdict, as the scraper does.
    const verdicts = new Map((intelligence.authenticityRadar?.verdicts ?? []).map((v) => [v.id, v] as const));
    const formatted = reviews.map((r) => {
      const v = verdicts.get(r.id as string);
      return { ...r, isSuspicious: v?.isSuspected ?? false, fakeScore: v?.fakeScore ?? 0, fakeSignals: v?.signals ?? [] };
    });

    const averageScore = Number((formatted.reduce((a, r) => a + r.rating, 0) / formatted.length).toFixed(1));
    const risk = intelligence.executiveScorecard?.returnRiskScore ?? 0;
    const riskAssessment = risk >= 32 ? 'critical' : risk >= 22 ? 'warning' : 'safe';
    const priceLabel = `₹${product.price.toLocaleString('en-IN')}`;

    summaries.push({
      id: product.id,
      url: product.url,
      platform: product.marketplace,
      title: product.title,
      price: priceLabel,
      averageScore,
      riskAssessment,
      negativeThemes: ['CRITICAL DEFECT'],
      reviewsCount: formatted.length,
      raw_reviews: formatted,
      intelligence: {
        ...intelligence,
        price: priceLabel,
        reviews: formatted,
        raw_reviews: formatted,
      },
    });
  }

  globalThis.fetch = realFetch;
  const out = resolve(__dirname, '../src/lib/demo/sampleAnalyses.json');
  mkdirSync(dirname(out), { recursive: true });
  writeFileSync(out, JSON.stringify(summaries, null, 2) + '\n');
  for (const s of summaries) {
    const sc = s.intelligence.executiveScorecard;
    const ar = s.intelligence.authenticityRadar;
    console.log(`${s.title}: ${s.reviewsCount} reviews, avg ${s.averageScore}★, return risk ${sc?.returnRiskScore}%, ` +
      `annual loss ${sc?.estimatedMarginLossRange}, suspected fake ${ar?.suspiciousCount} (${ar?.suspiciousPercentage}%), status ${s.riskAssessment}`);
  }
  console.log(`Wrote ${out}`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
