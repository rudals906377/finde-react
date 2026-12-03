import { createContext, useContext, useEffect, useReducer } from 'react';
import { createInitialState } from './demoData.js';

const STORAGE_KEY = 'finde-react-shop-demo';
const ShopContext = createContext(null);

function newId(prefix) {
  return `${prefix}${Date.now().toString(36)}${Math.random().toString(36).slice(2, 6)}`;
}

function reducer(state, action) {
  switch (action.type) {
    case 'updateShop':
      return { ...state, shop: { ...state.shop, ...action.shop } };
    case 'toggleOnboarding':
      return { ...state, onboarding: { ...state.onboarding, [action.key]: !state.onboarding[action.key] } };
    case 'addCustomer':
      return { ...state, customers: [...state.customers, { id: newId('u'), connected: false, memo: '', ...action.customer }] };
    case 'updateCustomer':
      return {
        ...state,
        customers: state.customers.map((c) => (c.id === action.id ? { ...c, ...action.changes } : c)),
      };
    case 'addReservation':
      return {
        ...state,
        reservations: [...state.reservations, { id: newId('r'), status: 'booked', ...action.reservation }],
      };
    case 'setReservationStatus':
      return {
        ...state,
        reservations: state.reservations.map((r) => (r.id === action.id ? { ...r, status: action.status } : r)),
      };
    case 'addSale': {
      const sale = { id: newId('s'), ...action.sale };
      let passes = state.passes;
      if (sale.method === '회원권' && action.passId) {
        passes = passes.map((p) =>
          p.id === action.passId
            ? { ...p, history: [...p.history, { id: newId('h'), date: sale.date, amount: sale.amount, memo: sale.procedure }] }
            : p,
        );
      }
      const reservations = action.reservationId
        ? state.reservations.map((r) => (r.id === action.reservationId ? { ...r, recorded: true } : r))
        : state.reservations;
      return { ...state, sales: [sale, ...state.sales], passes, reservations };
    }
    case 'deleteSale':
      return { ...state, sales: state.sales.filter((s) => s.id !== action.id) };
    case 'addPass':
      return { ...state, passes: [...state.passes, { id: newId('p'), history: [], ...action.pass }] };
    case 'usePass':
      return {
        ...state,
        passes: state.passes.map((p) =>
          p.id === action.id
            ? { ...p, history: [...p.history, { id: newId('h'), date: action.date, amount: action.amount, memo: action.memo }] }
            : p,
        ),
      };
    case 'readThread':
      return { ...state, threads: state.threads.map((t) => (t.id === action.id ? { ...t, unread: 0 } : t)) };
    case 'sendMessage':
      return {
        ...state,
        threads: state.threads.map((t) =>
          t.id === action.id
            ? { ...t, messages: [...t.messages, { id: newId('m'), from: 'shop', text: action.text, at: '방금' }] }
            : t,
        ),
      };
    case 'reset':
      return createInitialState();
    default:
      return state;
  }
}

function loadState() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) return JSON.parse(saved);
  } catch {
    return createInitialState();
  }
  return createInitialState();
}

export function ShopProvider({ children }) {
  const [state, dispatch] = useReducer(reducer, undefined, loadState);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      return;
    }
  }, [state]);

  return <ShopContext.Provider value={{ state, dispatch }}>{children}</ShopContext.Provider>;
}

export function useShop() {
  return useContext(ShopContext);
}

export function useCustomerName() {
  const { state } = useShop();
  return (id) => state.customers.find((c) => c.id === id)?.name ?? '알 수 없음';
}

export function passRemaining(pass) {
  return pass.total - pass.history.reduce((sum, h) => sum + h.amount, 0);
}
