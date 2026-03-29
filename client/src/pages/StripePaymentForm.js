import { useState } from 'react';
import { PaymentElement, useElements, useStripe } from '@stripe/react-stripe-js';
import api from '../services/api';
import { st } from './Client/ClientLayout';

const StripePaymentForm = ({ idFacture, amount, onSuccess, onError }) => {
const stripe = useStripe();
const elements = useElements();
const [loading, setLoading] = useState(false);
const [error, setError] = useState('');

const handleSubmit = async (e) => {
e.preventDefault();
setLoading(true);
setError('');


if (!stripe || !elements) return;

try {
  
  const { error: stripeError, paymentIntent } = await stripe.confirmPayment({
    elements,
    confirmParams: {
      return_url: `${window.location.origin}/paiement-success/${idFacture}`,
    },
    redirect: "if_required"
  });

  if (stripeError) {
    setError(stripeError.message);
    return;
  }

  // ✅ Confirm on backend
  await api.post('/paiements', { payment_intent_id: paymentIntent.id });

  onSuccess();

} catch (err) {
  setError(err.response?.data?.message || 'Payment failed');
} finally {
  setLoading(false);
}


};

return (
   <form onSubmit={handleSubmit}>
<div style={{
backgroundColor: '#f8fafc',
border: '1px solid #e2e8f0',
borderRadius: '8px',
padding: '16px',
marginBottom: '20px'
}}> <PaymentElement /> </div>


  {error && (
    <div style={{ 
      backgroundColor: '#fff1f2', 
      color: '#e11d48', 
      padding: '12px', 
      borderRadius: '8px', 
      marginBottom: '16px', 
      fontSize: '13px' 
    }}>
      {error}
    </div>
  )}

  <div style={{ display: 'flex', gap: '12px' }}>
    <button 
      type="button" 
      style={{ ...st.secondaryBtn, flex: 1 }} 
      onClick={() => onError()}
    >
      Cancel
    </button>

    <button
      disabled={!stripe || loading}
      style={
        loading 
          ? { ...st.primaryBtn, opacity: 0.6, cursor: 'not-allowed', flex: 2 } 
          : { ...st.primaryBtn, flex: 2 }
      }
    >
      {loading ? 'Processing...' : `Pay ${amount} MAD →`}
    </button>
  </div>
</form>


);
};

export default StripePaymentForm;
