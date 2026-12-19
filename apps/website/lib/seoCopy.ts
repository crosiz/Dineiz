// Search-focused copy for the main product, industry and pricing pages (Dec 2026).
// Claims are limited to what lib/plans.ts lists; live FBR/PRA/SRB sync is on the roadmap.
export type SeoCopy = { title: string; description: string; h1: string; intro: string[]; faqs: [string, string][] };

export const SEO_COPY: Record<string, SeoCopy> = {
  "/product/go": {
    "title": "Free Billing Software for Restaurants | Dineiz Go",
    "description": "Dineiz Go is free billing software for restaurants in Pakistan: an Android app for up to 30 orders a day, with offline billing and Bluetooth printing.",
    "h1": "Free billing software for restaurants, dhabas and food carts",
    "intro": [
      "Dineiz Go is free billing software for restaurants in Pakistan. The Go Free plan costs PKR 0. It runs as an app on an Android phone, prints receipts on a Bluetooth printer and handles up to 30 orders a day. There's no setup fee, so a dhaba, tea stall, food cart or small takeaway can stop writing bills by hand without buying a computer.",
      "Billing keeps working when the internet drops, and your orders sync once the connection is back. At the end of the day, a basic daily report shows what you sold.",
      "Go Free is built for one counter and one staff login. When you outgrow it, move to Go Pro for PKR 1,999 a month (or PKR 19,990 a year). Go Pro removes the daily order limit, keeps 30 days of reports, gives you two staff accounts, and adds a customer loyalty program, deals and promotions, GST tax configuration and WhatsApp support. Paid plans start with a 14-day free trial.",
      "One thing to know before you rely on any app for tax: Dineiz does not yet send invoices live to FBR, PRA or SRB. That integration is on our roadmap."
    ],
    "faqs": [
      [
        "Is Dineiz Go really free?",
        "Yes. Go Free costs PKR 0 and has no setup fee. It covers mobile billing for up to 30 orders a day, one staff account, basic daily reports, Bluetooth printing and offline billing."
      ],
      [
        "What is the best free billing software for a small restaurant in Pakistan?",
        "It depends on how many bills you make. If you make up to 30 bills a day on one counter, Dineiz Go Free covers billing at no cost on an Android phone. For more orders, tables or a kitchen screen, you'll need a paid plan. We compare the free options, including spreadsheets, in our [guide to free restaurant billing apps](/blog/free-restaurant-billing-apps-pakistan)."
      ],
      [
        "What if I get more than 30 orders a day?",
        "Go Free is designed for up to 30 orders a day. If you regularly go over that, Go Pro (PKR 1,999 a month) has no daily order limit and starts with a 14-day free trial."
      ],
      [
        "Does Dineiz Go work without internet?",
        "Yes. You can keep billing offline. Orders sync automatically when the connection returns."
      ],
      [
        "Which printer do I need?",
        "Go Free supports Bluetooth printing, so a small Bluetooth thermal receipt printer paired with your phone is enough. Our [POS hardware price guide](/blog/restaurant-pos-hardware-price-pakistan) lists approximate printer prices."
      ],
      [
        "Does Dineiz Go send bills to FBR or PRA?",
        "Not yet. Live invoice integration with FBR, PRA and SRB is on our roadmap and isn't available today. If you must issue PRA EIMS invoices now, make sure your setup does that. GST tax configuration starts on Go Pro, where Dineiz applies the cash or card rate automatically (for example 16% cash or 8% card in Punjab)."
      ],
      [
        "Can I upgrade later without losing my data?",
        "Yes. You can change plans at any time. Upgrades take effect immediately, and downgrades take effect on your next billing date."
      ]
    ]
  },
  "/product/pos": {
    "title": "Restaurant POS System in Pakistan | Dineiz Tablet POS",
    "description": "Dineiz is a restaurant POS system for Pakistan: tablet billing, kitchen display, table management and basic inventory from PKR 2,999 a month. Try it free.",
    "h1": "Restaurant POS system for Pakistan: tablet billing, kitchen display and tables",
    "intro": [
      "Dineiz POS is a restaurant POS system made in Pakistan by Crosiz Technologies in Islamabad. It runs on a tablet at your counter. Waiters' orders go to a kitchen display instead of a paper slip, and you can see every table on a floor plan. The Starter plan costs PKR 2,999 a month (PKR 29,990 a year) and includes the tablet POS terminal, a web admin dashboard, a kitchen display (KDS), table and floor management, basic inventory tracking, shift management, five staff accounts and 90 days of reports.",
      "Pakistani restaurants deal with load-shedding and patchy internet, so Dineiz keeps billing offline and syncs when the connection returns. Each bill applies the right sales-tax rate for the payment method, such as Punjab's 16% on cash and 8% on card, wallet or QR payments. Customers can get their receipt on WhatsApp.",
      "Running more than one outlet? The Pro plan (PKR 5,999 a month) covers up to three branches. It adds full inventory with recipes, Foodpanda integration, QR table ordering, customer CRM, advanced analytics and anomaly and fraud detection.",
      "Both plans start with a 14-day free trial and no setup fee. To be clear about tax: live invoice integration with FBR, PRA and SRB is on our roadmap and is not available yet."
    ],
    "faqs": [
      [
        "How much does a restaurant POS system cost in Pakistan with Dineiz?",
        "Starter is PKR 2,999 a month (PKR 29,990 a year) for one outlet. Pro is PKR 5,999 a month (PKR 59,990 a year) for up to three branches. Enterprise pricing is custom. There's no setup fee, and paid plans start with a 14-day free trial. See [all plans](/pricing)."
      ],
      [
        "Does Dineiz POS work when the internet or electricity goes?",
        "Dineiz keeps billing when the internet drops and syncs automatically when it returns. For power cuts, keep your tablet, router and printer on a UPS."
      ],
      [
        "Does Dineiz have a kitchen display system?",
        "Yes. A kitchen display (KDS) is included from the Starter plan, so orders reach the kitchen on a screen instead of a handwritten slip."
      ],
      [
        "Can Dineiz send invoices to FBR, PRA or SRB?",
        "Not yet. Live invoice integration with FBR, PRA and SRB is on our roadmap. Today Dineiz applies the correct cash or card tax rate on each bill (for example PRA's 16% cash and 8% card rates). If PRA requires you to issue EIMS invoices now, confirm your setup does that before relying on any POS for compliance."
      ],
      [
        "Can several cashiers or tablets use Dineiz at the same time?",
        "Yes. Several tablets can be connected at once, and each cashier logs in with their own PIN. Starter includes 5 staff accounts and Pro includes 15."
      ],
      [
        "Does Dineiz POS track inventory?",
        "Starter includes basic inventory tracking. Pro adds full inventory with recipes, so stock can be tracked at ingredient level."
      ],
      [
        "Does Dineiz work with Foodpanda?",
        "Foodpanda integration is included in the Pro plan (PKR 5,999 a month)."
      ]
    ]
  },
  "/industries/restaurant": {
    "title": "Restaurant Management Software Pakistan | Dineiz",
    "description": "Restaurant management software for Pakistan: billing, kitchen display, tables, inventory, staff shifts and multi-branch reports. Plans from PKR 2,999/month.",
    "h1": "Restaurant management software for Pakistan, from one counter to three branches",
    "intro": [
      "Dineiz is restaurant management software for Pakistani restaurants. Billing, the kitchen, tables, stock, staff and reports all run in one system, so you don't have to piece them together from a register, a WhatsApp group and a notebook.",
      "On the Starter plan (PKR 2,999 a month), a tablet POS bills orders and sends them to a kitchen display, and you see your tables on a floor plan. Shift management helps you close each shift properly. You get basic inventory tracking, five staff accounts, a web admin dashboard and 90 days of reports.",
      "The Pro plan (PKR 5,999 a month) is for owners who want tighter control or more outlets. It covers up to three branches and 15 staff accounts, with full inventory with recipes and advanced analytics. It also adds anomaly and fraud detection, customer CRM, Foodpanda integration, QR table ordering and a year of report history. Chains with more branches can talk to us about Enterprise.",
      "Every plan is built for local conditions. Billing continues offline and syncs later, receipts can go out on WhatsApp, and the cash and card sales-tax rates are applied automatically (for example 16% and 8% in Punjab). Live invoice integration with FBR, PRA and SRB is on our roadmap and isn't available today.",
      "Paid plans start with a 14-day free trial and no setup fee."
    ],
    "faqs": [
      [
        "What does restaurant management software do?",
        "It brings billing, kitchen orders, tables, stock, staff access and sales reports into one system. With Dineiz, a tablet POS takes orders, the kitchen display shows them to cooks, and the admin dashboard shows sales and stock."
      ],
      [
        "Can I manage more than one branch?",
        "Yes. The Pro plan covers up to three branches for PKR 5,999 a month. Enterprise is for chains that need unlimited branches, and pricing is custom."
      ],
      [
        "How does Dineiz help control staff?",
        "Each staff member logs in with their own account (5 on Starter, 15 on Pro). Starter includes shift management, and Pro adds anomaly and fraud detection. Our guide to [preventing staff theft](/blog/restaurant-staff-theft-prevention) covers the routines that go with it."
      ],
      [
        "Can Dineiz track recipes and food cost?",
        "Pro includes full inventory with recipes. To work out plate costs before you set prices, use our free [food cost calculator](/tools/food-cost-calculator)."
      ],
      [
        "Does Dineiz handle PRA and SRB sales tax?",
        "Dineiz applies separate cash and card rates automatically, for example PRA's 16% cash and 8% card rates. Live invoice sync with FBR, PRA and SRB is on our roadmap and is not available yet."
      ],
      [
        "How long are reports kept?",
        "Starter keeps 90 days of report history. Pro keeps 365 days. Enterprise has no limit."
      ],
      [
        "Which plan should a single dine-in restaurant choose?",
        "Most single outlets with tables and a kitchen start on Starter. Choose Pro if you need recipe-level inventory, Foodpanda integration, QR table ordering or a second branch."
      ]
    ]
  },
  "/industries/cafe": {
    "title": "Cafe POS Pakistan: Coffee Shop Billing | Dineiz",
    "description": "Cafe POS for Pakistan: fast counter billing, loyalty and deals, kitchen display and QR table ordering. Start free on Android or try a paid plan free 14 days.",
    "h1": "Cafe POS for Pakistani coffee shops and cafes",
    "intro": [
      "Dineiz is a cafe POS built in Islamabad for Pakistani coffee shops, from PKR 0 on an Android phone to PKR 2,999 a month for a tablet POS with a kitchen display. It suits a two-table coffee corner as well as a busy cafe with a kitchen.",
      "Small counter? Start with Dineiz Go on an Android phone. Go Free costs PKR 0 for up to 30 orders a day. Go Pro (PKR 1,999 a month) removes the order limit and adds a customer loyalty program, deals and promotions, and GST tax configuration.",
      "Cafe with seating and a kitchen? The Starter plan (PKR 2,999 a month) gives you a tablet POS, a kitchen display so food orders reach the kitchen on a screen, table and floor management, basic inventory and five staff accounts.",
      "Want guests to order from the table? QR table ordering comes with the Pro plan (PKR 5,999 a month), along with full inventory with recipes, customer CRM and support for up to three branches.",
      "On every plan, billing works offline and syncs later, so a dropped connection doesn't stop the queue. From Go Pro up, cash and card sales-tax rates are applied automatically. In Punjab, a bill paid by card, wallet or QR is taxed at 8% instead of 16% in cash. Live invoice sync with FBR, PRA and SRB is on our roadmap and is not available yet."
    ],
    "faqs": [
      [
        "What is the best POS for a small cafe in Pakistan?",
        "For a single counter with up to 30 orders a day, Dineiz Go Free costs nothing. A cafe with tables and a kitchen usually needs a tablet POS and kitchen display, which start with Dineiz Starter at PKR 2,999 a month."
      ],
      [
        "Does Dineiz have a loyalty program for cafes?",
        "Yes. A customer loyalty program and deals and promotions are included from Go Pro (PKR 1,999 a month) upwards."
      ],
      [
        "Can customers order from their table with a QR code?",
        "Yes, on the Pro plan (PKR 5,999 a month)."
      ],
      [
        "Does the cafe POS work without internet?",
        "Yes. Billing continues offline and syncs automatically when the connection returns."
      ],
      [
        "Why is the tax different on card and cash bills?",
        "Provinces set lower rates for digital payments. In Punjab, restaurant bills paid by card, mobile wallet or QR are taxed at 8%, and cash bills at 16%, from 1 July 2026. Dineiz applies the right rate to each bill. Try our [restaurant sales tax calculator](/tools/restaurant-sales-tax-calculator)."
      ],
      [
        "Can I use Dineiz for a bakery?",
        "Bakeries have different needs from cafes, such as items sold by weight and cake pre-orders."
      ]
    ]
  },
  "/industries/dhaba": {
    "title": "Dhaba Billing Software: Free Android App | Dineiz",
    "description": "Dhaba billing software for Pakistan: a free Android app for up to 30 orders a day, with Bluetooth receipts and offline billing. Roti, salan, chai: all billed.",
    "h1": "Dhaba billing software: har order ka bill, seedha phone se",
    "intro": [
      "Dineiz Go is dhaba billing software that runs on an Android phone. Download the app, add your menu (roti, salan, daal, chai, whatever you sell), connect a Bluetooth printer, and every order gets a printed bill. The Go Free plan costs PKR 0 and covers up to 30 orders a day with one staff login. When the order book is closed for the day, a basic daily report shows the total.",
      "Dhabas and desi hotels can't depend on the internet, so billing keeps working offline and syncs when the signal comes back.",
      "Busier hotel? Go Pro (PKR 1,999 a month) has no daily order limit, keeps 30 days of reports and gives you two staff accounts. It also adds GST tax configuration, so the cash and card rates are applied for you. If you have tables, waiters and a kitchen, the Starter plan (PKR 2,999 a month) adds a tablet POS, a kitchen display and table management.",
      "Paid plans start with a 14-day free trial. One honest note: Dineiz does not yet send bills live to FBR, PRA or SRB. That's on our roadmap.",
      "Suggested Roman Urdu H2s for the page body - Kaise kaam karta hai: app download karein, menu dalein, printer jorein - Internet na ho tab bhi billing chalti rahe - Free se shuru karein, kaam barhe to upgrade karein"
    ],
    "faqs": [
      [
        "Dhaba ke liye billing software free hai?",
        "Ji haan. Dineiz Go Free ki qeemat PKR 0 hai. Is mein rozana 30 orders tak billing, 1 staff account, basic daily report, Bluetooth printing aur offline billing shamil hai. Setup fee nahi hai."
      ],
      [
        "Kya mujhe computer chahiye?",
        "Nahi. Dineiz Go Android phone par chalta hai. Bill print karne ke liye ek Bluetooth thermal printer kaafi hai. Printer ki andaazan qeemat hamari [hardware price guide](/blog/restaurant-pos-hardware-price-pakistan) mein dekhein."
      ],
      [
        "Internet chala jaye to kya hoga?",
        "Billing chalti rahegi. Internet wapas aane par orders khud sync ho jate hain."
      ],
      [
        "Rozana 30 se zyada orders hon to?",
        "Go Free rozana 30 orders tak ke liye hai. Zyada orders ke liye Go Pro lein (PKR 1,999 mahana ya PKR 19,990 saalana). Is mein orders ki koi limit nahi aur 14 din ka free trial hai."
      ],
      [
        "Is hotel billing software the same as dhaba billing software?",
        "In Pakistan, \"hotel\" often means a desi eatery, not a place with rooms. Dineiz is billing software for that kind of hotel: food orders, receipts and daily sales. It is not a room booking system."
      ],
      [
        "Kya Dineiz FBR ya PRA se connected hai?",
        "Abhi nahi. FBR, PRA aur SRB ke saath live invoice integration hamare roadmap par hai, abhi available nahi. Go Pro aur upar ke plans mein GST tax configuration hai, jahan cash aur card ka rate (Punjab mein 16% cash, 8% card) khud lag jata hai."
      ]
    ]
  },
  "/pricing": {
    "title": "POS Software Price in Pakistan | Dineiz, from PKR 0",
    "description": "Dineiz POS software prices in Pakistan: Go Free PKR 0, Go Pro 1,999, Starter 2,999 and Pro 5,999 a month. No setup fee, 14-day free trial on paid plans.",
    "h1": "POS software price in Pakistan: Dineiz plans from PKR 0",
    "intro": [
      "Dineiz POS software costs PKR 0 to PKR 5,999 a month in Pakistan: Go Free is PKR 0, Go Pro PKR 1,999, Starter PKR 2,999 and Pro PKR 5,999, and Enterprise is quoted for each chain. Start free on an Android phone, and pay only when your restaurant needs more.",
      "Every paid plan starts with a 14-day free trial. There's no setup fee and no onboarding fee. You can pay with JazzCash, EasyPaisa, a debit or credit card, or by bank transfer on annual plans. The yearly price works out to two months free.",
      "Not sure which plan fits? A food cart or dhaba usually starts on Go Free. A cafe or restaurant with seating and a kitchen usually starts on Starter. An owner opening a second branch usually needs Pro.",
      "Every plan keeps billing when the internet drops. On plans with tax configuration (Go Pro and above), the cash or card sales-tax rate is applied for you. One thing no plan includes yet: live invoice integration with FBR, PRA and SRB, which is on our roadmap.",
      "Plan prices cover the software. For tablet, printer and cash drawer costs, see our [POS hardware price guide](/blog/restaurant-pos-hardware-price-pakistan)."
    ],
    "faqs": [
      [
        "How much does POS software cost in Pakistan?",
        "Dineiz costs PKR 0 (Go Free), PKR 1,999 (Go Pro), PKR 2,999 (Starter) or PKR 5,999 (Pro) a month. Enterprise is priced on request. Yearly plans cost PKR 19,990, PKR 29,990 and PKR 59,990."
      ],
      [
        "Is there a setup fee?",
        "No. There are no setup fees, onboarding fees or hidden charges."
      ],
      [
        "How do I pay for the subscription?",
        "JazzCash, EasyPaisa, debit or credit card, or bank transfer for annual plans. Payment reminders are sent by WhatsApp and email."
      ],
      [
        "What happens when my free trial ends?",
        "You keep the free features of that plan. To get the premium features back, subscribe from the dashboard."
      ],
      [
        "Do you offer refunds?",
        "Yes. Monthly plans can be refunded within 7 days. Annual plans have a 30-day prorated refund."
      ],
      [
        "Does the price include FBR or PRA integration?",
        "No plan includes live FBR, PRA or SRB invoice integration yet. It is on our roadmap. Dineiz does apply the correct cash or card tax rate to each bill."
      ],
      [
        "Can I change my plan later?",
        "Yes. An upgrade takes effect immediately. A downgrade takes effect on your next billing date."
      ]
    ]
  }
};
