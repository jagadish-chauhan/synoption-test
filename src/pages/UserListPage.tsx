import { Link } from 'react-router-dom';
import { useUserDirectory } from '../hooks/useUserDirectory';
import { Card } from '../components/ui/Card';
import { Input } from '../components/ui/Input';
import { Badge } from '../components/ui/Badge';
import { Button } from '../components/ui/Button';

export default function UserListPage() {
  const {
    filteredUsers,
    searchInput,
    setSearchInput,
    roleFilter,
    setRoleFilter,
    statusFilter,
    setStatusFilter
  } = useUserDirectory();

  return (
    <div className="space-y-6 py-6">
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
        <div className="flex flex-col md:flex-row flex-1 gap-4 max-w-4xl">
          <div className="flex-2">
            <Input
              label="Search Directory"
              placeholder="Search by name or email..."
              value={searchInput}
              onChange={(e) => setSearchInput(e.target.value)}
            />
          </div>

          <div className="flex-1 min-w-35">
            <label className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-1 block">Role</label>
            <select
              className="w-full p-2.5 border border-slate-200 rounded-lg bg-white text-sm outline-none focus:ring-2 focus:ring-indigo-500"
              value={roleFilter}
              onChange={(e) => setRoleFilter(e.target.value as any)}
            >
              <option value="All">All Roles</option>
              <option value="Admin">Admin</option>
              <option value="Editor">Editor</option>
              <option value="Viewer">Viewer</option>
            </select>
          </div>

          <div className="flex-1 min-w-35">
            <label className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-1 block">Status</label>
            <select
              className="w-full p-2.5 border border-slate-200 rounded-lg bg-white text-sm outline-none focus:ring-2 focus:ring-indigo-500"
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value as any)}
            >
              <option value="All">All Status</option>
              <option value="Active">Active</option>
              <option value="Inactive">Inactive</option>
            </select>
          </div>
        </div>

        <Link to="/add">
          <Button variant="primary" className="whitespace-nowrap">+ Add User</Button>
        </Link>
      </div>

      <Card className="p-0! overflow-hidden shadow-sm">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="bg-slate-50 border-b border-slate-200">
              <tr>
                <th className="p-4 font-bold text-slate-600">User Details</th>
                <th className="p-4 font-bold text-slate-600">Role</th>
                <th className="p-4 font-bold text-slate-600">Status</th>
                <th className="p-4 font-bold text-slate-600 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filteredUsers.length > 0 ? (
                filteredUsers.map((user) => (
                  <tr key={user.id} className="hover:bg-slate-50 transition-colors">
                    <td className="p-4">
                      <div className="font-semibold text-slate-800">{user.name}</div>
                      <div className="text-slate-500 text-xs">{user.email}</div>
                    </td>
                    <td className="p-4 text-slate-600">{user.role}</td>
                    <td className="p-4">
                      <Badge type={user.status}>{user.status}</Badge>
                    </td>
                    <td className="p-4 text-right">
                      <div className="flex justify-end gap-2">
                        <Link to={`/user/${user.id}`}>
                          <Button variant="secondary" className="py-1 px-3 text-xs">View</Button>
                        </Link>
                        <Link to={`/edit/${user.id}`}>
                          <Button variant="outline" className="py-1 px-3 text-xs">Edit</Button>
                        </Link>
                      </div>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan={4} className="p-12 text-center text-slate-400">
                    No users found matching your search and filter criteria.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
}