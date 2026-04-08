import { useParams, useNavigate } from 'react-router-dom';
import { useUserDirectory } from '../hooks/useUserDirectory';
import { UserForm } from '../components/UserForm';
import { Card } from '../components/ui/Card';

export default function UserDetailsPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { getUserById } = useUserDirectory();

  const user = getUserById(Number(id));

  if (!user) return <div className="p-10 text-center font-bold">User not found.</div>;

  return (
    <div className="max-w-lg mx-auto py-12">
      <Card>
        <UserForm
          title="User Details View"
          initialData={user}
          isViewOnly={true}
          onCancel={() => navigate('/')}
        />
      </Card>
    </div>
  );
}