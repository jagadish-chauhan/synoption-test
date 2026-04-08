import { useNavigate } from 'react-router-dom';
import { useUserDirectory } from '../hooks/useUserDirectory';
import { UserForm } from '../components/UserForm';
import { Card } from '../components/ui/Card';

export default function AddUserPage() {
  const navigate = useNavigate();
  const { addUser } = useUserDirectory();

  return (
    <div className="max-w-lg mx-auto py-12">
      <Card>
        <UserForm
          title="Create New User"
          onSubmit={(data) => {
            addUser(data);
            navigate('/');
          }}
          onCancel={() => navigate('/')}
        />
      </Card>
    </div>
  );
}