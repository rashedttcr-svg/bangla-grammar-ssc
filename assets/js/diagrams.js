// বাংলা ভাষার ব্যাকরণ — কাস্টম ভেক্টর SVG রেফারেন্স চার্টসমূহ
window.GRAMMAR_DIAGRAMS = {
  "language-evolution": `
    <svg viewBox="0 0 820 145" role="img" aria-label="বাংলা ভাষার বিবর্তনের ধারা">
      <defs>
        <marker id="arr1" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 0 L 10 5 L 0 10 z" fill="#b86e18"/>
        </marker>
      </defs>
      <text x="410" y="24" text-anchor="middle" fill="#0f4c3a" font-weight="700" font-size="16">বাংলা ভাষার বিবর্তনের প্রধান ধারা</text>
      <g font-size="13.5" font-weight="600" text-anchor="middle">
        <rect x="14" y="48" width="136" height="58" rx="10" fill="#e5f0ec" stroke="#0f4c3a" stroke-width="1.5"/>
        <text x="82" y="75" fill="#0f4c3a">ইন্দো-</text>
        <text x="82" y="93" fill="#0f4c3a">ইউরোপীয়</text>
        <line x1="150" y1="77" x2="174" y2="77" stroke="#b86e18" stroke-width="2" marker-end="url(#arr1)"/>

        <rect x="178" y="48" width="136" height="58" rx="10" fill="#e5f0ec" stroke="#0f4c3a" stroke-width="1.5"/>
        <text x="246" y="75" fill="#0f4c3a">ইন্দো-</text>
        <text x="246" y="93" fill="#0f4c3a">ইরানীয়</text>
        <line x1="314" y1="77" x2="338" y2="77" stroke="#b86e18" stroke-width="2" marker-end="url(#arr1)"/>

        <rect x="342" y="48" width="136" height="58" rx="10" fill="#e5f0ec" stroke="#0f4c3a" stroke-width="1.5"/>
        <text x="410" y="75" fill="#0f4c3a">ভারতীয়</text>
        <text x="410" y="93" fill="#0f4c3a">আর্য</text>
        <line x1="478" y1="77" x2="502" y2="77" stroke="#b86e18" stroke-width="2" marker-end="url(#arr1)"/>

        <rect x="506" y="48" width="136" height="58" rx="10" fill="#fdf1e1" stroke="#b86e18" stroke-width="1.5"/>
        <text x="574" y="75" fill="#8a500c">পূর্ব ভারতীয়</text>
        <text x="574" y="93" fill="#8a500c">প্রাকৃত</text>
        <line x1="642" y1="77" x2="666" y2="77" stroke="#b86e18" stroke-width="2" marker-end="url(#arr1)"/>

        <rect x="670" y="48" width="136" height="58" rx="10" fill="#0f4c3a" stroke="#0f4c3a" stroke-width="1.5"/>
        <text x="738" y="83" fill="#ffffff" font-size="16">বাংলা ভাষা</text>
      </g>
      <text x="410" y="132" text-anchor="middle" fill="#525d56" font-size="12">প্রাচীনতম লিখিত নিদর্শন: চর্যাপদ • জন্ম: আনুমানিক ১০০০ বছর আগে</text>
    </svg>
  `,
  "grammar-branches": `
    <svg viewBox="0 0 780 230" role="img" aria-label="বাংলা ব্যাকরণের চারটি শাখা">
      <rect x="275" y="14" width="230" height="46" rx="23" fill="#0f4c3a"/>
      <text x="390" y="43" text-anchor="middle" fill="#fff" font-weight="700" font-size="16">বাংলা ব্যাকরণের আলোচ্য বিষয়</text>
      <path d="M390 60 L390 86 M105 86 L675 86 M105 86 L105 104 M295 86 L295 104 M485 86 L485 104 M675 86 L675 104" stroke="#b86e18" stroke-width="2" fill="none"/>
      <g text-anchor="middle">
        <rect x="20" y="106" width="170" height="106" rx="12" fill="#e5f0ec" stroke="#0f4c3a" stroke-width="1.5"/>
        <text x="105" y="134" fill="#0f4c3a" font-weight="700" font-size="15">ধ্বনিতত্ত্ব</text>
        <text x="105" y="158" fill="#1c2420" font-size="12">বাগ্‌যন্ত্র, বর্ণমালা,</text>
        <text x="105" y="176" fill="#1c2420" font-size="12">স্বর ও ব্যঞ্জনধ্বনি,</text>
        <text x="105" y="194" fill="#1c2420" font-size="12">উচ্চারণ ও ধ্বনিদল</text>

        <rect x="210" y="106" width="170" height="106" rx="12" fill="#e5f0ec" stroke="#0f4c3a" stroke-width="1.5"/>
        <text x="295" y="134" fill="#0f4c3a" font-weight="700" font-size="15">রূপতত্ত্ব</text>
        <text x="295" y="158" fill="#1c2420" font-size="12">শব্দ ও তার উপাদান,</text>
        <text x="295" y="176" fill="#1c2420" font-size="12">উপসর্গ, প্রত্যয়,</text>
        <text x="295" y="194" fill="#1c2420" font-size="12">সমাস ও পদপ্রকরণ</text>

        <rect x="400" y="106" width="170" height="106" rx="12" fill="#fdf1e1" stroke="#b86e18" stroke-width="1.5"/>
        <text x="485" y="134" fill="#8a500c" font-weight="700" font-size="15">বাক্যতত্ত্ব</text>
        <text x="485" y="158" fill="#1c2420" font-size="12">বাক্যের গঠন ও বর্গ,</text>
        <text x="485" y="176" fill="#1c2420" font-size="12">কারক, বাচ্য, উক্তি,</text>
        <text x="485" y="194" fill="#1c2420" font-size="12">যোগ্যতা ও যতিচিহ্ন</text>

        <rect x="590" y="106" width="170" height="106" rx="12" fill="#fdf1e1" stroke="#b86e18" stroke-width="1.5"/>
        <text x="675" y="134" fill="#8a500c" font-weight="700" font-size="15">অর্থতত্ত্ব</text>
        <text x="675" y="158" fill="#1c2420" font-size="12">বাগর্থ ও ব্যঞ্জনা,</text>
        <text x="675" y="176" fill="#1c2420" font-size="12">বাগ্‌ধারা, প্রতিশব্দ,</text>
        <text x="675" y="194" fill="#1c2420" font-size="12">বিপরীত শব্দ, শব্দজোড়</text>
      </g>
    </svg>
  `,
  "samas-tree": `
    <svg viewBox="0 0 780 235" role="img" aria-label="বাংলা সমাসের চারটি প্রধান প্রকার">
      <rect x="255" y="12" width="270" height="46" rx="23" fill="#0f4c3a"/>
      <text x="390" y="41" text-anchor="middle" fill="#fff" font-weight="700" font-size="16">সমাস (২০২৬ পাঠ্যবই: মূলত ৪ প্রকার)</text>
      <path d="M390 58 L390 86 M105 86 L675 86 M105 86 L105 106 M295 86 L295 106 M485 86 L485 106 M675 86 L675 106" stroke="#b86e18" stroke-width="2" fill="none"/>
      <g text-anchor="middle">
        <rect x="20" y="108" width="170" height="112" rx="12" fill="#e5f0ec" stroke="#0f4c3a" stroke-width="1.5"/>
        <text x="105" y="136" fill="#0f4c3a" font-weight="700" font-size="15">দ্বন্দ্ব সমাস</text>
        <text x="105" y="160" fill="#1c2420" font-size="12">উভয় পদই প্রধান</text>
        <text x="105" y="182" fill="#525d56" font-size="11.5">উদাহরণ: মা-বাবা,</text>
        <text x="105" y="199" fill="#525d56" font-size="11.5">সোনা-রুপা, নয়-ছয়</text>

        <rect x="210" y="108" width="170" height="112" rx="12" fill="#e5f0ec" stroke="#0f4c3a" stroke-width="1.5"/>
        <text x="295" y="136" fill="#0f4c3a" font-weight="700" font-size="15">কর্মধারয় সমাস</text>
        <text x="295" y="160" fill="#1c2420" font-size="12">পরপদ প্রধান</text>
        <text x="295" y="182" fill="#525d56" font-size="11.5">উদাহরণ: খাসজমি,</text>
        <text x="295" y="199" fill="#525d56" font-size="11.5">কাজলকালো, চাঁদমুখ</text>

        <rect x="400" y="108" width="170" height="112" rx="12" fill="#fdf1e1" stroke="#b86e18" stroke-width="1.5"/>
        <text x="485" y="136" fill="#8a500c" font-weight="700" font-size="15">তৎপুরুষ সমাস</text>
        <text x="485" y="160" fill="#1c2420" font-size="12">পরপদ প্রধান (বিভক্তি লোপ)</text>
        <text x="485" y="182" fill="#525d56" font-size="11.5">উদাহরণ: তেলেভাজা,</text>
        <text x="485" y="199" fill="#525d56" font-size="11.5">গ্রামছাড়া, গরুরগাড়ি</text>

        <rect x="590" y="108" width="170" height="112" rx="12" fill="#fdf1e1" stroke="#b86e18" stroke-width="1.5"/>
        <text x="675" y="136" fill="#8a500c" font-weight="700" font-size="15">বহুব্রীহি সমাস</text>
        <text x="675" y="160" fill="#1c2420" font-size="12">ভিন্ন তৃতীয় অর্থ প্রধান</text>
        <text x="675" y="182" fill="#525d56" font-size="11.5">উদাহরণ: আশীবিষ,</text>
        <text x="675" y="199" fill="#525d56" font-size="11.5">হাতঘড়ি, গায়েহলুদ</text>
      </g>
    </svg>
  `,
  "word-classification": `
    <svg viewBox="0 0 780 220" role="img" aria-label="বাংলা শব্দের শ্রেণিবিভাগ">
      <rect x="290" y="12" width="200" height="42" rx="21" fill="#0f4c3a"/>
      <text x="390" y="39" text-anchor="middle" fill="#fff" font-weight="700" font-size="16">বাংলা শব্দের শ্রেণিবিভাগ</text>
      <path d="M390 54 L390 76 M200 76 L580 76 M200 76 L200 94 M580 76 L580 94" stroke="#b86e18" stroke-width="2" fill="none"/>
      <g text-anchor="middle">
        <rect x="40" y="96" width="320" height="108" rx="12" fill="#e5f0ec" stroke="#0f4c3a" stroke-width="1.5"/>
        <text x="200" y="124" fill="#0f4c3a" font-weight="700" font-size="15">গঠন অনুযায়ী (২ প্রকার)</text>
        <rect x="64" y="138" width="126" height="48" rx="8" fill="#fff" stroke="#0f4c3a"/>
        <text x="127" y="160" fill="#0f4c3a" font-weight="600" font-size="13">মৌলিক শব্দ</text>
        <text x="127" y="177" fill="#525d56" font-size="11">গোলাপ, হাত, নাক</text>
        <rect x="210" y="138" width="126" height="48" rx="8" fill="#fff" stroke="#0f4c3a"/>
        <text x="273" y="160" fill="#0f4c3a" font-weight="600" font-size="13">সাধিত শব্দ</text>
        <text x="273" y="177" fill="#525d56" font-size="11">ঢাকাই, বিদ্যালয়</text>

        <rect x="420" y="96" width="320" height="108" rx="12" fill="#fdf1e1" stroke="#b86e18" stroke-width="1.5"/>
        <text x="580" y="124" fill="#8a500c" font-weight="700" font-size="15">উৎস অনুযায়ী (৪ প্রকার)</text>
        <rect x="436" y="138" width="66" height="48" rx="8" fill="#fff" stroke="#b86e18"/>
        <text x="469" y="167" fill="#8a500c" font-weight="600" font-size="12.5">তৎসম</text>
        <rect x="510" y="138" width="66" height="48" rx="8" fill="#fff" stroke="#b86e18"/>
        <text x="543" y="167" fill="#8a500c" font-weight="600" font-size="12.5">তদ্ভব</text>
        <rect x="584" y="138" width="66" height="48" rx="8" fill="#fff" stroke="#b86e18"/>
        <text x="617" y="167" fill="#8a500c" font-weight="600" font-size="12.5">দেশি</text>
        <rect x="658" y="138" width="66" height="48" rx="8" fill="#fff" stroke="#b86e18"/>
        <text x="691" y="167" fill="#8a500c" font-weight="600" font-size="12.5">বিদেশি</text>
      </g>
    </svg>
  `,
  "karok-wheel": `
    <svg viewBox="0 0 780 250" role="img" aria-label="কারকের ছয়টি প্রকারভেদ">
      <rect x="260" y="12" width="260" height="44" rx="22" fill="#0f4c3a"/>
      <text x="390" y="40" text-anchor="middle" fill="#fff" font-weight="700" font-size="16">কারক (২০২৬ পাঠ্যবই: ৬ প্রকার)</text>
      <g text-anchor="middle">
        <rect x="18" y="74" width="236" height="72" rx="12" fill="#e5f0ec" stroke="#0f4c3a" stroke-width="1.5"/>
        <text x="136" y="102" fill="#0f4c3a" font-weight="700" font-size="15">১. কর্তা কারক</text>
        <text x="136" y="124" fill="#1c2420" font-size="12">ক্রিয়া সম্পাদনকারী (কে/কারা?)</text>

        <rect x="272" y="74" width="236" height="72" rx="12" fill="#e5f0ec" stroke="#0f4c3a" stroke-width="1.5"/>
        <text x="390" y="102" fill="#0f4c3a" font-weight="700" font-size="15">২. কর্ম কারক</text>
        <text x="390" y="124" fill="#1c2420" font-size="12">যাকে আশ্রয় করে ক্রিয়া (কী/কাকে?)</text>

        <rect x="526" y="74" width="236" height="72" rx="12" fill="#e5f0ec" stroke="#0f4c3a" stroke-width="1.5"/>
        <text x="644" y="102" fill="#0f4c3a" font-weight="700" font-size="15">৩. করণ কারক</text>
        <text x="644" y="124" fill="#1c2420" font-size="12">উপায়/যন্ত্র (দ্বারা, দিয়ে, কর্তৃক)</text>

        <rect x="18" y="162" width="236" height="72" rx="12" fill="#fdf1e1" stroke="#b86e18" stroke-width="1.5"/>
        <text x="136" y="190" fill="#8a500c" font-weight="700" font-size="15">৪. অপাদান কারক</text>
        <text x="136" y="212" fill="#1c2420" font-size="12">উৎস বা গৃহীত (হতে, থেকে, চেয়ে)</text>

        <rect x="272" y="162" width="236" height="72" rx="12" fill="#fdf1e1" stroke="#b86e18" stroke-width="1.5"/>
        <text x="390" y="190" fill="#8a500c" font-weight="700" font-size="15">৫. অধিকরণ কারক</text>
        <text x="390" y="212" fill="#1c2420" font-size="12">স্থান, কাল বা বিষয় (কোথায়/কখন?)</text>

        <rect x="526" y="162" width="236" height="72" rx="12" fill="#eef2ff" stroke="#27408b" stroke-width="1.5"/>
        <text x="644" y="190" fill="#27408b" font-weight="700" font-size="15">৬. সম্বন্ধ কারক</text>
        <text x="644" y="212" fill="#1c2420" font-size="12">ক্রিয়ার সাথে সরাসরি সম্পর্ক নেই (-র/-এর)</text>
      </g>
    </svg>
  `,
  "punctuation-guide": `
    <svg viewBox="0 0 780 185" role="img" aria-label="প্রধান বাংলা যতিচিহ্নসমূহ">
      <text x="390" y="24" text-anchor="middle" fill="#0f4c3a" font-weight="700" font-size="16">প্রধান বাংলা যতিচিহ্ন ও তাদের ব্যবহার</text>
      <g text-anchor="middle">
        <rect x="16" y="42" width="116" height="60" rx="10" fill="#e5f0ec" stroke="#0f4c3a"/>
        <text x="74" y="69" fill="#0f4c3a" font-size="22" font-weight="700">।</text>
        <text x="74" y="90" fill="#1c2420" font-size="12">দাঁড়ি (সমাপ্তি)</text>

        <rect x="142" y="42" width="116" height="60" rx="10" fill="#e5f0ec" stroke="#0f4c3a"/>
        <text x="200" y="69" fill="#0f4c3a" font-size="22" font-weight="700">,</text>
        <text x="200" y="90" fill="#1c2420" font-size="12">কমা (সামান্য)</text>

        <rect x="268" y="42" width="116" height="60" rx="10" fill="#e5f0ec" stroke="#0f4c3a"/>
        <text x="326" y="69" fill="#0f4c3a" font-size="22" font-weight="700">;</text>
        <text x="326" y="90" fill="#1c2420" font-size="12">সেমিকোলন</text>

        <rect x="394" y="42" width="116" height="60" rx="10" fill="#fdf1e1" stroke="#b86e18"/>
        <text x="452" y="69" fill="#8a500c" font-size="22" font-weight="700">?</text>
        <text x="452" y="90" fill="#1c2420" font-size="12">প্রশ্নচিহ্ন</text>

        <rect x="520" y="42" width="116" height="60" rx="10" fill="#fdf1e1" stroke="#b86e18"/>
        <text x="578" y="69" fill="#8a500c" font-size="22" font-weight="700">!</text>
        <text x="578" y="90" fill="#1c2420" font-size="12">বিস্ময়চিহ্ন</text>

        <rect x="646" y="42" width="116" height="60" rx="10" fill="#fdf1e1" stroke="#b86e18"/>
        <text x="704" y="69" fill="#8a500c" font-size="22" font-weight="700">:</text>
        <text x="704" y="90" fill="#1c2420" font-size="12">কোলন</text>

        <rect x="78" y="114" width="146" height="58" rx="10" fill="#fff" stroke="#cfc2a8"/>
        <text x="151" y="140" fill="#0f4c3a" font-size="19" font-weight="700">.</text>
        <text x="151" y="160" fill="#1c2420" font-size="12">বিন্দু (সংক্ষেপ/ক্রম)</text>

        <rect x="236" y="114" width="146" height="58" rx="10" fill="#fff" stroke="#cfc2a8"/>
        <text x="309" y="140" fill="#0f4c3a" font-size="19" font-weight="700">...</text>
        <text x="309" y="160" fill="#1c2420" font-size="12">ত্রিবিন্দু (বাদ/অব্যক্ত)</text>

        <rect x="394" y="114" width="146" height="58" rx="10" fill="#fff" stroke="#cfc2a8"/>
        <text x="467" y="140" fill="#0f4c3a" font-size="19" font-weight="700">“ ”</text>
        <text x="467" y="160" fill="#1c2420" font-size="12">উদ্ধারচিহ্ন (উক্তি)</text>

        <rect x="552" y="114" width="146" height="58" rx="10" fill="#fff" stroke="#cfc2a8"/>
        <text x="625" y="140" fill="#0f4c3a" font-size="19" font-weight="700">/</text>
        <text x="625" y="160" fill="#1c2420" font-size="12">বিকল্পচিহ্ন</text>
      </g>
    </svg>
  `
};
