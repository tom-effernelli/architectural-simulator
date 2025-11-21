import React, { useState, useMemo } from 'react';

// --- MATERIALS DATA ---
const MATERIALS_DB = [
  {
    id: 'bio-exp',
    name: 'Exp. Bioplastic',
    description: 'Translucent elastic polymer',
    cardColor: 'border-l-cyan-400 bg-cyan-50/50 hover:bg-cyan-50',
    textureClass: 'bg-cyan-100/50 border-cyan-300 backdrop-blur-sm',
    properties: {
      transmittance: 0.85,
      insulation: 1.2,
      weight: 15,
      flexibility: 90,
      acoustic: 12,
      carbon: 5.5
    }
  },
  {
    id: 'aerogel',
    name: 'Aerogel Panel',
    description: 'High-performance insulation',
    cardColor: 'border-l-indigo-300 bg-indigo-50/50 hover:bg-indigo-50',
    textureClass: 'bg-indigo-100/30 border-indigo-200 backdrop-blur-md',
    properties: {
      transmittance: 0.70,
      insulation: 6.0,
      weight: 2,
      flexibility: 10,
      acoustic: 15,
      carbon: 45.0
    }
  },
  {
    id: 'ciment-light',
    name: 'Lightweight Concrete',
    description: 'Porous grey matrix',
    cardColor: 'border-l-gray-500 bg-gray-100/50 hover:bg-gray-100',
    textureClass: 'bg-gray-300 border-gray-400 bg-[url("data:image/svg+xml,%3Csvg viewBox=\'0 0 200 200\' xmlns=\'http://www.w3.org/2000/svg\'%3E%3Cfilter id=\'noiseFilter\'%3E%3CfeTurbulence type=\'fractalNoise\' baseFrequency=\'0.65\' numOctaves=\'3\' stitchTiles=\'stitch\'/%3E%3C/filter%3E%3Crect width=\'100%25\' height=\'100%25\' filter=\'url(%23noiseFilter)\' opacity=\'0.4\'/%3E%3C/svg%3E")]',
    properties: {
      transmittance: 0.0,
      insulation: 2.5,
      weight: 45,
      flexibility: 5,
      acoustic: 45,
      carbon: 12.0
    }
  },
  {
    id: 'hempcrete',
    name: 'Hemp Concrete',
    description: 'Bio-composite thermal block',
    cardColor: 'border-l-green-600 bg-green-50/50 hover:bg-green-50',
    textureClass: 'bg-[#E3DCC8] border-[#A89F91] bg-[url("data:image/svg+xml,%3Csvg viewBox=\'0 0 200 200\' xmlns=\'http://www.w3.org/2000/svg\'%3E%3Cfilter id=\'noiseFilter\'%3E%3CfeTurbulence type=\'fractalNoise\' baseFrequency=\'0.65\' numOctaves=\'3\' stitchTiles=\'stitch\'/%3E%3C/filter%3E%3Crect width=\'100%25\' height=\'100%25\' filter=\'url(%23noiseFilter)\' opacity=\'0.2\'/%3E%3C/svg%3E")]',
    properties: {
      transmittance: 0.0,
      insulation: 3.5,
      weight: 18,
      flexibility: 10,
      acoustic: 40,
      carbon: -25.0
    }
  },
  {
    id: 'verre-dv',
    name: 'Double Glazing',
    description: 'Standard insulating glass',
    cardColor: 'border-l-blue-400 bg-blue-50/50 hover:bg-blue-50',
    textureClass: 'bg-blue-50/60 border-blue-200 backdrop-blur-[1px]',
    properties: {
      transmittance: 0.92,
      insulation: 3.0,
      weight: 30,
      flexibility: 0,
      acoustic: 32,
      carbon: 25.0
    }
  },
  {
    id: 'polycarb',
    name: 'Recycled Polycarb',
    description: 'Multi-wall durable plastic',
    cardColor: 'border-l-pink-400 bg-pink-50/50 hover:bg-pink-50',
    textureClass: 'bg-pink-100/40 border-pink-300 bg-[linear-gradient(45deg,transparent_25%,rgba(255,255,255,0.5)_50%,transparent_75%)] bg-[length:10px_10px]',
    properties: {
      transmittance: 0.60,
      insulation: 1.8,
      weight: 4,
      flexibility: 60,
      acoustic: 20,
      carbon: 8.0
    }
  },
  {
    id: 'bois-lam',
    name: 'CLT Wood',
    description: 'Cross Laminated Timber',
    cardColor: 'border-l-amber-600 bg-amber-50/50 hover:bg-amber-50',
    textureClass: 'bg-[#D2B48C] border-[#8B4513] bg-[linear-gradient(90deg,rgba(0,0,0,0.05)_1px,transparent_1px),linear-gradient(rgba(0,0,0,0.05)_1px,transparent_1px)] bg-[length:4px_100%,100%_20px]',
    properties: {
      transmittance: 0.0,
      insulation: 4.5,
      weight: 25,
      flexibility: 30,
      acoustic: 28,
      carbon: -15.0
    }
  },
  {
    id: 'acier-corten',
    name: 'Corten Steel',
    description: 'Weathering steel alloy',
    cardColor: 'border-l-orange-800 bg-orange-50/50 hover:bg-orange-50',
    textureClass: 'bg-[#A0522D] border-[#800000]',
    properties: {
      transmittance: 0.0,
      insulation: 0.1,
      weight: 120,
      flexibility: 15,
      acoustic: 55,
      carbon: 85.0
    }
  }
];

