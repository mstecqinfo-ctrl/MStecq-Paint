import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

// --- ICONS (inline SVG to avoid dependency issues) ---
const Icon = ({ d, size = 24, className = "" }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <path d={d} />
  </svg>
);

const PlusIcon = ({ size, className }) => <Icon size={size} className={className} d="M12 5v14M5 12h14" />;
const TrashIcon = ({ size, className }) => <Icon size={size} className={className} d="M3 6h18M8 6V4h8v2M19 6v14a2 2 0 01-2 2H7a2 2 0 01-2-2V6" />;
const CartIcon = ({ size, className }) => <Icon size={size} className={className} d="M6 2L3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4zM3 6h18M16 10a4 4 0 01-8 0" />;
const ChevronRight = ({ size, className }) => <Icon size={size} className={className} d="M9 18l6-6-6-6" />;
const CheckIcon = ({ size, className }) => <Icon size={size} className={className} d="M20 6L9 17l-5-5" />;
const MessageIcon = ({ size, className }) => <Icon size={size} className={className} d="M21 15a2 2 0 01-2 2H7l-4 4V5a2 2 0 012-2h14a2 2 0 012 2z" />;
const CarIcon = ({ size, className }) => <Icon size={size} className={className} d="M5 17H3a2 2 0 01-2-2V5a2 2 0 012-2h11l5 5v9a2 2 0 01-2 2h-2M14 17a2 2 0 11-4 0 2 2 0 014 0zM9 3v5h6" />;
const ShieldIcon = ({ size, className }) => <Icon size={size} className={className} d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />;
const ZapIcon = ({ size, className }) => <Icon size={size} className={className} d="M13 2L3 14h9l-1 8 10-12h-9l1-8z" />;
const DropIcon = ({ size, className }) => <Icon size={size} className={className} d="M12 2.69l5.66 5.66a8 8 0 11-11.31 0z" />;

// --- CONFIG ---
const CURRENCY = "PKR";
const WHATSAPP_NUMBER = "923406000072";

const INITIAL_SERVICES = [
  { id: 'side-mirror', name: 'Side Mirror', price: 1500 },
  { id: 'door', name: 'Doors', price: 8500 },
  { id: 'bonnet', name: 'Bonnet', price: 12500 },
  { id: 'diggi', name: 'Diggi', price: 10500 },
  { id: 'fender', name: 'Fender', price: 7500 },
  { id: 'roof', name: 'Roof', price: 15000 },
  { id: 'bumper', name: 'Bumper', price: 9000 },
  { id: 'full-body', name: 'Full Body Paint', price: 110000 },
];

const YEARS = Array.from({ length: 2026 - 2000 + 1 }, (_, i) => (2026 - i).toString());

const MAKES_MODELS = {
  'Toyota': ['Corolla', 'Yaris', 'Fortuner', 'Hilux', 'Land Cruiser', 'Prado', 'Vitz', 'Aqua', 'Prius', 'Camry', 'Avanza', 'Rush', 'Revo'],
  'Honda': ['Civic', 'City', 'HR-V', 'BR-V', 'Accord', 'CR-V', 'Vezel', 'Grace', 'N-One', 'N-Wgn'],
  'Suzuki': ['Alto', 'Cultus', 'Wagon R', 'Swift', 'Bolan', 'Mehran', 'Jimny', 'Vitara', 'Liana', 'Baleno', 'Every'],
  'Kia': ['Sportage', 'Picanto', 'Stonic', 'Sorento', 'Grand Carnival'],
  'Hyundai': ['Elantra', 'Sonata', 'Tucson', 'Santa Fe', 'Porter', 'Grand Starex'],
  'Changan': ['Alsvin', 'Karvaan', 'Oshan X7', 'M9'],
  'MG': ['HS', 'ZS', 'MG3', 'ZS EV'],
  'Proton': ['Saga', 'X70'],
  'Nissan': ['Dayz', 'Juke', 'Patrol', 'Sunny', 'Note', 'Tiida'],
  'Mitsubishi': ['Lancer', 'Pajero', 'Ek Wagon', 'Mirage'],
  'Mercedes-Benz': ['C-Class', 'E-Class', 'S-Class', 'GLA', 'GLC'],
  'BMW': ['3 Series', '5 Series', '7 Series', 'X1', 'X5'],
  'Audi': ['A3', 'A4', 'A6', 'Q3', 'Q5'],
  'Lexus': ['LX570', 'RX350', 'IS250'],
  'Daihatsu': ['Mira', 'Move', 'Cast', 'Terios', 'Cuore'],
  'Chery': ['Tiggo 4 Pro', 'Tiggo 8 Pro'],
  'Haval': ['H6', 'Jolion'],
  'FAW': ['V2', 'XPV', 'Sirius']
};

