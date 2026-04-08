import { useParams, useNavigate } from 'react-router-dom';
import { useUserDirectory } from '../hooks/useUserDirectory';
import { UserForm } from '../components/UserForm';
import { Card } from '../components/ui/Card';

export default function EditUserPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { getUserById, updateUser } = useUserDirectory();

  const user = getUserById(Number(id));

  if (!user) return <div className="p-10 text-center font-bold">User not found.</div>;

  return (
    <div className="max-w-lg mx-auto py-12">
      <Card>
        <UserForm
          title="Edit User Information"
          initialData={user}
          onSubmit={(data) => {
            updateUser({ ...data, id: user.id });
            navigate('/');
          }}
          onCancel={() => navigate('/')}
        />
      </Card>
    </div>
  );
}