// --- UI COMPONENTS ---

const MetricCard = ({ label, value, unit, color, max = 100 }) => {
  const displayPercentage = Math.min(100, Math.max(0, (Math.abs(value) / max) * 100));
  
  return (
    <div className="bg-white border border-gray-200 p-3 rounded text-sm shadow-sm">
      <div className="flex justify-between items-baseline mb-1.5">
        <span className="text-gray-500 font-medium uppercase text-xs tracking-tight">{label}</span>
        <div className="text-gray-900 font-bold">
            {typeof value === 'number' && !Number.isInteger(value) ? value.toFixed(1) : value} 
            <span className="text-gray-400 text-xs ml-1">{unit}</span>
        </div>
      </div>

      <div className="w-full h-1.5 bg-gray-100 rounded-sm overflow-hidden">
        <div 
          className={`h-full ${color} transition-all duration-500`} 
          style={{ width: `${displayPercentage}%` }}
        />
      </div>
    </div>
  );
};

// --- MAIN APP ---

export default function MaterialArchitect() {
  const [stack, setStack] = useState([]);

  // Physics calculations
  const stats = useMemo(() => {
    if (stack.length === 0) return { trans: 0, insul: 0, weight: 0, flex: 0, acoustic: 0, carbon: 0 };

    let totalTransmittance = 1;
    let totalInsulation = 0;
    let totalWeight = 0;
    let totalFlexibility = 0;
    let totalAcoustic = 0;
    let totalCarbon = 0;
    let opaqueLayerFound = false;

    stack.forEach(item => {
      // Optics
      if (!opaqueLayerFound) {
        totalTransmittance *= item.properties.transmittance;
        if (item.properties.transmittance < 0.01) opaqueLayerFound = true;
      } else {
        totalTransmittance = 0;
      }
      
      // Physics
      totalInsulation += item.properties.insulation;
      totalWeight += item.properties.weight;
      totalFlexibility += item.properties.flexibility;
      totalAcoustic += item.properties.acoustic;
      totalCarbon += item.properties.carbon;
    });

    return {
      trans: Math.round(totalTransmittance * 100),
      insul: totalInsulation,
      weight: totalWeight,
      flex: Math.round(totalFlexibility / stack.length),
      acoustic: totalAcoustic,
      carbon: totalCarbon
    };
  }, [stack]);

  const addToStack = (material) => {
    const newLayer = { ...material, uid: Math.random().toString(36).substr(2, 9) };
    setStack([...stack, newLayer]); 
  };

  const removeLayer = (uid) => {
    setStack(stack.filter(l => l.uid !== uid));
  };

  const moveLayer = (index, direction) => {
    const newStack = [...stack];
    if (direction === 'right' && index < newStack.length - 1) {
      [newStack[index], newStack[index + 1]] = [newStack[index + 1], newStack[index]];
    } else if (direction === 'left' && index > 0) {
      [newStack[index], newStack[index - 1]] = [newStack[index - 1], newStack[index]];
    }
    setStack(newStack);
  };

  return (
    <div className="flex flex-col h-screen bg-gray-50 text-gray-800 font-sans text-sm overflow-hidden rendering-pixelated">
      
      {/* Header */}
      <header className="h-12 border-b border-gray-200 bg-white flex items-center justify-between px-6 z-50 shadow-sm">
        <div className="flex items-center gap-2">
            <div className="w-3 h-3 bg-gray-900 rounded-sm"></div>
            <h1 className="text-base font-bold text-gray-900 tracking-tight">Architecture <span className="text-gray-400 font-normal">Prototyping</span></h1>
        </div>
        <button 
            onClick={() => setStack([])} 
            className="text-xs font-medium text-gray-500 hover:text-gray-900 border border-gray-200 hover:border-gray-400 px-3 py-1 rounded transition-colors bg-gray-50"
        >
            Clear All
        </button>
      </header>

      {/* Main Workspace */}
      <main className="flex-1 grid grid-cols-12 overflow-hidden relative">

        {/* --- COL 1 : MATERIALS LIBRARY --- */}
        <aside className="col-span-3 border-r border-gray-200 bg-white flex flex-col relative z-10 overflow-hidden">
          <div className="p-4 border-b border-gray-100 bg-white font-bold text-xs uppercase text-gray-400 tracking-wider">
            Available Materials
          </div>
          
          <div className="flex-1 overflow-y-auto p-3 space-y-2 custom-scrollbar">
            {MATERIALS_DB.map((mat) => (
              <div 
                key={mat.id}
                onClick={() => addToStack(mat)}
                className={`group border border-gray-200 border-l-4 hover:shadow-md transition-all cursor-pointer rounded-r-md p-3 ${mat.cardColor}`}
              >
                <div className="flex justify-between items-start mb-1">
                  <h3 className="text-sm font-bold text-gray-800">{mat.name}</h3>
                </div>
                <p className="text-xs text-gray-500">{mat.description}</p>
              </div>
            ))}
          </div>
        </aside>

        {/* --- COL 2 : HORIZONTAL SANDBOX --- */}
        <section className="col-span-6 relative flex flex-col bg-gray-100 overflow-hidden">
          
          {/* Sandbox Area */}
          <div className="flex-1 flex items-center justify-center p-10 overflow-x-auto custom-scrollbar">
            
            {/* The Stack */}
            <div className="flex items-stretch h-64 bg-white shadow-2xl ring-1 ring-gray-900/5 rounded-sm overflow-hidden min-w-[50px]">
                {stack.length === 0 && (
                    <div className="flex items-center justify-center w-64 border-2 border-dashed border-gray-300 rounded bg-gray-50 text-gray-400 text-xs text-center p-4">
                        Click on materials on the left to build the wall.
                    </div>
                )}
                
                {stack.map((layer, index) => (
                  <div 
                    key={layer.uid}
                    className={`group relative w-16 h-full border-y border-r first:border-l border-gray-900/10 ${layer.textureClass} transition-all hover:w-20 hover:brightness-105`}
                  >
                    {/* Tooltip & Controls */}
                    <div className="absolute inset-0 bg-white/90 opacity-0 group-hover:opacity-100 flex flex-col items-center justify-center gap-2 transition-opacity z-10 border-x border-blue-500">
                        <span className="text-[10px] font-bold text-gray-900 text-center leading-tight px-1">{layer.name}</span>
                        
                        <div className="flex gap-1">
                            <button onClick={(e) => { e.stopPropagation(); moveLayer(index, 'left'); }} className="w-5 h-5 flex items-center justify-center text-gray-500 hover:text-blue-600 hover:bg-blue-50 rounded" disabled={index === 0}>←</button>
                            <button onClick={(e) => { e.stopPropagation(); moveLayer(index, 'right'); }} className="w-5 h-5 flex items-center justify-center text-gray-500 hover:text-blue-600 hover:bg-blue-50 rounded" disabled={index === stack.length -1}>→</button>
                        </div>
                        <button onClick={(e) => { e.stopPropagation(); removeLayer(layer.uid); }} className="text-[10px] text-red-500 hover:bg-red-50 px-2 py-0.5 rounded font-medium">Del.</button>
                    </div>
                  </div>
                ))}
            </div>

          </div>
        </section>

        {/* --- COL 3 : ANALYSIS --- */}
        <aside className="col-span-3 bg-white border-l border-gray-200 flex flex-col z-10 shadow-[-5px_0_15px_-5px_rgba(0,0,0,0.05)] overflow-hidden">
          <div className="p-4 border-b border-gray-100 bg-white font-bold text-xs uppercase text-gray-400 tracking-wider">
            Calculated Properties
          </div>

          <div className="p-4 space-y-4 flex-1 overflow-y-auto custom-scrollbar">
            <MetricCard 
              label="Light Transmittance" 
              value={stats.trans} 
              unit="%" 
              color="bg-yellow-400" 
            />
            
            <MetricCard 
              label="Thermal Resistance (R)" 
              value={stats.insul} 
              unit="m²·K/W" 
              color="bg-red-500" 
              max={8}
            />

            <MetricCard 
              label="Acoustic Insulation" 
              value={stats.acoustic} 
              unit="dB" 
              color="bg-purple-500" 
              max={120}
            />

            <MetricCard 
              label="Carbon Footprint" 
              value={stats.carbon} 
              unit="kg CO₂e" 
              color={stats.carbon > 0 ? "bg-gray-600" : "bg-green-500"} 
              max={200}
            />
            
            <MetricCard 
              label="Total Weight" 
              value={stats.weight} 
              unit="kg/m²" 
              color="bg-blue-900" 
              max={250}
            />
            
            <MetricCard 
              label="Avg. Flexibility" 
              value={stats.flex} 
              unit="%" 
              color="bg-emerald-500" 
            />

          </div>
          
          <div className="p-4 mt-auto bg-gray-50 border-t border-gray-100 text-[10px] text-gray-400 leading-relaxed">
            <strong>Usage Note:</strong> Adding porous materials improves acoustics but may reduce structural strength. Bioplastics offer negative carbon balance (storage).
          </div>
        </aside>
      </main>

      {/* Footer */}
      <footer className="h-10 border-t border-gray-200 bg-white flex items-center justify-center px-6 z-50 shadow-sm">
        <p className="text-xs text-gray-500">
          Created by Benjamin Le Fustec, Alessandro Malaguzzi & Tom Effernelli for the ATHENS week at ETSAM
        </p>
      </footer>
    </div>
  );
}