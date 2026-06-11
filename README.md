# Palm Pay - Paytm-like Payment App

A modern Next.js application for secure biometric palm scanning payments with features similar to Paytm.

## Features

### 🫴 **Palm Scanning Payments**
- Secure biometric authentication using palm scanning
- Replaces QR code scanning with palm recognition

### 💳 **Account & Balance**
- Real-time account balance display
- Animated balance counter
- Account overview

### 💰 **Rewards System**
- Cashback bonuses (5% on all payments)
- Loyalty points (1 point per ₹1 spent)
- Special rewards and offers
- Point redemption

### 🎯 **Referral Program**
- Unique referral code for sharing
- Earn ₹200 per successful referral
- Track referral earnings and statistics
- One-click code copy

### 🎮 **Games & Earn**
- Lucky Spin - Spin and win prizes
- Tap Master - Fast tap game
- Scratch Card - Scratch and reveal rewards
- Daily Quiz - Answer trivia questions
- Earn coins and convert to rewards

### 🛒 **Shopping & Services**
- Mobile recharge
- Electricity bill payments
- Flight booking
- Movie tickets
- Hotel reservations
- Shopping vouchers
- Instant discounts and offers

### 📊 **Payment History**
- Complete transaction history
- Merchant details
- Transaction dates
- Payment status tracking

### 💸 **Quick Payment Options**
- Send Money
- Pay Bills
- Buy Insurance
- Book Services

## Getting Started

1. Install dependencies:
   ```bash
   npm install
   ```

2. Set up environment variables:
   Create a `.env.local` file with your Stripe keys:
   ```
   NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=pk_test_...
   STRIPE_SECRET_KEY=sk_test_...
   ```

3. Run the development server:
   ```bash
   npm run dev
   ```

4. Open [http://localhost:3000](http://localhost:3000) in your browser.

## Usage

1. **Home Tab**: View account balance, quick payments, and transaction history
2. **Rewards Tab**: Check earned rewards, cashback, and loyalty points
3. **Refer Tab**: Share referral code and track earnings
4. **Games Tab**: Play games and earn coins
5. **Shop Tab**: Browse services and make purchases
6. **Pay with Palm**: Scan your palm for biometric authentication
7. **Complete Payment**: Use Stripe for secure card payment

## Technologies

- Next.js 16
- React 19
- TypeScript
- Tailwind CSS
- Stripe Payment Integration
- react-webcam for palm scanning

## Color Scheme

- **Primary Blue**: #3B82F6 (Main actions)
- **Orange/Red**: #FF6B35 (Rewards)
- **Green**: #10B981 (Referrals)
- **Purple**: #A855F7 (Games)

## Project Structure

```
src/
├── app/
│   ├── page.tsx (Main dashboard)
│   ├── globals.css (Global animations)
│   └── api/
│       └── create-payment-intent/ (Stripe API)
└── components/
    ├── PalmScan.tsx (Biometric scanning)
    ├── Payment.tsx (Payment form)
    ├── AccountBalance.tsx (Balance display)
    ├── PaymentHistory.tsx (Transaction history)
    ├── RewardsSection.tsx (Rewards & cashback)
    ├── ReferralSection.tsx (Referral program)
    ├── GamesSection.tsx (Games & earn)
    ├── ShoppingSection.tsx (Shopping/services)
    └── QuickPayment.tsx (Quick action buttons)
```

## Key Animations

- Fade In (fadeIn)
- Slide In (slideInUp, slideInDown, slideInLeft, slideInRight)
- Pulse Glow (pulse-glow)
- Bounce Slow (bounce-slow)
- Hover Effects & Scale Transforms

## Future Enhancements

- Real palm scanning with AI/ML
- Multiple payment methods
- Advanced analytics
- Push notifications
- Crowdfunding features
- Investment options
- Insurance products