const COLOR_PALETTE = [
  { name: 'Super White', code: '040', hex: '#FFFFFF' },
  { name: 'Attitude Black', code: '218', hex: '#0A0A0A' },
  { name: 'Silver Metallic', code: '1D4', hex: '#C0C0C0' },
  { name: 'Graphite Grey', code: '1G3', hex: '#4B4B4B' },
  { name: 'Carnelian Red', code: 'R543P', hex: '#8B0000' },
  { name: 'Lunar Blue', code: 'B593M', hex: '#1A237E' },
  { name: 'Phantom Brown', code: '4W9', hex: '#3E2723' },
  { name: 'Strong Blue', code: '8S6', hex: '#0D47A1' },
  { name: 'Bronze Mica', code: '4T3', hex: '#6D4C41' },
  { name: 'Pearl White', code: '070', hex: '#F5F5F5' },
];

// --- WHATSAPP ---
const sendWhatsAppOrder = (customer, cart, total) => {
  let message = `*OFFICIAL ORDER - MS TECQ PAINT*%0A`;
  message += `_By MK Traders_%0A`;
  message += `━━━━━━━━━━━━━━━━━━━━%0A`;
  message += `👤 *Client:* ${customer.name}%0A`;
  message += `📞 *Phone:* ${customer.phone}%0A`;
  message += `📍 *City:* ${customer.city}%0A%0A`;
  cart.forEach((item, index) => {
    message += `*PROJECT ${index + 1}:*%0A`;
    message += `🚗 *Car:* ${item.car.year} ${item.car.make} ${item.car.model}%0A`;
    message += `🎨 *Paint:* ${item.color.name} [${item.color.code}]%0A`;
    message += `🛠️ *Services:* ${item.services.map(s => s.name).join(', ')}%0A`;
    message += `💰 *Subtotal:* ${item.totalPrice.toLocaleString()} ${CURRENCY}%0A%0A`;
  });
  message += `━━━━━━━━━━━━━━━━━━━━%0A`;
  message += `*💳 GRAND TOTAL: ${total.toLocaleString()} ${CURRENCY}*%0A`;
  message += `━━━━━━━━━━━━━━━━━━━━`;
  window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${message}`, '_blank');
};

// --- UI COMPONENTS ---
const GlassCard = ({ children, className = "" }) => (
  <div className={`bg-white border border-slate-200 rounded-3xl overflow-hidden shadow-xl shadow-slate-200/50 ${className}`}>
    {children}
  </div>
);

const Button = ({ children, onClick, variant = 'primary', className = "", disabled = false }) => {
  const variants = {
    primary: "bg-blue-600 hover:bg-blue-700 text-white shadow-lg shadow-blue-600/30",
    secondary: "bg-slate-800 hover:bg-slate-900 text-white",
    outline: "border-2 border-blue-600 text-blue-600 hover:bg-blue-50 font-bold",
    whatsapp: "bg-green-600 hover:bg-green-700 text-white shadow-lg shadow-green-600/30"
  };
  return (
    <button
      disabled={disabled}
      onClick={onClick}
      className={`px-8 py-4 rounded-2xl font-bold transition-all active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2 font-display ${variants[variant]} ${className}`}
    >
      {children}
    </button>
  );
};

// --- NAVBAR ---
const Navbar = ({ activeTab, setActiveTab, cartCount }) => (
  <nav style={{ fontFamily: "'Barlow Condensed', sans-serif" }} className="fixed top-0 left-0 right-0 z-50 bg-white/90 backdrop-blur-xl border-b border-slate-100">
    <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
      <div className="flex items-center gap-4 cursor-pointer" onClick={() => setActiveTab('home')}>
        <div className="w-12 h-12 bg-blue-600 rounded-2xl flex items-center justify-center font-black text-xl text-white shadow-lg shadow-blue-200">MS</div>
        <div>
          <h1 className="font-black text-xl tracking-tighter text-slate-900 uppercase leading-none">MS Tecq Paint</h1>
          <p className="text-[10px] text-blue-600 font-bold uppercase tracking-[0.2em] mt-0.5">By MK Traders</p>
        </div>
      </div>
      <div className="hidden md:flex items-center gap-10">
        {['home', 'select-car'].map(tab => (
          <button key={tab} onClick={() => setActiveTab(tab)}
            className={`text-xs font-black uppercase tracking-widest transition-all ${activeTab === tab ? 'text-blue-600' : 'text-slate-400 hover:text-slate-600'}`}>
            {tab === 'home' ? 'Home' : 'Paint Studio'}
          </button>
        ))}
      </div>
      <button onClick={() => setActiveTab('cart')} className="relative p-3 bg-slate-50 rounded-2xl hover:bg-blue-50 transition-colors border border-slate-100">
        <CartIcon size={22} className="text-slate-600" />
        {cartCount > 0 && (
          <span className="absolute -top-1 -right-1 bg-blue-600 text-[10px] w-5 h-5 flex items-center justify-center rounded-full text-white font-black">{cartCount}</span>
        )}
      </button>
    </div>
  </nav>
);

// --- HOME PAGE ---
const HomePage = ({ onStart }) => (
  <div className="relative pt-20 min-h-screen flex flex-col items-center justify-center bg-slate-50 px-6 overflow-hidden">
    <div className="absolute top-0 right-0 w-1/2 h-1/2 bg-blue-100/30 rounded-full blur-3xl -z-10" />
    <div className="absolute bottom-0 left-0 w-1/2 h-1/2 bg-slate-200/40 rounded-full blur-3xl -z-10" />
    <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }} className="z-10 max-w-5xl text-center">
      <div className="inline-flex items-center gap-2 px-4 py-2 bg-white rounded-full shadow-sm border border-slate-100 mb-8">
        <span className="w-2 h-2 bg-blue-600 rounded-full animate-pulse" />
        <span className="text-[10px] font-black text-slate-500 uppercase tracking-widest" style={{ fontFamily: "'Barlow Condensed', sans-serif" }}>Premium German Coatings</span>
      </div>
      <h1 style={{ fontFamily: "'Barlow Condensed', sans-serif" }} className="text-6xl md:text-8xl font-black text-slate-900 mb-8 tracking-tighter leading-none uppercase">
        Excellence in <br/>
        <span className="text-blue-600 italic">Automotive</span> Finishing
      </h1>
      <p className="text-slate-500 text-lg max-w-xl mx-auto mb-12 font-medium leading-relaxed">
        Pakistan's most trusted car paint studio. Factory-grade matches for all major brands from 2000 to 2026.
      </p>
      <div className="flex flex-col sm:flex-row gap-6 justify-center items-center">
        <Button onClick={onStart} className="w-full sm:w-auto text-lg px-12 py-5">
          Start Selection <ChevronRight size={20} />
        </Button>
        <div className="flex items-center gap-8 px-8 py-4 border-l-4 border-blue-600 bg-white shadow-sm rounded-2xl">
          <div className="text-left">
            <p style={{ fontFamily: "'Barlow Condensed', sans-serif" }} className="text-2xl font-black text-slate-900 leading-none">26+</p>
            <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mt-1">Years Support</p>
          </div>
          <div className="text-left">
            <p style={{ fontFamily: "'Barlow Condensed', sans-serif" }} className="text-2xl font-black text-slate-900 leading-none">500+</p>
            <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mt-1">Car Models</p>
          </div>
        </div>
      </div>
    </motion.div>
    <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-6 max-w-4xl w-full">
      {[
        { icon: DropIcon, label: "Precise Match" },
        { icon: ShieldIcon, label: "Durable Finish" },
        { icon: ZapIcon, label: "Fast Turnaround" },
        { icon: CarIcon, label: "All Makes" }
      ].map((item, i) => (
        <div key={i} className="flex flex-col items-center gap-3 p-6 bg-white rounded-3xl border border-slate-100 shadow-sm">
          <item.icon className="text-blue-600" size={28} />
          <span style={{ fontFamily: "'Barlow Condensed', sans-serif" }} className="font-bold text-slate-700 uppercase tracking-tight text-sm">{item.label}</span>
        </div>
      ))}
    </div>
  </div>
);

// --- CAR SELECTION ---
const CarSelection = ({ onSelect }) => {
  const [make, setMake] = useState('');
  const [year, setYear] = useState('');
  const [model, setModel] = useState('');
  const selectClass = "w-full bg-slate-50 border-2 border-slate-100 rounded-2xl p-4 text-slate-800 font-bold focus:border-blue-600 outline-none transition-all cursor-pointer";
  return (
    <div className="pt-32 pb-20 max-w-5xl mx-auto px-6">
      <div className="mb-10">
        <p style={{ fontFamily: "'Barlow Condensed', sans-serif" }} className="text-blue-600 font-black text-xs uppercase tracking-[0.3em] mb-2">Step 01</p>
        <h2 style={{ fontFamily: "'Barlow Condensed', sans-serif" }} className="text-5xl font-black text-slate-900 uppercase italic tracking-tighter">Vehicle Details</h2>
      </div>
      <GlassCard className="p-10">
        <div className="grid md:grid-cols-3 gap-8 mb-10">
          <div className="space-y-3">
            <label className="text-[11px] font-black text-slate-400 uppercase tracking-[0.2em] px-1">Manufacturer</label>
            <select value={make} onChange={(e) => { setMake(e.target.value); setModel(''); }} className={selectClass}>
              <option value="">Select Company</option>
              {Object.keys(MAKES_MODELS).sort().map(m => <option key={m} value={m}>{m}</option>)}
            </select>
          </div>
          <div className="space-y-3">
            <label className="text-[11px] font-black text-slate-400 uppercase tracking-[0.2em] px-1">Model Year</label>
            <select value={year} onChange={(e) => setYear(e.target.value)} className={selectClass}>
              <option value="">Select Year</option>
              {YEARS.map(y => <option key={y} value={y}>{y}</option>)}
            </select>
          </div>
          <div className="space-y-3">
            <label className="text-[11px] font-black text-slate-400 uppercase tracking-[0.2em] px-1">Vehicle Model</label>
            <select value={model} onChange={(e) => setModel(e.target.value)} disabled={!make} className={`${selectClass} disabled:opacity-40`}>
              <option value="">Select Model</option>
              {make && MAKES_MODELS[make].sort().map(m => <option key={m} value={m}>{m}</option>)}
            </select>
          </div>
        </div>
        <Button disabled={!make || !year || !model} onClick={() => onSelect({ make, year, model, colors: COLOR_PALETTE })} className="w-full py-5 text-xl uppercase italic">
          Configure Paint System <ChevronRight size={22} />
        </Button>
      </GlassCard>
    </div>
  );
};

// --- PAINT CUSTOMIZER ---
const PaintCustomizer = ({ car, onAddToCart }) => {
  const [selectedColor, setSelectedColor] = useState(car.colors[0]);
  const [selectedServices, setSelectedServices] = useState([]);
  const toggleService = (s) => {
    selectedServices.find(x => x.id === s.id)
      ? setSelectedServices(selectedServices.filter(x => x.id !== s.id))
      : setSelectedServices([...selectedServices, s]);
  };
  const totalPrice = selectedServices.reduce((sum, s) => sum + s.price, 0);
  return (
    <div className="pt-32 pb-20 max-w-7xl mx-auto px-6 grid lg:grid-cols-12 gap-12">
      <div className="lg:col-span-8">
        <div className="mb-10">
          <div className="flex items-center gap-3 mb-3 flex-wrap">
            <div className="px-3 py-1 bg-blue-100 text-blue-600 text-[9px] font-black rounded-lg uppercase tracking-widest">Active Project</div>
            <h1 style={{ fontFamily: "'Barlow Condensed', sans-serif" }} className="text-4xl font-black text-slate-900 uppercase italic tracking-tighter">{car.year} {car.make} {car.model}</h1>
          </div>
          <p className="text-slate-400 font-bold uppercase text-[11px] tracking-widest">Authorized By MK Traders</p>
        </div>

        <div className="mb-14">
          <h3 className="text-slate-900 font-black text-sm uppercase mb-6 tracking-[0.2em] flex items-center gap-3">
            <div className="w-8 h-1 bg-blue-600 rounded-full" /> Paint Samples
          </h3>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-6">
            {car.colors.map(color => (
              <button key={color.code} onClick={() => setSelectedColor(color)} className="group flex flex-col items-center">
                <div className={`w-full aspect-square rounded-3xl mb-3 transition-all duration-300 relative overflow-hidden
                    ${selectedColor.code === color.code ? 'scale-110 ring-4 ring-blue-600 ring-offset-4' : 'hover:scale-105 border border-slate-200'}`}
                  style={{
                    backgroundColor: color.hex,
                    boxShadow: selectedColor.code === color.code
                      ? `inset 0 8px 16px rgba(255,255,255,0.3), 0 20px 40px -10px ${color.hex}66`
                      : 'inset 0 4px 8px rgba(255,255,255,0.2)'
                  }}>
                  <div className="absolute inset-0 bg-gradient-to-tr from-transparent to-white/20" />
                </div>
                <p className={`text-[11px] font-black uppercase tracking-tight text-center ${selectedColor.code === color.code ? 'text-blue-600' : 'text-slate-500'}`}>{color.name}</p>
                <p className="text-[9px] font-mono text-slate-400 font-bold mt-0.5">{color.code}</p>
              </button>
            ))}
          </div>
        </div>

        <div className="space-y-6">
          <h3 className="text-slate-900 font-black text-sm uppercase tracking-[0.2em] flex items-center gap-3">
            <div className="w-8 h-1 bg-blue-600 rounded-full" /> Services Required
          </h3>
          <div className="grid sm:grid-cols-2 gap-4">
            {INITIAL_SERVICES.map(s => {
              const isSelected = !!selectedServices.find(x => x.id === s.id);
              return (
                <button key={s.id} onClick={() => toggleService(s)}
                  className={`flex items-center justify-between p-5 rounded-2xl cursor-pointer transition-all border-2 text-left
                    ${isSelected ? 'border-blue-600 bg-blue-50/50' : 'border-slate-100 bg-white hover:border-blue-200'}`}>
                  <div className="flex items-center gap-3">
                    <div className={`w-7 h-7 rounded-xl border-2 flex items-center justify-center transition-all shrink-0
                      ${isSelected ? 'bg-blue-600 border-blue-600' : 'border-slate-200'}`}>
                      {isSelected && <CheckIcon size={14} className="text-white" />}
                    </div>
                    <span className="text-sm font-black text-slate-700 uppercase tracking-tight">{s.name}</span>
                  </div>
                  <span className="font-black text-blue-600 text-sm italic shrink-0 ml-2">{s.price.toLocaleString()}</span>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      <div className="lg:col-span-4">
        <div className="lg:sticky lg:top-32">
          <div className="bg-slate-900 rounded-[2rem] p-8 text-white shadow-2xl relative overflow-hidden">
            <div className="absolute top-0 right-0 w-24 h-24 bg-blue-600/20 blur-3xl rounded-full" />
            <h3 style={{ fontFamily: "'Barlow Condensed', sans-serif" }} className="text-xl font-black mb-8 uppercase italic flex items-center justify-between border-b border-white/10 pb-5">
              Summary
              <div className="w-10 h-10 rounded-xl border-2 border-white/20" style={{ backgroundColor: selectedColor.hex }} />
            </h3>
            <div className="space-y-4 mb-10 text-xs">
              <div className="flex justify-between font-bold uppercase tracking-wider"><span className="text-slate-500">Vehicle</span><span>{car.make} {car.model}</span></div>
              <div className="flex justify-between font-bold uppercase tracking-wider"><span className="text-slate-500">Color</span><span>{selectedColor.name}</span></div>
              <div className="flex justify-between font-bold uppercase tracking-wider"><span className="text-slate-500">MK ID</span><span className="text-blue-400">MKT-{car.year.slice(-2)}-{selectedColor.code}</span></div>
              {selectedServices.length > 0 && (
                <div className="pt-3 border-t border-white/10 space-y-2">
                  {selectedServices.map(s => (
                    <div key={s.id} className="flex justify-between text-slate-400">
                      <span>{s.name}</span><span>{s.price.toLocaleString()}</span>
                    </div>
                  ))}
                </div>
              )}
            </div>
            <div className="flex justify-between items-end mb-8">
              <span className="text-[11px] font-black text-slate-500 uppercase tracking-widest">Total</span>
              <div className="text-right">
                <div style={{ fontFamily: "'Barlow Condensed', sans-serif" }} className="text-5xl font-black tracking-tighter text-white italic">{totalPrice.toLocaleString()}</div>
                <div className="text-blue-400 text-xs font-black uppercase mt-1">{CURRENCY}</div>
              </div>
            </div>
            <Button disabled={selectedServices.length === 0}
              onClick={() => onAddToCart({ car, color: selectedColor, services: selectedServices, totalPrice })}
              className="w-full py-5 text-lg italic uppercase">
              Add To Garage
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};

// --- CART PAGE ---
const CartPage = ({ cart, setCart, cartTotal, setActiveTab }) => (
  <div className="pt-32 pb-20 max-w-5xl mx-auto px-6">
    <h1 style={{ fontFamily: "'Barlow Condensed', sans-serif" }} className="text-6xl font-black text-slate-900 mb-12 italic uppercase tracking-tighter">Your Garage</h1>
    {cart.length === 0 ? (
      <GlassCard className="p-24 text-center border-dashed border-4 border-slate-100 shadow-none">
        <CarIcon size={60} className="mx-auto text-slate-200 mb-6" />
        <p className="text-slate-400 text-xl font-black italic mb-8">No active paint projects.</p>
        <Button onClick={() => setActiveTab('select-car')} variant="outline" className="mx-auto">Browse Database</Button>
      </GlassCard>
    ) : (
      <div className="grid gap-6">
        {cart.map(item => (
          <GlassCard key={item.id} className="p-8 flex flex-col md:flex-row md:items-center justify-between gap-8 hover:shadow-2xl transition-shadow">
            <div className="flex items-center gap-8">
              <div className="w-24 h-24 rounded-2xl border-4 border-slate-50 shadow-xl shrink-0"
                style={{ backgroundColor: item.color.hex, boxShadow: `0 15px 30px ${item.color.hex}33` }} />
              <div>
                <h3 style={{ fontFamily: "'Barlow Condensed', sans-serif" }} className="text-2xl font-black text-slate-900 uppercase italic tracking-tighter">{item.car.year} {item.car.make} {item.car.model}</h3>
                <p className="text-blue-600 font-black text-xs uppercase tracking-widest mt-1">{item.color.name} • {item.color.code}</p>
                <div className="flex flex-wrap gap-2 mt-4">
                  {item.services.map(s => <span key={s.id} className="px-3 py-1 bg-slate-50 text-[10px] font-black text-slate-500 rounded-lg uppercase tracking-widest border border-slate-100">{s.name}</span>)}
                </div>
              </div>
            </div>
            <div className="text-right shrink-0">
              <p style={{ fontFamily: "'Barlow Condensed', sans-serif" }} className="text-3xl font-black text-slate-900 italic">{item.totalPrice.toLocaleString()} <small className="text-xs uppercase text-slate-400 font-bold">{CURRENCY}</small></p>
              <button onClick={() => setCart(cart.filter(i => i.id !== item.id))}
                className="text-slate-300 hover:text-red-500 text-[10px] font-black uppercase tracking-widest mt-4 block transition-colors ml-auto">
                Discard Project
              </button>
            </div>
          </GlassCard>
        ))}
        <div className="mt-10 flex flex-col md:flex-row justify-between items-center bg-slate-900 p-10 rounded-3xl text-white shadow-2xl">
          <div>
            <p className="text-slate-500 font-black text-xs uppercase tracking-widest mb-2">MK Traders Total</p>
            <p style={{ fontFamily: "'Barlow Condensed', sans-serif" }} className="text-6xl font-black tracking-tighter italic">{cartTotal.toLocaleString()} <span className="text-2xl text-blue-400 font-black italic uppercase">PKR</span></p>
          </div>
          <Button onClick={() => setActiveTab('checkout')} className="px-16 py-6 text-xl uppercase italic mt-8 md:mt-0">
            Finalize Order <ChevronRight size={24} />
          </Button>
        </div>
      </div>
    )}
  </div>
);

// --- CHECKOUT PAGE ---
const CheckoutPage = ({ customer, setCustomer, onCheckout }) => (
  <div className="pt-32 pb-20 max-w-2xl mx-auto px-6">
    <GlassCard className="p-10 border-blue-100 shadow-2xl shadow-blue-100/50">
      <div className="text-center mb-10">
        <h2 style={{ fontFamily: "'Barlow Condensed', sans-serif" }} className="text-4xl font-black text-slate-900 uppercase italic tracking-tighter mb-1">Customer Info</h2>
        <p className="text-slate-400 font-bold uppercase text-[10px] tracking-widest">Authorized By MK Traders</p>
      </div>
      <div className="space-y-6">
        {[
          { label: 'Full Name', key: 'name', placeholder: 'Enter Full Name', type: 'text' },
          { label: 'WhatsApp Contact', key: 'phone', placeholder: '+92 3XX XXXXXXX', type: 'tel' },
          { label: 'Current City', key: 'city', placeholder: 'e.g. Lahore', type: 'text' },
        ].map(field => (
          <div key={field.key} className="space-y-2">
            <label className="text-[11px] font-black text-slate-400 uppercase tracking-widest ml-1">{field.label}</label>
            <input type={field.type} value={customer[field.key]}
              onChange={e => setCustomer({ ...customer, [field.key]: e.target.value })}
              className="w-full bg-slate-50 border-2 border-slate-100 rounded-2xl p-4 text-slate-800 font-bold focus:border-blue-600 outline-none transition-all"
              placeholder={field.placeholder} />
          </div>
        ))}
        <Button className="w-full py-6 mt-4 text-xl uppercase italic" onClick={onCheckout}
          disabled={!customer.name || !customer.phone}>
          <MessageIcon size={24} />
          Send to MS Tecq via WhatsApp
        </Button>
        <p className="text-center text-[10px] text-slate-300 font-black uppercase tracking-[0.2em]">Secure via WhatsApp API</p>
      </div>
    </GlassCard>
  </div>
);

// --- SUCCESS PAGE ---
const SuccessPage = ({ onBack }) => (
  <div className="pt-40 pb-20 text-center px-6">
    <div className="w-32 h-32 bg-blue-50 text-blue-600 rounded-full flex items-center justify-center mx-auto mb-10 border border-blue-100">
      <CheckIcon size={60} className="text-blue-600" />
    </div>
    <h1 style={{ fontFamily: "'Barlow Condensed', sans-serif" }} className="text-7xl font-black text-slate-900 mb-6 uppercase italic tracking-tighter">Order Sent!</h1>
    <p className="text-slate-400 text-xl mb-12 max-w-lg mx-auto font-medium leading-relaxed">
      Your paint request has been sent to MK Traders. Our representative will contact you shortly via WhatsApp.
    </p>
    <Button onClick={onBack} variant="outline" className="mx-auto px-16">Back to Studio</Button>
  </div>
);

// --- MAIN APP ---
export default function App() {
  const [activeTab, setActiveTab] = useState('home');
  const [cart, setCart] = useState([]);
  const [selectedCar, setSelectedCar] = useState(null);
  const [customer, setCustomer] = useState({ name: '', phone: '', city: '' });

  const cartTotal = useMemo(() => cart.reduce((sum, item) => sum + item.totalPrice, 0), [cart]);

  const handleCheckout = () => {
    sendWhatsAppOrder(customer, cart, cartTotal);
    setCart([]);
    setActiveTab('order-success');
  };

  const renderContent = () => {
    switch (activeTab) {
      case 'home': return <HomePage onStart={() => setActiveTab('select-car')} />;
      case 'select-car': return <CarSelection onSelect={(car) => { setSelectedCar(car); setActiveTab('customize-paint'); }} />;
      case 'customize-paint': return selectedCar
        ? <PaintCustomizer car={selectedCar} onAddToCart={(item) => { setCart([...cart, { ...item, id: Date.now() }]); setActiveTab('cart'); }} />
        : null;
      case 'cart': return <CartPage cart={cart} setCart={setCart} cartTotal={cartTotal} setActiveTab={setActiveTab} />;
      case 'checkout': return <CheckoutPage customer={customer} setCustomer={setCustomer} onCheckout={handleCheckout} />;
      case 'order-success': return <SuccessPage onBack={() => setActiveTab('home')} />;
      default: return null;
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-600 selection:bg-blue-600 selection:text-white" style={{ fontFamily: "'Barlow', sans-serif" }}>
      <Navbar activeTab={activeTab} setActiveTab={setActiveTab} cartCount={cart.length} />
      <AnimatePresence mode="wait">
        <motion.div key={activeTab} initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} transition={{ duration: 0.4 }}>
          {renderContent()}
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
