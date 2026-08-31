import { useState } from 'react';
import { Navbar } from './components/Navbar';
import { Sidebar } from './components/Sidebar';
import { BottomNav } from './components/BottomNav';
import { LandingPage } from './components/LandingPage';
import { TripWizard } from './components/TripWizard';
import { Dashboard } from './components/Dashboard';
import { AdjustmentModal } from './components/AdjustmentModal';
import { MapView } from './components/MapView';
import { BudgetPage } from './components/BudgetPage';
import { BookingsPage } from './components/BookingsPage';
import { SavedPlacesPage } from './components/SavedPlacesPage';
import { SettingsPage } from './components/SettingsPage';
import { ToastNotification } from './components/ToastNotification';
import {
  BANGKOK_TRIP,
  getTripDataForDestination,
  type DaySchedule,
  type Activity,
  type Expense,
  type Booking,
  type DisruptionAlert
} from './data/mockData';
import confetti from 'canvas-confetti';

export function App() {
  // Navigation State
  const [currentView, setCurrentView] = useState<string>('landing');
  const [activeDay, setActiveDay] = useState<number>(1);

  // Dynamic Trip Data State (Default: Bangkok)
  const [destinationName, setDestinationName] = useState<string>(BANGKOK_TRIP.destinationName);
  const [country, setCountry] = useState<string>(BANGKOK_TRIP.country);
  const [weather, setWeather] = useState<string>(BANGKOK_TRIP.weather);
  const [totalBudget, setTotalBudget] = useState<number>(BANGKOK_TRIP.totalBudget);
  const [itinerary, setItinerary] = useState<DaySchedule[]>(BANGKOK_TRIP.itinerary);
  const [currentAlert, setCurrentAlert] = useState<DisruptionAlert>(BANGKOK_TRIP.alert);
  const [expenses, setExpenses] = useState<Expense[]>(BANGKOK_TRIP.expenses);
  const [bookings, setBookings] = useState<Booking[]>(BANGKOK_TRIP.bookings);

  // Real-Time Disruption Alert Active State
  const [hasActiveAlert, setHasActiveAlert] = useState<boolean>(true);
  const [isAlertModalOpen, setIsAlertModalOpen] = useState<boolean>(false);

  // Toast Notification State
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [toastType, setToastType] = useState<'success' | 'alert' | 'info'>('success');

  const showToast = (msg: string, type: 'success' | 'alert' | 'info' = 'success') => {
    setToastMessage(msg);
    setToastType(type);
    setTimeout(() => {
      setToastMessage(null);
    }, 4500);
  };

  // Helper to load trip data for any city
  const loadDestinationTrip = (cityName: string, customCap?: number) => {
    const data = getTripDataForDestination(cityName);
    setDestinationName(data.destinationName);
    setCountry(data.country);
    setWeather(data.weather);
    setTotalBudget(customCap && customCap > 0 ? customCap : data.totalBudget);
    setItinerary(data.itinerary);
    setCurrentAlert(data.alert);
    setExpenses(data.expenses);
    setBookings(data.bookings);
    setHasActiveAlert(true);
    setActiveDay(1);
  };

  // Real-Time Adjustment Handlers
  const handleAcceptRecommendation = (replacementActivity: Activity) => {
    const affectedId = currentAlert.affectedActivityId;

    // Update Day 1 schedule: replace affected activity with indoor alternative
    const updatedItinerary = itinerary.map(day => {
      if (day.dayNumber === currentAlert.dayNumber) {
        return {
          ...day,
          activities: day.activities.map(act => {
            if (act.id === affectedId) {
              return {
                ...replacementActivity,
                status: 'alternative' as const
              };
            }
            return act;
          })
        };
      }

      // Reschedule original outdoor activity to Day 2 at 09:30 AM
      if (day.dayNumber === 2) {
        const rescheduledActivity: Activity = {
          id: `act-rescheduled-${Date.now()}`,
          time: '09:30 AM',
          title: `${currentAlert.affectedActivityTitle} (Rescheduled)`,
          category: 'Activities',
          location: `${destinationName} Scenic Site`,
          cost: 25,
          duration: '2.0 hrs',
          travelTime: '15m Transit',
          rating: 4.9,
          imageUrl: replacementActivity.imageUrl,
          description: `Rescheduled from Day ${currentAlert.dayNumber} due to weather alert. Clear sunny skies predicted today!`,
          coordinates: replacementActivity.coordinates,
          isIndoor: false,
          status: 'rescheduled' as const
        };
        return {
          ...day,
          activities: [rescheduledActivity, ...day.activities]
        };
      }

      return day;
    });

    setItinerary(updatedItinerary);
    setHasActiveAlert(false);
    setIsAlertModalOpen(false);

    // Fire Confetti
    confetti({ particleCount: 80, spread: 70, origin: { y: 0.6 } });

    showToast(`⚡ Itinerary for ${destinationName} adjusted! ${replacementActivity.title} added & original spot rescheduled to Day 2.`, 'success');
  };

  const handleSelectAlternative = (altActivity: Activity) => {
    const affectedId = currentAlert.affectedActivityId;
    const updatedItinerary = itinerary.map(day => {
      if (day.dayNumber === currentAlert.dayNumber) {
        return {
          ...day,
          activities: day.activities.map(act => {
            if (act.id === affectedId) {
              return {
                ...altActivity,
                status: 'alternative' as const
              };
            }
            return act;
          })
        };
      }
      return day;
    });

    setItinerary(updatedItinerary);
    setHasActiveAlert(false);
    setIsAlertModalOpen(false);

    showToast(`⚡ Updated ${destinationName} schedule with ${altActivity.title}!`, 'success');
  };

  const handleKeepOriginal = () => {
    setIsAlertModalOpen(false);
    showToast(`Original plan kept for ${destinationName}. We will continue monitoring live weather radar.`, 'info');
  };

  const handleTriggerDisruption = () => {
    setHasActiveAlert(true);
    setIsAlertModalOpen(true);
    showToast(`🌧️ Live weather & traffic disruption alert triggered for ${destinationName}!`, 'alert');
  };

  // Add Activity & Expenses
  const handleAddActivityToItinerary = (activity: Activity) => {
    const updated = itinerary.map(day => {
      if (day.dayNumber === activeDay) {
        return {
          ...day,
          activities: [...day.activities, { ...activity, id: `act-${Date.now()}` }]
        };
      }
      return day;
    });
    setItinerary(updated);
    showToast(`Added "${activity.title}" to Day ${activeDay} in ${destinationName}!`, 'success');
  };

  const handleAddExpense = (newExpense: Expense) => {
    setExpenses([newExpense, ...expenses]);
    showToast(`Logged $${newExpense.amount} for ${newExpense.title}`, 'success');
  };

  const handleWizardComplete = (tripData: any) => {
    const customCap = Number(tripData.customBudget) || undefined;
    loadDestinationTrip(tripData.destination, customCap);
    setCurrentView('dashboard');
    showToast(`Your personalized ${tripData.destination} itinerary, weather radar, and budget are ready!`, 'success');
  };

  const handleExploreDestinationFromLanding = (cityName: string) => {
    loadDestinationTrip(cityName);
    setCurrentView('dashboard');
    showToast(`Loaded ${cityName} itinerary dashboard!`, 'success');
  };

  const isAppView = ['dashboard', 'map', 'budget', 'bookings', 'saved', 'settings'].includes(currentView);

  return (
    <div className="min-h-screen bg-[#FDFBF7] text-[#0F172A] flex flex-col font-sans">

      {/* Toast Notification */}
      <ToastNotification
        message={toastMessage}
        type={toastType}
        onClose={() => setToastMessage(null)}
      />

      {/* Real-time Disruption Modal */}
      <AdjustmentModal
        isOpen={isAlertModalOpen}
        onClose={() => setIsAlertModalOpen(false)}
        alert={currentAlert}
        onAcceptRecommendation={handleAcceptRecommendation}
        onSelectAlternative={handleSelectAlternative}
        onKeepOriginal={handleKeepOriginal}
      />

      {/* Global Navbar */}
      <Navbar
        currentView={currentView}
        onNavigate={setCurrentView}
        onStartWizard={() => setCurrentView('wizard')}
        hasActiveAlert={hasActiveAlert}
        onOpenAlert={() => setIsAlertModalOpen(true)}
      />

      {/* Main Content Layout */}
      {isAppView ? (
        <div className="flex-1 flex max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-6 gap-6">

          {/* Desktop Left Sidebar */}
          <Sidebar
            currentView={currentView}
            onNavigate={setCurrentView}
            destinationName={destinationName}
            country={country}
            hasActiveAlert={hasActiveAlert}
            onOpenAlert={() => setIsAlertModalOpen(true)}
          />

          {/* View Container */}
          <main className="flex-1 pb-20 md:pb-6 overflow-x-hidden">
            {currentView === 'dashboard' && (
              <Dashboard
                destinationName={destinationName}
                country={country}
                weather={weather}
                totalBudget={totalBudget}
                alert={currentAlert}
                itinerary={itinerary}
                activeDay={activeDay}
                onSelectDay={setActiveDay}
                onOpenAlertModal={() => setIsAlertModalOpen(true)}
                hasActiveAlert={hasActiveAlert}
                onTriggerDisruption={handleTriggerDisruption}
                onNavigateToMap={() => setCurrentView('map')}
                onNavigateToBudget={() => setCurrentView('budget')}
                onAddActivity={() => showToast('Click any place in Saved or Map view to add to schedule!', 'info')}
                onShareTrip={() => showToast('Share link copied to clipboard! 📋', 'success')}
                onDownloadOffline={() => showToast(`${destinationName} blueprint downloaded for offline mode! 📲`, 'success')}
              />
            )}

            {currentView === 'map' && (
              <MapView
                itinerary={itinerary}
                activeDay={activeDay}
                onSelectDay={setActiveDay}
                onAddToItinerary={handleAddActivityToItinerary}
              />
            )}

            {currentView === 'budget' && (
              <BudgetPage
                totalBudget={totalBudget}
                expenses={expenses}
                onAddExpense={handleAddExpense}
              />
            )}

            {currentView === 'bookings' && (
              <BookingsPage
                bookings={bookings}
                onAddToCalendar={(title) => showToast(`Synced "${title}" to your calendar! 📅`, 'success')}
              />
            )}

            {currentView === 'saved' && (
              <SavedPlacesPage
                onAddToItinerary={handleAddActivityToItinerary}
              />
            )}

            {currentView === 'settings' && (
              <SettingsPage />
            )}
          </main>

        </div>
      ) : (
        /* Full Width Non-App Views (Landing Page & Wizard) */
        <main className="flex-1">
          {currentView === 'landing' && (
            <LandingPage
              onStartWizard={() => setCurrentView('wizard')}
              onExploreDemo={() => handleExploreDestinationFromLanding(destinationName)}
              onExploreDestination={(cityName) => handleExploreDestinationFromLanding(cityName)}
            />
          )}

          {currentView === 'wizard' && (
            <TripWizard
              onComplete={handleWizardComplete}
              onCancel={() => setCurrentView('landing')}
            />
          )}
        </main>
      )}

      {/* Mobile Bottom Navigation */}
      {isAppView && (
        <BottomNav
          currentView={currentView}
          onNavigate={setCurrentView}
          hasActiveAlert={hasActiveAlert}
          onOpenAlert={() => setIsAlertModalOpen(true)}
        />
      )}

    </div>
  );
}

export default App;
