import { useState } from 'react';
import './App.css'; // still importing your CSS

export function FeedbackForm({ onSend }) {
   const [text, setText] = useState('');
   const [rating, setRating] = useState('');

   function handleSend() {
      if (!text.trim() || !rating) {
         alert('Please enter feedback and select a rating.');
         return;
      }
      onSend(text, rating);
      setText('');
      setRating('');
   }

   return (
      <div className='form-container'>
         <input
            className='input'
            value={text}
            type='text'
            placeholder='Write your feedback...'
            onChange={(e) => setText(e.target.value)}
         />
         <select
            className='select'
            value={rating}
            onChange={(e) => setRating(e.target.value)}
         >
            <option value=''>Select Rating</option>
            <option value='⭐'>⭐</option>
            <option value='⭐⭐'>⭐⭐</option>
            <option value='⭐⭐⭐'>⭐⭐⭐</option>
            <option value='⭐⭐⭐⭐'>⭐⭐⭐⭐</option>
            <option value='⭐⭐⭐⭐⭐'>⭐⭐⭐⭐⭐</option>
         </select>
         <button className='btn' onClick={handleSend}>
            Send Feedback
         </button>
      </div>
   );
}

export default function App() {
   const [feedbacks, setFeedbacks] = useState([]);

   function handleFeedback(text, rating) {
      setFeedbacks((prev) => [...prev, { text, rating }]);
   }

   return (
      <div className='app'>
         <h1 className='title'>Feedbacks</h1>
         <FeedbackForm onSend={handleFeedback} />
         {feedbacks.length > 0 ? (
            <div className='feedback-list'>
               {feedbacks.map((f, i) => (
                  <div key={i} className='feedback-item'>
                     <span>{f.text}</span>
                     <span className='rating'>{f.rating}</span>
                  </div>
               ))}
            </div>
         ) : (
            <p className='empty'>No feedback yet</p>
         )}
      </div>
   );
}
