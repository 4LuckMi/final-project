import { INITIAL_ADMINS } from "../data/accountAdmin";
import { INITIAL_TRANSACTIONS } from "../data/transaction";
import { INITIAL_CLIENTS } from "../data/userClient";
import type { Booking, BookingStatus } from "../store/types/booking";
import type { Talent } from "../store/types/talent";
import type { Transaction } from "../store/types/Transaction";
import type { AdminAccount, User } from "../store/types/userAdmin";
import { useState, useContext, createContext, type PropsWithChildren, useEffect } from "react";
import type { ClientUser } from "../store/types/userClients";
import { Talents} from "../data/talent";
import { initial_Bookings } from "../data/bookings";

interface AppContextType {
  user: User | null;
  login: (username: string, password: string) => boolean;
  logout: () => void;
  
  talents: Talent[];
  bookings: Booking[];
  transactions: Transaction[];
  adminAccounts: AdminAccount[];
  clientUsers: ClientUser[];

  addTalent: (talent: Talent) => void;
  updateTalent: (talent: Talent) => void;
  deleteTalent: (id: string) => void;
  
  addBooking: (booking: Booking) => void;
  updateBookingStatus: (id: string, status: BookingStatus) => void;

  addAdminAccount: (account: AdminAccount) => void;
  deleteAdminAccount: (id: string) => void;
  
  deleteClientUser: (id: string) => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider = ({ children }: PropsWithChildren<{}>) => {
  const [user, setUser] = useState<User | null>(null);
  const [talents, setTalents] = useState<Talent[]>(Talents);
  const [bookings, setBookings] = useState<Booking[]>(initial_Bookings);
  const [adminAccounts, setAdminAccounts] = useState<AdminAccount[]>(INITIAL_ADMINS);
  const [clientUsers, setClientUsers] = useState<ClientUser[]>(INITIAL_CLIENTS);
  const [transactions, setTransactions] = useState<Transaction[]>(INITIAL_TRANSACTIONS);

  // Automatic Booking Status Update
  useEffect(() => {
    const updateExpiredBookings = () => {
      const today = new Date();
      // Normalize today to start of day to compare dates correctly
      today.setHours(0, 0, 0, 0);

      setBookings(currentBookings => 
        currentBookings.map(booking => {
          const bookingDate = new Date(booking.date);
          bookingDate.setHours(0, 0, 0, 0);

          // If booking date is in the past
          if (bookingDate < today) {
            // Confirmed -> Completed
            if (booking.status === "Confirmed") {
              return { ...booking, status: "Completed"};
            }
            // Pending -> Cancelled (Expired)
            if (booking.status === "Pending") {
              return { ...booking, status: "Cancelled" };
            }
          }
          return booking;
        })
      );
    };

    updateExpiredBookings();
  }, []);

  const login = (username: string, password: string): boolean => {
    const foundAdmin = adminAccounts.find(
      acc => acc.username === username && acc.password === password
    );

    if (foundAdmin) {
      setUser({
        username: foundAdmin.username,
        role: foundAdmin.role,
        name: foundAdmin.name
      });
      // Update last login (in memory)
      setAdminAccounts(prev => prev.map(acc => 
        acc.id === foundAdmin.id 
          ? { ...acc, lastLogin: new Date().toLocaleString('id-ID') } 
          : acc
      ));
      return true;
    }
    return false;
  };

  const logout = () => {
    setUser(null);
  };

  const addTalent = (talent: Talent) => {
    setTalents([...talents, talent]);
  };

  const updateTalent = (updatedTalent: Talent) => {
    setTalents(talents.map(t => t.id === updatedTalent.id ? updatedTalent : t));
  };

  const deleteTalent = (id: string) => {
    setTalents(talents.filter(t => t.id !== id));
  };

  const addBooking = (booking: Booking) => {
    setBookings([...bookings, booking]);
    // Auto-create transaction on booking? For now, we keep them separate or just push a mock one
    const newTx: Transaction = {
      id: `TX-${Date.now()}`,
      bookingId: booking.id,
      amount: booking.totalCost,
      date: new Date().toISOString().split('T')[0],
      type: 'Payment',
      status: 'Pending',
      description: `Payment for ${booking.eventName}`
    };
    setTransactions(prev => [newTx, ...prev]);
  };

  const updateBookingStatus = (id: string, status: BookingStatus) => {
    setBookings(bookings.map(b => b.id === id ? { ...b, status } : b));
  };

  const addAdminAccount = (account: AdminAccount) => {
    setAdminAccounts([...adminAccounts, account]);
  };

  const deleteAdminAccount = (id: string) => {
    setAdminAccounts(adminAccounts.filter(a => a.id !== id));
  };

  const deleteClientUser = (id: string) => {
    setClientUsers(clientUsers.filter(c => c.id !== id));
  };

  return (
    <AppContext.Provider value={{
      user, login, logout,
      talents, bookings, transactions, adminAccounts, clientUsers,
      addTalent, updateTalent, deleteTalent,
      addBooking, updateBookingStatus,
      addAdminAccount, deleteAdminAccount,
      deleteClientUser
    }}>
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