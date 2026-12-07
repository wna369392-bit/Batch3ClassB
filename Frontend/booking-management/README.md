# Level Placement Test Booking (JavaScript / React)

ဒီ project ကို TypeScript မသုံးဘဲ JavaScript နဲ့ရေးထားပါတယ်။ Next.js App Router ကို အသုံးပြုထားပါတယ်။

## Pages
- `/bookings` — Booking List
- `/bookings/new` — Create Booking
- `/bookings/[id]/edit` — Update Booking
- `/` — `/bookings` သို့ redirect လုပ်သည်။

## Run လုပ်နည်း
1. Node.js 20.9+ install လုပ်ပါ။
2. ဒီ folder ကို VS Code နဲ့ဖွင့်ပါ။
3. Terminal မှာ `npm install` ရိုက်ပါ။
4. ပြီးရင် `npm run dev` ရိုက်ပါ။
5. Browser မှာ `http://localhost:3000` ကိုဖွင့်ပါ။

## Folder Structure
```text
app/
  layout.js
  page.js
  globals.css
  bookings/
    page.js
    new/page.js
    [id]/edit/page.js
components/BookingForm.js
lib/bookings.js
```

## အရေးကြီးသော မှတ်ချက်
ဒီဟာက Frontend Demo ဖြစ်ပါတယ်။ Booking data ကို browser Local Storage ထဲမှာ သိမ်းပါတယ်။ Payment Slip ဖိုင်အမည်ကိုသာ သိမ်းထားပြီး Server သို့ upload မလုပ်သေးပါ။ NestJS / PostgreSQL / Prisma Backend နဲ့လည်း မချိတ်ဆက်ရသေးပါ။ Production အသုံးပြုရန် API, authentication, database persistence, secure file upload နဲ့ payment verification ထပ်ထည့်ရပါမယ်။
