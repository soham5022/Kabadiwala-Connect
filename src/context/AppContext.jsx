import React, { createContext, useContext, useState, useEffect } from 'react';
import { INITIAL_TRANSACTIONS, AUTHORIZED_RECYCLERS, INCOMING_RECYCLER_REQUESTS, MOCK_USER_PROFILE } from '../data/sampleData';
import { AI_PRESETS } from '../data/aiCategories';

const AppContext = createContext(null);

export const AppProvider = ({ children }) => {
  // Global View / Role state: 'landing', 'collector', 'recycler', 'admin'
  const [currentRole, setCurrentRole] = useState('collector');
  const [activeTab, setActiveTab] = useState('dashboard');
  const [lang, setLang] = useState('en'); // 'en' or 'hi'

  // Transactions State
  const [transactions, setTransactions] = useState(() => {
    const saved = localStorage.getItem('kc_transactions');
    return saved ? JSON.parse(saved) : INITIAL_TRANSACTIONS;
  });

  // User Profile
  const [userProfile, setUserProfile] = useState(() => {
    const saved = localStorage.getItem('kc_user_profile');
    return saved ? JSON.parse(saved) : MOCK_USER_PROFILE;
  });

  // Recyclers List
  const [recyclers] = useState(AUTHORIZED_RECYCLERS);

  // Incoming Requests for Recycler Portal
  const [incomingRequests, setIncomingRequests] = useState(() => {
    const saved = localStorage.getItem('kc_incoming_requests');
    return saved ? JSON.parse(saved) : INCOMING_RECYCLER_REQUESTS;
  });

  // Active Identification / Valuation Flow State
  const [currentScan, setCurrentScan] = useState(AI_PRESETS[0]); // Default Laptop preset
  const [scanWeight, setScanWeight] = useState(2.4);
  const [selectedRecycler, setSelectedRecycler] = useState(AUTHORIZED_RECYCLERS[0]);
  const [activeTransaction, setActiveTransaction] = useState(null);

  // Low Connectivity / Offline Simulation (USP)
  const [isOffline, setIsOffline] = useState(false);
  const [offlineQueue, setOfflineQueue] = useState(() => {
    const saved = localStorage.getItem('kc_offline_queue');
    return saved ? JSON.parse(saved) : [
      { id: 'OFF-01', item: 'Old CRT Monitor', weight: 4.5, estValue: 480, timestamp: '1 hour ago' },
      { id: 'OFF-02', item: 'Feature Phone PCBs (2 units)', weight: 0.4, estValue: 150, timestamp: '2 hours ago' },
      { id: 'OFF-03', item: 'Copper Motor Coil', weight: 1.8, estValue: 360, timestamp: '3 hours ago' },
    ];
  });

  // Receipt Modal State
  const [receiptModalTx, setReceiptModalTx] = useState(null);

  // Toast Notification
  const [toast, setToast] = useState(null);

  const showToast = (message, type = 'success') => {
    setToast({ message, type });
    setTimeout(() => {
      setToast(null);
    }, 4000);
  };

  // Sync to local storage
  useEffect(() => {
    localStorage.setItem('kc_transactions', JSON.stringify(transactions));
  }, [transactions]);

  useEffect(() => {
    localStorage.setItem('kc_offline_queue', JSON.stringify(offlineQueue));
  }, [offlineQueue]);

  useEffect(() => {
    localStorage.setItem('kc_incoming_requests', JSON.stringify(incomingRequests));
  }, [incomingRequests]);

  // Complete a new transaction
  const completeTransaction = (offerAmount, chosenRecycler, itemData, weight) => {
    const newTxId = `KC-2026-000${Math.floor(185 + Math.random() * 800)}`;
    const newTx = {
      id: newTxId,
      date: new Date().toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' }),
      item: itemData?.detectedItem || 'E-Waste Item',
      category: itemData?.category || 'IT Equipment',
      material: itemData?.materialBreakdown ? itemData.materialBreakdown.map(m => m.name.split(' ')[0]).join(' / ') : 'Mixed Scrap',
      weight: parseFloat(weight) || 2.4,
      finalAmount: parseInt(offerAmount) || 450,
      recycler: chosenRecycler?.name || 'GreenCycle Recycling Pvt. Ltd.',
      recyclerLocality: chosenRecycler?.locality || 'Thane (W)',
      status: 'Scheduled',
      statusStep: 3,
      pickupType: chosenRecycler?.pickupAvailable ? 'Recycler Pickup' : 'Self Drop-off',
      paymentMode: 'Instant UPI',
      collectorName: userProfile.name,
      collectorId: userProfile.badgeNumber,
      qrCodeString: `${newTxId}|${userProfile.name}|${chosenRecycler?.name}|${offerAmount}INR|${weight}KG|VERIFIED-CPCB`
    };

    if (isOffline) {
      setOfflineQueue(prev => [newTx, ...prev]);
      showToast(`📶 Offline Mode: Transaction ${newTxId} saved locally in queue. Will sync when back online!`, 'info');
      setActiveTransaction(newTx);
      return newTx;
    }

    setTransactions(prev => [newTx, ...prev]);
    setUserProfile(prev => ({
      ...prev,
      totalEarnings: prev.totalEarnings + parseInt(offerAmount),
      thisMonthEarnings: prev.thisMonthEarnings + parseInt(offerAmount),
      itemsRecycled: prev.itemsRecycled + 1,
      pendingRequestsCount: prev.pendingRequestsCount + 1,
    }));

    setActiveTransaction(newTx);
    showToast(`Handover request created for ${newTx.item}! Agreed: ₹${offerAmount}`, 'success');
    return newTx;
  };

  // Sync Offline Queue
  const syncOfflineQueue = () => {
    if (offlineQueue.length === 0) {
      showToast('No offline transactions to sync. All records are up to date.', 'info');
      return;
    }

    const count = offlineQueue.length;
    let addedEarnings = 0;

    offlineQueue.forEach(item => {
      const amount = item.finalAmount || item.estValue || 300;
      addedEarnings += amount;
      const formattedTx = {
        id: item.id.startsWith('KC-') ? item.id : `KC-2026-000${Math.floor(200 + Math.random() * 800)}`,
        date: new Date().toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' }),
        item: item.item,
        category: item.category || 'General E-Waste',
        material: item.material || 'Mixed Components',
        weight: item.weight || 2.0,
        finalAmount: amount,
        recycler: item.recycler || 'GreenCycle Recycling Pvt. Ltd.',
        recyclerLocality: 'Thane (W)',
        status: 'Synced & Scheduled',
        statusStep: 3,
        pickupType: 'Recycler Pickup',
        paymentMode: 'Instant UPI',
        collectorName: userProfile.name,
        collectorId: userProfile.badgeNumber,
        qrCodeString: `${item.id}|${userProfile.name}|SYNCED|${amount}INR|VERIFIED`
      };
      setTransactions(prev => [formattedTx, ...prev]);
    });

    setUserProfile(prev => ({
      ...prev,
      totalEarnings: prev.totalEarnings + addedEarnings,
      thisMonthEarnings: prev.thisMonthEarnings + addedEarnings,
      itemsRecycled: prev.itemsRecycled + count
    }));

    setOfflineQueue([]);
    showToast(`✅ Successfully synced ${count} offline transactions to Government CPCB Registry!`, 'success');
  };

  // Recycler bids
  const sendRecyclerOffer = (requestId, offerAmount) => {
    setIncomingRequests(prev => prev.map(req => {
      if (req.id === requestId) {
        return {
          ...req,
          myOffer: parseInt(offerAmount),
          currentHighestOffer: Math.max(req.currentHighestOffer, parseInt(offerAmount)),
          status: 'Offer Sent'
        };
      }
      return req;
    }));
    showToast(`Quotation of ₹${offerAmount} dispatched to collector!`, 'success');
  };

  const markRequestAccepted = (requestId) => {
    setIncomingRequests(prev => prev.map(req => {
      if (req.id === requestId) {
        return { ...req, status: 'Collection Scheduled' };
      }
      return req;
    }));
    showToast('Collection trip confirmed and added to route!', 'success');
  };

  return (
    <AppContext.Provider
      value={{
        currentRole,
        setCurrentRole,
        activeTab,
        setActiveTab,
        lang,
        setLang,
        transactions,
        userProfile,
        setUserProfile,
        recyclers,
        incomingRequests,
        sendRecyclerOffer,
        markRequestAccepted,
        currentScan,
        setCurrentScan,
        scanWeight,
        setScanWeight,
        selectedRecycler,
        setSelectedRecycler,
        activeTransaction,
        setActiveTransaction,
        completeTransaction,
        isOffline,
        setIsOffline,
        offlineQueue,
        syncOfflineQueue,
        receiptModalTx,
        setReceiptModalTx,
        toast,
        showToast
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
};
