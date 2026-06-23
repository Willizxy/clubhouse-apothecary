import { useState, useRef } from 'react';
import { toPng } from 'html-to-image';

const presets = {
  third_half: {
    sub: "THE",
    main: "THIRD HALF",
    scent: "LEMON, SWEET ORANGE & LAVENDER"
  },
  setpiece: {
    sub: "THE",
    main: "SETPIECE",
    scent: "CEDARWOOD, BERGAMOT & OAKMOSS"
  },
  gainline: {
    sub: "THE",
    main: "GAINLINE",
    scent: "PEPPERMINT, EUCALYPTUS & ROSEMARY"
  }
};

export default function LabelGenerator() {
  const previewWrapperRef = useRef(null);
  const exportCanvasRef = useRef(null);

  // Brand 1 Controls
  const [brand1Text, setBrand1Text] = useState('CLUBHOUSE');
  const [brand1Size, setBrand1Size] = useState(1);
  const [brand1Y, setBrand1Y] = useState(0);
  const [brand1Mt, setBrand1Mt] = useState(0);
  const [brand1Mb, setBrand1Mb] = useState(0);
  const [brand1Fw, setBrand1Fw] = useState(600);

  // Brand 2 Controls
  const [brand2Text, setBrand2Text] = useState('APOTHECARY');
  const [brand2Size, setBrand2Size] = useState(1);
  const [brand2Y, setBrand2Y] = useState(0);
  const [brand2Mt, setBrand2Mt] = useState(0);
  const [brand2Mb, setBrand2Mb] = useState(0);
  const [brand2Fw, setBrand2Fw] = useState(600);

  // Divider Controls
  const [dividerSize, setDividerSize] = useState(1);
  const [dividerY, setDividerY] = useState(0);
  const [dividerMt, setDividerMt] = useState(0);
  const [dividerMb, setDividerMb] = useState(0);

  // Product Sub (Kicker) Controls
  const [subText, setSubText] = useState('THE');
  const [subSize, setSubSize] = useState(1);
  const [subY, setSubY] = useState(0);
  const [subMt, setSubMt] = useState(0);
  const [subMb, setSubMb] = useState(0);
  const [subFw, setSubFw] = useState(700);

  // Product Main Controls
  const [mainText, setMainText] = useState('THIRD HALF');
  const [mainSize, setMainSize] = useState(1);
  const [mainY, setMainY] = useState(0);
  const [mainMt, setMainMt] = useState(0);
  const [mainMb, setMainMb] = useState(0);
  const [mainFw, setMainFw] = useState(700);

  // Logo Controls
  const [logoSize, setLogoSize] = useState(85);
  const [logoY, setLogoY] = useState(0);
  const [logoMt, setLogoMt] = useState(0);
  const [logoMb, setLogoMb] = useState(0);
  const [logoStroke, setLogoStroke] = useState(0);

  // Scent Controls
  const [scentText, setScentText] = useState('LEMON, SWEET ORANGE & LAVENDER');
  const [scentSize, setScentSize] = useState(1);
  const [scentY, setScentY] = useState(0);
  const [scentMt, setScentMt] = useState(0);
  const [scentMb, setScentMb] = useState(0);
  const [scentFw, setScentFw] = useState(600);

  // Product Type Controls
  const [typeText, setTypeText] = useState('BEARD OIL');
  const [typeSize, setTypeSize] = useState(1);
  const [typeY, setTypeY] = useState(0);
  const [typeMt, setTypeMt] = useState(0);
  const [typeMb, setTypeMb] = useState(0);
  const [typeFw, setTypeFw] = useState(700);

  // Footer Controls
  const [footerText, setFooterText] = useState('30ml / MADE IN ENGLAND.');
  const [footerSize, setFooterSize] = useState(1);
  const [footerY, setFooterY] = useState(0);
  const [footerFw, setFooterFw] = useState(500);

  // Print Export Mode
  const [printMode, setPrintMode] = useState('digital');
  const [cloudStatus, setCloudStatus] = useState('');

  const goldColor = printMode === 'thermal' ? '#000000' : '#D4AF37';
  const bgColor = printMode === 'thermal' ? '#ffffff' : '#161616';

  const resetField = (field, defaultWeight) => {
    switch (field) {
      case 'Brand1':
        setBrand1Size(1);
        setBrand1Y(0);
        setBrand1Mt(0);
        setBrand1Mb(0);
        if (defaultWeight) setBrand1Fw(defaultWeight);
        break;
      case 'Brand2':
        setBrand2Size(1);
        setBrand2Y(0);
        setBrand2Mt(0);
        setBrand2Mb(0);
        if (defaultWeight) setBrand2Fw(defaultWeight);
        break;
      case 'Divider':
        setDividerSize(1);
        setDividerY(0);
        setDividerMt(0);
        setDividerMb(0);
        break;
      case 'Sub':
        setSubSize(1);
        setSubY(0);
        setSubMt(0);
        setSubMb(0);
        if (defaultWeight) setSubFw(defaultWeight);
        break;
      case 'Main':
        setMainSize(1);
        setMainY(0);
        setMainMt(0);
        setMainMb(0);
        if (defaultWeight) setMainFw(defaultWeight);
        break;
      case 'Logo':
        setLogoSize(85);
        setLogoY(0);
        setLogoMt(0);
        setLogoMb(0);
        setLogoStroke(0);
        break;
      case 'Scent':
        setScentSize(1);
        setScentY(0);
        setScentMt(0);
        setScentMb(0);
        if (defaultWeight) setScentFw(defaultWeight);
        break;
      case 'Type':
        setTypeSize(1);
        setTypeY(0);
        setTypeMt(0);
        setTypeMb(0);
        if (defaultWeight) setTypeFw(defaultWeight);
        break;
      case 'Footer':
        setFooterSize(1);
        setFooterY(0);
        if (defaultWeight) setFooterFw(defaultWeight);
        break;
      default:
        break;
    }
  };

  const loadPreset = (key) => {
    const data = presets[key];
    if (data) {
      setSubText(data.sub);
      setMainText(data.main);
      setScentText(data.scent);
    }
  };

  const saveLabelState = () => {
    setCloudStatus('SAVING...');
    const state = {
      brand1Text, brand1Size, brand1Y, brand1Mt, brand1Mb, brand1Fw,
      brand2Text, brand2Size, brand2Y, brand2Mt, brand2Mb, brand2Fw,
      dividerSize, dividerY, dividerMt, dividerMb,
      subText, subSize, subY, subMt, subMb, subFw,
      mainText, mainSize, mainY, mainMt, mainMb, mainFw,
      logoSize, logoY, logoMt, logoMb, logoStroke,
      scentText, scentSize, scentY, scentMt, scentMb, scentFw,
      typeText, typeSize, typeY, typeMt, typeMb, typeFw,
      footerText, footerSize, footerY, footerFw,
      printMode,
    };
    try {
      localStorage.setItem('clubhouse_apothecary_label_state', JSON.stringify(state));
      setTimeout(() => setCloudStatus('SAVED TO BROWSER'), 500);
    } catch (e) {
      console.error(e);
      setCloudStatus('SAVE FAILED');
    }
  };

  const loadLabelState = () => {
    setCloudStatus('LOADING...');
    try {
      const saved = localStorage.getItem('clubhouse_apothecary_label_state');
      if (saved) {
        const state = JSON.parse(saved);
        if (state.brand1Text !== undefined) setBrand1Text(state.brand1Text);
        if (state.brand1Size !== undefined) setBrand1Size(state.brand1Size);
        if (state.brand1Y !== undefined) setBrand1Y(state.brand1Y);
        if (state.brand1Mt !== undefined) setBrand1Mt(state.brand1Mt);
        if (state.brand1Mb !== undefined) setBrand1Mb(state.brand1Mb);
        if (state.brand1Fw !== undefined) setBrand1Fw(state.brand1Fw);

        if (state.brand2Text !== undefined) setBrand2Text(state.brand2Text);
        if (state.brand2Size !== undefined) setBrand2Size(state.brand2Size);
        if (state.brand2Y !== undefined) setBrand2Y(state.brand2Y);
        if (state.brand2Mt !== undefined) setBrand2Mt(state.brand2Mt);
        if (state.brand2Mb !== undefined) setBrand2Mb(state.brand2Mb);
        if (state.brand2Fw !== undefined) setBrand2Fw(state.brand2Fw);

        if (state.dividerSize !== undefined) setDividerSize(state.dividerSize);
        if (state.dividerY !== undefined) setDividerY(state.dividerY);
        if (state.dividerMt !== undefined) setDividerMt(state.dividerMt);
        if (state.dividerMb !== undefined) setDividerMb(state.dividerMb);

        if (state.subText !== undefined) setSubText(state.subText);
        if (state.subSize !== undefined) setSubSize(state.subSize);
        if (state.subY !== undefined) setSubY(state.subY);
        if (state.subMt !== undefined) setSubMt(state.subMt);
        if (state.subMb !== undefined) setSubMb(state.subMb);
        if (state.subFw !== undefined) setSubFw(state.subFw);

        if (state.mainText !== undefined) setMainText(state.mainText);
        if (state.mainSize !== undefined) setMainSize(state.mainSize);
        if (state.mainY !== undefined) setMainY(state.mainY);
        if (state.mainMt !== undefined) setMainMt(state.mainMt);
        if (state.mainMb !== undefined) setMainMb(state.mainMb);
        if (state.mainFw !== undefined) setMainFw(state.mainFw);

        if (state.logoSize !== undefined) setLogoSize(state.logoSize);
        if (state.logoY !== undefined) setLogoY(state.logoY);
        if (state.logoMt !== undefined) setLogoMt(state.logoMt);
        if (state.logoMb !== undefined) setLogoMb(state.logoMb);
        if (state.logoStroke !== undefined) setLogoStroke(state.logoStroke);

        if (state.scentText !== undefined) setScentText(state.scentText);
        if (state.scentSize !== undefined) setScentSize(state.scentSize);
        if (state.scentY !== undefined) setScentY(state.scentY);
        if (state.scentMt !== undefined) setScentMt(state.scentMt);
        if (state.scentMb !== undefined) setScentMb(state.scentMb);
        if (state.scentFw !== undefined) setScentFw(state.scentFw);

        if (state.typeText !== undefined) setTypeText(state.typeText);
        if (state.typeSize !== undefined) setTypeSize(state.typeSize);
        if (state.typeY !== undefined) setTypeY(state.typeY);
        if (state.typeMt !== undefined) setTypeMt(state.typeMt);
        if (state.typeMb !== undefined) setTypeMb(state.typeMb);
        if (state.typeFw !== undefined) setTypeFw(state.typeFw);

        if (state.footerText !== undefined) setFooterText(state.footerText);
        if (state.footerSize !== undefined) setFooterSize(state.footerSize);
        if (state.footerY !== undefined) setFooterY(state.footerY);
        if (state.footerFw !== undefined) setFooterFw(state.footerFw);

        if (state.printMode !== undefined) setPrintMode(state.printMode);

        setTimeout(() => setCloudStatus('LOADED FROM BROWSER'), 500);
      } else {
        setTimeout(() => setCloudStatus('NO SAVE DATA FOUND'), 500);
      }
    } catch (e) {
      console.error(e);
      setCloudStatus('LOAD FAILED');
    }
  };

  const exportLabel = async () => {
    const canvasEl = exportCanvasRef.current;
    const wrapper = previewWrapperRef.current;
    if (!canvasEl || !wrapper) return;

    const productMain = mainText.replace(/\s+/g, '_');
    const filename = `Clubhouse_Apothecary_${productMain}_50x50.png`;

    const originalTransform = wrapper.style.transform;
    wrapper.style.transform = 'none';

    // Small delay to allow browser to complete any layout repaints after removing transform scale
    await new Promise(resolve => setTimeout(resolve, 50));

    try {
      const dataUrl = await toPng(canvasEl, {
        quality: 1.0,
        pixelRatio: 4, // Higher pixel ratio for sharp prints
        cacheBust: true,
        style: {
          transform: 'none',
        },
        fontEmbedCSS: `
          @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,600;0,700;1,400&family=Inter:wght@400;500;600&display=swap');
          @import url('https://fonts.googleapis.com/css2?family=Montserrat:wght@400;600;800&family=Playfair+Display:ital,wght@0,400;0,500;0,600;0,700;0,800;0,900;1,400&display=swap');
        `
      });

      wrapper.style.transform = originalTransform;

      const link = document.createElement('a');
      link.download = filename;
      link.href = dataUrl;
      link.click();
    } catch (err) {
      wrapper.style.transform = originalTransform;
      console.error('Export error:', err);
      alert('There was an issue generating the label. Check the console for details.');
    }
  };

  const renderFooterText = () => {
    const chars = footerText.split('');
    const N = chars.length;
    if (N === 0) return null;

    // Spacing scales linearly with footerSize to prevent overlapping at larger sizes
    const baseStep = Math.max(1.8, Math.min(3.6, 75 / N));
    const step = baseStep * footerSize;
    const r = 242.5; // Radius
    const cx = 295.5; // Center X
    const cy = 295.5; // Center Y

    return chars.map((char, i) => {
      const angleDeg = ((N - 1) / 2 - i) * step;

      return (
        <div
          key={i}
          className="absolute flex justify-center items-center overflow-visible pointer-events-none"
          style={{
            left: `${cx}px`,
            top: `${cy}px`,
            width: '0px',
            height: '0px',
            transform: `rotate(${angleDeg}deg) translateY(${r}px)`,
          }}
        >
          <span
            style={{
              fontFamily: "'Playfair Display', serif",
              fontSize: `${16 * footerSize}px`,
              fontWeight: footerFw,
              color: goldColor,
              textTransform: 'uppercase',
              whiteSpace: 'nowrap',
              display: 'block',
            }}
          >
            {char}
          </span>
        </div>
      );
    });
  };

  return (
    <div className="font-sans antialiased text-white bg-zinc-950 p-6 rounded-sm border border-zinc-800 grid grid-cols-1 lg:grid-cols-12 gap-8">
      <link rel="preconnect" href="https://fonts.googleapis.com" />
      <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      <link href="https://fonts.googleapis.com/css2?family=Montserrat:wght@400;600;800&family=Playfair+Display:ital,wght@0,400;0,500;0,600;0,700;0,800;0,900;1,400&display=swap" rel="stylesheet" />
      
      <style dangerouslySetInnerHTML={{ __html: `
        .bg-pitch-grid {
          background-color: #1a1a1a;
          background-image: radial-gradient(#333 1px, transparent 1px);
          background-size: 20px 20px;
        }
        .sidebar-controls::-webkit-scrollbar {
          width: 4px;
        }
        .sidebar-controls::-webkit-scrollbar-track {
          background: #09090b;
        }
        .sidebar-controls::-webkit-scrollbar-thumb {
          background: #3f3f46;
          border-radius: 2px;
        }
      ` }} />

      {/* Sidebar Controls */}
      <div className="sidebar-controls lg:col-span-5 bg-black p-6 rounded-sm border border-zinc-800 flex flex-col gap-6 max-h-[80vh] overflow-y-auto">
        <div className="border-b border-zinc-800 pb-4">
          <h2 className="font-serif text-xl tracking-wider text-[#D4AF37] font-semibold">Label Generator</h2>
          <p className="text-[10px] text-zinc-400 mt-1 uppercase tracking-widest">50x50mm Custom Label Utility</p>
        </div>

        {/* Preset Selector */}
        <div className="bg-zinc-950 p-4 border border-dashed border-zinc-800 rounded-sm">
          <label className="block text-[10px] font-bold tracking-wider text-zinc-300 uppercase mb-2">Preset Layouts</label>
          <select 
            onChange={(e) => loadPreset(e.target.value)}
            className="w-full bg-black text-[#D4AF37] border border-zinc-800 p-2 text-xs font-bold rounded-sm focus:outline-none focus:border-[#D4AF37]"
          >
            <option value="">Select a Product Preset...</option>
            <option value="third_half">The Third Half (Beard Oil)</option>
            <option value="setpiece">The Setpiece (Beard Balm)</option>
            <option value="gainline">The Gainline (Beard Oil)</option>
          </select>
        </div>

        {/* Local Storage Controls */}
        <div className="bg-zinc-950 p-4 border border-zinc-850 rounded-sm flex flex-col gap-2">
          <div className="flex justify-between items-center text-[10px] font-bold text-zinc-300 uppercase">
            <span>Browser Backup</span>
            <span className="text-[#00ffaa] font-mono">{cloudStatus}</span>
          </div>
          <div className="flex gap-2 mt-1">
            <button 
              type="button" 
              onClick={saveLabelState}
              className="flex-1 bg-zinc-900 text-xs font-bold uppercase tracking-wider border border-zinc-800 p-2 py-2.5 text-zinc-200 hover:bg-zinc-800 transition-colors cursor-pointer"
            >
              Save Layout
            </button>
            <button 
              type="button" 
              onClick={loadLabelState}
              className="flex-1 bg-zinc-900 text-xs font-bold uppercase tracking-wider border border-zinc-800 p-2 py-2.5 text-zinc-200 hover:bg-zinc-800 transition-colors cursor-pointer"
            >
              Load Layout
            </button>
          </div>
        </div>

        {/* Brand Name Line 1 */}
        <div className="border-b border-zinc-900 pb-4">
          <div className="flex justify-between items-center mb-2">
            <label className="text-[10px] font-bold text-zinc-400 uppercase tracking-wider">Brand Name (Line 1)</label>
            <button onClick={() => resetField('Brand1', 600)} className="text-[9px] font-bold text-zinc-500 hover:text-white uppercase transition-colors cursor-pointer">↺ Reset</button>
          </div>
          <input 
            type="text" 
            value={brand1Text} 
            onChange={(e) => setBrand1Text(e.target.value)} 
            className="w-full bg-zinc-950 border border-zinc-800 p-2 text-xs text-white rounded-sm focus:outline-none focus:border-[#D4AF37] mb-3"
          />
          <div className="grid grid-cols-2 gap-4">
            <div className="flex flex-col gap-1">
              <span className="text-[9px] text-zinc-500 uppercase font-bold">Size: {brand1Size}x</span>
              <input type="range" min="0.5" max="2" step="0.05" value={brand1Size} onChange={(e) => setBrand1Size(parseFloat(e.target.value))} className="w-full cursor-pointer accent-[#D4AF37]" />
            </div>
            <div className="flex flex-col gap-1">
              <span className="text-[9px] text-zinc-500 uppercase font-bold">Y-Pos: {brand1Y}px</span>
              <input type="range" min="-300" max="300" step="1" value={brand1Y} onChange={(e) => setBrand1Y(parseInt(e.target.value))} className="w-full cursor-pointer accent-[#D4AF37]" />
            </div>
            <div className="flex flex-col gap-1">
              <span className="text-[9px] text-zinc-500 uppercase font-bold">Spc Top: {brand1Mt}px</span>
              <input type="range" min="-30" max="30" step="1" value={brand1Mt} onChange={(e) => setBrand1Mt(parseInt(e.target.value))} className="w-full cursor-pointer accent-[#D4AF37]" />
            </div>
            <div className="flex flex-col gap-1">
              <span className="text-[9px] text-zinc-500 uppercase font-bold">Spc Bot: {brand1Mb}px</span>
              <input type="range" min="-30" max="30" step="1" value={brand1Mb} onChange={(e) => setBrand1Mb(parseInt(e.target.value))} className="w-full cursor-pointer accent-[#D4AF37]" />
            </div>
          </div>
          <div className="mt-3">
            <span className="text-[9px] text-zinc-500 uppercase font-bold block mb-1">Thickness: {brand1Fw}</span>
            <input type="range" min="400" max="900" step="100" value={brand1Fw} onChange={(e) => setBrand1Fw(parseInt(e.target.value))} className="w-full cursor-pointer accent-[#D4AF37]" />
          </div>
        </div>

        {/* Brand Name Line 2 */}
        <div className="border-b border-zinc-900 pb-4">
          <div className="flex justify-between items-center mb-2">
            <label className="text-[10px] font-bold text-zinc-400 uppercase tracking-wider">Brand Name (Line 2)</label>
            <button onClick={() => resetField('Brand2', 600)} className="text-[9px] font-bold text-zinc-500 hover:text-white uppercase transition-colors cursor-pointer">↺ Reset</button>
          </div>
          <input 
            type="text" 
            value={brand2Text} 
            onChange={(e) => setBrand2Text(e.target.value)} 
            className="w-full bg-zinc-950 border border-zinc-800 p-2 text-xs text-white rounded-sm focus:outline-none focus:border-[#D4AF37] mb-3"
          />
          <div className="grid grid-cols-2 gap-4">
            <div className="flex flex-col gap-1">
              <span className="text-[9px] text-zinc-500 uppercase font-bold">Size: {brand2Size}x</span>
              <input type="range" min="0.5" max="2" step="0.05" value={brand2Size} onChange={(e) => setBrand2Size(parseFloat(e.target.value))} className="w-full cursor-pointer accent-[#D4AF37]" />
            </div>
            <div className="flex flex-col gap-1">
              <span className="text-[9px] text-zinc-500 uppercase font-bold">Y-Pos: {brand2Y}px</span>
              <input type="range" min="-300" max="300" step="1" value={brand2Y} onChange={(e) => setBrand2Y(parseInt(e.target.value))} className="w-full cursor-pointer accent-[#D4AF37]" />
            </div>
            <div className="flex flex-col gap-1">
              <span className="text-[9px] text-zinc-500 uppercase font-bold">Spc Top: {brand2Mt}px</span>
              <input type="range" min="-30" max="30" step="1" value={brand2Mt} onChange={(e) => setBrand2Mt(parseInt(e.target.value))} className="w-full cursor-pointer accent-[#D4AF37]" />
            </div>
            <div className="flex flex-col gap-1">
              <span className="text-[9px] text-zinc-500 uppercase font-bold">Spc Bot: {brand2Mb}px</span>
              <input type="range" min="-30" max="30" step="1" value={brand2Mb} onChange={(e) => setBrand2Mb(parseInt(e.target.value))} className="w-full cursor-pointer accent-[#D4AF37]" />
            </div>
          </div>
          <div className="mt-3">
            <span className="text-[9px] text-zinc-500 uppercase font-bold block mb-1">Thickness: {brand2Fw}</span>
            <input type="range" min="400" max="900" step="100" value={brand2Fw} onChange={(e) => setBrand2Fw(parseInt(e.target.value))} className="w-full cursor-pointer accent-[#D4AF37]" />
          </div>
        </div>

        {/* Divider Controls */}
        <div className="border-b border-zinc-900 pb-4">
          <div className="flex justify-between items-center mb-2">
            <label className="text-[10px] font-bold text-zinc-400 uppercase tracking-wider">Divider Graphic</label>
            <button onClick={() => resetField('Divider')} className="text-[9px] font-bold text-zinc-500 hover:text-white uppercase transition-colors cursor-pointer">↺ Reset</button>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div className="flex flex-col gap-1">
              <span className="text-[9px] text-zinc-500 uppercase font-bold">Width: {dividerSize}x</span>
              <input type="range" min="0.5" max="3" step="0.05" value={dividerSize} onChange={(e) => setDividerSize(parseFloat(e.target.value))} className="w-full cursor-pointer accent-[#D4AF37]" />
            </div>
            <div className="flex flex-col gap-1">
              <span className="text-[9px] text-zinc-500 uppercase font-bold">Y-Pos: {dividerY}px</span>
              <input type="range" min="-300" max="300" step="1" value={dividerY} onChange={(e) => setDividerY(parseInt(e.target.value))} className="w-full cursor-pointer accent-[#D4AF37]" />
            </div>
            <div className="flex flex-col gap-1">
              <span className="text-[9px] text-zinc-500 uppercase font-bold">Spc Top: {dividerMt}px</span>
              <input type="range" min="-30" max="30" step="1" value={dividerMt} onChange={(e) => setDividerMt(parseInt(e.target.value))} className="w-full cursor-pointer accent-[#D4AF37]" />
            </div>
            <div className="flex flex-col gap-1">
              <span className="text-[9px] text-zinc-500 uppercase font-bold">Spc Bot: {dividerMb}px</span>
              <input type="range" min="-30" max="30" step="1" value={dividerMb} onChange={(e) => setDividerMb(parseInt(e.target.value))} className="w-full cursor-pointer accent-[#D4AF37]" />
            </div>
          </div>
        </div>

        {/* Product Kicker */}
        <div className="border-b border-zinc-900 pb-4">
          <div className="flex justify-between items-center mb-2">
            <label className="text-[10px] font-bold text-zinc-400 uppercase tracking-wider">Product Title (Kicker)</label>
            <button onClick={() => resetField('Sub', 700)} className="text-[9px] font-bold text-zinc-500 hover:text-white uppercase transition-colors cursor-pointer">↺ Reset</button>
          </div>
          <input 
            type="text" 
            value={subText} 
            onChange={(e) => setSubText(e.target.value)} 
            className="w-full bg-zinc-950 border border-zinc-800 p-2 text-xs text-white rounded-sm focus:outline-none focus:border-[#D4AF37] mb-3"
          />
          <div className="grid grid-cols-2 gap-4">
            <div className="flex flex-col gap-1">
              <span className="text-[9px] text-zinc-500 uppercase font-bold">Size: {subSize}x</span>
              <input type="range" min="0.5" max="2" step="0.05" value={subSize} onChange={(e) => setSubSize(parseFloat(e.target.value))} className="w-full cursor-pointer accent-[#D4AF37]" />
            </div>
            <div className="flex flex-col gap-1">
              <span className="text-[9px] text-zinc-500 uppercase font-bold">Y-Pos: {subY}px</span>
              <input type="range" min="-300" max="300" step="1" value={subY} onChange={(e) => setSubY(parseInt(e.target.value))} className="w-full cursor-pointer accent-[#D4AF37]" />
            </div>
            <div className="flex flex-col gap-1">
              <span className="text-[9px] text-zinc-500 uppercase font-bold">Spc Top: {subMt}px</span>
              <input type="range" min="-30" max="30" step="1" value={subMt} onChange={(e) => setSubMt(parseInt(e.target.value))} className="w-full cursor-pointer accent-[#D4AF37]" />
            </div>
            <div className="flex flex-col gap-1">
              <span className="text-[9px] text-zinc-500 uppercase font-bold">Spc Bot: {subMb}px</span>
              <input type="range" min="-30" max="30" step="1" value={subMb} onChange={(e) => setSubMb(parseInt(e.target.value))} className="w-full cursor-pointer accent-[#D4AF37]" />
            </div>
          </div>
          <div className="mt-3">
            <span className="text-[9px] text-zinc-500 uppercase font-bold block mb-1">Thickness: {subFw}</span>
            <input type="range" min="400" max="900" step="100" value={subFw} onChange={(e) => setSubFw(parseInt(e.target.value))} className="w-full cursor-pointer accent-[#D4AF37]" />
          </div>
        </div>

        {/* Product Main Title */}
        <div className="border-b border-zinc-900 pb-4">
          <div className="flex justify-between items-center mb-2">
            <label className="text-[10px] font-bold text-zinc-400 uppercase tracking-wider">Product Title (Main)</label>
            <button onClick={() => resetField('Main', 700)} className="text-[9px] font-bold text-zinc-500 hover:text-white uppercase transition-colors cursor-pointer">↺ Reset</button>
          </div>
          <input 
            type="text" 
            value={mainText} 
            onChange={(e) => setMainText(e.target.value)} 
            className="w-full bg-zinc-950 border border-zinc-800 p-2 text-xs text-white rounded-sm focus:outline-none focus:border-[#D4AF37] mb-3"
          />
          <div className="grid grid-cols-2 gap-4">
            <div className="flex flex-col gap-1">
              <span className="text-[9px] text-zinc-500 uppercase font-bold">Size: {mainSize}x</span>
              <input type="range" min="0.5" max="2" step="0.05" value={mainSize} onChange={(e) => setMainSize(parseFloat(e.target.value))} className="w-full cursor-pointer accent-[#D4AF37]" />
            </div>
            <div className="flex flex-col gap-1">
              <span className="text-[9px] text-zinc-500 uppercase font-bold">Y-Pos: {mainY}px</span>
              <input type="range" min="-300" max="300" step="1" value={mainY} onChange={(e) => setMainY(parseInt(e.target.value))} className="w-full cursor-pointer accent-[#D4AF37]" />
            </div>
            <div className="flex flex-col gap-1">
              <span className="text-[9px] text-zinc-500 uppercase font-bold">Spc Top: {mainMt}px</span>
              <input type="range" min="-30" max="30" step="1" value={mainMt} onChange={(e) => setMainMt(parseInt(e.target.value))} className="w-full cursor-pointer accent-[#D4AF37]" />
            </div>
            <div className="flex flex-col gap-1">
              <span className="text-[9px] text-zinc-500 uppercase font-bold">Spc Bot: {mainMb}px</span>
              <input type="range" min="-30" max="30" step="1" value={mainMb} onChange={(e) => setMainMb(parseInt(e.target.value))} className="w-full cursor-pointer accent-[#D4AF37]" />
            </div>
          </div>
          <div className="mt-3">
            <span className="text-[9px] text-zinc-500 uppercase font-bold block mb-1">Thickness: {mainFw}</span>
            <input type="range" min="400" max="900" step="100" value={mainFw} onChange={(e) => setMainFw(parseInt(e.target.value))} className="w-full cursor-pointer accent-[#D4AF37]" />
          </div>
        </div>

        {/* Brand Logo */}
        <div className="border-b border-zinc-900 pb-4">
          <div className="flex justify-between items-center mb-2">
            <label className="text-[10px] font-bold text-zinc-400 uppercase tracking-wider">Brand Logo</label>
            <button onClick={() => resetField('Logo', 0)} className="text-[9px] font-bold text-zinc-500 hover:text-white uppercase transition-colors cursor-pointer">↺ Reset</button>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div className="flex flex-col gap-1">
              <span className="text-[9px] text-zinc-500 uppercase font-bold">Size: {logoSize}px</span>
              <input type="range" min="20" max="400" value={logoSize} onChange={(e) => setLogoSize(parseInt(e.target.value))} className="w-full cursor-pointer accent-[#D4AF37]" />
            </div>
            <div className="flex flex-col gap-1">
              <span className="text-[9px] text-zinc-500 uppercase font-bold">Y-Pos: {logoY}px</span>
              <input type="range" min="-300" max="300" step="1" value={logoY} onChange={(e) => setLogoY(parseInt(e.target.value))} className="w-full cursor-pointer accent-[#D4AF37]" />
            </div>
            <div className="flex flex-col gap-1">
              <span className="text-[9px] text-zinc-500 uppercase font-bold">Spc Top: {logoMt}px</span>
              <input type="range" min="-30" max="30" step="1" value={logoMt} onChange={(e) => setLogoMt(parseInt(e.target.value))} className="w-full cursor-pointer accent-[#D4AF37]" />
            </div>
            <div className="flex flex-col gap-1">
              <span className="text-[9px] text-zinc-500 uppercase font-bold">Spc Bot: {logoMb}px</span>
              <input type="range" min="-30" max="30" step="1" value={logoMb} onChange={(e) => setLogoMb(parseInt(e.target.value))} className="w-full cursor-pointer accent-[#D4AF37]" />
            </div>
          </div>
          <div className="mt-3">
            <span className="text-[9px] text-zinc-500 uppercase font-bold block mb-1">Thickness (Stroke): {logoStroke}</span>
            <input type="range" min="0" max="8" step="0.2" value={logoStroke} onChange={(e) => setLogoStroke(parseFloat(e.target.value))} className="w-full cursor-pointer accent-[#D4AF37]" />
          </div>
        </div>

        {/* Scent Profiles */}
        <div className="border-b border-zinc-900 pb-4">
          <div className="flex justify-between items-center mb-2">
            <label className="text-[10px] font-bold text-zinc-400 uppercase tracking-wider">Scent / Flavor Profile</label>
            <button onClick={() => resetField('Scent', 600)} className="text-[9px] font-bold text-zinc-500 hover:text-white uppercase transition-colors cursor-pointer">↺ Reset</button>
          </div>
          <input 
            type="text" 
            value={scentText} 
            onChange={(e) => setScentText(e.target.value)} 
            className="w-full bg-zinc-950 border border-zinc-800 p-2 text-xs text-white rounded-sm focus:outline-none focus:border-[#D4AF37] mb-3"
          />
          <div className="grid grid-cols-2 gap-4">
            <div className="flex flex-col gap-1">
              <span className="text-[9px] text-zinc-500 uppercase font-bold">Size: {scentSize}x</span>
              <input type="range" min="0.5" max="2" step="0.05" value={scentSize} onChange={(e) => setScentSize(parseFloat(e.target.value))} className="w-full cursor-pointer accent-[#D4AF37]" />
            </div>
            <div className="flex flex-col gap-1">
              <span className="text-[9px] text-zinc-500 uppercase font-bold">Y-Pos: {scentY}px</span>
              <input type="range" min="-300" max="300" step="1" value={scentY} onChange={(e) => setScentY(parseInt(e.target.value))} className="w-full cursor-pointer accent-[#D4AF37]" />
            </div>
            <div className="flex flex-col gap-1">
              <span className="text-[9px] text-zinc-500 uppercase font-bold">Spc Top: {scentMt}px</span>
              <input type="range" min="-30" max="30" step="1" value={scentMt} onChange={(e) => setScentMt(parseInt(e.target.value))} className="w-full cursor-pointer accent-[#D4AF37]" />
            </div>
            <div className="flex flex-col gap-1">
              <span className="text-[9px] text-zinc-500 uppercase font-bold">Spc Bot: {scentMb}px</span>
              <input type="range" min="-30" max="30" step="1" value={scentMb} onChange={(e) => setScentMb(parseInt(e.target.value))} className="w-full cursor-pointer accent-[#D4AF37]" />
            </div>
          </div>
          <div className="mt-3">
            <span className="text-[9px] text-zinc-500 uppercase font-bold block mb-1">Thickness: {scentFw}</span>
            <input type="range" min="400" max="900" step="100" value={scentFw} onChange={(e) => setScentFw(parseInt(e.target.value))} className="w-full cursor-pointer accent-[#D4AF37]" />
          </div>
        </div>

        {/* Product Type */}
        <div className="border-b border-zinc-900 pb-4">
          <div className="flex justify-between items-center mb-2">
            <label className="text-[10px] font-bold text-zinc-400 uppercase tracking-wider">Product Type</label>
            <button onClick={() => resetField('Type', 700)} className="text-[9px] font-bold text-zinc-500 hover:text-white uppercase transition-colors cursor-pointer">↺ Reset</button>
          </div>
          <input 
            type="text" 
            value={typeText} 
            onChange={(e) => setTypeText(e.target.value)} 
            className="w-full bg-zinc-950 border border-zinc-800 p-2 text-xs text-white rounded-sm focus:outline-none focus:border-[#D4AF37] mb-3"
          />
          <div className="grid grid-cols-2 gap-4">
            <div className="flex flex-col gap-1">
              <span className="text-[9px] text-zinc-500 uppercase font-bold">Size: {typeSize}x</span>
              <input type="range" min="0.5" max="2" step="0.05" value={typeSize} onChange={(e) => setTypeSize(parseFloat(e.target.value))} className="w-full cursor-pointer accent-[#D4AF37]" />
            </div>
            <div className="flex flex-col gap-1">
              <span className="text-[9px] text-zinc-500 uppercase font-bold">Y-Pos: {typeY}px</span>
              <input type="range" min="-300" max="300" step="1" value={typeY} onChange={(e) => setTypeY(parseInt(e.target.value))} className="w-full cursor-pointer accent-[#D4AF37]" />
            </div>
            <div className="flex flex-col gap-1">
              <span className="text-[9px] text-zinc-500 uppercase font-bold">Spc Top: {typeMt}px</span>
              <input type="range" min="-30" max="30" step="1" value={typeMt} onChange={(e) => setTypeMt(parseInt(e.target.value))} className="w-full cursor-pointer accent-[#D4AF37]" />
            </div>
            <div className="flex flex-col gap-1">
              <span className="text-[9px] text-zinc-500 uppercase font-bold">Spc Bot: {typeMb}px</span>
              <input type="range" min="-30" max="30" step="1" value={typeMb} onChange={(e) => setTypeMb(parseInt(e.target.value))} className="w-full cursor-pointer accent-[#D4AF37]" />
            </div>
          </div>
          <div className="mt-3">
            <span className="text-[9px] text-zinc-500 uppercase font-bold block mb-1">Thickness: {typeFw}</span>
            <input type="range" min="400" max="900" step="100" value={typeFw} onChange={(e) => setTypeFw(parseInt(e.target.value))} className="w-full cursor-pointer accent-[#D4AF37]" />
          </div>
        </div>

        {/* Footer Details */}
        <div className="border-b border-zinc-900 pb-4">
          <div className="flex justify-between items-center mb-2">
            <label className="text-[10px] font-bold text-zinc-400 uppercase tracking-wider">Footer Details (Curved)</label>
            <button onClick={() => resetField('Footer', 500)} className="text-[9px] font-bold text-zinc-500 hover:text-white uppercase transition-colors cursor-pointer">↺ Reset</button>
          </div>
          <input 
            type="text" 
            value={footerText} 
            onChange={(e) => setFooterText(e.target.value)} 
            className="w-full bg-zinc-950 border border-zinc-800 p-2 text-xs text-white rounded-sm focus:outline-none focus:border-[#D4AF37] mb-3"
          />
          <div className="grid grid-cols-2 gap-4">
            <div className="flex flex-col gap-1">
              <span className="text-[9px] text-zinc-500 uppercase font-bold">Size: {footerSize}x</span>
              <input type="range" min="0.5" max="2" step="0.05" value={footerSize} onChange={(e) => setFooterSize(parseFloat(e.target.value))} className="w-full cursor-pointer accent-[#D4AF37]" />
            </div>
            <div className="flex flex-col gap-1">
              <span className="text-[9px] text-zinc-500 uppercase font-bold">Thickness: {footerFw}</span>
              <input type="range" min="400" max="900" step="100" value={footerFw} onChange={(e) => setFooterFw(parseInt(e.target.value))} className="w-full cursor-pointer accent-[#D4AF37]" />
            </div>
          </div>
          <div className="mt-3 flex flex-col gap-1">
            <span className="text-[9px] text-zinc-500 uppercase font-bold">Y-Pos: {footerY}px</span>
            <input type="range" min="-150" max="150" step="1" value={footerY} onChange={(e) => setFooterY(parseInt(e.target.value))} className="w-full cursor-pointer accent-[#D4AF37]" />
          </div>
        </div>

        {/* Printer Export Mode */}
        <div className="pb-4">
          <label className="block text-[10px] font-bold tracking-wider text-zinc-400 uppercase mb-2">Printer Export Mode</label>
          <select 
            value={printMode} 
            onChange={(e) => setPrintMode(e.target.value)}
            className="w-full bg-zinc-950 text-white border border-zinc-800 p-2.5 text-xs font-bold rounded-sm focus:outline-none focus:border-[#D4AF37]"
          >
            <option value="digital">Digital Preview (Gold on Black)</option>
            <option value="thermal">Niimbot Thermal (Black on White)</option>
          </select>
          <p className="text-[9px] text-zinc-500 mt-2 leading-relaxed font-light">
            * For Niimbot with Gold Ribbon: Select 'Thermal' before downloading. This forces the design to black text on a white background so the printer knows exactly where to lay the gold ribbon.
          </p>
        </div>

        <button 
          onClick={exportLabel}
          className="w-full bg-[#D4AF37] hover:bg-[#e6c15c] text-black py-4 rounded-sm font-bold uppercase tracking-widest text-xs transition-colors cursor-pointer shadow-lg"
        >
          Download 50x50mm PNG
        </button>
      </div>

      {/* Main Preview Area */}
      <div className="lg:col-span-7 bg-pitch-grid rounded-sm p-8 flex flex-col justify-center items-center relative overflow-hidden min-h-[600px] border border-zinc-800">
        <div 
          ref={previewWrapperRef}
          id="preview-wrapper" 
          className="origin-center scale-[0.7] sm:scale-[0.8] md:scale-90 lg:scale-[0.8] xl:scale-95 transition-transform duration-300 relative shadow-2xl rounded-full"
        >
          <div className="absolute -top-8 left-0 w-full text-center text-[10px] font-bold text-zinc-500 uppercase tracking-widest select-none pointer-events-none">
            Print Label Preview
          </div>

          <div
            ref={exportCanvasRef}
            id="export-canvas"
            className="select-none relative flex flex-col justify-center items-center text-center overflow-hidden transition-colors duration-300"
            style={{
              width: '591px',
              height: '591px',
              borderRadius: '50%',
              backgroundColor: bgColor,
              color: goldColor,
              fontFamily: "'Playfair Display', serif",
              padding: '40px',
            }}
          >
            {/* Brand Name Line 1 */}
            <div 
              className="tracking-[3px] uppercase leading-[1.2]"
              style={{
                fontSize: `${32 * brand1Size}px`,
                fontWeight: brand1Fw,
                transform: `translateY(${brand1Y}px)`,
                marginTop: `${brand1Mt}px`,
                marginBottom: `${brand1Mb}px`,
              }}
            >
              {brand1Text}
            </div>

            {/* Brand Name Line 2 */}
            <div 
              className="tracking-[3px] uppercase leading-[1.2]"
              style={{
                fontSize: `${32 * brand2Size}px`,
                fontWeight: brand2Fw,
                transform: `translateY(${brand2Y}px)`,
                marginTop: `${brand2Mt}px`,
                marginBottom: `${15 + brand2Mb}px`,
              }}
            >
              {brand2Text}
            </div>

            {/* Divider Graphic */}
            <div 
              className="relative flex justify-center items-center h-[2px]"
              style={{
                width: `${120 * dividerSize}px`,
                background: `linear-gradient(90deg, transparent, ${goldColor}, transparent)`,
                transform: `translateY(${dividerY}px)`,
                marginTop: `${15 + dividerMt}px`,
                marginBottom: `${20 + dividerMb}px`,
              }}
            >
              <span 
                className="absolute w-[6px] h-[6px] rotate-45"
                style={{ backgroundColor: goldColor }}
              ></span>
            </div>

            {/* Product Title (Kicker) */}
            <div 
              className="tracking-[4px] uppercase"
              style={{
                fontSize: `${20 * subSize}px`,
                fontWeight: subFw,
                transform: `translateY(${subY}px)`,
                marginTop: `${subMt}px`,
                marginBottom: `${5 + subMb}px`,
              }}
            >
              {subText}
            </div>

            {/* Product Title (Main) */}
            <div 
              className="tracking-[2px] uppercase leading-[1]"
              style={{
                fontSize: `${46 * mainSize}px`,
                fontWeight: mainFw,
                transform: `translateY(${mainY}px)`,
                marginTop: `${mainMt}px`,
                marginBottom: `${10 + mainMb}px`,
              }}
            >
              {mainText}
            </div>

            {/* Brand Logo */}
            <div 
              className="flex justify-center items-center"
              style={{
                transform: `translateY(${logoY}px)`,
                marginTop: `${logoMt}px`,
                marginBottom: `${10 + logoMb}px`,
              }}
            >
              <svg 
                id="display-logo" 
                viewBox="0 0 100 120" 
                fill={goldColor}
                className="transition-[height] duration-200"
                style={{ 
                  height: `${logoSize}px`, 
                  width: 'auto', 
                  display: 'block',
                  stroke: goldColor,
                  strokeWidth: logoStroke,
                  strokeLinejoin: 'round',
                  strokeLinecap: 'round',
                }}
              >
                {/* Left Base */}
                <rect x="5" y="110" width="28" height="3" />
                {/* Right Base */}
                <rect x="67" y="110" width="28" height="3" />
                
                {/* Left Pillar - Left Branch */}
                <polygon points="10,5 15,5 17,55 15,105 10,105 13,55" />
                {/* Left Pillar - Right Branch */}
                <polygon points="28,5 23,5 21,55 23,105 28,105 25,55" />
                
                {/* Right Pillar - Left Branch */}
                <polygon points="72,5 77,5 79,55 77,105 72,105 75,55" />
                {/* Right Pillar - Right Branch */}
                <polygon points="90,5 85,5 83,55 85,105 90,105 87,55" />
                
                {/* Crossbar */}
                <rect x="16" y="54" width="68" height="3" />
              </svg>
            </div>

            {/* Scent / Flavor Profile */}
            <div 
              className="tracking-[1.5px] uppercase"
              style={{
                fontSize: `${16 * scentSize}px`,
                fontWeight: scentFw,
                transform: `translateY(${scentY}px)`,
                marginTop: `${scentMt}px`,
                marginBottom: `${8 + scentMb}px`,
              }}
            >
              {scentText}
            </div>

            {/* Product Type */}
            <div 
              className="tracking-[3px] uppercase"
              style={{
                fontSize: `${24 * typeSize}px`,
                fontWeight: typeFw,
                transform: `translateY(${typeY}px)`,
                marginTop: `${typeMt}px`,
                marginBottom: `${20 + typeMb}px`,
              }}
            >
              {typeText}
            </div>

            {/* Footer Curved Text (HTML/CSS-based for perfect html2canvas export and scaling support) */}
            <div 
              className="absolute top-0 left-0 w-full h-full pointer-events-none overflow-hidden"
              style={{ 
                transform: `translateY(${footerY}px)`,
              }}
            >
              {renderFooterText()}
            </div>

          </div>
        </div>
      </div>
    </div>
  );
}
