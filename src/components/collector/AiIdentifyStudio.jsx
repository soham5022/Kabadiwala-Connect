import React, { useState, useEffect } from 'react';
import { useApp } from '../../context/AppContext';
import { 
  Camera, 
  UploadCloud, 
  Cpu, 
  Sparkles, 
  CheckCircle2, 
  AlertTriangle, 
  Edit3, 
  Scale, 
  ArrowRight, 
  ShieldAlert, 
  RotateCcw,
  Sliders,
  Layers,
  HelpCircle,
  Check,
  ChevronRight
} from 'lucide-react';
import { AI_PRESETS, MANUAL_CATEGORIES } from '../../data/aiCategories';

export const AiIdentifyStudio = () => {
  const { 
    currentScan, 
    setCurrentScan, 
    scanWeight, 
    setScanWeight, 
    setActiveTab, 
    showToast 
  } = useApp();

  const [isScanning, setIsScanning] = useState(false);
  const [scanStep, setScanStep] = useState(0); // 0: Idle/Uploaded, 1: Scanning, 2: Complete
  const [isEditingWeight, setIsEditingWeight] = useState(false);
  const [isManualOverride, setIsManualOverride] = useState(false);
  const [customItemName, setCustomItemName] = useState('');
  const [uploadedImageUrl, setUploadedImageUrl] = useState(null);

  // Trigger simulated AI inference
  const triggerAiInference = (preset) => {
    setCurrentScan(preset);
    setIsScanning(true);
    setScanStep(1);
    setIsManualOverride(false);
    setIsEditingWeight(false);

    // Simulate multi-stage neural network tensor inference
    setTimeout(() => {
      setIsScanning(false);
      setScanStep(2);
      if (preset.estimatedWeight) {
        setScanWeight(preset.estimatedWeight);
      }
      if (preset.isError) {
        showToast(preset.errorMessage, 'warning');
      } else {
        showToast(`AI Identified: ${preset.detectedItem} (${preset.confidence}% confidence)`, 'success');
      }
    }, 1800);
  };

  // Handle local file upload
  const handleFileUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      const url = URL.createObjectURL(file);
      setUploadedImageUrl(url);
      setCurrentScan({ image: url, isError: true, errorMessage: 'Choose a category for your photo. Prices are examples until a recycler confirms.' })
      setScanStep(2)
    }
  };

  // Set initial state on mount if needed
  useEffect(() => {
    if (currentScan && scanStep === 0) {
      setScanStep(2);
      if (currentScan.estimatedWeight) {
        setScanWeight(currentScan.estimatedWeight);
      }
    }
  }, []);

  const handleManualSelect = (cat) => {
    const customPreset = {
      id: `manual-${cat.id}`,
      name: cat.name,
      detectedItem: cat.name,
      category: cat.cat,
      eprCode: 'MANUAL_ENTRY_EPR',
      materialBreakdown: [
        { name: 'Primary Electronic Components', percent: 60, color: 'bg-emerald-500' },
        { name: 'Structural Casing / Metal', percent: 40, color: 'bg-slate-500' },
      ],
      confidence: 100, // Manually verified
      estimatedWeight: cat.defaultWeight,
      minRatePerKg: Math.round(cat.avgRate * 0.85),
      maxRatePerKg: Math.round(cat.avgRate * 1.15),
      estimatedValMin: Math.round(cat.avgRate * 0.85 * cat.defaultWeight),
      estimatedValMax: Math.round(cat.avgRate * 1.15 * cat.defaultWeight),
      bestOfferRecycler: 'GreenCycle Recycling Pvt. Ltd.',
      bestOfferAmount: Math.round(cat.avgRate * cat.defaultWeight),
      hazardousMaterials: ['Standard E-Waste Handling Required'],
      recyclabilityRating: 'Standard (80%)',
      image: 'https://images.unsplash.com/photo-1581092160607-ee22621dd758?w=600&auto=format&fit=crop&q=80',
      description: 'Manually categorized e-waste item.'
    };
    if (uploadedImageUrl) customPreset.image = uploadedImageUrl
    setCurrentScan(customPreset);
    setScanWeight(cat.defaultWeight);
    setIsManualOverride(false);
    showToast(`Categorized manually as ${cat.name}`, 'info');
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 bg-white p-5 rounded-2xl border border-slate-200 shadow-sm">
        <div>
          <span className="text-[10px] font-bold text-emerald-700 uppercase tracking-wider bg-emerald-50 px-2 py-0.5 rounded">
            SIH Problem Statement 26229 • Core AI Module
          </span>
          <h1 className="text-xl sm:text-2xl font-display font-extrabold text-slate-900 mt-1">
            AI E-Waste Identification Studio
          </h1>
          <p className="text-xs text-slate-500">
            Automated material classification, weight estimation & hazardous substance detection
          </p>
        </div>

        <button
          onClick={() => triggerAiInference(AI_PRESETS[0])}
          className="flex items-center gap-1.5 bg-emerald-100 hover:bg-emerald-200 text-emerald-800 px-3 py-1.5 rounded-xl text-xs font-bold transition-colors"
        >
          <RotateCcw size={13} />
          <span>Reset Sample Demo</span>
        </button>
      </div>

      {/* Preset Fast Switcher for Hackathon Presentation */}
      <div className="bg-slate-100 p-3.5 rounded-2xl border border-slate-200 space-y-2">
        <div className="flex items-center justify-between">
          <span className="text-[11px] font-bold text-slate-700 flex items-center gap-1.5">
            <Sparkles size={13} className="text-amber-500" />
            <span>Select Sample Image for Instant Jury Demo:</span>
          </span>
          <span className="text-[10px] text-slate-500 font-medium">1-Click Test Runs</span>
        </div>

        <div className="flex items-center gap-2 overflow-x-auto pb-1">
          {AI_PRESETS.map((preset) => (
            <button
              key={preset.id}
              onClick={() => triggerAiInference(preset)}
              className={`shrink-0 flex items-center gap-2 px-3 py-1.5 rounded-xl text-xs font-semibold transition-all border ${
                currentScan?.id === preset.id
                  ? 'bg-emerald-700 text-white border-emerald-800 shadow-sm'
                  : 'bg-white text-slate-700 hover:bg-slate-50 border-slate-200'
              }`}
            >
              <img 
                src={preset.image} 
                alt="" 
                className="w-5 h-5 rounded-md object-cover" 
              />
              <span>{preset.name}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Main Grid: Upload & Visual Scanner Area + Detection Details */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left Column: Image Scanner & Camera Box (5 cols) */}
        <div className="lg:col-span-5 space-y-4">
          <div className="bg-white rounded-2xl p-4 border border-slate-200 shadow-civic space-y-4">
            <div className="flex items-center justify-between text-xs font-bold text-slate-700">
              <span className="flex items-center gap-1.5">
                <Camera size={16} className="text-emerald-700" />
                <span>Input Image Feed</span>
              </span>
              <span className="text-[10px] text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded font-mono">
                CNN v2.4 (MobileNet-V3)
              </span>
            </div>

            {/* Visual Viewport with Scanning Laser Beam */}
            <div className="relative aspect-square w-full rounded-xl overflow-hidden bg-slate-950 border-2 border-slate-800 flex items-center justify-center group shadow-inner">
              {currentScan?.image ? (
                <img
                  src={uploadedImageUrl || currentScan.image}
                  alt="Scanned E-Waste"
                  className={`w-full h-full object-cover transition-opacity duration-300 ${
                    isScanning ? 'opacity-70 scale-105' : 'opacity-95'
                  }`}
                />
              ) : (
                <div className="text-center p-6 text-slate-400">
                  <UploadCloud size={48} className="mx-auto text-slate-500 mb-2" />
                  <p className="text-xs font-medium">No image loaded</p>
                </div>
              )}

              {/* Scanning Laser Beam Effect */}
              {isScanning && (
                <>
                  <div className="scanner-laser" />
                  <div className="absolute inset-0 scanner-grid opacity-30" />
                  <div className="absolute inset-0 flex flex-col items-center justify-center bg-slate-950/40 backdrop-blur-[2px] text-white">
                    <div className="w-12 h-12 rounded-full border-2 border-emerald-400 border-t-transparent animate-spin mb-2" />
                    <p className="text-xs font-bold tracking-wider uppercase text-emerald-300">
                      Analyzing Image…
                    </p>
                    <p className="text-[10px] text-slate-300 font-mono mt-0.5">
                      Extracting PCB / Material Traces
                    </p>
                  </div>
                </>
              )}

              {/* Bounding Box Simulation */}
              {!isScanning && currentScan && !currentScan.isError && (
                <div className="absolute inset-6 border-2 border-emerald-400/80 rounded-lg pointer-events-none flex flex-col justify-between p-2 shadow-[0_0_15px_rgba(34,197,94,0.3)]">
                  <div className="flex justify-between items-center text-[10px] font-mono text-emerald-300 bg-slate-900/80 px-2 py-0.5 rounded w-max">
                    <span>{currentScan.detectedItem} [{currentScan.confidence}%]</span>
                  </div>
                  <div className="flex justify-end">
                    <span className="text-[9px] font-mono text-emerald-300 bg-slate-900/80 px-1.5 py-0.5 rounded">
                      Est. {scanWeight} kg
                    </span>
                  </div>
                </div>
              )}
            </div>

            {/* Upload Buttons */}
            <div className="grid grid-cols-2 gap-2">
              <label className="flex items-center justify-center gap-1.5 px-3 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs font-bold cursor-pointer transition-colors border border-slate-200">
                <UploadCloud size={15} />
                <span>Upload Photo</span>
                <input 
                  type="file" 
                  accept="image/*" 
                  className="hidden" 
                  onChange={handleFileUpload} 
                />
              </label>

              <button
                onClick={() => {
                  triggerAiInference(AI_PRESETS[1]);
                  showToast('Camera capture simulated: Mobile Phones batch', 'info');
                }}
                className="flex items-center justify-center gap-1.5 px-3 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold transition-colors shadow-sm"
              >
                <Camera size={15} />
                <span>Capture Photo</span>
              </button>
            </div>
          </div>
        </div>

        {/* Right Column: AI Results, Material Breakdown & Weight Adjuster (7 cols) */}
        <div className="lg:col-span-7 space-y-4">
          {/* Error State: Poor Image / Unrecognized */}
          {currentScan?.isError ? (
            <div className="bg-amber-50 border border-amber-300 rounded-2xl p-6 text-amber-950 space-y-4 shadow-sm">
              <div className="flex items-start gap-3">
                <div className="p-2 rounded-xl bg-amber-200 text-amber-900">
                  <AlertTriangle size={24} />
                </div>
                <div>
                  <h3 className="text-base font-display font-bold">
                    {currentScan.errorType === 'POOR_IMAGE' ? 'Low Image Quality Detected' : 'Unable to Confidently Identify Item'}
                  </h3>
                  <p className="text-xs text-amber-800 mt-1 leading-relaxed">
                    {currentScan.errorMessage}
                  </p>
                </div>
              </div>

              {/* Manual Category Fallback Picker */}
              <div className="bg-white p-4 rounded-xl border border-amber-200 space-y-3">
                <p className="text-xs font-bold text-slate-800">
                  Please select the category manually from common e-waste types:
                </p>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                  {MANUAL_CATEGORIES.map((cat) => (
                    <button
                      key={cat.id}
                      onClick={() => handleManualSelect(cat)}
                      className="p-2.5 rounded-lg text-left bg-slate-50 hover:bg-emerald-50 hover:border-emerald-300 border border-slate-200 text-xs transition-colors"
                    >
                      <p className="font-bold text-slate-800 line-clamp-1">{cat.name}</p>
                      <p className="text-[10px] text-emerald-700 font-semibold">₹{cat.avgRate}/kg avg</p>
                    </button>
                  ))}
                </div>
              </div>
            </div>
          ) : (
            /* Successful AI Identification Result Card */
            <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-civic space-y-5">
              <div className="flex items-center justify-between border-b border-slate-100 pb-4">
                <div>
                  <div className="flex items-center gap-2">
                    <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse" />
                    <h3 className="font-display font-extrabold text-lg text-slate-900">
                      AI Identification Result
                    </h3>
                  </div>
                  <p className="text-xs text-slate-500">
                    Model inference confidence score: <strong className="text-emerald-700">{currentScan?.confidence}% High Match</strong>
                  </p>
                </div>

                <span className="bg-emerald-100 text-emerald-800 font-mono text-xs font-bold px-2.5 py-1 rounded-full border border-emerald-200">
                  {currentScan?.eprCode}
                </span>
              </div>

              {/* Key Classification Attributes */}
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 text-xs">
                <div className="bg-slate-50 p-3 rounded-xl border border-slate-200">
                  <span className="text-[10px] text-slate-400 uppercase font-semibold">Detected Item</span>
                  <p className="font-extrabold text-slate-900 text-sm mt-0.5">{currentScan?.detectedItem}</p>
                </div>

                <div className="bg-slate-50 p-3 rounded-xl border border-slate-200">
                  <span className="text-[10px] text-slate-400 uppercase font-semibold">EPR Category</span>
                  <p className="font-bold text-slate-800 text-xs mt-0.5 line-clamp-1">{currentScan?.category}</p>
                </div>

                <div className="bg-slate-50 p-3 rounded-xl border border-slate-200 col-span-2 sm:col-span-1">
                  <span className="text-[10px] text-slate-400 uppercase font-semibold">AI Confidence</span>
                  <div className="flex items-center gap-1.5 mt-0.5">
                    <span className="font-extrabold text-emerald-700 text-sm">{currentScan?.confidence}%</span>
                    <span className="text-[10px] text-emerald-600 bg-emerald-100 px-1.5 py-0.2 rounded font-bold">Reliable</span>
                  </div>
                </div>
              </div>

              {/* Weight Section (With Explicit Notice that weight is editable) */}
              <div className="bg-emerald-50/60 border border-emerald-200 rounded-xl p-4 space-y-2">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2 text-xs font-bold text-emerald-950">
                    <Scale size={16} className="text-emerald-700" />
                    <span>Estimated Weight:</span>
                    <span className="text-lg font-extrabold text-emerald-800">{scanWeight} kg</span>
                  </div>

                  <button
                    onClick={() => setIsEditingWeight(!isEditingWeight)}
                    className="flex items-center gap-1 text-xs font-bold text-emerald-800 bg-white hover:bg-emerald-100 border border-emerald-300 px-2.5 py-1 rounded-lg transition-colors shadow-sm"
                  >
                    <Edit3 size={12} />
                    <span>{isEditingWeight ? 'Done Editing' : 'Edit Weight'}</span>
                  </button>
                </div>

                {isEditingWeight && (
                  <div className="pt-2 border-t border-emerald-200/60 space-y-2 animate-in fade-in duration-150">
                    <div className="flex items-center gap-3">
                      <input
                        type="range"
                        min="0.1"
                        max="20"
                        step="0.1"
                        value={scanWeight}
                        onChange={(e) => setScanWeight(parseFloat(e.target.value))}
                        className="w-full accent-emerald-700 cursor-pointer"
                      />
                      <span className="font-bold text-xs bg-white px-2 py-1 rounded border border-emerald-300 text-slate-800 shrink-0">
                        {scanWeight} kg
                      </span>
                    </div>
                    <div className="flex gap-2">
                      {[0.5, 1.2, 2.4, 4.5, 8.0].map((w) => (
                        <button
                          key={w}
                          onClick={() => setScanWeight(w)}
                          className={`text-[10px] px-2 py-0.5 rounded font-medium border ${
                            scanWeight === w 
                              ? 'bg-emerald-700 text-white border-emerald-800 font-bold' 
                              : 'bg-white text-slate-700 border-emerald-200 hover:bg-emerald-100'
                          }`}
                        >
                          {w} kg
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                <p className="text-[11px] text-emerald-900 font-medium italic">
                  * Estimated weight — user can edit before final transaction on scale.
                </p>
              </div>

              {/* Material Composition Breakdown */}
              <div className="space-y-2">
                <div className="flex items-center justify-between text-xs font-bold text-slate-800">
                  <span className="flex items-center gap-1.5">
                    <Layers size={14} className="text-slate-600" />
                    <span>Detected Material Breakdown</span>
                  </span>
                  <span className="text-[10px] text-slate-500 font-normal">Recyclability: {currentScan?.recyclabilityRating}</span>
                </div>

                <div className="space-y-2 pt-1">
                  {currentScan?.materialBreakdown?.map((mat, idx) => (
                    <div key={idx} className="space-y-1">
                      <div className="flex justify-between text-xs text-slate-700 font-medium">
                        <span>{mat.name}</span>
                        <span className="font-bold text-slate-900">{mat.percent}%</span>
                      </div>
                      <div className="w-full bg-slate-100 rounded-full h-2 overflow-hidden">
                        <div 
                          className={`h-full rounded-full ${mat.color}`} 
                          style={{ width: `${mat.percent}%` }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Hazardous Substance Alert Box */}
              {currentScan?.hazardousMaterials && (
                <div className="bg-slate-50 p-3 rounded-xl border border-slate-200 flex items-start gap-2.5 text-xs text-slate-600">
                  <ShieldAlert size={16} className="text-amber-600 shrink-0 mt-0.5" />
                  <div>
                    <span className="font-bold text-slate-800">Hazardous Elements Present: </span>
                    <span>{currentScan.hazardousMaterials.join(', ')}. Requires specialized de-manufacturing.</span>
                  </div>
                </div>
              )}

              {/* Confirmation and Navigation to Value Estimation */}
              <div className="pt-3 border-t border-slate-100 flex flex-col sm:flex-row items-center justify-between gap-3">
                <div className="flex items-center gap-2 w-full sm:w-auto">
                  <span className="text-xs text-slate-600 font-medium">Is identification correct?</span>
                  <button 
                    onClick={() => showToast('Item identification confirmed!', 'success')}
                    className="flex items-center gap-1 bg-emerald-50 hover:bg-emerald-100 text-emerald-800 border border-emerald-200 px-2.5 py-1 rounded-lg text-xs font-bold transition-colors"
                  >
                    <Check size={13} />
                    <span>Yes</span>
                  </button>
                  <button 
                    onClick={() => setIsManualOverride(true)}
                    className="flex items-center gap-1 bg-slate-100 hover:bg-slate-200 text-slate-700 border border-slate-200 px-2.5 py-1 rounded-lg text-xs font-bold transition-colors"
                  >
                    <Edit3 size={13} />
                    <span>Edit</span>
                  </button>
                </div>

                <button
                  onClick={() => setActiveTab('estimate')}
                  className="w-full sm:w-auto flex items-center justify-center gap-2 bg-emerald-700 hover:bg-emerald-800 text-white px-6 py-2.5 rounded-xl font-bold text-xs shadow-md shadow-emerald-700/20 transition-all hover:scale-[1.02] active:scale-[0.98]"
                >
                  <span>Continue to Value Estimation</span>
                  <ArrowRight size={15} />
                </button>
              </div>

              {/* Manual Category Override Box if clicked Edit */}
              {isManualOverride && (
                <div className="bg-slate-50 p-4 rounded-xl border border-slate-300 space-y-2 mt-2 animate-in fade-in">
                  <p className="text-xs font-bold text-slate-800">Select alternative category:</p>
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                    {MANUAL_CATEGORIES.map((cat) => (
                      <button
                        key={cat.id}
                        onClick={() => handleManualSelect(cat)}
                        className="p-2 rounded bg-white hover:bg-emerald-50 text-left border border-slate-200 text-xs font-medium text-slate-700 hover:border-emerald-300"
                      >
                        {cat.name}
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
