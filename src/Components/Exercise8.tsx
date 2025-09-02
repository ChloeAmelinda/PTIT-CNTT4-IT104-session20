import React, { useReducer, type ChangeEvent } from 'react';

// Reducer function to handle form state updates
const reducer = (state:any, action:any) => {
  switch (action.type) {
    case 'UPDATE_FIELD':
      return { ...state, [action.field]: action.value };
    default:
      return state;
  }
};

export default function UserForm() {
  // Initialize state with useReducer
  const [state, dispatch] = useReducer(reducer, { name: '', email: '' });

  // Handle input changes
  const handleChange = (e:ChangeEvent<HTMLInputElement>) => {
    dispatch({
      type: 'UPDATE_FIELD',
      field: e.target.name,
      value: e.target.value,
    });
  };

  return (
    <div>
        <h2>Bai 8:</h2>
      <h2>User Information</h2>
      <form>
        <div>
          <label>
            Name:
            <input
              type="text"
              name="name"
              value={state.name}
              onChange={handleChange}
              placeholder="Enter your name"
            />
          </label>
        </div>
        <div>
          <label>
            Email:
            <input
              type="email"
              name="email"
              value={state.email}
              onChange={handleChange}
              placeholder="Enter your email"
            />
          </label>
        </div>
      </form>
      <h3>Current Values:</h3>
      <p>Name: {state.name}</p>
      <p>Email: {state.email}</p>
    </div>
  );
}