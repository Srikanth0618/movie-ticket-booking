import Stripe from 'stripe';

const stripe = new Stripe(, {
  apiVersion: '2022-11-15'
});

async function run() {
  try {
    const session = await stripe.checkout.sessions.create({
      payment_method_types: ['card'],
      mode: 'payment',
      line_items: [{
        price_data: {
          currency: 'inr',
          product_data: { name: 'Test Movie Booking' },
          unit_amount: 1000 // 150 INR
        },
        quantity: 1
      }],
      success_url: 'http://localhost:5173/success?session_id={CHECKOUT_SESSION_ID}',
      cancel_url: 'http://localhost:5173/cancel?session_id={CHECKOUT_SESSION_ID}'
    });
    console.log('SUCCESS! URL:', session.url);
  } catch (err) {
    console.log('STRIPE ERROR:', err.message);
  }
}

run();
