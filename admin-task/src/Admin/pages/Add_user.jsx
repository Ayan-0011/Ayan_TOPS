import { useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';
import PageTitle from '../components/PageTitle';
import UserForm from '../components/UserForm';

const API = 'http://localhost:3000';

export default function Add_user() {
    const navigate = useNavigate();
    const [saving, setSaving] = useState(false);

    const save = async (values) => {
        try {
            setSaving(true);
            await axios.post(`${API}/user`, {
                id: new Date().getTime().toString(),
                ...values,
            });
            toast.success('User added successfully');
            navigate('/manage_user', { replace: true });
        } catch {
            toast.error('Unable to save user');
        } finally {
            setSaving(false);
        }
    };

    return (
        <>
            <PageTitle
                eyebrow="USER DIRECTORY"
                title="Add new user"
                description="Create a new profile and add it to the user directory."
            />
            <div className="mx-auto max-w-3xl">
                <UserForm
                    onSubmit={save}
                    submitLabel="Create user"
                    loading={saving}
                    onCancel={() => navigate('/manage_user')}
                />
            </div>
        </>
    );
}
