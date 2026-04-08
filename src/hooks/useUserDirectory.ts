import { useState, useEffect, useMemo } from 'react';
import type { User, Role, Status } from '../types';

const STORAGE_KEY = 'user_directory_v1';

const MOCK_DATA: User[] = [
  { id: 1, name: "Alice Tan", email: "alice@example.com", role: "Admin", status: "Active", language: "English" },
  { id: 2, name: "Bernard Lee", email: "bernard@example.com", role: "Editor", status: "Inactive", language: "French" },
  { id: 3, name: "Cynthia Ong", email: "cynthia@example.com", role: "Viewer", status: "Active", language: "English" },
  { id: 4, name: "David Lim", email: "david@example.com", role: "Editor", status: "Active", language: "German" },
  { id: 5, name: "Eva Goh", email: "eva@example.com", role: "Admin", status: "Inactive", language: "Spanish" }
];

export const useUserDirectory = () => {

  // initial users list
  const [users, setUsers] = useState<User[]>(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        return parsed.length > 0 ? parsed : MOCK_DATA;
      } catch { return MOCK_DATA; }
    }
    return MOCK_DATA;
  });

  // state
  const [searchInput, setSearchInput] = useState('');
  const [debouncedSearch, setDebouncedSearch] = useState('');
  const [roleFilter, setRoleFilter] = useState<Role | 'All'>('All');
  const [statusFilter, setStatusFilter] = useState<Status | 'All'>('All');

  // LocalStorage Persistence
  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(users));
  }, [users]);

  // Search Debounce Logic
  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedSearch(searchInput);
    }, 300);
    return () => clearTimeout(timer);
  }, [searchInput]);

  // Performance Optimized Filtering (Memoized)
  const filteredUsers = useMemo(() => {
    return users.filter((u) => {
      const query = debouncedSearch.toLowerCase();
      const matchesSearch =
        u.name.toLowerCase().includes(query) ||
        u.email.toLowerCase().includes(query);

      const matchesRole = roleFilter === 'All' || u.role === roleFilter;
      const matchesStatus = statusFilter === 'All' || u.status === statusFilter;

      return matchesSearch && matchesRole && matchesStatus;
    });
  }, [users, debouncedSearch, roleFilter, statusFilter]);

  // Action
  const addUser = (data: Omit<User, 'id'>) => {
    const newUser = { ...data, id: Date.now() };
    setUsers(prev => [newUser, ...prev]); // Add new users to top of list
  };

  const updateUser = (updatedUser: User) => {
    setUsers(prev => prev.map(u => u.id === updatedUser.id ? updatedUser : u));
  };

  const getUserById = (id: number) => {
    return users.find(u => u.id === id);
  };

  return {

    filteredUsers,

    searchInput,
    setSearchInput,
    roleFilter,
    setRoleFilter,
    statusFilter,
    setStatusFilter,

    addUser,
    updateUser,
    getUserById
  };
};