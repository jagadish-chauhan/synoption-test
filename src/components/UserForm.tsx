import React, { useState } from 'react';
import type { User, Role, Status } from '../types';
import { Input } from './ui/Input';
import { Button } from './ui/Button';

interface UserFormProps {
  initialData?: User;
  onSubmit?: (data: Omit<User, 'id'>) => void;
  onCancel: () => void;
  title: string;
  isViewOnly?: boolean;
}

export const UserForm: React.FC<UserFormProps> = ({
  initialData,
  onSubmit,
  onCancel,
  title,
  isViewOnly = false
}) => {
  const [formData, setFormData] = useState({
    name: initialData?.name || '',
    email: initialData?.email || '',
    role: (initialData?.role || '') as Role,
    status: (initialData?.status || 'Active') as Status,
    language: initialData?.language || '',
  });

  const [errors, setErrors] = useState<Record<string, string>>({});

  const validate = () => {
    const newErrors: Record<string, string> = {};
    if (!formData.name.trim()) newErrors.name = "Name is required";
    if (!formData.email.trim() || !/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = "Email must be valid";
    }
    if (!formData.role) newErrors.role = "Role is required";
    if (!formData.language.trim()) newErrors.language = "Language is required";

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!isViewOnly && validate() && onSubmit) {
      onSubmit(formData);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <h2 className="text-xl font-bold text-slate-800 border-b pb-4">{title}</h2>

      <Input
        label="Name"
        value={formData.name}
        onChange={e => setFormData({ ...formData, name: e.target.value })}
        error={errors.name}
        disabled={isViewOnly}
      />

      <Input
        label="Email"
        value={formData.email}
        onChange={e => setFormData({ ...formData, email: e.target.value })}
        error={errors.email}
        disabled={isViewOnly}
      />

      <div className="grid grid-cols-2 gap-4">
        <div className="flex flex-col gap-1">
          <label className="text-xs font-bold text-slate-500 uppercase">Role</label>
          <select
            disabled={isViewOnly}
            className="p-2.5 border border-slate-200 rounded-lg bg-white disabled:bg-slate-50 disabled:text-slate-500"
            value={formData.role}
            onChange={e => setFormData({ ...formData, role: e.target.value as Role })}
          >
            <option value="">Select Role</option>
            <option value="Admin">Admin</option>
            <option value="Editor">Editor</option>
            <option value="Viewer">Viewer</option>
          </select>
        </div>

        <div className="flex flex-col gap-1">
          <label className="text-xs font-bold text-slate-500 uppercase">Status</label>
          <select
            disabled={isViewOnly}
            className="p-2.5 border border-slate-200 rounded-lg bg-white disabled:bg-slate-50 disabled:text-slate-500"
            value={formData.status}
            onChange={e => setFormData({ ...formData, status: e.target.value as Status })}
          >
            <option value="Active">Active</option>
            <option value="Inactive">Inactive</option>
          </select>
        </div>
      </div>

      <Input
        label="Language"
        value={formData.language}
        onChange={e => setFormData({ ...formData, language: e.target.value })}
        error={errors.language}
        disabled={isViewOnly}
      />

      <div className="flex gap-3 pt-4 border-t">
        {isViewOnly ? (
          <>
            <Button type="button" variant="primary" className="flex-1" onClick={onCancel}>
              Close
            </Button>
            {initialData && (
              <Button type="button" variant="outline" className="flex-1" onClick={() => window.location.href = `/edit/${initialData.id}`}>
                Go to Edit
              </Button>
            )}
          </>
        ) : (
          <>
            <Button type="submit" variant="primary" className="flex-1">Save User</Button>
            <Button type="button" variant="secondary" className="flex-1" onClick={onCancel}>Cancel</Button>
          </>
        )}
      </div>
    </form>
  );
};